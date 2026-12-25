# Changed — Bundle Modifications Report (Part 138 / 139)

- **Updated at**: `2026-12-26T06:01 JST`
- **Part**: `138 / 139` (**409** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 137](part-137.md) · [Part 139 →](part-139.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (4rici8.5a649d89 → bh5xp.f7492d1c · continued)

- **File**: `bundles/bloxd.io/main.js` (2301 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1569. `bundles/bloxd.io/main.js` (Changed code · before: `L26585-L26586` → after: `L26606-L26607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26606-L26607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26606-L26607) · [Before (L26585-L26586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26585-L26586)

```diff
-                 }).intervalCap && ii.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${ii.intervalCap?.toString()??""}\` (${typeof ii.intervalCap})`);
-               if (void 0 === ii.interval || !(Number.isFinite(ii.interval) && ii.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${ii.interval?.toString()??""}\` (${typeof ii.interval})`);
+                 }).intervalCap && tt.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${tt.intervalCap?.toString()??""}\` (${typeof tt.intervalCap})`);
+               if (void 0 === tt.interval || !(Number.isFinite(tt.interval) && tt.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${tt.interval?.toString()??""}\` (${typeof tt.interval})`);
```

#### 1570. `bundles/bloxd.io/main.js` (Changed code · before: `L26608` → after: `L26629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26629) · [Before (L26608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26608)

```diff
-                 this.#ei = this.#ui ? this.#vi : 0
+                 this.#kt = this.#rt ? this.#dt : 0
```

#### 1571. `bundles/bloxd.io/main.js` (Changed code · before: `L26629` → after: `L26650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26650) · [Before (L26629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26629)

```diff
-               0 === this.#ei && 0 === this.#vi && this.#li && (clearInterval(this.#li), this.#li = void 0), this.#ei = this.#ui ? this.#vi : 0, this.#ti()
+               0 === this.#kt && 0 === this.#dt && this.#Lt && (clearInterval(this.#Lt), this.#Lt = void 0), this.#kt = this.#rt ? this.#dt : 0, this.#wt()
```

#### 1572. `bundles/bloxd.io/main.js` (Changed code · before: `L26638` → after: `L26659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26659) · [Before (L26638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26638)

```diff
-               if (!("number" === typeof ii && ii >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${ii}\` (${typeof ii})`);
+               if (!("number" === typeof tt && tt >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${tt}\` (${typeof tt})`);
```

#### 1573. `bundles/bloxd.io/main.js` (Changed code · before: `L26676` → after: `L26697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26697) · [Before (L26676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26676)

```diff
-                         if ("number" !== typeof Ui || 1 !== Math.sign(Ui)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${Ui}\``);
+                         if ("number" !== typeof Bt || 1 !== Math.sign(Bt)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${Bt}\``);
```

#### 1574. `bundles/bloxd.io/main.js` (Changed code · before: `L26692` → after: `L26713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26713) · [Before (L26692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26692)

```diff
-                           } else "function" === typeof ii.cancel && ii.cancel(), !1 === Ri ? li() : Ri instanceof Error ? Gi(Ri) : (Ii.message = Ri ?? `Promise timed out after ${Ui} milliseconds`, Gi(Ii))
+                           } else "function" === typeof tt.cancel && tt.cancel(), !1 === St ? Lt() : St instanceof Error ? Yt(St) : (Dt.message = St ?? `Promise timed out after ${Bt} milliseconds`, Yt(Dt))
```

#### 1575. `bundles/bloxd.io/main.js` (Changed code · before: `L26762` → after: `L26783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26783) · [Before (L26762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26762)

```diff
-           var ri = Ui(1407),
+           var Pt = Bt(1393),
```

#### 1576. `bundles/bloxd.io/main.js` (Changed code · before: `L26764-L26770` → after: `L26785-L26791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26785-L26791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26785-L26791) · [Before (L26764-L26770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26764-L26770)

```diff
-             ji = Ui(45),
-             ni = (Ui(1429), Ui(1438)),
-             Vi = Ui(1449),
-             Hi = Ui(1445),
-             Ei = Ui(1458),
-             fi = Ui(1466),
-             Ni = Ui(1705),
+             bt = Bt(31),
+             mt = (Bt(1415), Bt(1420)),
+             yt = Bt(1436),
+             Ft = Bt(1434),
+             pt = Bt(1444),
+             st = Bt(1446),
+             Ct = Bt(1695),
```

#### 1577. `bundles/bloxd.io/main.js` (Changed code · before: `L26772-L26784` → after: `L26793-L26805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26793-L26805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26793-L26805) · [Before (L26772-L26784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26772-L26784)

```diff
-             Ki = Ui(1755);
-           var ci = Ui(2573),
-             oi = Ui(1803),
-             Fi = Ui(1478),
-             xi = Ui(458),
-             ai = Ui(1521),
-             Ai = Ui(2363),
-             Mi = Ui(1470),
-             bi = Ui(829),
-             Ji = Ui(2380),
-             wi = Ui(121),
-             Bi = Ui(1119),
-             Li = Ui(2383);
+             Tt = Bt(1745);
+           var ut = Bt(2525),
+             Jt = Bt(1781),
+             At = Bt(1465),
+             qt = Bt(467),
+             zt = Bt(1503),
+             lt = Bt(2312),
+             ot = Bt(1452),
+             et = Bt(855),
+             Ht = Bt(2344),
+             vt = Bt(112),
+             It = Bt(1100),
+             Gt = Bt(2348);
```

#### 1578. `bundles/bloxd.io/main.js` (Changed code · before: `L26799` → after: `L26820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26820) · [Before (L26799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26799)

```diff
-               return ei = !0 === Ui.deleted ? this.deletedReplacement(ii) : null, null === ei ? Ui : await ui(ei, (() => {}))
+               return kt = !0 === Bt.deleted ? this.deletedReplacement(tt) : null, null === kt ? Bt : await rt(kt, (() => {}))
```

#### 1579. `bundles/bloxd.io/main.js` (Changed code · before: `L26802` → after: `L26823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26823) · [Before (L26802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26802)

```diff
-               if (!(ii instanceof mi.d && 401 === ii.httpCode)) return null;
+               if (!(tt instanceof gt.c && 401 === tt.httpCode)) return null;
```

#### 1580. `bundles/bloxd.io/main.js` (Changed code · before: `L26805` → after: `L26826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26826) · [Before (L26805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26805)

```diff
-               const ei = (0, Bi.m)(ui),
+               const kt = (0, It.n)(rt),
```

#### 1581. `bundles/bloxd.io/main.js` (Changed code · before: `L26807` → after: `L26828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26828) · [Before (L26807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26807)

```diff
-               return null !== Ri && (console.error(`guest_token_fallback: the index refused recovered guest ${ei}'s token, so the page plays as a fresh guest`), (0, Li.g)((0, Bi.f)(Ri))), Ri
+               return null !== St && (console.error(`guest_token_fallback: the index refused recovered guest ${kt}'s token, so the page plays as a fresh guest`), (0, Gt.f)((0, It.g)(St))), St
```

#### 1582. `bundles/bloxd.io/main.js` (Changed code · before: `L26812-L26813` → after: `L26833-L26834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26833-L26834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26833-L26834) · [Before (L26812-L26813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26812-L26813)

```diff
-               const Ui = "none" === Bi.b.state() ? null : this.freshGuest("deleted");
-               return null !== Ui && console.warn(`guest_token_fallback: the page's guest ${(0,Bi.f)(ii)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), Ui
+               const Bt = "none" === It.c.state() ? null : this.freshGuest("deleted");
+               return null !== Bt && console.warn(`guest_token_fallback: the page's guest ${(0,It.g)(tt)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), Bt
```

#### 1583. `bundles/bloxd.io/main.js` (Changed code · before: `L26816` → after: `L26837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26837) · [Before (L26816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26816)

```diff
-               return this.fellBack.has(ii) ? null : (this.fellBack.add(ii), (0, Bi.x)())
+               return this.fellBack.has(tt) ? null : (this.fellBack.add(tt), (0, It.y)())
```

#### 1584. `bundles/bloxd.io/main.js` (Changed code · before: `L26819-L26820` → after: `L26840-L26841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26840-L26841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26840-L26841) · [Before (L26819-L26820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26819-L26820)

```diff
-           var iu = Ui(2387),
-             uu = Ui(1688);
+           var Et = Bt(2354),
+             tr = Bt(1682);
```

#### 1585. `bundles/bloxd.io/main.js` (Changed code · before: `L26822-L26825` → after: `L26843-L26846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26843-L26846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26843-L26846) · [Before (L26822-L26825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26822-L26825)

```diff
-           var eu = Ui(1545),
-             Ru = Ui(2270),
-             Wu = Ui(2392),
-             mu = Ui(2248);
+           var Br = Bt(1525),
+             kr = Bt(2222),
+             Sr = Bt(2358),
+             Nr = Bt(2200);
```

#### 1586. `bundles/bloxd.io/main.js` (Changed code · before: `L26829` → after: `L26850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26850) · [Before (L26829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26829)

```diff
-             return ii instanceof mi.d && 435 === ii.httpCode ? ii.responseBody : null
+             return tt instanceof gt.c && 435 === tt.httpCode ? tt.responseBody : null
```

#### 1587. `bundles/bloxd.io/main.js` (Changed code · before: `L26860` → after: `L26881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26881) · [Before (L26860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26860)

```diff
-             const ui = (0, eu.e)(ii.name, !wi.featureFlags.canSeeRealPlayerNames),
+             const rt = (0, Br.c)(tt.name, !vt.featureFlags.canSeeRealPlayerNames),
```

#### 1588. `bundles/bloxd.io/main.js` (Changed code · before: `L26894` → after: `L26915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26915) · [Before (L26894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26894)

```diff
-                   typedConfirm: (0, Mi.C)(ai.d.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                   typedConfirm: (0, ot.w)(zt.d.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
```

#### 1589. `bundles/bloxd.io/main.js` (Changed code · before: `L26906` → after: `L26927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26927) · [Before (L26906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26906)

```diff
-                 const Ui = await (0, Ru.e)(`${Fi.clientSideServerUrls.indexUrl}${ii}`, {
+                 const Bt = await (0, kr.f)(`${At.clientSideServerUrls.indexUrl}${tt}`, {
```

#### 1590. `bundles/bloxd.io/main.js` (Changed code · before: `L26909` → after: `L26930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26930) · [Before (L26909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26909)

```diff
-                 if (Ui.status >= 500) throw new mi.d(Ui.status, `${Ui.status} ${ii}`, null, null, null, (0, mu.f)(Ui));
+                 if (Bt.status >= 500) throw new gt.c(Bt.status, `${Bt.status} ${tt}`, null, null, null, (0, Nr.i)(Bt));
```

#### 1591. `bundles/bloxd.io/main.js` (Changed code · before: `L26915` → after: `L26936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26936) · [Before (L26915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26915)

```diff
-               console.error(`Failed to post ${ii}:`, ei), Ui = "accountDeletion:failed"
+               console.error(`Failed to post ${tt}:`, kt), Bt = "accountDeletion:failed"
```

#### 1592. `bundles/bloxd.io/main.js` (Changed code · before: `L26922-L26932` → after: `L26943-L26953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26943-L26953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26943-L26953) · [Before (L26922-L26932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26922-L26932)

```diff
-           var Du = Ui(2319),
-             Zu = Ui(22),
-             Xu = Ui(879),
-             Qu = Ui(2324),
-             zu = Ui(2345),
-             Yu = Ui(2396),
-             du = Ui(2427),
-             su = Ui(2454),
-             Ou = Ui(2456),
-             tu = Ui(1495),
-             Tu = Ui(1708);
+           var nr = Bt(2256),
+             Ur = Bt(13),
+             Mr = Bt(908),
+             ir = Bt(2268),
+             Wr = Bt(2297),
+             fr = Bt(2362),
+             Kr = Bt(2385),
+             Zr = Bt(2416),
+             Xr = Bt(2421),
+             Qr = Bt(1487),
+             wr = Bt(1704);
```

#### 1593. `bundles/bloxd.io/main.js` (Changed code · before: `L26938-L26939` → after: `L26959-L26960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26959-L26960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26959-L26960) · [Before (L26938-L26939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26938-L26939)

```diff
-               if (ii instanceof mi.d) return String(ii.httpCode);
-               if (ii instanceof zu.d && "timeout" === ii.code) return;
+               if (tt instanceof gt.c) return String(tt.httpCode);
+               if (tt instanceof Wr.c && "timeout" === tt.code) return;
```

#### 1594. `bundles/bloxd.io/main.js` (Changed code · before: `L26942` → after: `L26963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26963) · [Before (L26942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26942)

```diff
-             (0, Yu.reportClientError)("app_check", ui, void 0 === Ui ? ii : `${ii}_${Ui}`)
+             (0, fr.reportClientError)("app_check", rt, void 0 === Bt ? tt : `${tt}_${Bt}`)
```

#### 1595. `bundles/bloxd.io/main.js` (Changed code · before: `L26948` → after: `L26969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26969) · [Before (L26948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26948)

```diff
-               } = await (0, su.d)(qu);
+               } = await (0, Zr.c)(hr);
```

#### 1596. `bundles/bloxd.io/main.js` (Changed code · before: `L26955` → after: `L26976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L26976) · [Before (L26955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26955)

```diff
-                 return ii instanceof zu.d && "failed" === ii.code ? "failed" : ii instanceof zu.d && "timeout" === ii.code ? "timeout" : "error"
+                 return tt instanceof Wr.c && "failed" === tt.code ? "failed" : tt instanceof Wr.c && "timeout" === tt.code ? "timeout" : "error"
```

#### 1597. `bundles/bloxd.io/main.js` (Changed code · before: `L26983` → after: `L27004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27004) · [Before (L26983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26983)

```diff
-             return ii >= 0 && ii < 18e4 ? ru : null
+             return tt >= 0 && tt < 18e4 ? Pr : null
```

#### 1598. `bundles/bloxd.io/main.js` (Changed code · before: `L26987` → after: `L27008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27008) · [Before (L26987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26987)

```diff
-             const ei = () => (null === Ui && ((0, uu.k)("appCheck_b"), Ui = async function() {
+             const kt = () => (null === Bt && ((0, tr.m)("appCheck_b"), Bt = async function() {
```

#### 1599. `bundles/bloxd.io/main.js` (Changed code · before: `L26991` → after: `L27012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27012) · [Before (L26991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L26991)

```diff
-                   token: await ni.d.getRecaptchaToken()
+                   token: await mt.b.getRecaptchaToken()
```

#### 1600. `bundles/bloxd.io/main.js` (Changed code · before: `L27006` → after: `L27027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27027) · [Before (L27006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27006)

```diff
-               ju || null !== ui.ask || null === nu() || (Ri = null !== await (0, tu.m)(ii, 1e3))
+               br || null !== rt.ask || null === mr() || (St = null !== await (0, Qr.p)(tt, 1e3))
```

#### 1601. `bundles/bloxd.io/main.js` (Changed code · before: `L27012` → after: `L27033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27033) · [Before (L27012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27012)

```diff
-               if (null === ui.ask) ui.ask = null !== (li = Ri ? nu() : null) && void 0 !== li ? li : function() {
+               if (null === rt.ask) rt.ask = null !== (Lt = St ? mr() : null) && void 0 !== Lt ? Lt : function() {
```

#### 1602. `bundles/bloxd.io/main.js` (Changed code · before: `L27034` → after: `L27055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27055) · [Before (L27034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27034)

```diff
-                   } = await Ye(`${Fi.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
+                   } = await fk(`${At.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
```

#### 1603. `bundles/bloxd.io/main.js` (Changed code · before: `L27044` → after: `L27065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27065) · [Before (L27044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27044)

```diff
-               if (null !== Ui) return (0, du.n)("appCheck"), Ui;
+               if (null !== Bt) return (0, Kr.q)("appCheck"), Bt;
```

#### 1604. `bundles/bloxd.io/main.js` (Changed code · before: `L27047` → after: `L27068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27068) · [Before (L27047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27047)

```diff
-             const Di = "b" === (null === vi || void 0 === vi ? void 0 : vi.method) ? vi : await ei();
+             const Ut = "b" === (null === dt || void 0 === dt ? void 0 : dt.method) ? dt : await kt();
```

#### 1605. `bundles/bloxd.io/main.js` (Changed code · before: `L27052` → after: `L27073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27073) · [Before (L27052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27052)

```diff
-             return (0, du.n)(`appCheck_b_${(Wi?ui.refused:Gi)?"refused":null!==Pi&&void 0!==Pi?Pi:"late"}`), Zi
+             return (0, Kr.q)(`appCheck_b_${(Nt?rt.refused:Yt)?"refused":null!==nt&&void 0!==nt?nt:"late"}`), Mt
```

#### 1606. `bundles/bloxd.io/main.js` (Changed code · before: `L27057` → after: `L27078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27078) · [Before (L27057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27057)

```diff
-             } = await Ye(`${Fi.clientSideServerUrls.indexUrl}/index/traffic-code`, {
+             } = await fk(`${At.clientSideServerUrls.indexUrl}/index/traffic-code`, {
```

#### 1607. `bundles/bloxd.io/main.js` (Changed code · before: `L27062` → after: `L27083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27083) · [Before (L27062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27062)

```diff
-               [mi.X]: Ou.r.client
+               [gt.bb]: Xr.m.client
```

#### 1608. `bundles/bloxd.io/main.js` (Changed code · before: `L27066-L27075` → after: `L27087-L27096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27087-L27096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27087-L27096) · [Before (L27066-L27075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27066-L27075)

```diff
-           var Eu = Ui(2473),
-             fu = Ui(2205),
-             Nu = Ui(171),
-             yu = Ui(2477),
-             Ku = Ui(1612),
-             cu = Ui(910),
-             ou = Ui(1978),
-             Fu = Ui(1991),
-             xu = Ui(1982),
-             au = Ui(1734);
+           var pr = Bt(2431),
+             ar = Bt(2144),
+             sr = Bt(155),
+             Cr = Bt(2436),
+             Vr = Bt(1595),
+             Tr = Bt(928),
+             ur = Bt(1947),
+             Jr = Bt(1957),
+             Ar = Bt(1951),
+             qr = Bt(1727);
```

#### 1609. `bundles/bloxd.io/main.js` (Changed code · before: `L27077` → after: `L27098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27098) · [Before (L27077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27077)

```diff
-             Mu = au.e;
+             lr = qr.b;
```

#### 1610. `bundles/bloxd.io/main.js` (Changed code · before: `L27083` → after: `L27104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27104) · [Before (L27083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27083)

```diff
-               durationMs: (0, xu.b)(ui, cu.rb),
+               durationMs: (0, Ar.d)(rt, Tr.kb),
```

#### 1611. `bundles/bloxd.io/main.js` (Changed code · before: `L27085` → after: `L27106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27106) · [Before (L27085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27085)

```diff
-               ...(0, ou.e)()
+               ...(0, ur.d)()
```

#### 1612. `bundles/bloxd.io/main.js` (Changed code · before: `L27087` → after: `L27108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27108) · [Before (L27087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27087)

```diff
-           }(0, uu.E)((ii => {
+           }(0, tr.K)((tt => {
```

#### 1613. `bundles/bloxd.io/main.js` (Changed code · before: `L27095` → after: `L27116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27116) · [Before (L27095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27095)

```diff
-             if (!au.e || Au >= 3) return;
+             if (!qr.b || zr >= 3) return;
```

#### 1614. `bundles/bloxd.io/main.js` (Changed code · before: `L27098` → after: `L27119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27119) · [Before (L27098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27098)

```diff
-             bu(`${cu.ic}:${ui}:${Ui}:${mi}`, Ri), null !== Wi && (bu(`widget_blocked:${mi}`, Wi.blockedMs), bu(`widget_longest:${mi}`, Wi.longestMs), null !== Wi.crossOriginTaskMs && bu(`widget_xorigin:${mi}`, Wi.crossOriginTaskMs))
+             or(`${Tr.fc}:${rt}:${Bt}:${gt}`, St), null !== Nt && (or(`widget_blocked:${gt}`, Nt.blockedMs), or(`widget_longest:${gt}`, Nt.longestMs), null !== Nt.crossOriginTaskMs && or(`widget_xorigin:${gt}`, Nt.crossOriginTaskMs))
```

#### 1615. `bundles/bloxd.io/main.js` (Changed code · before: `L27100-L27105` → after: `L27121-L27126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27121-L27126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27121-L27126) · [Before (L27100-L27105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27100-L27105)

```diff
-           var Ju = Ui(2480),
-             wu = Ui(2496),
-             Bu = Ui(2503),
-             pu = Ui(2510),
-             Lu = Ui(1482),
-             Cu = Ui(2519);
+           var er = Bt(2439),
+             Hr = Bt(2456),
+             vr = Bt(2460),
+             Ir = Bt(2464),
+             Gr = Bt(1470),
+             Rr = Bt(2471);
```

#### 1616. `bundles/bloxd.io/main.js` (Changed code · before: `L27112` → after: `L27133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27133) · [Before (L27112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27112)

```diff
-               durationMs: (0, xu.b)(ui, cu.rb),
+               durationMs: (0, Ar.d)(rt, Tr.kb),
```

#### 1617. `bundles/bloxd.io/main.js` (Changed code · before: `L27114` → after: `L27135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27135) · [Before (L27114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27114)

```diff
-               ...(0, ou.e)()
+               ...(0, ur.d)()
```

#### 1618. `bundles/bloxd.io/main.js` (Changed code · before: `L27123` → after: `L27144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27144) · [Before (L27123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27123)

```diff
-                 switch ((0, Cu.A)(ii)) {
+                 switch ((0, Rr.B)(tt)) {
```

#### 1619. `bundles/bloxd.io/main.js` (Changed code · before: `L27150` → after: `L27171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27171) · [Before (L27150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27150)

```diff
-                     uU("discord_authorise", ii instanceof pu.b && null !== (ui = ii.code) && void 0 !== ui ? ui : 0, (0, pu.h)(ii) ? "authorise_cancelled" : "authorise_error"), (0, Yu.reportClientError)("login_failed", ii, "discord_authorise")
+                     tB("discord_authorise", tt instanceof Ir.e && null !== (rt = tt.code) && void 0 !== rt ? rt : 0, (0, Ir.l)(tt) ? "authorise_cancelled" : "authorise_error"), (0, fr.reportClientError)("login_failed", tt, "discord_authorise")
```

#### 1620. `bundles/bloxd.io/main.js` (Changed code · before: `L27152-L27153` → after: `L27173-L27174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27173-L27174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27173-L27174) · [Before (L27152-L27153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27152-L27153)

```diff
-                   const Ui = (0, pu.h)(ii);
-                   throw new(ki().AbortError)(new Ue(Gi.d.DISCORD, ii instanceof Error ? ii.message : String(ii), {
+                   const Bt = (0, Ir.l)(tt);
+                   throw new(ct().AbortError)(new rk(Yt.c.DISCORD, tt instanceof Error ? tt.message : String(tt), {
```

#### 1621. `bundles/bloxd.io/main.js` (Changed code · before: `L27162` → after: `L27183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27183) · [Before (L27162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27162)

```diff
-               return await Ye(`${Fi.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+               return await fk(`${At.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1622. `bundles/bloxd.io/main.js` (Changed code · before: `L27168` → after: `L27189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27189) · [Before (L27168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27168)

```diff
-               }, Wi.getMetricsCookies()).catch(Bu.f)
+               }, Nt.getMetricsCookies()).catch(vr.i)
```

#### 1623. `bundles/bloxd.io/main.js` (Changed code · before: `L27173` → after: `L27194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27194) · [Before (L27173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27173)

```diff
-               throw new Ue(Gi.d.DISCORD, (0, Bu.c)(ii) ? Gi.h : ii.message, {
+               throw new rk(Yt.c.DISCORD, (0, vr.e)(tt) ? Yt.d : tt.message, {
```

#### 1624. `bundles/bloxd.io/main.js` (Changed code · before: `L27182` → after: `L27203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27203) · [Before (L27182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27182)

```diff
-                 confirmText: (0, eu.s)(Wi),
+                 confirmText: (0, Br.q)(Nt),
```

#### 1625. `bundles/bloxd.io/main.js` (Changed code · before: `L27198` → after: `L27219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27219) · [Before (L27198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27198)

```diff
-               if (!(0, pu.g)(ui) || !Ui.isAuthenticatedWith(ii)) throw function(ii) {
+               if (!(0, Ir.i)(rt) || !Bt.isAuthenticatedWith(tt)) throw function(tt) {
```

#### 1626. `bundles/bloxd.io/main.js` (Changed code · before: `L27200` → after: `L27221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27221) · [Before (L27200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27200)

```diff
-               }(ui), new Ue(Gi.d.DISCORD, "auth:discordLoginFailedRetry", {
+               }(rt), new rk(Yt.c.DISCORD, "auth:discordLoginFailedRetry", {
```

#### 1627. `bundles/bloxd.io/main.js` (Changed code · before: `L27207-L27214` → after: `L27228-L27235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27228-L27235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27228-L27235) · [Before (L27207-L27214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27207-L27214)

```diff
-           var WU = Ui(1070),
-             mU = Ui(2321),
-             lU = Ui(2527),
-             GU = Ui(2533),
-             IU = Ui(2544),
-             vU = Ui(2550),
-             SU = Ui(2566),
-             PU = Ui(2557);
+           var SB = Bt(1049),
+             NB = Bt(2259),
+             gB = Bt(2480),
+             LB = Bt(2486),
+             YB = Bt(2497),
+             DB = Bt(2507),
+             dB = Bt(2518),
+             xB = Bt(2511);
```

#### 1628. `bundles/bloxd.io/main.js` (Changed code · before: `L27218` → after: `L27239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27239) · [Before (L27218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27218)

```diff
-                 (0, PU.j)("gameCenter", ui), this.logInOnHomepage(new GU.b(ii, ui))
+                 (0, xB.h)("gameCenter", rt), this.logInOnHomepage(new LB.e(tt, rt))
```

#### 1629. `bundles/bloxd.io/main.js` (Changed code · before: `L27222` → after: `L27243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27243) · [Before (L27222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27222)

```diff
-               if (await this.appVersionPolicySettled, (0, IU.f)()) return void await this.logIn(ii);
+               if (await this.appVersionPolicySettled, (0, YB.d)()) return void await this.logIn(tt);
```

#### 1630. `bundles/bloxd.io/main.js` (Changed code · before: `L27227` → after: `L27248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27248) · [Before (L27227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27227)

```diff
-               this.held = ui, (0, IU.g)((() => {
+               this.held = rt, (0, YB.h)((() => {
```

#### 1631. `bundles/bloxd.io/main.js` (Changed code · before: `L27240` → after: `L27261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27261) · [Before (L27240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27240)

```diff
-               } else console.log(`Dropping a late Game Center sign-in: ${ui}`)
+               } else console.log(`Dropping a late Game Center sign-in: ${rt}`)
```

#### 1632. `bundles/bloxd.io/main.js` (Changed code · before: `L27243` → after: `L27264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27264) · [Before (L27243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27243)

```diff
-               return (0, lU.p)(this.bridge, Gi.d.GAME_CENTER) ? null !== Zu.c.get("appUpdateStoreUrl") ? "the app must update first" : (0, SU.i)(ii) ? "the player kept playing as a guest" : null !== Zu.c.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
+               return (0, gB.n)(this.bridge, Yt.c.GAME_CENTER) ? null !== Ur.e.get("appUpdateStoreUrl") ? "the app must update first" : (0, dB.i)(tt) ? "the player kept playing as a guest" : null !== Ur.e.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
```

#### 1633. `bundles/bloxd.io/main.js` (Changed code · before: `L27252` → after: `L27273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27273) · [Before (L27252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27252)

```diff
-             return ii.currentType() === Gi.d.ANONYMOUS && (0, IU.f)()
+             return tt.currentType() === Yt.c.ANONYMOUS && (0, YB.d)()
```

#### 1634. `bundles/bloxd.io/main.js` (Changed code · before: `L27257` → after: `L27278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27278) · [Before (L27257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27257)

```diff
-               this.runLoginJob = ii, this.bridge = ui, this.appVersionPolicySettled = Ui, this.appIosMajor = ei, this.refresh = void 0, this.silentLink = void 0, this.refresh = new IU.e(ui, {
+               this.runLoginJob = tt, this.bridge = rt, this.appVersionPolicySettled = Bt, this.appIosMajor = kt, this.refresh = void 0, this.silentLink = void 0, this.refresh = new YB.c(rt, {
```

#### 1635. `bundles/bloxd.io/main.js` (Changed code · before: `L27269` → after: `L27290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27290) · [Before (L27269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27269)

```diff
-               }), this.silentLink = new vU.b(ui, {
+               }), this.silentLink = new DB.e(rt, {
```

#### 1636. `bundles/bloxd.io/main.js` (Changed code · before: `L27272` → after: `L27293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27293) · [Before (L27272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27272)

```diff
-               }), new DU(ui, Ui, (ii => this.logInLate(Gi.d.GAME_CENTER, ii)))
+               }), new nB(rt, Bt, (tt => this.logInLate(Yt.c.GAME_CENTER, tt)))
```

#### 1637. `bundles/bloxd.io/main.js` (Changed code · before: `L27279` → after: `L27300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27300) · [Before (L27279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27279)

```diff
-                 if (null === Ui || (0, lU.k)()) return !1;
+                 if (null === Bt || (0, gB.g)()) return !1;
```

#### 1638. `bundles/bloxd.io/main.js` (Changed code · before: `L27283` → after: `L27304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27304) · [Before (L27283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27283)

```diff
-                 const ei = this.signInSilently(Ui, (() => !ui || (0, IU.f)())).then((ii => {
+                 const kt = this.signInSilently(Bt, (() => !rt || (0, YB.d)())).then((tt => {
```

#### 1639. `bundles/bloxd.io/main.js` (Changed code · before: `L27287` → after: `L27308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27308) · [Before (L27287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27287)

```diff
-                     return null !== ui && (0, SU.i)(ui.accountId) ? (console.log(`Not logging in with ${Ui}: the player kept playing as a guest`), null) : ui
+                     return null !== rt && (0, dB.i)(rt.accountId) ? (console.log(`Not logging in with ${Bt}: the player kept playing as a guest`), null) : rt
```

#### 1640. `bundles/bloxd.io/main.js` (Changed code · before: `L27294` → after: `L27315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27315) · [Before (L27294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27294)

```diff
-                 return "timedOut" === Ri ? (console.warn(`No ${Ui} sign-in within 6000ms, so starting as a guest`), ei.then((ii => null !== ii && this.logInLate(Ui, ii))), !1) : null !== Ri && await this.logInSilently(Ui, Ri, {
+                 return "timedOut" === St ? (console.warn(`No ${Bt} sign-in within 6000ms, so starting as a guest`), kt.then((tt => null !== tt && this.logInLate(Bt, tt))), !1) : null !== St && await this.logInSilently(Bt, St, {
```

#### 1641. `bundles/bloxd.io/main.js` (Changed code · before: `L27305` → after: `L27326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27326) · [Before (L27305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27305)

```diff
-               if (await this.appVersionPolicySettled, !(0, lU.p)(this.bridge, ii)) throw new wu.l("unavailable");
+               if (await this.appVersionPolicySettled, !(0, gB.n)(this.bridge, tt)) throw new Hr.d("unavailable");
```

#### 1642. `bundles/bloxd.io/main.js` (Changed code · before: `L27307-L27309` → after: `L27328-L27330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27328-L27330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27328-L27330) · [Before (L27307-L27309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27307-L27309)

```diff
-                 const Ri = await this.bridge.request(`${Ui}.signIn`, {});
-                 if ((0, PU.j)(Ui, Ri), "reason" in Ri) throw new wu.l(Ri.reason);
-                 const Wi = (0, GU.f)(this.bridge, Ri);
+                 const St = await this.bridge.request(`${Bt}.signIn`, {});
+                 if ((0, xB.h)(Bt, St), "reason" in St) throw new Hr.d(St.reason);
+                 const Nt = (0, LB.g)(this.bridge, St);
```

#### 1643. `bundles/bloxd.io/main.js` (Changed code · before: `L27313` → after: `L27334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27334) · [Before (L27313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27313)

```diff
-                   throw "linkedElsewhere" === (0, Cu.A)(li) && (0, SU.m)(Wi.accountId, !1), li
+                   throw "linkedElsewhere" === (0, Rr.B)(Lt) && (0, dB.m)(Nt.accountId, !1), Lt
```

#### 1644. `bundles/bloxd.io/main.js` (Changed code · before: `L27324-L27325` → after: `L27345-L27346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27345-L27346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27345-L27346) · [Before (L27324-L27325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27324-L27325)

```diff
-               (0, lU.e)(this.bridge) === ii && ((0, lU.m)(), this.bridge.request(`${lU.d[ii]}.signOut`, {}).catch((ui => {
-                 console.warn(`Failed to sign the app's ${ii} sign-in out:`, ui)
+               (0, gB.e)(this.bridge) === tt && ((0, gB.k)(), this.bridge.request(`${gB.d[tt]}.signOut`, {}).catch((rt => {
+                 console.warn(`Failed to sign the app's ${tt} sign-in out:`, rt)
```

#### 1645. `bundles/bloxd.io/main.js` (Changed code · before: `L27331-L27336` → after: `L27352-L27357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27352-L27357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27352-L27357) · [Before (L27331-L27336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27331-L27336)

```diff
-                 if (await this.appVersionPolicySettled, !(0, lU.p)(this.bridge, ii)) return console.log(`Not signing in with ${ii}: the app version policy switches ${Ui} off`), ZU;
-                 if (ii === Gi.d.GAME_CENTER && (ei = this.bridge.appHello, Ri = this.appIosMajor, "ios" === (null === ei || void 0 === ei ? void 0 : ei.platform) && (0, mU.i)(ei.appVersion, "1.6.0") >= 0 && (null === Ri || Ri < 26) && !(0, PU.c)())) return console.log(`Not signin … [truncated]
-                 if (null !== Zu.c.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${ii}: the app must update first`), ZU;
-                 if (!ui()) return console.log(`Not signing in with ${ii}: the player left the homepage or signed out while the app version policy loaded`), ZU;
-                 const Wi = await this.bridge.request(`${Ui}.signInSilently`, {});
-                 return (0, PU.j)(Ui, Wi), "reason" in Wi ? (console.log(`No silent ${ii} sign-in: ${Wi.reason}`), "dismissed" === Wi.reason && (0, lU.m)(), {
+                 if (await this.appVersionPolicySettled, !(0, gB.n)(this.bridge, tt)) return console.log(`Not signing in with ${tt}: the app version policy switches ${Bt} off`), UB;
+                 if (tt === Yt.c.GAME_CENTER && (kt = this.bridge.appHello, St = this.appIosMajor, "ios" === (null === kt || void 0 === kt ? void 0 : kt.platform) && (0, NB.g)(kt.appVersion, "1.6.0") >= 0 && (null === St || St < 26) && !(0, xB.c)())) return console.log(`Not signin … [truncated]
+                 if (null !== Ur.e.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${tt}: the app must update first`), UB;
+                 if (!rt()) return console.log(`Not signing in with ${tt}: the player left the homepage or signed out while the app version policy loaded`), UB;
+                 const Nt = await this.bridge.request(`${Bt}.signInSilently`, {});
+                 return (0, xB.h)(Bt, Nt), "reason" in Nt ? (console.log(`No silent ${tt} sign-in: ${Nt.reason}`), "dismissed" === Nt.reason && (0, gB.k)(), {
```

#### 1646. `bundles/bloxd.io/main.js` (Changed code · before: `L27338` → after: `L27359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27359) · [Before (L27338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27338)

```diff
-                   asked: (0, PU.i)(Wi)
+                   asked: (0, xB.g)(Nt)
```

#### 1647. `bundles/bloxd.io/main.js` (Changed code · before: `L27340` → after: `L27361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27361) · [Before (L27340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27340)

```diff
-                   credential: (0, GU.f)(this.bridge, Wi),
+                   credential: (0, LB.g)(this.bridge, Nt),
```

#### 1648. `bundles/bloxd.io/main.js` (Changed code · before: `L27344` → after: `L27365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27365) · [Before (L27344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27344)

```diff
-                 return console.warn(`The app's silent ${ii} sign-in failed:`, Wi), ZU
+                 return console.warn(`The app's silent ${tt} sign-in failed:`, Nt), UB
```

#### 1649. `bundles/bloxd.io/main.js` (Changed code · before: `L27369` → after: `L27390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27390) · [Before (L27369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27369)

```diff
-                 if (void 0 !== Ri && Gi.whamm !== Ri) throw new wu.d(`The ${Gi.type} login now goes to another account`);
+                 if (void 0 !== St && Yt.whamm !== St) throw new Hr.b(`The ${Yt.type} login now goes to another account`);
```

#### 1650. `bundles/bloxd.io/main.js` (Changed code · before: `L27375` → after: `L27396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27396) · [Before (L27375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27375)

```diff
-                 return (0, SU.g)(ii.accountId) ? {
+                 return (0, dB.f)(tt.accountId) ? {
```

#### 1651. `bundles/bloxd.io/main.js` (Changed code · before: `L27382-L27383` → after: `L27403-L27404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27403-L27404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27403-L27404) · [Before (L27382-L27383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27382-L27383)

```diff
-                 const Ui = (0, wu.u)(Ri);
-                 return "switchNeedsConfirm" === (null === Ui || void 0 === Ui ? void 0 : Ui.errorCode) ? this.offerSwitch(ii, ui, Ui.name) : null !== Ui ? console.log(`The index server refused the silent ${ii} login: ${Ui.errorCode}`) : console.warn(`Failed to log in with ${ii} a … [truncated]
+                 const Bt = (0, Hr.o)(St);
+                 return "switchNeedsConfirm" === (null === Bt || void 0 === Bt ? void 0 : Bt.errorCode) ? this.offerSwitch(tt, rt, Bt.name) : null !== Bt ? console.log(`The index server refused the silent ${tt} login: ${Bt.errorCode}`) : console.warn(`Failed to log in with ${tt} a … [truncated]
```

#### 1652. `bundles/bloxd.io/main.js` (Changed code · before: `L27390-L27391` → after: `L27411-L27412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27411-L27412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27411-L27412) · [Before (L27390-L27391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27390-L27391)

```diff
-                   const Ui = !(0, lU.k)() && XU(ui);
-                   return Ui || console.log(`Dropping a late ${ii} sign-in`), Ui
+                   const Bt = !(0, gB.g)() && MB(rt);
+                   return Bt || console.log(`Dropping a late ${tt} sign-in`), Bt
```

#### 1653. `bundles/bloxd.io/main.js` (Changed code · before: `L27396` → after: `L27417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27417) · [Before (L27396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27396)

```diff
-               Zu.c.set({
+               Ur.e.set({
```

#### 1654. `bundles/bloxd.io/main.js` (Changed code · before: `L27401` → after: `L27422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27422) · [Before (L27401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27401)

```diff
-                     Zu.c.set({
+                     Ur.e.set({
```

#### 1655. `bundles/bloxd.io/main.js` (Changed code · before: `L27409` → after: `L27430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27430) · [Before (L27409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27409)

```diff
-                     }) || console.log(`Didn't switch to the ${ii} account: the player is no longer a guest on the homepage`)
+                     }) || console.log(`Didn't switch to the ${tt} account: the player is no longer a guest on the homepage`)
```

#### 1656. `bundles/bloxd.io/main.js` (Changed code · before: `L27412` → after: `L27433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27433) · [Before (L27412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27412)

```diff
-                     Zu.c.set({
+                     Ur.e.set({
```

#### 1657. `bundles/bloxd.io/main.js` (Changed code · before: `L27420-L27423` → after: `L27441-L27444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27441-L27444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27441-L27444) · [Before (L27420-L27423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27420-L27423)

```diff
-           var zU = Ui(2570),
-             YU = Ui(2542),
-             dU = Ui(1970);
-           const sU = `${Gi.d.CRAZY_GAMES}:login:cg_page`;
+           var WB = Bt(2523),
+             fB = Bt(2490),
+             KB = Bt(1938);
+           const ZB = `${Yt.c.CRAZY_GAMES}:login:cg_page`;
```

#### 1658. `bundles/bloxd.io/main.js` (Changed code · before: `L27443-L27444` → after: `L27464-L27465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27464-L27465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27464-L27465) · [Before (L27443-L27444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27443-L27444)

```diff
-               isOnHomepage: IU.f,
-               whenOnHomepage: IU.g,
+               isOnHomepage: YB.d,
+               whenOnHomepage: YB.h,
```

#### 1659. `bundles/bloxd.io/main.js` (Changed code · before: `L27460` → after: `L27481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27481) · [Before (L27460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27460)

```diff
-             await Promise.race([ui, (0, Tu.e)("recaptcha_at_join_v1", {
+             await Promise.race([rt, (0, wr.b)("recaptcha_at_join_v1", {
```

#### 1660. `bundles/bloxd.io/main.js` (Changed code · before: `L27462` → after: `L27483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27483) · [Before (L27462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27462)

```diff
-             }).then((ii => ii ? null !== Ui && void 0 !== Ui ? Ui : void 0 : ui))])
+             }).then((tt => tt ? null !== Bt && void 0 !== Bt ? Bt : void 0 : rt))])
```

#### 1661. `bundles/bloxd.io/main.js` (Changed code · before: `L27465` → after: `L27486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27486) · [Before (L27465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27465)

```diff
-             return ni.d.getRecaptchaToken().catch((ii => (console.error("Failed to get token via method B:", ii), null)))
+             return mt.b.getRecaptchaToken().catch((tt => (console.error("Failed to get token via method B:", tt), null)))
```

#### 1662. `bundles/bloxd.io/main.js` (Changed code · before: `L27469` → after: `L27490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27490) · [Before (L27469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27469)

```diff
-             if ((0, uu.k)("pending"), await Du.appBridge.ready, AU && ii.usesAppCheck() && await (TU ??= new Promise((ii => {
+             if ((0, tr.m)("pending"), await nr.appBridge.ready, zB && tt.usesAppCheck() && await (wB ??= new Promise((tt => {
```

#### 1663. `bundles/bloxd.io/main.js` (Changed code · before: `L27474` → after: `L27495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27495) · [Before (L27474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27474)

```diff
-               })), TU), ii.usesAppCheck()) return (0, uu.k)("appCheck"), Vu(ei, Ui);
+               })), wB), tt.usesAppCheck()) return (0, tr.m)("appCheck"), yr(kt, Bt);
```

#### 1664. `bundles/bloxd.io/main.js` (Changed code · before: `L27483` → after: `L27504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27504) · [Before (L27483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27483)

```diff
-             Wi && (0, Vi.c)() || ni.d.preload();
+             Nt && (0, yt.c)() || mt.b.preload();
```

#### 1665. `bundles/bloxd.io/main.js` (Changed code · before: `L27486` → after: `L27507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27507) · [Before (L27486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27486)

```diff
-               (0, uu.k)("a");
+               (0, tr.m)("a");
```

#### 1666. `bundles/bloxd.io/main.js` (Changed code · before: `L27498-L27504` → after: `L27519-L27525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27519-L27525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27519-L27525) · [Before (L27498-L27504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27498-L27504)

```diff
-                 ei = (0, Ei.u)(),
-                 Wi = () => fi.h.whenTurnstileLoaded().then((() => ei ? fi.h.getTurnstileToken(ii.whamm, ui, void 0, Ni.e) : fi.h.getTurnstileToken(ii.whamm, ui)));
-               Ri.x.a = await (null !== Ui && void 0 !== Ui ? Ui : Wi()).catch((Ui => {
-                 if (ni.d.preload(), !(0, Ni.h)(Ui)) throw Ui;
-                 if ((0, Ei.l)(), ei) throw Ui;
-                 return console.error("Turnstile errored, checking with a new widget:", Ui), li = !0, fi.h.getTurnstileToken(ii.whamm, ui, void 0, Ni.e)
-               })).catch((ii => (console.error("Failed to get token via method A:", ii), (0, fi.e)(ii) || (0, Ei.m)(), null)))
+                 kt = (0, pt.w)(),
+                 Nt = () => st.k.whenTurnstileLoaded().then((() => kt ? st.k.getTurnstileToken(tt.whamm, rt, void 0, Ct.b) : st.k.getTurnstileToken(tt.whamm, rt)));
+               St.x.a = await (null !== Bt && void 0 !== Bt ? Bt : Nt()).catch((Bt => {
+                 if (mt.b.preload(), !(0, Ct.h)(Bt)) throw Bt;
+                 if ((0, pt.n)(), kt) throw Bt;
+                 return console.error("Turnstile errored, checking with a new widget:", Bt), Lt = !0, st.k.getTurnstileToken(tt.whamm, rt, void 0, Ct.b)
+               })).catch((tt => (console.error("Failed to get token via method A:", tt), (0, st.d)(tt) || (0, pt.r)(), null)))
```

#### 1667. `bundles/bloxd.io/main.js` (Changed code · before: `L27507` → after: `L27528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27528) · [Before (L27507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27507)

```diff
-             null !== Ri.x.a ? Ri.x.w = null !== (Gi = null === (Ii = (0, yi.c)()) || void 0 === Ii ? void 0 : Ii.id) && void 0 !== Gi ? Gi : null : ((0, uu.k)(Wi ? "a_b" : "b"), await qU(ii), Ri.x.b = await hU());
+             null !== St.x.a ? St.x.w = null !== (Yt = null === (Dt = (0, Vt.c)()) || void 0 === Dt ? void 0 : Dt.id) && void 0 !== Yt ? Yt : null : ((0, tr.m)(Nt ? "a_b" : "b"), await hB(tt), St.x.b = await OB());
```

#### 1668. `bundles/bloxd.io/main.js` (Changed code · before: `L27509-L27511` → after: `L27530-L27532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27530-L27532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27530-L27532) · [Before (L27509-L27511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27509-L27511)

```diff
-               Si = null !== Ri.x.a ? li ? "a_retry_a" : "a" : Wi ? vi : "b";
-             for (const mi in Ri.x)(0, xi.C)(Ri.x[mi]) && delete Ri.x[mi];
-             if (0 === Object.keys(Ri.x).length) throw new Eu.c("No anti-bot token, as both methods failed");
+               xt = null !== St.x.a ? Lt ? "a_retry_a" : "a" : Nt ? dt : "b";
+             for (const gt in St.x)(0, qt.D)(St.x[gt]) && delete St.x[gt];
+             if (0 === Object.keys(St.x).length) throw new pr.d("No anti-bot token, as both methods failed");
```

#### 1669. `bundles/bloxd.io/main.js` (Changed code · before: `L27516-L27517` → after: `L27537-L27538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27537-L27538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27537-L27538) · [Before (L27516-L27517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27516-L27517)

```diff
-               if ((0, xi.C)(Ri.x.w) || !(Di instanceof mi.d) || 400 !== Di.httpCode) throw Di;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", Di), (0, uu.k)("a_b"), await qU(ii);
+               if ((0, qt.D)(St.x.w) || !(Ut instanceof gt.c) || 400 !== Ut.httpCode) throw Ut;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", Ut), (0, tr.m)("a_b"), await hB(tt);
```

#### 1670. `bundles/bloxd.io/main.js` (Changed code · before: `L27519` → after: `L27540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27540) · [Before (L27519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27519)

```diff
-               if (null === ui) throw new Eu.c("No anti-bot token, as the index refused the Turnstile widget and method B failed");
+               if (null === rt) throw new pr.d("No anti-bot token, as the index refused the Turnstile widget and method B failed");
```

#### 1671. `bundles/bloxd.io/main.js` (Changed code · before: `L27522` → after: `L27543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27543) · [Before (L27522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27522)

```diff
-               }, ei), (0, du.n)(vi), Pi
+               }, kt), (0, Kr.q)(dt), nt
```

#### 1672. `bundles/bloxd.io/main.js` (Changed code · before: `L27524` → after: `L27545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27545) · [Before (L27524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27524)

```diff
-             return (0, du.n)(Si), Pi
+             return (0, Kr.q)(xt), nt
```

#### 1673. `bundles/bloxd.io/main.js` (Changed code · before: `L27553` → after: `L27574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27574) · [Before (L27553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27553)

```diff
-               return this.prom.then((ii => (this.isStored && (0, du.n)("cached"), ii.trafficCode)))
+               return this.prom.then((tt => (this.isStored && (0, Kr.q)("cached"), tt.trafficCode)))
```

#### 1674. `bundles/bloxd.io/main.js` (Changed code · before: `L27572` → after: `L27593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27593) · [Before (L27572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27572)

```diff
-                 const Ui = JSON.parse(null !== (ui = ji.i.getItem(this.storageKey)) && void 0 !== ui ? ui : "{}");
+                 const Bt = JSON.parse(null !== (rt = bt.i.getItem(this.storageKey)) && void 0 !== rt ? rt : "{}");
```

#### 1675. `bundles/bloxd.io/main.js` (Changed code · before: `L27583` → after: `L27604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27604) · [Before (L27583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27583)

```diff
-               this.hadFreshCodeAtBoot = !(0, Ei.g)(ii, Date.now()), this.hadAccountCodeAtBoot = (0, Ei.d)(ii), Xu.c || (0, Ei.j)() && (this.hadFreshCodeAtBoot || (0, Hi.h)()) || ni.d.preload()
+               this.hadFreshCodeAtBoot = !(0, pt.f)(tt, Date.now()), this.hadAccountCodeAtBoot = (0, pt.b)(tt), Mr.e || (0, pt.j)() && (this.hadFreshCodeAtBoot || (0, Ft.i)()) || mt.b.preload()
```

#### 1676. `bundles/bloxd.io/main.js` (Changed code · before: `L27588` → after: `L27609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27609) · [Before (L27588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27588)

```diff
-               let Ri = null !== (Ui = this.cache[ei]) && void 0 !== Ui ? Ui : null;
+               let St = null !== (Bt = this.cache[kt]) && void 0 !== Bt ? Bt : null;
```

#### 1677. `bundles/bloxd.io/main.js` (Changed code · before: `L27627` → after: `L27648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27648) · [Before (L27627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27627)

```diff
-               return null === ii.whamm ? null : (0, Ei.q)(ii.whamm, ii.type)
+               return null === tt.whamm ? null : (0, pt.s)(tt.whamm, tt.type)
```

#### 1678. `bundles/bloxd.io/main.js` (Changed code · before: `L27640` → after: `L27661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27661) · [Before (L27640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27640)

```diff
-               null !== (null !== (ui = this.cache[Ui]) && void 0 !== ui ? ui : null) && (delete this.cache[Ui], this.onCacheUpdated())
+               null !== (null !== (rt = this.cache[Bt]) && void 0 !== rt ? rt : null) && (delete this.cache[Bt], this.onCacheUpdated())
```

#### 1679. `bundles/bloxd.io/main.js` (Changed code · before: `L27647` → after: `L27668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27668) · [Before (L27647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27647)

```diff
-             return null !== (ii = null === (ui = jU) || void 0 === ui ? void 0 : ui[1]) && void 0 !== ii ? ii : null
+             return null !== (tt = null === (rt = bB) || void 0 === rt ? void 0 : rt[1]) && void 0 !== tt ? tt : null
```

#### 1680. `bundles/bloxd.io/main.js` (Changed code · before: `L27655` → after: `L27676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27676) · [Before (L27655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27655)

```diff
-               ei = [ui[0], ui[1], ui[2], ii ? Ui : null, Ui];
+               kt = [rt[0], rt[1], rt[2], tt ? Bt : null, Bt];
```

#### 1681. `bundles/bloxd.io/main.js` (Changed code · before: `L27660` → after: `L27681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27681) · [Before (L27660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27660)

```diff
-           }), 6e4), Yi.h.subscribe("leaveGame", (() => {
+           }), 6e4), Kt.g.subscribe("leaveGame", (() => {
```

#### 1682. `bundles/bloxd.io/main.js` (Changed code · before: `L27670` → after: `L27691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27691) · [Before (L27670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27670)

```diff
-                 }, this._newPlayerDeal = di, this._gifting = Oi, this.whamm = null !== li && void 0 !== li ? li : function(ii) {
+                 }, this._newPlayerDeal = Zt, this._gifting = Qt, this.whamm = null !== Lt && void 0 !== Lt ? Lt : function(tt) {
```

#### 1683. `bundles/bloxd.io/main.js` (Changed code · before: `L27711` → after: `L27732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27732) · [Before (L27711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27711)

```diff
-               Date.now() - (null !== ei && void 0 !== ei ? ei : Ri) >= 3e5 || Wi()(mi, this.recentlyPlayedGames) ? ji.i.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = mi
+               Date.now() - (null !== kt && void 0 !== kt ? kt : St) >= 3e5 || Nt()(gt, this.recentlyPlayedGames) ? bt.i.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = gt
```

#### 1684. `bundles/bloxd.io/main.js` (Changed code · before: `L27715` → after: `L27736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27736) · [Before (L27715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27715)

```diff
-                 ii === this && Yi.h.dS("userContextUpdated", ii)
+                 tt === this && Kt.g.Fx("userContextUpdated", tt)
```

#### 1685. `bundles/bloxd.io/main.js` (Changed code · before: `L27724` → after: `L27745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27745) · [Before (L27724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27724)

```diff
-               return this.isLoggedIn() && (0, fu.e)(ii), ii
+               return this.isLoggedIn() && (0, ar.b)(tt), tt
```

#### 1686. `bundles/bloxd.io/main.js` (Changed code · before: `L27727` → after: `L27748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27748) · [Before (L27727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27727)

```diff
-               return Xu.c && this.appTrafficCodeOn && Du.appBridge.supports("appCheck")
+               return Mr.e && this.appTrafficCodeOn && nr.appBridge.supports("appCheck")
```

#### 1687. `bundles/bloxd.io/main.js` (Changed code · before: `L27749` → after: `L27770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27770) · [Before (L27749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27749)

```diff
-               return this.availableUserContextTypes.some((ui => ui !== Gi.d.ANONYMOUS && ui !== ii))
+               return this.availableUserContextTypes.some((rt => rt !== Yt.c.ANONYMOUS && rt !== tt))
```

#### 1688. `bundles/bloxd.io/main.js` (Changed code · before: `L27752` → after: `L27773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27773) · [Before (L27752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27752)

```diff
-               return null === this.type || this.type === Gi.d.ANONYMOUS ? null : this.whamm
+               return null === this.type || this.type === Yt.c.ANONYMOUS ? null : this.whamm
```

#### 1689. `bundles/bloxd.io/main.js` (Changed code · before: `L27801` → after: `L27822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27822) · [Before (L27801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27801)

```diff
-               return (0, Qi.s)(this.ranks, this.getPlayerName(), vi.d)
+               return (0, Wt.p)(this.ranks, this.getPlayerName(), dt.c)
```

#### 1690. `bundles/bloxd.io/main.js` (Changed code · before: `L27813` → after: `L27834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27834) · [Before (L27813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27813)

```diff
-               return fi.h.showWidgetPopupWhile(ii), (0, du.l)(ii),
+               return st.k.showWidgetPopupWhile(tt), (0, Kr.n)(tt),
```

#### 1691. `bundles/bloxd.io/main.js` (Changed code · before: `L27819` → after: `L27840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27840) · [Before (L27819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27819)

```diff
-                     bu(`${cu.dc}:${(0,uu.K)()}`, performance.now() - ui)
+                     or(`${Tr.Zb}:${(0,tr.O)()}`, performance.now() - rt)
```

#### 1692. `bundles/bloxd.io/main.js` (Changed code · before: `L27826` → after: `L27847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27847) · [Before (L27826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27826)

```diff
-                 (0, Wu.g)(ii) && kU.getTrafficCode(this, "refetch").catch((() => {}))
+                 (0, Sr.f)(tt) && cB.getTrafficCode(this, "refetch").catch((() => {}))
```

#### 1693. `bundles/bloxd.io/main.js` (Changed code · before: `L27850` → after: `L27871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27871) · [Before (L27850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27850)

```diff
-           }, null, [], !1, null, [], null, null, [], 0, Si.f, !1, !1, null, !1);
+           }, null, [], !1, null, [], null, null, [], 0, xt.i, !1, !1, null, !1);
```

#### 1694. `bundles/bloxd.io/main.js` (Changed code · before: `L27863` → after: `L27884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27884) · [Before (L27863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27863)

```diff
-               console.error("Failed to sign out of Firebase:", ii), (0, Ku.rY)(new Error("Failed to sign out of Firebase"), {
+               console.error("Failed to sign out of Firebase:", tt), (0, Vr.sK)(new Error("Failed to sign out of Firebase"), {
```

#### 1695. `bundles/bloxd.io/main.js` (Changed code · before: `L27869-L27870` → after: `L27890-L27891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27890-L27891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27890-L27891) · [Before (L27869-L27870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27869-L27870)

```diff
-               [Gi.d.GOOGLE]: () => {
-                 KU(Gi.d.GOOGLE)
+               [Yt.c.GOOGLE]: () => {
+                 VB(Yt.c.GOOGLE)
```

#### 1696. `bundles/bloxd.io/main.js` (Changed code · before: `L27872` → after: `L27893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27893) · [Before (L27872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27872)

```diff
-               [Gi.d.DISCORD]: () => {
+               [Yt.c.DISCORD]: () => {
```

#### 1697. `bundles/bloxd.io/main.js` (Changed code · before: `L27877-L27879` → after: `L27898-L27900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27898-L27900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27898-L27900) · [Before (L27877-L27879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27877-L27879)

```diff
-               [Gi.d.CRAZY_GAMES]: () => {},
-               [Gi.d.APPLE]: () => {
-                 KU(Gi.d.APPLE)
+               [Yt.c.CRAZY_GAMES]: () => {},
+               [Yt.c.APPLE]: () => {
+                 VB(Yt.c.APPLE)
```

#### 1698. `bundles/bloxd.io/main.js` (Changed code · before: `L27881-L27882` → after: `L27902-L27903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27902-L27903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27902-L27903) · [Before (L27881-L27882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27881-L27882)

```diff
-               [Gi.d.MICROSOFT]: () => {
-                 KU(Gi.d.MICROSOFT)
+               [Yt.c.MICROSOFT]: () => {
+                 VB(Yt.c.MICROSOFT)
```

#### 1699. `bundles/bloxd.io/main.js` (Changed code · before: `L27884-L27886` → after: `L27905-L27907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27905-L27907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27905-L27907) · [Before (L27884-L27886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27884-L27886)

```diff
-               [Gi.d.MSN]: () => {},
-               [Gi.d.PLAY_GAMES]: () => {
-                 aU().signOut(Gi.d.PLAY_GAMES)
+               [Yt.c.MSN]: () => {},
+               [Yt.c.PLAY_GAMES]: () => {
+                 qB().signOut(Yt.c.PLAY_GAMES)
```

#### 1700. `bundles/bloxd.io/main.js` (Changed code · before: `L27888-L27889` → after: `L27909-L27910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27909-L27910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27909-L27910) · [Before (L27888-L27889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27888-L27889)

```diff
-               [Gi.d.GAME_CENTER]: () => {
-                 aU().signOut(Gi.d.GAME_CENTER)
+               [Yt.c.GAME_CENTER]: () => {
+                 qB().signOut(Yt.c.GAME_CENTER)
```

#### 1701. `bundles/bloxd.io/main.js` (Changed code · before: `L27893-L27897` → after: `L27914-L27918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27914-L27918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27914-L27918) · [Before (L27893-L27897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27893-L27897)

```diff
-               [Gi.d.GOOGLE]: "/index/google/login",
-               [Gi.d.APPLE]: "/index/apple/login",
-               [Gi.d.MICROSOFT]: "/index/microsoft/login",
-               [Gi.d.GAME_CENTER]: "/index/game-center/login",
-               [Gi.d.PLAY_GAMES]: "/index/play-games/login"
+               [Yt.c.GOOGLE]: "/index/google/login",
+               [Yt.c.APPLE]: "/index/apple/login",
+               [Yt.c.MICROSOFT]: "/index/microsoft/login",
+               [Yt.c.GAME_CENTER]: "/index/game-center/login",
+               [Yt.c.PLAY_GAMES]: "/index/play-games/login"
```

#### 1702. `bundles/bloxd.io/main.js` (Changed code · before: `L27912-L27913` → after: `L27933-L27934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27933-L27934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27933-L27934) · [Before (L27912-L27913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27912-L27913)

```diff
-                   const Ui = null !== (ii = this.userContexts.get(this.currentUserContextType)) && void 0 !== ii ? ii : EU;
-                   kU.markPagePlayer(Ui), Ui.prefetchDeferredTrafficCode(), (0, Fu.setClientAnalyticsUserContext)(null !== (ui = this.userContexts.get(this.currentUserContextType)) && void 0 !== ui ? ui : null), Yi.h.dS("userContextUpdated", Ui), this.isCurrentUserContextUpdating  … [truncated]
+                   const Bt = null !== (tt = this.userContexts.get(this.currentUserContextType)) && void 0 !== tt ? tt : pB;
+                   cB.markPagePlayer(Bt), Bt.prefetchDeferredTrafficCode(), (0, Jr.setClientAnalyticsUserContext)(null !== (rt = this.userContexts.get(this.currentUserContextType)) && void 0 !== rt ? rt : null), Kt.g.Fx("userContextUpdated", Bt), this.isCurrentUserContextUpdating  … [truncated]
```

#### 1703. `bundles/bloxd.io/main.js` (Changed code · before: `L27923` → after: `L27944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27944) · [Before (L27923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27923)

```diff
-                   return null !== (ii = this.userContexts.get(this.currentUserContextType)) && void 0 !== ii ? ii : null
+                   return null !== (tt = this.userContexts.get(this.currentUserContextType)) && void 0 !== tt ? tt : null
```

#### 1704. `bundles/bloxd.io/main.js` (Changed code · before: `L27925` → after: `L27946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27946) · [Before (L27925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27925)

```diff
-                 loadGuest: () => this.getOrCreateUserContext(Gi.d.ANONYMOUS, tU.LOGIN),
+                 loadGuest: () => this.getOrCreateUserContext(Yt.c.ANONYMOUS, QB.LOGIN),
```

#### 1705. `bundles/bloxd.io/main.js` (Changed code · before: `L27930` → after: `L27951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27951) · [Before (L27930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27930)

```diff
-                   const ei = await this.getOrCreateUserContext(Gi.d.ANONYMOUS, tU.LOGIN);
+                   const kt = await this.getOrCreateUserContext(Yt.c.ANONYMOUS, QB.LOGIN);
```

#### 1706. `bundles/bloxd.io/main.js` (Changed code · before: `L27958` → after: `L27979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27979) · [Before (L27958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27958)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, Yi.h.dS("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, Kt.g.Fx("userContextIsUpdating"))
```

#### 1707. `bundles/bloxd.io/main.js` (Changed code · before: `L27977` → after: `L27998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L27998) · [Before (L27977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27977)

```diff
-               return await this.synchronize((async () => this.currentUserContextType !== Gi.d.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
+               return await this.synchronize((async () => this.currentUserContextType !== Yt.c.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
```

#### 1708. `bundles/bloxd.io/main.js` (Changed code · before: `L27983` → after: `L28004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28004) · [Before (L27983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27983)

```diff
-                 throw console.error(`Failed to set current user context to ${ii}:`, ui.message), Ui !== tU.LINK && Ai.c.reloadIfScheduled(), this.currentUserContextType === ii ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), ui
+                 throw console.error(`Failed to set current user context to ${tt}:`, rt.message), Bt !== QB.LINK && lt.h.reloadIfScheduled(), this.currentUserContextType === tt ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), rt
```

#### 1709. `bundles/bloxd.io/main.js` (Changed code · before: `L27993` → after: `L28014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28014) · [Before (L27993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L27993)

```diff
-                 null === this.tryGetUserContext(Gi.d.ANONYMOUS) && await this.createUserContext(Gi.d.ANONYMOUS, tU.LOGIN, !1, !1, !0)
+                 null === this.tryGetUserContext(Yt.c.ANONYMOUS) && await this.createUserContext(Yt.c.ANONYMOUS, QB.LOGIN, !1, !1, !0)
```

#### 1710. `bundles/bloxd.io/main.js` (Changed code · before: `L28002-L28003` → after: `L28023-L28024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28023-L28024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28023-L28024) · [Before (L28002-L28003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28002-L28003)

```diff
-                 if (ei && this.onCurrentUserContextIsUpdating(), ui || (0, Ji.b)() !== ii || await (0, Bi.q)(), !ei) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (Ri = this.userContexts.get(Gi.d.ANONYMO … [truncated]
-                 await this.setCurrentUserContextNow(Gi.d.ANONYMOUS, !0, tU.LOGIN, !1), this.userContexts.get(Gi.d.ANONYMOUS).hasLogin() && (await (0, Bi.q)(), await this.setCurrentUserContextNow(Gi.d.ANONYMOUS, !0, tU.LOGIN, !1))
+                 if (kt && this.onCurrentUserContextIsUpdating(), rt || (0, Ht.b)() !== tt || await (0, It.o)(), !kt) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (St = this.userContexts.get(Yt.c.ANONYMO … [truncated]
+                 await this.setCurrentUserContextNow(Yt.c.ANONYMOUS, !0, QB.LOGIN, !1), this.userContexts.get(Yt.c.ANONYMOUS).hasLogin() && (await (0, It.o)(), await this.setCurrentUserContextNow(Yt.c.ANONYMOUS, !0, QB.LOGIN, !1))
```

#### 1711. `bundles/bloxd.io/main.js` (Changed code · before: `L28007` → after: `L28028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28028) · [Before (L28007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28007)

```diff
-               const ii = this.userContexts.get(Gi.d.ANONYMOUS);
+               const tt = this.userContexts.get(Yt.c.ANONYMOUS);
```

#### 1712. `bundles/bloxd.io/main.js` (Changed code · before: `L28012` → after: `L28033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28033) · [Before (L28012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28012)

```diff
-               return null !== (ii = null === (ui = this.userContexts.get(this.currentUserContextType)) || void 0 === ui ? void 0 : ui.whamm) && void 0 !== ii ? ii : null
+               return null !== (tt = null === (rt = this.userContexts.get(this.currentUserContextType)) || void 0 === rt ? void 0 : rt.whamm) && void 0 !== tt ? tt : null
```

#### 1713. `bundles/bloxd.io/main.js` (Changed code · before: `L28018` → after: `L28039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28039) · [Before (L28018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28018)

```diff
-               null !== ui && (0, Ii.b)(ui) && await aU().refresh.refreshIfDue(ui, this.userContexts.get(ui));
+               null !== rt && (0, Dt.d)(rt) && await qB().refresh.refreshIfDue(rt, this.userContexts.get(rt));
```

#### 1714. `bundles/bloxd.io/main.js` (Changed code · before: `L28021` → after: `L28042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28042) · [Before (L28021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28021)

```diff
-                 if ((0, Ii.b)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, Dt.d)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1715. `bundles/bloxd.io/main.js` (Changed code · before: `L28027` → after: `L28048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28048) · [Before (L28027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28027)

```diff
-                   throw console.error("Failed to get current user context:", ii.message), Ai.c.reloadIfScheduled(), this.updateCurrentUserContext(null), ii
+                   throw console.error("Failed to get current user context:", tt.message), lt.h.reloadIfScheduled(), this.updateCurrentUserContext(null), tt
```

#### 1716. `bundles/bloxd.io/main.js` (Changed code · before: `L28048` → after: `L28069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28069) · [Before (L28048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28048)

```diff
-               return null !== (ii = this.peekCurrentUserContext()) && void 0 !== ii ? ii : Ui
+               return null !== (tt = this.peekCurrentUserContext()) && void 0 !== tt ? tt : Bt
```

#### 1717. `bundles/bloxd.io/main.js` (Changed code · before: `L28055` → after: `L28076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28076) · [Before (L28055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28055)

```diff
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (ii = this.userContexts.get(this.currentUserContextType)) && void 0 !== ii ? ii : null
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (tt = this.userContexts.get(this.currentUserContextType)) && void 0 !== tt ? tt : null
```

#### 1718. `bundles/bloxd.io/main.js` (Changed code · before: `L28067` → after: `L28088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28088) · [Before (L28067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28067)

```diff
-               return null !== (Ui = this.tryGetUserContext(ii)) && void 0 !== Ui ? Ui : await this.createUserContext(ii, ui, ei)
+               return null !== (Bt = this.tryGetUserContext(tt)) && void 0 !== Bt ? Bt : await this.createUserContext(tt, rt, kt)
```

#### 1719. `bundles/bloxd.io/main.js` (Changed code · before: `L28071` → after: `L28092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28092) · [Before (L28071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28071)

```diff
-               return ui && !((0, Ii.b)(ii) ? ui.isPastHardExpiry() : ui.hasExpired()) ? ui : null
+               return rt && !((0, Dt.d)(tt) ? rt.isPastHardExpiry() : rt.hasExpired()) ? rt : null
```

#### 1720. `bundles/bloxd.io/main.js` (Changed code · before: `L28077-L28078` → after: `L28098-L28099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28098-L28099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28098-L28099) · [Before (L28077-L28078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28077-L28078)

```diff
-               if (ui === tU.LINK && ii === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${ii}`);
-               if ((0, Ii.b)(ii)) throw new Error(`${ii} logs in only through GameAccountLogin`);
+               if (rt === QB.LINK && tt === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${tt}`);
+               if ((0, Dt.d)(tt)) throw new Error(`${tt} logs in only through GameAccountLogin`);
```

#### 1721. `bundles/bloxd.io/main.js` (Changed code · before: `L28082` → after: `L28103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28103) · [Before (L28082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28082)

```diff
-                       return this.getOrCreateUserContext(Gi.d.ANONYMOUS, ui);
+                       return this.getOrCreateUserContext(Yt.c.ANONYMOUS, rt);
```

#### 1722. `bundles/bloxd.io/main.js` (Changed code · before: `L28087` → after: `L28108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28108) · [Before (L28087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28087)

```diff
-                 mi = ii === Gi.d.CRAZY_GAMES;
+                 gt = tt === Yt.c.CRAZY_GAMES;
```

#### 1723. `bundles/bloxd.io/main.js` (Changed code · before: `L28090` → after: `L28111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28111) · [Before (L28090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28090)

```diff
-                   case Gi.d.ANONYMOUS:
+                   case Yt.c.ANONYMOUS:
```

#### 1724. `bundles/bloxd.io/main.js` (Changed code · before: `L28095-L28097` → after: `L28116-L28118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28116-L28118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28116-L28118) · [Before (L28095-L28097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28095-L28097)

```diff
-                   case Gi.d.GOOGLE:
-                   case Gi.d.APPLE:
-                   case Gi.d.MICROSOFT: {
+                   case Yt.c.GOOGLE:
+                   case Yt.c.APPLE:
+                   case Yt.c.MICROSOFT: {
```

#### 1725. `bundles/bloxd.io/main.js` (Changed code · before: `L28118` → after: `L28139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28139) · [Before (L28118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28118)

```diff
-                           return ei ? "auth/popup-closed-by-user" === Ui.code || "auth/cancelled-popup-request" === Ui.code ? (mi = !1, Ri = Ui.code, li = "sign_in_closed") : (Ri = (0, Nu.m)(Ui.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === Ui.code ? li … [truncated]
+                           return kt ? "auth/popup-closed-by-user" === Bt.code || "auth/cancelled-popup-request" === Bt.code ? (gt = !1, St = Bt.code, Lt = "sign_in_closed") : (St = (0, sr.m)(Bt.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === Bt.code ? Lt … [truncated]
```

#### 1726. `bundles/bloxd.io/main.js` (Changed code · before: `L28133` → after: `L28154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28154) · [Before (L28133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28133)

```diff
-                     return await le(ii, new YU.d(li), mi, ui)
+                     return await gk(tt, new fB.c(Lt), gt, rt)
```

#### 1727. `bundles/bloxd.io/main.js` (Changed code · before: `L28135` → after: `L28156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28156) · [Before (L28135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28135)

```diff
-                   case Gi.d.DISCORD: {
+                   case Yt.c.DISCORD: {
```

#### 1728. `bundles/bloxd.io/main.js` (Changed code · before: `L28154` → after: `L28175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28175) · [Before (L28154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28154)

```diff
-                           if ((0, Bu.c)(ii)) throw new Ue(Gi.d.DISCORD, Gi.h, {
+                           if ((0, vr.e)(tt)) throw new rk(Yt.c.DISCORD, Yt.d, {
```

#### 1729. `bundles/bloxd.io/main.js` (Changed code · before: `L28171-L28172` → after: `L28192-L28193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28192-L28193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28192-L28193) · [Before (L28171-L28172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28171-L28172)

```diff
-                           ui = (0, Bu.c)(mi);
-                         throw new Ue(Gi.d.DISCORD, ui ? Gi.h : null !== (Wi = null === mi || void 0 === mi ? void 0 : mi.error) && void 0 !== Wi ? Wi : null === mi || void 0 === mi ? void 0 : mi.message, {
+                           rt = (0, vr.e)(gt);
+                         throw new rk(Yt.c.DISCORD, rt ? Yt.d : null !== (Nt = null === gt || void 0 === gt ? void 0 : gt.error) && void 0 !== Nt ? Nt : null === gt || void 0 === gt ? void 0 : gt.message, {
```

#### 1730. `bundles/bloxd.io/main.js` (Changed code · before: `L28185` → after: `L28206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28206) · [Before (L28185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28185)

```diff
-                   case Gi.d.CRAZY_GAMES: {
+                   case Yt.c.CRAZY_GAMES: {
```

#### 1731. `bundles/bloxd.io/main.js` (Changed code · before: `L28189` → after: `L28210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28210) · [Before (L28189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28189)

```diff
-                     if (null === Ui) throw (0, Cu.n)(null !== (mi = Ki.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== mi ? mi : "unknown", !ii);
+                     if (null === Bt) throw (0, Rr.n)(null !== (gt = Tt.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== gt ? gt : "unknown", !tt);
```

#### 1732. `bundles/bloxd.io/main.js` (Changed code · before: `L28193-L28194` → after: `L28214-L28215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28214-L28215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28214-L28215) · [Before (L28193-L28194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28193-L28194)

```diff
-                       if (!ii) throw new Ue(Gi.d.CRAZY_GAMES, "No CrazyGames token");
-                       return await Se(Gi.d.CRAZY_GAMES, "/index/crazy-games/context", {
+                       if (!tt) throw new rk(Yt.c.CRAZY_GAMES, "No CrazyGames token");
+                       return await dk(Yt.c.CRAZY_GAMES, "/index/crazy-games/context", {
```

#### 1733. `bundles/bloxd.io/main.js` (Changed code · before: `L28197` → after: `L28218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28218) · [Before (L28197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28197)

```diff
-                     }(Ri, li), vi = Ii.includes(Gi.d.ANONYMOUS), Si = li.availableUserContextTypes.includes(Gi.d.CRAZY_GAMES), Pi = ei ? null === (0, Bi.e)() : await Bi.h;
+                     }(St, Lt), dt = Dt.includes(Yt.c.ANONYMOUS), xt = Lt.availableUserContextTypes.includes(Yt.c.CRAZY_GAMES), nt = kt ? null === (0, It.e)() : await It.j;
```

#### 1734. `bundles/bloxd.io/main.js` (Changed code · before: `L28199` → after: `L28220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28220) · [Before (L28199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28199)

```diff
-                     if (Pi ? (console.log("CrazyGames user type: first time"), Di = !0) : vi || Si ? (console.log("CrazyGames user type: automatic tie required"), Di = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), Di = await Ui.doesUserWant … [truncated]
+                     if (nt ? (console.log("CrazyGames user type: first time"), Ut = !0) : dt || xt ? (console.log("CrazyGames user type: automatic tie required"), Ut = !0) : (console.log("CrazyGames user type: account not yet tied and requires prompt"), Ut = await Bt.doesUserWant … [truncated]
```

#### 1735. `bundles/bloxd.io/main.js` (Changed code · before: `L28204-L28205` → after: `L28225-L28226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28225-L28226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28225-L28226) · [Before (L28204-L28205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28204-L28205)

```diff
-                       if (!ii) throw new Ue(Gi.d.CRAZY_GAMES, "No CrazyGames token");
-                       return await Pe(Gi.d.CRAZY_GAMES, "/index/crazy-games/login", {
+                       if (!tt) throw new rk(Yt.c.CRAZY_GAMES, "No CrazyGames token");
+                       return await xk(Yt.c.CRAZY_GAMES, "/index/crazy-games/login", {
```

#### 1736. `bundles/bloxd.io/main.js` (Changed code · before: `L28212` → after: `L28233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28233) · [Before (L28212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28212)

```diff
-                   case Gi.d.MSN: {
+                   case Yt.c.MSN: {
```

#### 1737. `bundles/bloxd.io/main.js` (Changed code · before: `L28216-L28217` → after: `L28237-L28238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28237-L28238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28237-L28238) · [Before (L28216-L28217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28216-L28217)

```diff
-                     }, mi = (await Se(Gi.d.MSN, "/index/msn/context", Ri, ei)).includes(Gi.d.ANONYMOUS);
-                     return await Pe(Gi.d.MSN, "/index/msn/login", {
+                     }, gt = (await dk(Yt.c.MSN, "/index/msn/context", St, kt)).includes(Yt.c.ANONYMOUS);
+                     return await xk(Yt.c.MSN, "/index/msn/login", {
```

#### 1738. `bundles/bloxd.io/main.js` (Changed code · before: `L28219` → after: `L28240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28240) · [Before (L28219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28219)

```diff
-                       preferMsnName: await Bi.h && !mi,
+                       preferMsnName: await It.j && !gt,
```

#### 1739. `bundles/bloxd.io/main.js` (Changed code · before: `L28224` → after: `L28245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28245) · [Before (L28224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28224)

```diff
-                     throw new Error(`Unknown user context type: ${ii}`)
+                     throw new Error(`Unknown user context type: ${tt}`)
```

#### 1740. `bundles/bloxd.io/main.js` (Changed code · before: `L28229` → after: `L28250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28250) · [Before (L28229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28229)

```diff
-                 throw this.userContexts.delete(ii), new Error(`Failed to create ${ii} user context: ${ui.message}`, {
+                 throw this.userContexts.delete(tt), new Error(`Failed to create ${tt} user context: ${rt.message}`, {
```

#### 1741. `bundles/bloxd.io/main.js` (Changed code · before: `L28237` → after: `L28258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28258) · [Before (L28237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28237)

```diff
-             return FU ??= new QU((ii => xU.runLoginJob(ii)), Du.appBridge, Ju.c, (0, WU.b)(WU.p)), FU
+             return JB ??= new iB((tt => AB.runLoginJob(tt)), nr.appBridge, er.c, (0, SB.b)(SB.o)), JB
```

#### 1742. `bundles/bloxd.io/main.js` (Changed code · before: `L28242-L28243` → after: `L28263-L28264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28263-L28264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28263-L28264) · [Before (L28242-L28243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28242-L28243)

```diff
-             const ii = Yi.h.subscribe("userContextUpdated", (ui => {
-               null !== ui.type && (Yi.h.unsubscribe(ii), console.log(`Boot login: ${ui.type}, set ${Math.round(performance.now())} ms after page start`))
+             const tt = Kt.g.subscribe("userContextUpdated", (rt => {
+               null !== rt.type && (Kt.g.unsubscribe(tt), console.log(`Boot login: ${rt.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1743. `bundles/bloxd.io/main.js` (Changed code · before: `L28249` → after: `L28270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28270) · [Before (L28249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28249)

```diff
-               const ui = (0, Bi.f)((0, Bi.k)());
+               const rt = (0, It.g)((0, It.m)());
```

#### 1744. `bundles/bloxd.io/main.js` (Changed code · before: `L28255` → after: `L28276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28276) · [Before (L28255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28255)

```diff
-                   token: fi.h.whenTurnstileLoaded().then((() => (0, Ei.u)() ? fi.h.getTurnstileToken(ui, "boot", Ui.signal, Ni.e) : fi.h.getTurnstileToken(ui, "boot", Ui.signal))).then((ii => (ei.issuedAt = Date.now(), ii))),
+                   token: st.k.whenTurnstileLoaded().then((() => (0, pt.w)() ? st.k.getTurnstileToken(rt, "boot", Bt.signal, Ct.b) : st.k.getTurnstileToken(rt, "boot", Bt.signal))).then((tt => (kt.issuedAt = Date.now(), tt))),
```

#### 1745. `bundles/bloxd.io/main.js` (Changed code · before: `L28260-L28261` → after: `L28281-L28282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28281-L28282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28281-L28282) · [Before (L28260-L28261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28260-L28261)

```diff
-                 ei.timedOut = (0, fi.e)(ii)
-               })), (0, uu.k)("a"), Uu = ei
+                 kt.timedOut = (0, st.d)(tt)
+               })), (0, tr.m)("a"), rr = kt
```

#### 1746. `bundles/bloxd.io/main.js` (Changed code · before: `L28269-L28271` → after: `L28290-L28292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28290-L28292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28290-L28292) · [Before (L28269-L28271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28269-L28271)

```diff
-             null !== (null !== (ii = await (null === mi || void 0 === mi ? void 0 : mi.getCurrentUser(Gi.d.GOOGLE))) && void 0 !== ii ? ii : null) && Wi.push(Gi.d.GOOGLE);
-             null !== (null !== (ui = await (null === mi || void 0 === mi ? void 0 : mi.getCurrentUser(Gi.d.APPLE))) && void 0 !== ui ? ui : null) && Wi.push(Gi.d.APPLE);
-             null !== (null !== (Ui = await (null === mi || void 0 === mi ? void 0 : mi.getCurrentUser(Gi.d.MICROSOFT))) && void 0 !== Ui ? Ui : null) && Wi.push(Gi.d.MICROSOFT);
+             null !== (null !== (tt = await (null === gt || void 0 === gt ? void 0 : gt.getCurrentUser(Yt.c.GOOGLE))) && void 0 !== tt ? tt : null) && Nt.push(Yt.c.GOOGLE);
+             null !== (null !== (rt = await (null === gt || void 0 === gt ? void 0 : gt.getCurrentUser(Yt.c.APPLE))) && void 0 !== rt ? rt : null) && Nt.push(Yt.c.APPLE);
+             null !== (null !== (Bt = await (null === gt || void 0 === gt ? void 0 : gt.getCurrentUser(Yt.c.MICROSOFT))) && void 0 !== Bt ? Bt : null) && Nt.push(Yt.c.MICROSOFT);
```

#### 1747. `bundles/bloxd.io/main.js` (Changed code · before: `L28274` → after: `L28295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28295) · [Before (L28274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28274)

```diff
-             null !== (null !== (ei = await (null === li || void 0 === li ? void 0 : li.getCurrentUser().catch((ii => (console.error("Failed to get the current CrazyGames user:", ii), null))))) && void 0 !== ei ? ei : null) && Wi.push(Gi.d.CRAZY_GAMES);
+             null !== (null !== (kt = await (null === Lt || void 0 === Lt ? void 0 : Lt.getCurrentUser().catch((tt => (console.error("Failed to get the current CrazyGames user:", tt), null))))) && void 0 !== kt ? kt : null) && Nt.push(Yt.c.CRAZY_GAMES);
```

#### 1748. `bundles/bloxd.io/main.js` (Changed code · before: `L28278` → after: `L28299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28299) · [Before (L28278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28278)

```diff
-               }(Ii), Wi.push(Gi.d.DISCORD),
+               }(Dt), Nt.push(Yt.c.DISCORD),
```

#### 1749. `bundles/bloxd.io/main.js` (Changed code · before: `L28281` → after: `L28302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28302) · [Before (L28281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28281)

```diff
-                 Yi.h.subscribe("userContextUpdated", (Ui => {
+                 Kt.g.subscribe("userContextUpdated", (Bt => {
```

#### 1750. `bundles/bloxd.io/main.js` (Changed code · before: `L28283` → after: `L28304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28304) · [Before (L28283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28283)

```diff
-                     null !== ii && Yi.h.dS("discordContextUpdated", ii)
+                     null !== tt && Kt.g.Fx("discordContextUpdated", tt)
```

#### 1751. `bundles/bloxd.io/main.js` (Changed code · before: `L28290` → after: `L28311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28311) · [Before (L28290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28290)

```diff
-               (await Ki.bloxdSdkManager.discord()).hasCurrentUser() && Wi.push(Gi.d.DISCORD)
+               (await Tt.bloxdSdkManager.discord()).hasCurrentUser() && Nt.push(Yt.c.DISCORD)
```

#### 1752. `bundles/bloxd.io/main.js` (Changed code · before: `L28293` → after: `L28314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28314) · [Before (L28293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28293)

```diff
-             null !== (null !== (Ri = await (null === vi || void 0 === vi ? void 0 : vi.getSignedInUser())) && void 0 !== Ri ? Ri : null) && Wi.push(Gi.d.MSN);
+             null !== (null !== (St = await (null === dt || void 0 === dt ? void 0 : dt.getSignedInUser())) && void 0 !== St ? St : null) && Nt.push(Yt.c.MSN);
```

#### 1753. `bundles/bloxd.io/main.js` (Changed code · before: `L28300` → after: `L28321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28321) · [Before (L28300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28300)

```diff
-               console.error(`Failed to set initial user context to ${Gi}:`, Si)
+               console.error(`Failed to set initial user context to ${Yt}:`, xt)
```

#### 1754. `bundles/bloxd.io/main.js` (Changed code · before: `L28306` → after: `L28327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28327) · [Before (L28306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28306)

```diff
-           const bU = Yi.h.HZ("bloxdRequiresUpdate", (() => {
+           const oB = Kt.g.fW("bloxdRequiresUpdate", (() => {
```

#### 1755. `bundles/bloxd.io/main.js` (Changed code · before: `L28314` → after: `L28335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28335) · [Before (L28314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28314)

```diff
-               Yi.h.HZ("updateBloxd", (() => {
+               Kt.g.fW("updateBloxd", (() => {
```

#### 1756. `bundles/bloxd.io/main.js` (Changed code · before: `L28322` → after: `L28343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28343) · [Before (L28322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28322)

```diff
-               [mi.U]: bi.subsiteUsed
+               [gt.Y]: et.subsiteUsed
```

#### 1757. `bundles/bloxd.io/main.js` (Changed code · before: `L28334-L28335` → after: `L28355-L28356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28355-L28356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28355-L28356) · [Before (L28334-L28335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28334-L28335)

```diff
-                 const ui = ji.c.getItem(ii);
-                 return (0, ji.q)(ui) ? ui : mi[ii.replaceAll("_", "").replace("Secure-", "")]
+                 const rt = bt.b.getItem(tt);
+                 return (0, bt.u)(rt) ? rt : gt[tt.replaceAll("_", "").replace("Secure-", "")]
```

#### 1758. `bundles/bloxd.io/main.js` (Changed code · before: `L28346` → after: `L28367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28367) · [Before (L28346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28346)

```diff
-             vi["3PSIDMCSP"] === mi["3PSIDMCSP"] && (vi["3PSIDMCSP"] = (0, ei.d)((0, ci.f)(li.b))), (0, Bi.v)(vi["3PSIDMC"], {
+             dt["3PSIDMCSP"] === gt["3PSIDMCSP"] && (dt["3PSIDMCSP"] = (0, kt.f)((0, ut.g)(Lt.d))), (0, It.x)(dt["3PSIDMC"], {
```

#### 1759. `bundles/bloxd.io/main.js` (Changed code · before: `L28348-L28349` → after: `L28369-L28370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28369-L28370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28369-L28370) · [Before (L28348-L28349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28348-L28349)

```diff
-             }), ui || yu.c.markHomepageLoadEnd(), MU && (await wU, MU = !1), Yi.h.unsubscribe(bU);
-             const Pi = await Iu((() => Ci.post(vi["3PSIDMC"], ((ii, Ui) => (vi["3PSIDMC"] = ii, Ye(`${Fi.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === BU ? {} : {
+             }), rt || Cr.c.markHomepageLoadEnd(), lB && (await HB, lB = !1), Kt.g.unsubscribe(oB);
+             const nt = await Yr((() => Rt.post(dt["3PSIDMC"], ((tt, Bt) => (dt["3PSIDMC"] = tt, fk(`${At.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === vB ? {} : {
```

#### 1760. `bundles/bloxd.io/main.js` (Changed code · before: `L28355` → after: `L28376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28376) · [Before (L28355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28355)

```diff
-                 vi["3PSIDMC"] = (0, Bi.x)()
+                 dt["3PSIDMC"] = (0, It.y)()
```

#### 1761. `bundles/bloxd.io/main.js` (Changed code · before: `L28379` → after: `L28400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28400) · [Before (L28379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28379)

```diff
-             return vi["3PSIDMCPP"] = zi, (0, iu.c)(!0 === Hi), new HU(Gi.d.ANONYMOUS, null, Di, Zi, Xi, vi, null, Qi, ii, di, null !== Oi && void 0 !== Oi ? Oi : [], null !== ti && void 0 !== ti ? ti : null, null !== gi && void 0 !== gi ? gi : null, null !== ri && void 0 !== ri ? … [truncated]
+             return dt["3PSIDMCPP"] = ft, (0, Et.h)(!0 === Ft), new FB(Yt.c.ANONYMOUS, null, Ut, Mt, it, dt, null, Wt, tt, Zt, null !== Qt && void 0 !== Qt ? Qt : [], null !== wt && void 0 !== wt ? wt : null, null !== jt && void 0 !== jt ? jt : null, null !== Pt && void 0 !== Pt ? … [truncated]
```

#### 1762. `bundles/bloxd.io/main.js` (Changed code · before: `L28390` → after: `L28411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28411) · [Before (L28390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28390)

```diff
-           class Ue extends Cu.f {
+           class rk extends Rr.e {
```

#### 1763. `bundles/bloxd.io/main.js` (Changed code · before: `L28396` → after: `L28417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28417) · [Before (L28396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28396)

```diff
-               super(`Failed to log in with ${ii}: ${ui}`, null !== (Ui = ei.failure) && void 0 !== Ui ? Ui : "failed", ui, ei.providerCode), this.told = Ri
+               super(`Failed to log in with ${tt}: ${rt}`, null !== (Bt = kt.failure) && void 0 !== Bt ? Bt : "failed", rt, kt.providerCode), this.told = St
```

#### 1764. `bundles/bloxd.io/main.js` (Changed code · before: `L28402-L28403` → after: `L28423-L28424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28423-L28424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28423-L28424) · [Before (L28402-L28403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28402-L28403)

```diff
-             if (ei === tU.LINK && Ui.type === Gi.d.ANONYMOUS && "linkedElsewhere" === (null === (Ri = (0, wu.u)(ui)) || void 0 === Ri ? void 0 : Ri.errorCode)) throw new Ue(ii, "its login is on another account", {
-               forceSignOut: !(0, Ii.b)(ii),
+             if (kt === QB.LINK && Bt.type === Yt.c.ANONYMOUS && "linkedElsewhere" === (null === (St = (0, Hr.o)(rt)) || void 0 === St ? void 0 : St.errorCode)) throw new rk(tt, "its login is on another account", {
+               forceSignOut: !(0, Dt.d)(tt),
```

#### 1765. `bundles/bloxd.io/main.js` (Changed code · before: `L28413` → after: `L28434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28434) · [Before (L28413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28413)

```diff
-             const Ui = Gi.k[ii];
+             const Bt = Yt.h[tt];
```

#### 1766. `bundles/bloxd.io/main.js` (Changed code · before: `L28430` → after: `L28451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28451) · [Before (L28430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28430)

```diff
-             const Wi = (0, Ii.b)(ii);
+             const Nt = (0, Dt.d)(tt);
```

#### 1767. `bundles/bloxd.io/main.js` (Changed code · before: `L28432` → after: `L28453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28453) · [Before (L28432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28432)

```diff
-             const li = await Iu((() => Ye(`${Fi.clientSideServerUrls.indexUrl}${oU[ii]}`, (async () => ({
+             const Lt = await Yr((() => fk(`${At.clientSideServerUrls.indexUrl}${uB[tt]}`, (async () => ({
```

#### 1768. `bundles/bloxd.io/main.js` (Changed code · before: `L28434` → after: `L28455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28455) · [Before (L28434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28434)

```diff
-                 throw mi = new(ki().AbortError)(ii instanceof Error ? ii : String(ii)), mi
+                 throw gt = new(ct().AbortError)(tt instanceof Error ? tt : String(tt)), gt
```

#### 1769. `bundles/bloxd.io/main.js` (Changed code · before: `L28441` → after: `L28462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28462) · [Before (L28441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28441)

```diff
-                 if (ii === Gi.d.GAME_CENTER && (0, wu.q)(ui)) throw ui
+                 if (tt === Yt.c.GAME_CENTER && (0, Hr.h)(rt)) throw rt
```

#### 1770. `bundles/bloxd.io/main.js` (Changed code · before: `L28444` → after: `L28465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28465) · [Before (L28444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28444)

```diff
-               if (ii !== Gi.d.GAME_CENTER) throw cU[ii](), new Cu.b(ii)
+               if (tt !== Yt.c.GAME_CENTER) throw TB[tt](), new Rr.c(tt)
```

#### 1771. `bundles/bloxd.io/main.js` (Changed code · before: `L28447-L28449` → after: `L28468-L28470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28468-L28470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28468-L28470) · [Before (L28447-L28449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28447-L28449)

```diff
-               if (ee(ii, ui, Ui, ei), Wi || ui === (null === (Ri = mi) || void 0 === Ri ? void 0 : Ri.originalError) || ui instanceof Cu.f) throw ui;
-               return console.error(`Bad response from the server when trying to login with ${ii} Firebase:`, ui), {
-                 error: (0, wu.r)(ui, `An error occurred on ${ii} login! Please report on discord what steps you took to get this error message.`)
+               if (Bk(tt, rt, Bt, kt), Nt || rt === (null === (St = gt) || void 0 === St ? void 0 : St.originalError) || rt instanceof Rr.e) throw rt;
+               return console.error(`Bad response from the server when trying to login with ${tt} Firebase:`, rt), {
+                 error: (0, Hr.k)(rt, `An error occurred on ${tt} login! Please report on discord what steps you took to get this error message.`)
```

#### 1772. `bundles/bloxd.io/main.js` (Changed code · before: `L28452` → after: `L28473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28473) · [Before (L28452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28452)

```diff
-             if (li.error && Wi) throw new wu.h(`The index server refused the ${ii} credential: ${li.error}`);
+             if (Lt.error && Nt) throw new Hr.c(`The index server refused the ${tt} credential: ${Lt.error}`);
```

#### 1773. `bundles/bloxd.io/main.js` (Changed code · before: `L28482` → after: `L28503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28503) · [Before (L28482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28482)

```diff
-             console.log(`Successfully logged in with ${ii}:`, ui.accountId);
+             console.log(`Successfully logged in with ${tt}:`, rt.accountId);
```

#### 1774. `bundles/bloxd.io/main.js` (Changed code · before: `L28484-L28486` → after: `L28505-L28507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28505-L28507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28505-L28507) · [Before (L28484-L28486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28484-L28486)

```diff
-             return gi["3PSIDMCPP"] = Ii, (0, zU.c)(vi, !0 === Yi), new HU(ii, {
-               authProvider: Gi.k[ii]
-             }, Wi, mi, Pi, gi, vi, li, !0, Di, null !== Xi && void 0 !== Xi ? Xi : [], null !== Qi && void 0 !== Qi ? Qi : null, null !== si && void 0 !== si ? si : null, null !== Oi && void 0 !== Oi ? Oi : [], null !== ti && void 0 !== ti ? ti : 0, null !== Ti && void 0 !== Ti ? … [truncated]
+             return jt["3PSIDMCPP"] = Dt, (0, WB.b)(dt, !0 === Kt), new FB(tt, {
+               authProvider: Yt.h[tt]
+             }, Nt, gt, nt, jt, dt, Lt, !0, Ut, null !== it && void 0 !== it ? it : [], null !== Wt && void 0 !== Wt ? Wt : null, null !== Xt && void 0 !== Xt ? Xt : null, null !== Qt && void 0 !== Qt ? Qt : [], null !== wt && void 0 !== wt ? wt : 0, null !== ht && void 0 !== ht ? … [truncated]
```

#### 1775. `bundles/bloxd.io/main.js` (Changed code · before: `L28489` → after: `L28510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28510) · [Before (L28489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28489)

```diff
-             if (!ii) throw new Ue(Gi.d.DISCORD, "No Discord token");
+             if (!tt) throw new rk(Yt.c.DISCORD, "No Discord token");
```

#### 1776. `bundles/bloxd.io/main.js` (Changed code · before: `L28514` → after: `L28535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28535) · [Before (L28514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28514)

```diff
-             } = await Iu((() => Ye(`${Fi.clientSideServerUrls.indexUrl}/index/discord/login`, {
+             } = await Yr((() => fk(`${At.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1777. `bundles/bloxd.io/main.js` (Changed code · before: `L28523-L28524` → after: `L28544-L28545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28544-L28545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28544-L28545) · [Before (L28523-L28524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28523-L28524)

```diff
-               ee(Gi.d.DISCORD, ii, ui, ei), console.error("Bad response from the server when trying to login with Discord:", ii), li = ii instanceof mi.d && 401 === ii.httpCode;
-               const Ri = null === (Ui = (0, wu.u)(ii)) || void 0 === Ui ? void 0 : Ui.errorCode;
+               Bk(Yt.c.DISCORD, tt, rt, kt), console.error("Bad response from the server when trying to login with Discord:", tt), Lt = tt instanceof gt.c && 401 === tt.httpCode;
+               const St = null === (Bt = (0, Hr.o)(tt)) || void 0 === Bt ? void 0 : Bt.errorCode;
```

#### 1778. `bundles/bloxd.io/main.js` (Changed code · before: `L28528` → after: `L28549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28549) · [Before (L28528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28528)

```diff
-                 error: (0, wu.r)(ii, (0, bi.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
+                 error: (0, Hr.k)(tt, (0, et.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
```

#### 1779. `bundles/bloxd.io/main.js` (Changed code · before: `L28531` → after: `L28552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28552) · [Before (L28531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28531)

```diff
-             if (Yi) throw new Ue(Gi.d.DISCORD, Yi, {
+             if (Kt) throw new rk(Yt.c.DISCORD, Kt, {
```

#### 1780. `bundles/bloxd.io/main.js` (Changed code · before: `L28536-L28538` → after: `L28557-L28559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28557-L28559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28557-L28559) · [Before (L28536-L28538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28536-L28538)

```diff
-             return (0, bi.isDiscordClient)() && (await RU(ii, Xi), Zu.c.holdWebGpuForAccountLoss(ni)), console.log("Successfully logged in with Discord!"), Wi["3PSIDMCPP"] = Qi, (0, zU.c)(zi, !0 === qi), new HU(Gi.d.DISCORD, {
-               authProvider: Gi.k.DISCORD
-             }, vi, Pi, Di, Wi, zi, Zi, !(0, bi.isDiscordClient)(), di, null !== Oi && void 0 !== Oi ? Oi : [], null !== ti && void 0 !== ti ? ti : null, null !== ri && void 0 !== ri ? ri : null, null !== ki && void 0 !== ki ? ki : [], null !== ji && void 0 !== ji ? ji : 0, null ! … [truncated]
+             return (0, et.isDiscordClient)() && (await kB(tt, it), Ur.e.holdWebGpuForAccountLoss(mt)), console.log("Successfully logged in with Discord!"), Nt["3PSIDMCPP"] = Wt, (0, WB.b)(ft, !0 === Ot), new FB(Yt.c.DISCORD, {
+               authProvider: Yt.h.DISCORD
+             }, dt, nt, Ut, Nt, ft, Mt, !(0, et.isDiscordClient)(), Zt, null !== Qt && void 0 !== Qt ? Qt : [], null !== wt && void 0 !== wt ? wt : null, null !== Pt && void 0 !== Pt ? Pt : null, null !== ct && void 0 !== ct ? ct : [], null !== bt && void 0 !== bt ? bt : 0, null ! … [truncated]
```

#### 1781. `bundles/bloxd.io/main.js` (Changed code · before: `L28543` → after: `L28564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28564) · [Before (L28543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28543)

```diff
-                 return new Cu.f(String(null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.message) && void 0 !== Ui ? Ui : ui), "failed", void 0, (0, Cu.k)(ii, ui), {
+                 return new Rr.e(String(null !== (Bt = null === rt || void 0 === rt ? void 0 : rt.message) && void 0 !== Bt ? Bt : rt), "failed", void 0, (0, Rr.j)(tt, rt), {
```

#### 1782. `bundles/bloxd.io/main.js` (Changed code · before: `L28553-L28555` → after: `L28574-L28576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28574-L28576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28574-L28576) · [Before (L28553-L28555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28553-L28555)

```diff
-                   if ((0, Cu.s)(ui)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const ii = (0, Cu.L)(ui);
-                   throw new Ue(Gi.d.CRAZY_GAMES, null !== ii ? ui.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
+                   if ((0, Rr.t)(rt)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const tt = (0, Rr.N)(rt);
+                   throw new rk(Yt.c.CRAZY_GAMES, null !== tt ? rt.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
```

#### 1783. `bundles/bloxd.io/main.js` (Changed code · before: `L28558-L28559` → after: `L28579-L28580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28579-L28580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28579-L28580) · [Before (L28558-L28559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28558-L28559)

```diff
-                     failure: null !== ii && void 0 !== ii ? ii : "failed",
-                     providerCode: (0, Cu.k)("prompt", ui)
+                     failure: null !== tt && void 0 !== tt ? tt : "failed",
+                     providerCode: (0, Rr.j)("prompt", rt)
```

#### 1784. `bundles/bloxd.io/main.js` (Changed code · before: `L28567-L28569` → after: `L28588-L28590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28588-L28590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28588-L28590) · [Before (L28567-L28569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28567-L28569)

```diff
-             if (!Ri) throw new Ue(Gi.d.CRAZY_GAMES, "No CrazyGames token", {
-               providerCode: (0, Cu.k)(ei, {
-                 code: Cu.h
+             if (!St) throw new rk(Yt.c.CRAZY_GAMES, "No CrazyGames token", {
+               providerCode: (0, Rr.j)(kt, {
+                 code: Rr.f
```

#### 1785. `bundles/bloxd.io/main.js` (Changed code · before: `L28579` → after: `L28600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28600) · [Before (L28579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28579)

```diff
-             if (!ii) throw new Ue(Gi.d.MSN, "Not signed in to MSN Play");
+             if (!tt) throw new rk(Yt.c.MSN, "Not signed in to MSN Play");
```

#### 1786. `bundles/bloxd.io/main.js` (Changed code · before: `L28585` → after: `L28606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28606) · [Before (L28585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28585)

```diff
-               throw new Ue(Gi.d.MSN, ii ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (ei = null === Ri || void 0 === Ri ? void 0 : Ri.message) && void 0 !== ei ? ei : Ri), {
+               throw new rk(Yt.c.MSN, tt ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (kt = null === St || void 0 === St ? void 0 : St.message) && void 0 !== kt ? kt : St), {
```

#### 1787. `bundles/bloxd.io/main.js` (Changed code · before: `L28592` → after: `L28613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28613) · [Before (L28592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28592)

```diff
-             const Ri = Gi.k[ii],
+             const St = Yt.h[tt],
```

#### 1788. `bundles/bloxd.io/main.js` (Changed code · before: `L28597` → after: `L28618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28618) · [Before (L28597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28597)

```diff
-               } = await Ye(`${Fi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
+               } = await fk(`${At.clientSideServerUrls.indexUrl}${rt}`, Bt, {
```

#### 1789. `bundles/bloxd.io/main.js` (Changed code · before: `L28599-L28600` → after: `L28620-L28621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28620-L28621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28620-L28621) · [Before (L28599-L28600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28599-L28600)

```diff
-               }, Wi).catch((ii => (console.error(`Bad response from the server when trying to get ${Ri} context:`, ii), {
-                 error: `An error occurred when logging in with ${Ri}! Please report on discord what steps you took to get this error message.`
+               }, Nt).catch((tt => (console.error(`Bad response from the server when trying to get ${St} context:`, tt), {
+                 error: `An error occurred when logging in with ${St}! Please report on discord what steps you took to get this error message.`
```

#### 1790. `bundles/bloxd.io/main.js` (Changed code · before: `L28609` → after: `L28630`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28630) · [Before (L28609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28609)

```diff
-             const Wi = Gi.k[ii],
+             const Nt = Yt.h[tt],
```

#### 1791. `bundles/bloxd.io/main.js` (Changed code · before: `L28631` → after: `L28652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28652) · [Before (L28631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28631)

```diff
-               } = await Iu((() => Ye(`${Fi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
+               } = await Yr((() => fk(`${At.clientSideServerUrls.indexUrl}${rt}`, Bt, {
```

#### 1792. `bundles/bloxd.io/main.js` (Changed code · before: `L28633-L28634` → after: `L28654-L28655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28654-L28655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28654-L28655) · [Before (L28633-L28634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28633-L28634)

```diff
-               }, mi, pU()))).catch((ui => (ee(ii, ui, ei, Ri), console.error(`Bad response from the server when trying to login with ${Wi}:`, ui), {
-                 error: (0, wu.r)(ui, `An error occurred when logging in with ${Wi}! Please report on discord what steps you took to get this error message.`)
+               }, gt, IB()))).catch((rt => (Bk(tt, rt, kt, St), console.error(`Bad response from the server when trying to login with ${Nt}:`, rt), {
+                 error: (0, Hr.k)(rt, `An error occurred when logging in with ${Nt}! Please report on discord what steps you took to get this error message.`)
```

#### 1793. `bundles/bloxd.io/main.js` (Changed code · before: `L28641` → after: `L28662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28662) · [Before (L28641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28641)

```diff
-             return console.log(`Successfully logged in with ${Wi}!`), void 0 !== ri && Zu.c.holdWebGpuForAccountLoss(ri), mi["3PSIDMCPP"] = Di, (0, zU.c)(Zi, !0 === Oi), new HU(ii, {
+             return console.log(`Successfully logged in with ${Nt}!`), void 0 !== Pt && Ur.e.holdWebGpuForAccountLoss(Pt), gt["3PSIDMCPP"] = Ut, (0, WB.b)(Mt, !0 === Qt), new FB(tt, {
```

#### 1794. `bundles/bloxd.io/main.js` (Changed code · before: `L28643` → after: `L28664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28664) · [Before (L28643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28643)

```diff
-             }, li, Ii, vi, mi, Zi, Pi, !0, Qi, null !== Yi && void 0 !== Yi ? Yi : [], null !== di && void 0 !== di ? di : null, null !== Ti && void 0 !== Ti ? Ti : null, null !== qi && void 0 !== qi ? qi : [], null !== gi && void 0 !== gi ? gi : 0, null !== ki && void 0 !== ki ? … [truncated]
+             }, Lt, Dt, dt, gt, Mt, nt, !0, Wt, null !== Kt && void 0 !== Kt ? Kt : [], null !== Zt && void 0 !== Zt ? Zt : null, null !== ht && void 0 !== ht ? ht : null, null !== Ot && void 0 !== Ot ? Ot : [], null !== jt && void 0 !== jt ? jt : 0, null !== ct && void 0 !== ct ? … [truncated]
```

#### 1795. `bundles/bloxd.io/main.js` (Changed code · before: `L28647` → after: `L28668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28668) · [Before (L28647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28647)

```diff
-             return xU.setCurrentUserContext(Gi.d.ANONYMOUS, ii, tU.LOGIN).catch(Xe)
+             return AB.setCurrentUserContext(Yt.c.ANONYMOUS, tt, QB.LOGIN).catch(Mk)
```

#### 1796. `bundles/bloxd.io/main.js` (Changed code · before: `L28655` → after: `L28676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28676) · [Before (L28655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28655)

```diff
-               if (!ui || !(0, Ii.b)(ei)) try {
+               if (!rt || !(0, Dt.d)(kt)) try {
```

#### 1797. `bundles/bloxd.io/main.js` (Changed code · before: `L28663` → after: `L28684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28684) · [Before (L28663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28663)

```diff
-             console.error("Failed to set current user context to anonymous:", ii.message), Ai.c.isReloading || Yi.h.dS("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", tt.message), lt.h.isReloading || Kt.g.Fx("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1798. `bundles/bloxd.io/main.js` (Changed code · before: `L28683` → after: `L28704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28704) · [Before (L28683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28683)

```diff
-                     Ui = (0, fu.g)(li);
+                     Bt = (0, ar.f)(Lt);
```

#### 1799. `bundles/bloxd.io/main.js` (Changed code · before: `L28692` → after: `L28713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28713) · [Before (L28692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28692)

```diff
-                 if (Ri === Qe.json) Di = async () => (0, Ru.e)(ii, await Ii(), Gi, ei);
+                 if (St === ik.json) Ut = async () => (0, kr.f)(tt, await Dt(), Yt, kt);
```

#### 1800. `bundles/bloxd.io/main.js` (Changed code · before: `L28696` → after: `L28717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28717) · [Before (L28696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28696)

```diff
-                   } = await Ui.e(212).then((() => Ui(10727))), ei = ui(await Ii()).toString("base64");
+                   } = await Bt.e(212).then((() => Bt(10708))), kt = rt(await Dt()).toString("base64");
```

#### 1801. `bundles/bloxd.io/main.js` (Changed code · before: `L28707-L28709` → after: `L28728-L28730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28728-L28730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28728-L28730) · [Before (L28707-L28709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28707-L28709)

```diff
-                     Ai.c.schedule();
-                     const ii = (0, Mi.C)(ai.d.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new mi.d(Zi.status, ii, ii, null)
+                     lt.h.schedule();
+                     const tt = (0, ot.w)(zt.d.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new gt.c(Mt.status, tt, tt, null)
```

#### 1802. `bundles/bloxd.io/main.js` (Changed code · before: `L28714` → after: `L28735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28735) · [Before (L28714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28714)

```diff
-                     return new mi.d(Zi.status, Zi.status.toString(), null !== (Xi = ii.errorMessageForUser) && void 0 !== Xi ? Xi : null, null !== (Qi = ii.errorMessageTranslationParams) && void 0 !== Qi ? Qi : null, ii)
+                     return new gt.c(Mt.status, Mt.status.toString(), null !== (it = tt.errorMessageForUser) && void 0 !== it ? it : null, null !== (Wt = tt.errorMessageTranslationParams) && void 0 !== Wt ? Wt : null, tt)
```

#### 1803. `bundles/bloxd.io/main.js` (Changed code · before: `L28717` → after: `L28738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28738) · [Before (L28717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28717)

```diff
-                 throw new mi.d(Zi.status, `${Zi.status} ${new URL(ii,location.href).pathname}`, null, null, null, (0, mu.f)(Zi))
+                 throw new gt.c(Mt.status, `${Mt.status} ${new URL(tt,location.href).pathname}`, null, null, null, (0, Nr.i)(Mt))
```

#### 1804. `bundles/bloxd.io/main.js` (Changed code · before: `L28719` → after: `L28740`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28740) · [Before (L28719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28719)

```diff
-             if (Di instanceof mi.d) throw Di;
+             if (Ut instanceof gt.c) throw Ut;
```

#### 1805. `bundles/bloxd.io/main.js` (Changed code · before: `L28737` → after: `L28758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28758) · [Before (L28737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28737)

```diff
-         }, , , ii => {
+         }, , , , , , , tt => {
```

#### 1806. `bundles/bloxd.io/main.js` (Changed code · before: `L28763` → after: `L28784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28784) · [Before (L28763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28763)

```diff
-         }, , , ii => {
+         }, , , , , , tt => {
```

#### 1807. `bundles/bloxd.io/main.js` (Changed code · before: `L28776` → after: `L28797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28797) · [Before (L28776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28776)

```diff
-               Gi = Ui ? Ui + ui : ui;
+               Yt = Bt ? Bt + rt : rt;
```

#### 1808. `bundles/bloxd.io/main.js` (Changed code · before: `L28781` → after: `L28802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28802) · [Before (L28781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28781)

```diff
-             0 === --ii._eventsCount ? ii._events = new ei : delete ii._events[ui]
+             0 === --tt._eventsCount ? tt._events = new kt : delete tt._events[rt]
```

#### 1809. `bundles/bloxd.io/main.js` (Changed code · before: `L28793` → after: `L28814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28814) · [Before (L28793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28793)

```diff
-             var ui = Ui ? Ui + ii : ii,
+             var rt = Bt ? Bt + tt : tt,
```

#### 1810. `bundles/bloxd.io/main.js` (Changed code · before: `L28800` → after: `L28821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28821) · [Before (L28800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28800)

```diff
-             var ui = Ui ? Ui + ii : ii,
+             var rt = Bt ? Bt + tt : tt,
```

#### 1811. `bundles/bloxd.io/main.js` (Changed code · before: `L28804` → after: `L28825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28825) · [Before (L28804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28804)

```diff
-             var li = Ui ? Ui + ii : ii;
+             var Lt = Bt ? Bt + tt : tt;
```

#### 1812. `bundles/bloxd.io/main.js` (Changed code · before: `L28852` → after: `L28873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28873) · [Before (L28852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28852)

```diff
-             var Wi = Ui ? Ui + ii : ii;
+             var Nt = Bt ? Bt + tt : tt;
```

#### 1813. `bundles/bloxd.io/main.js` (Changed code · before: `L28859` → after: `L28880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28880) · [Before (L28859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28859)

```diff
-               Ii.length ? this._events[Wi] = 1 === Ii.length ? Ii[0] : Ii : mi(this, Wi)
+               Dt.length ? this._events[Nt] = 1 === Dt.length ? Dt[0] : Dt : gt(this, Nt)
```

#### 1814. `bundles/bloxd.io/main.js` (Changed code · before: `L28862` → after: `L28883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28883) · [Before (L28862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28862)

```diff
-           }, li.prototype.vP = function(ii) {
+           }, Lt.prototype.Zn = function(tt) {
```

#### 1815. `bundles/bloxd.io/main.js` (Changed code · before: `L28864` → after: `L28885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28885) · [Before (L28864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28864)

```diff
-             return ii ? (ui = Ui ? Ui + ii : ii, this._events[ui] && mi(this, ui)) : (this._events = new ei, this._eventsCount = 0), this
+             return tt ? (rt = Bt ? Bt + tt : tt, this._events[rt] && gt(this, rt)) : (this._events = new kt, this._eventsCount = 0), this
```

#### 1816. `bundles/bloxd.io/main.js` (Changed code · before: `L28866-L28867` → after: `L28887-L28888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28887-L28888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28887-L28888) · [Before (L28866-L28867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28866-L28867)

```diff
-         }, , (ii, ui, Ui) => {
-           const ei = Ui(1410),
+         }, , , , , (tt, rt, Bt) => {
+           const kt = Bt(1399),
```

#### 1817. `bundles/bloxd.io/main.js` (Changed code · before: `L28887` → after: `L28908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28908) · [Before (L28887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28887)

```diff
-                 if (!(Ii instanceof Error)) return void mi(new TypeError(`Non-error was thrown: "${Ii}". You should only throw errors.`));
+                 if (!(Dt instanceof Error)) return void gt(new TypeError(`Non-error was thrown: "${Dt}". You should only throw errors.`));
```

#### 1818. `bundles/bloxd.io/main.js` (Changed code · before: `L28907-L28910` → after: `L28928-L28931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28928-L28931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28928-L28931) · [Before (L28907-L28910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28907-L28910)

```diff
-         }, , , (ii, ui, Ui) => {
-           ii.exports = Ui(1415)
-         }, , , , , (ii, ui, Ui) => {
-           var ei = Ui(1423);
+         }, , , , , , (tt, rt, Bt) => {
+           tt.exports = Bt(1407)
+         }, , , , , , , , (tt, rt, Bt) => {
+           var kt = Bt(1410);
```

#### 1819. `bundles/bloxd.io/main.js` (Changed code · before: `L28955` → after: `L28976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R28976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L28976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L28976) · [Before (L28955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L28955)

```diff
-         }, , , , , , , , ii => {
+         }, , , tt => {
```

#### 1820. `bundles/bloxd.io/main.js` (Changed code · before: `L29005` → after: `L29026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29026) · [Before (L29005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29005)

```diff
-         }, , , , , , (ii, ui, Ui) => {
+         }, , , , , (tt, rt, Bt) => {
```

#### 1821. `bundles/bloxd.io/main.js` (Changed code · before: `L29009` → after: `L29030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29030) · [Before (L29009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29009)

```diff
-           var ei = Ui(45);
+           var kt = Bt(31);
```

#### 1822. `bundles/bloxd.io/main.js` (Changed code · before: `L29022` → after: `L29043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29043) · [Before (L29022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29022)

```diff
-                 mi - li >= 1e3 && (li = mi, Gi = 0), (Gi < 2 || 32 * (Wi === Ui.length && (ui(Ui), Wi = 0), Ui[Wi++] / 2 ** 32) * (Gi / 2) ** 2 < 1) && ((0, ei.o)() && (Ri = "2 "), Gi += ii() - mi)
+                 gt - Lt >= 1e3 && (Lt = gt, Yt = 0), (Yt < 2 || 32 * (Nt === Bt.length && (rt(Bt), Nt = 0), Bt[Nt++] / 2 ** 32) * (Yt / 2) ** 2 < 1) && ((0, kt.r)() && (St = "2 "), Yt += tt() - gt)
```

#### 1823. `bundles/bloxd.io/main.js` (Changed code · before: `L29027` → after: `L29048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29048) · [Before (L29027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29027)

```diff
-         }, , , , , , , , , (ii, ui, Ui) => {
+         }, , , , , (tt, rt, Bt) => {
```

#### 1824. `bundles/bloxd.io/main.js` (Changed code · before: `L29029` → after: `L29050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29050) · [Before (L29029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29029)

```diff
-             d: () => Yi
+             b: () => Kt
```

#### 1825. `bundles/bloxd.io/main.js` (Changed code · before: `L29031-L29034` → after: `L29052-L29055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29052-L29055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29052-L29055) · [Before (L29031-L29034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29031-L29034)

```diff
-           var ei = Ui(121),
-             Ri = Ui(1442),
-             Wi = Ui(1445),
-             mi = Ui(1449);
+           var kt = Bt(112),
+             St = Bt(1427),
+             Nt = Bt(1434),
+             gt = Bt(1436);
```

#### 1826. `bundles/bloxd.io/main.js` (Changed code · before: `L29056` → after: `L29077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29077) · [Before (L29056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29056)

```diff
-                   of ii.reverse()) Ui.insertBefore(ui, null !== ei && ei.parentNode === Ui ? ei : null);
+                   of tt.reverse()) Bt.insertBefore(rt, null !== kt && kt.parentNode === Bt ? kt : null);
```

#### 1827. `bundles/bloxd.io/main.js` (Changed code · before: `L29067` → after: `L29088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29088) · [Before (L29067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29067)

```diff
-             const Ui = null !== (ii = (new Error).stack) && void 0 !== ii ? ii : "";
+             const Bt = null !== (tt = (new Error).stack) && void 0 !== tt ? tt : "";
```

#### 1828. `bundles/bloxd.io/main.js` (Changed code · before: `L29143` → after: `L29164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29164) · [Before (L29143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29143)

```diff
-                   }), 0)))), Qi.call(this, ii, null !== (Ri = Wi) && void 0 !== Ri ? Ri : ui, Ui)
+                   }), 0)))), Wt.call(this, tt, null !== (St = Nt) && void 0 !== St ? St : rt, Bt)
```

#### 1829. `bundles/bloxd.io/main.js` (Changed code · before: `L29148` → after: `L29169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29169) · [Before (L29148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29148)

```diff
-                   }(ii, ui)) && void 0 !== ei ? ei : ui, Ui)
+                   }(tt, rt)) && void 0 !== kt ? kt : rt, Bt)
```

#### 1830. `bundles/bloxd.io/main.js` (Changed code · before: `L29219` → after: `L29240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29240) · [Before (L29219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29219)

```diff
-                 window.onRecaptchaLoaded = ii, (0, Ri.b)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${Pi}`, {}, !1).catch((ii => {
+                 window.onRecaptchaLoaded = tt, (0, St.d)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${nt}`, {}, !1).catch((tt => {
```

#### 1831. `bundles/bloxd.io/main.js` (Changed code · before: `L29232` → after: `L29253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29253) · [Before (L29232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29232)

```diff
-                 Ri(new Error(`Recaptcha didn't ${Ui} within ${ui} ms`))
+                 St(new Error(`Recaptcha didn't ${Bt} within ${rt} ms`))
```

#### 1832. `bundles/bloxd.io/main.js` (Changed code · before: `L29247-L29249` → after: `L29268-L29270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29268-L29270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29268-L29270) · [Before (L29247-L29249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29247-L29249)

```diff
-                     const ei = null !== ii && ii > 0 ? ii : ui ? 16e3 : null;
-                     return null === ei ? Ui : Math.max(Ui, Math.ceil(37e7 / (.25 * ei)))
-                   }((0, Wi.d)(), (0, mi.c)(), 15e3), "load"), await Di.whenReady(1e4), await Qi(window.grecaptcha.execute(Pi, {
+                     const kt = null !== tt && tt > 0 ? tt : rt ? 16e3 : null;
+                     return null === kt ? Bt : Math.max(Bt, Math.ceil(37e7 / (.25 * kt)))
+                   }((0, Nt.e)(), (0, gt.c)(), 15e3), "load"), await Ut.whenReady(1e4), await Wt(window.grecaptcha.execute(nt, {
```

#### 1833. `bundles/bloxd.io/main.js` (Changed code · before: `L29260` → after: `L29281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29281) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29281) · [Before (L29260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29260)

```diff
-             Yi = ei.featureFlags.useRecaptcha ? zi : {
+             Kt = kt.featureFlags.useRecaptcha ? ft : {
```

#### 1834. `bundles/bloxd.io/main.js` (Changed code · before: `L29265` → after: `L29286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29286) · [Before (L29265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29265)

```diff
-         }, , , , (ii, ui, Ui) => {
+         }, , , , , , , (tt, rt, Bt) => {
```

#### 1835. `bundles/bloxd.io/main.js` (Changed code · before: `L29267` → after: `L29288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29288) · [Before (L29267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29267)

```diff
-             b: () => Wi
+             d: () => Nt
```

#### 1836. `bundles/bloxd.io/main.js` (Changed code · before: `L29269-L29270` → after: `L29290-L29291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29290-L29291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29290-L29291) · [Before (L29269-L29270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29269-L29270)

```diff
-           var ei = Ui(31),
-             Ri = Ui(22);
+           var kt = Bt(19),
+             St = Bt(13);
```

#### 1837. `bundles/bloxd.io/main.js` (Changed code · before: `L29279` → after: `L29300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29300) · [Before (L29279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29279)

```diff
-                   mi(new Error(`Failed to load script ${ii}`, {
+                   gt(new Error(`Failed to load script ${tt}`, {
```

#### 1838. `bundles/bloxd.io/main.js` (Changed code · before: `L29286` → after: `L29307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29307) · [Before (L29286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29286)

```diff
-               !Ui || Ri.c.get("requiredLibrariesLoaded") ? li() : ei.h.subscribe("requiredLibrariesLoaded", (() => {
+               !Bt || St.e.get("requiredLibrariesLoaded") ? Lt() : kt.g.subscribe("requiredLibrariesLoaded", (() => {
```

#### 1839. `bundles/bloxd.io/main.js` (Changed code · before: `L29291` → after: `L29312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29312) · [Before (L29291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29291)

```diff
-         }, , , (ii, ui, Ui) => {
+         }, , , , , , , (tt, rt, Bt) => {
```

#### 1840. `bundles/bloxd.io/main.js` (Changed code · before: `L29293-L29294` → after: `L29314-L29315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29314-L29315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29314-L29315) · [Before (L29293-L29294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29293-L29294)

```diff
-             d: () => Ri,
-             h: () => Wi
+             e: () => St,
+             i: () => Nt
```

#### 1841. `bundles/bloxd.io/main.js` (Changed code · before: `L29296` → after: `L29317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29317) · [Before (L29296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29296)

```diff
-           var ei = Ui(1449);
+           var kt = Bt(1436);
```

#### 1842. `bundles/bloxd.io/main.js` (Changed code · before: `L29300` → after: `L29321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29321) · [Before (L29300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29300)

```diff
-               return (0, ei.k)(performance.getEntriesByType("resource"))
+               return (0, kt.h)(performance.getEntriesByType("resource"))
```

#### 1843. `bundles/bloxd.io/main.js` (Changed code · before: `L29307` → after: `L29328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29328) · [Before (L29307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29307)

```diff
-             return (0, ei.d)(Ri(), navigator.connection)
+             return (0, kt.e)(St(), navigator.connection)
```

#### 1844. `bundles/bloxd.io/main.js` (Changed code · before: `L29309` → after: `L29330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29330) · [Before (L29309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29309)

```diff
-         }, , , , (ii, ui, Ui) => {
+         }, , (tt, rt, Bt) => {
```

#### 1845. `bundles/bloxd.io/main.js` (Changed code · before: `L29312` → after: `L29333-L29335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29333-L29335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29333-L29335) · [Before (L29312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29312)

```diff
-             d: () => Si,
+             e: () => xt,
+             f: () => Lt,
+             g: () => nt,
```

#### 1846. `bundles/bloxd.io/main.js` (Changed code · before: `L29315-L29317` → after: `L29338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29338) · [Before (L29315-L29317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29315-L29317)

```diff
-             k: () => vi,
-             l: () => mi,
-             n: () => Wi
+             m: () => Nt
```

#### 1847. `bundles/bloxd.io/main.js` (Changed code · before: `L29378` → after: `L29399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29399) · [Before (L29378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29378)

```diff
-         }, , , , , , , , , (ii, ui, Ui) => {
+         }, , , , , , , , (tt, rt, Bt) => {
```

#### 1848. `bundles/bloxd.io/main.js` (Changed code · before: `L29380-L29381` → after: `L29401-L29402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29401-L29402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29401-L29402) · [Before (L29380-L29381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29380-L29381)

```diff
-             d: () => Pi,
-             g: () => Gi,
+             b: () => nt,
+             f: () => Yt,
```

#### 1849. `bundles/bloxd.io/main.js` (Changed code · before: `L29384-L29387` → after: `L29405-L29408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29405-L29408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29405-L29408) · [Before (L29384-L29387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29384-L29387)

```diff
-             l: () => Yi,
-             m: () => Xi,
-             q: () => Si,
-             u: () => zi
+             n: () => Kt,
+             r: () => it,
+             s: () => xt,
+             w: () => ft
```

#### 1850. `bundles/bloxd.io/main.js` (Changed code · before: `L29389-L29391` → after: `L29410-L29412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29410-L29412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29410-L29412) · [Before (L29389-L29391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29389-L29391)

```diff
-           var ei = Ui(1182),
-             Ri = Ui(45),
-             Wi = Ui(121);
+           var kt = Bt(1156),
+             St = Bt(31),
+             Nt = Bt(112);
```

#### 1851. `bundles/bloxd.io/main.js` (Changed code · before: `L29404` → after: `L29425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29425) · [Before (L29404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29404)

```diff
-             return `_${btoa(ii)}`
+             return `_${btoa(tt)}`
```

#### 1852. `bundles/bloxd.io/main.js` (Changed code · before: `L29408` → after: `L29429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29429) · [Before (L29408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29408)

```diff
-             return `${Ii}${btoa(ii)}${vi(ui)}`
+             return `${Dt}${btoa(tt)}${dt(rt)}`
```

#### 1853. `bundles/bloxd.io/main.js` (Changed code · before: `L29413` → after: `L29434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29434) · [Before (L29413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29413)

```diff
-             const ui = vi(ei.d.ANONYMOUS);
+             const rt = dt(kt.c.ANONYMOUS);
```

#### 1854. `bundles/bloxd.io/main.js` (Changed code · before: `L29443` → after: `L29464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29464) · [Before (L29443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29443)

```diff
-         }, , , , , , , , (ii, ui, Ui) => {
+         }, , (tt, rt, Bt) => {
```

#### 1855. `bundles/bloxd.io/main.js` (Changed code · before: `L29446-L29448` → after: `L29468-L29469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29468-L29469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29468-L29469) · [Before (L29446-L29448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29446-L29448)

```diff
-             e: () => Ki,
-             h: () => Ji,
-             f: () => ji
+             k: () => Ht,
+             h: () => bt
```

#### 1856. `bundles/bloxd.io/main.js` (Changed code · before: `L29450-L29467` → after: `L29471-L29482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29471-L29482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29471-L29482) · [Before (L29450-L29467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29450-L29467)

```diff
-           var ei = Ui(80),
-             Ri = Ui(121),
-             Wi = Ui(1470),
-             mi = Ui(1737),
-             li = Ui(1746),
-             Gi = Ui(1725),
-             Ii = Ui(1554),
-             vi = Ui(1590),
-             Si = Ui(1598),
-             Pi = Ui(1442),
-             Di = Ui(1612),
-             Zi = Ui(1688),
-             Xi = Ui(1696),
-             Qi = Ui(1699),
-             zi = Ui(1458),
-             Yi = Ui(1705),
- ... (2 more removed lines; see GitHub link above)
+           var kt = Bt(69),
+             St = Bt(112),
+             Nt = Bt(1452),
+             gt = Bt(1730),
+             Lt = Bt(1739),
+             Yt = Bt(1722),
+             Dt = Bt(1533),
+             dt = Bt(1577),
+             xt = Bt(1582),
+             nt = Bt(1427),
+             Ut = Bt(1595),
+             Mt = Bt(1682),
```

#### 1857. `bundles/bloxd.io/main.js` (Changed code · before: `L29469` → after: `L29484-L29490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29484-L29490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29484-L29490) · [Before (L29469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29469)

```diff
-             ti = Ui(1734);
+             Wt = Bt(1689),
+             ft = Bt(1444),
+             Kt = Bt(1695),
+             Zt = Bt(1704),
+             Xt = Bt(1718),
+             Qt = Bt(1679),
+             wt = Bt(1727);
```

#### 1858. `bundles/bloxd.io/main.js` (Changed code · before: `L29486` → after: `L29507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29507) · [Before (L29486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29486)

```diff
-                 const Ri = null !== (ui = null === (Ui = ii.attribution) || void 0 === Ui || null === (ei = Ui[0]) || void 0 === ei ? void 0 : ei.containerSrc) && void 0 !== ui ? ui : "";
+                 const St = null !== (rt = null === (Bt = tt.attribution) || void 0 === Bt || null === (kt = Bt[0]) || void 0 === kt ? void 0 : kt.containerSrc) && void 0 !== rt ? rt : "";
```

#### 1859. `bundles/bloxd.io/main.js` (Changed code · before: `L29504` → after: `L29525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29525) · [Before (L29504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29504)

```diff
-               return (0, Oi.d)(ii, ui)
+               return (0, Qt.b)(tt, rt)
```

#### 1860. `bundles/bloxd.io/main.js` (Changed code · before: `L29509` → after: `L29530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29530) · [Before (L29509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29509)

```diff
-           var ki = Ui(1366);
+           var ct = Bt(1338);
```

#### 1861. `bundles/bloxd.io/main.js` (Changed code · before: `L29526` → after: `L29547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29547) · [Before (L29526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29526)

```diff
-           const Vi = new mi.b;
+           const yt = new gt.c;
```

#### 1862. `bundles/bloxd.io/main.js` (Changed code · before: `L29574` → after: `L29595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29595) · [Before (L29574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29574)

```diff
-             return (0, di.l)(li.rb).then((ei => {
+             return (0, Zt.o)(Lt.mb).then((kt => {
```

#### 1863. `bundles/bloxd.io/main.js` (Changed code · before: `L29583` → after: `L29604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29604) · [Before (L29583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29583)

```diff
-             }), Di.rY), () => {
+             }), Ut.sK), () => {
```

#### 1864. `bundles/bloxd.io/main.js` (Changed code · before: `L29605` → after: `L29626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29626) · [Before (L29605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29605)

```diff
-                       return await (0, Pi.b)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void ii()
+                       return await (0, nt.d)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void tt()
```

#### 1865. `bundles/bloxd.io/main.js` (Changed code · before: `L29615` → after: `L29636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29636) · [Before (L29615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29615)

```diff
-                     console.error(ii), (0, Di.rY)(ii), Ui && ei && (0, zi.m)(), Ri(ii)
+                     console.error(tt), (0, Ut.sK)(tt), Bt && kt && (0, ft.r)(), St(tt)
```

#### 1866. `bundles/bloxd.io/main.js` (Changed code · before: `L29622` → after: `L29643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29643) · [Before (L29622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29622)

```diff
-                     console.error(ui), (0, Di.rY)(ui), (0, Zi.l)(ii), Wi(ui)
+                     console.error(rt), (0, Ut.sK)(rt), (0, Mt.q)(tt), Nt(rt)
```

#### 1867. `bundles/bloxd.io/main.js` (Changed code · before: `L29632` → after: `L29653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29653) · [Before (L29632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29632)

```diff
-                 whenTurnstileLoaded: () => ui ? Ri : (ei = !0, Wi),
+                 whenTurnstileLoaded: () => rt ? St : (kt = !0, Nt),
```

#### 1868. `bundles/bloxd.io/main.js` (Changed code · before: `L29635` → after: `L29656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29656) · [Before (L29635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29635)

```diff
-                   const mi = new ni(Ri, Wi, ii, ui, null !== ei && void 0 !== ei ? ei : null);
+                   const gt = new mt(St, Nt, tt, rt, null !== kt && void 0 !== kt ? kt : null);
```

#### 1869. `bundles/bloxd.io/main.js` (Changed code · before: `L29655` → after: `L29676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29676) · [Before (L29655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29655)

```diff
-             Hi ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === Li ? ui = "silent" : "shown" !== Li ? ii ? ui = Ni ? "shown" : "silent" : "hidden" === Li && (0, Qi.f)() && (ui = "silent") : !ii && Fi && (ui = "silent") : ui = "hidden", ui !== Li && … [truncated]
+             Ft ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === Gt ? rt = "silent" : "shown" !== Gt ? tt ? rt = Ct ? "shown" : "silent" : "hidden" === Gt && (0, Wt.d)() && (rt = "silent") : !tt && At && (rt = "silent") : rt = "hidden", rt !== Gt && … [truncated]
```

#### 1870. `bundles/bloxd.io/main.js` (Changed code · before: `L29667` → after: `L29688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29688) · [Before (L29667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29667)

```diff
-                   }(ii, (0, Qi.f)());
+                   }(tt, (0, Wt.d)());
```

#### 1871. `bundles/bloxd.io/main.js` (Changed code · before: `L29669` → after: `L29690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29690) · [Before (L29669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29669)

```diff
-                   "silent" === ii ? ui.setAttribute("inert", "") : ui.removeAttribute("inert"), "shown" === ii && (0, Zi.h)()
+                   "silent" === tt ? rt.setAttribute("inert", "") : rt.removeAttribute("inert"), "shown" === tt && (0, Mt.i)()
```

#### 1872. `bundles/bloxd.io/main.js` (Changed code · before: `L29671` → after: `L29692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29692) · [Before (L29671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29671)

```diff
-                 "shown" === ii ? (0, Si.C)(ji) : (0, Si.y)(ji)
+                 "shown" === tt ? (0, xt.A)(bt) : (0, xt.z)(bt)
```

#### 1873. `bundles/bloxd.io/main.js` (Changed code · before: `L29675` → after: `L29696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29696) · [Before (L29675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29675)

```diff
-                 ii && (ii.style.visibility = "silent" === Li && (0, Qi.f)() && !Ni ? "visible" : "")
+                 tt && (tt.style.visibility = "silent" === Gt && (0, Wt.d)() && !Ct ? "visible" : "")
```

#### 1874. `bundles/bloxd.io/main.js` (Changed code · before: `L29694` → after: `L29715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29715) · [Before (L29694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29694)

```diff
-               } = (0, Wi.H)(), ui = async () => {
+               } = (0, Nt.B)(), rt = async () => {
```

#### 1875. `bundles/bloxd.io/main.js` (Changed code · before: `L29702` → after: `L29723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29723) · [Before (L29702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29702)

```diff
-                   sitekey: null !== (ii = null === (ui = (0, si.c)()) || void 0 === ui ? void 0 : ui.siteKey) && void 0 !== ii ? ii : Gi.f,
+                   sitekey: null !== (tt = null === (rt = (0, Xt.c)()) || void 0 === rt ? void 0 : rt.siteKey) && void 0 !== tt ? tt : Yt.g,
```

#### 1876. `bundles/bloxd.io/main.js` (Changed code · before: `L29708` → after: `L29729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29729) · [Before (L29708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29708)

```diff
-                   ...(0, Qi.f)() ? {
+                   ...(0, Wt.d)() ? {
```

#### 1877. `bundles/bloxd.io/main.js` (Changed code · before: `L29718` → after: `L29739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29739) · [Before (L29718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29718)

```diff
-                     (0, Zi.p)(ii), Ui.reject(new Yi.g(String(ii), Math.round(performance.now() - Ri)))
+                     (0, Mt.t)(tt), Bt.reject(new Kt.f(String(tt), Math.round(performance.now() - St)))
```

#### 1878. `bundles/bloxd.io/main.js` (Changed code · before: `L29734` → after: `L29755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29755) · [Before (L29734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29734)

```diff
-                     Ri = ti.e ? ri("long-animation-frame", Ui) : null,
+                     St = wt.b ? Pt("long-animation-frame", Bt) : null,
```

#### 1879. `bundles/bloxd.io/main.js` (Changed code · before: `L29742` → after: `L29763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29763) · [Before (L29742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29742)

```diff
-                       null === Ri || void 0 === Ri || Ri.takeRecords().forEach(Ui), null === Ri || void 0 === Ri || Ri.disconnect(), null === Wi || void 0 === Wi || Wi.takeRecords().forEach(ei), null === Wi || void 0 === Wi || Wi.disconnect(), (0, Zi.q)({
+                       null === St || void 0 === St || St.takeRecords().forEach(Bt), null === St || void 0 === St || St.disconnect(), null === Nt || void 0 === Nt || Nt.takeRecords().forEach(kt), null === Nt || void 0 === Nt || Nt.disconnect(), (0, Mt.w)({
```

#### 1880. `bundles/bloxd.io/main.js` (Changed code · before: `L29747` → after: `L29768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29768) · [Before (L29747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29747)

```diff
-                         frames: null !== (Gi = null === (Si = ui) || void 0 === Si ? void 0 : Si.read()) && void 0 !== Gi ? Gi : null
+                         frames: null !== (Yt = null === (xt = rt) || void 0 === xt ? void 0 : xt.read()) && void 0 !== Yt ? Yt : null
```

#### 1881. `bundles/bloxd.io/main.js` (Changed code · before: `L29754` → after: `L29775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29775) · [Before (L29754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29754)

```diff
-                   Ri = performance.now(), iu = window.turnstile.render(`#${Bi}`, Wi), (0, Zi.r)(Ui.trigger), null !== Ui.deadlineMs && (li = setTimeout((() => {
+                   St = performance.now(), Et = window.turnstile.render(`#${It}`, Nt), (0, Mt.y)(Bt.trigger), null !== Bt.deadlineMs && (Lt = setTimeout((() => {
```

#### 1882. `bundles/bloxd.io/main.js` (Changed code · before: `L29758` → after: `L29779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29779) · [Before (L29758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29758)

```diff
-                   (0, Di.rY)(Ii), Ui.reject(Ii instanceof Error ? Ii : new Error(String(Ii)))
+                   (0, Ut.sK)(Dt), Bt.reject(Dt instanceof Error ? Dt : new Error(String(Dt)))
```

#### 1883. `bundles/bloxd.io/main.js` (Changed code · before: `L29777` → after: `L29798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29798) · [Before (L29777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29777)

```diff
-                 children: (0, ki.jsxs)(Ii.e, {
+                 children: (0, ct.jsxs)(Dt.b, {
```

#### 1884. `bundles/bloxd.io/main.js` (Changed code · before: `L29781` → after: `L29802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29802) · [Before (L29781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29781)

```diff
-                   children: [(0, ki.jsx)(vi.c, {
+                   children: [(0, ct.jsx)(dt.e, {
```

#### 1885. `bundles/bloxd.io/main.js` (Changed code · before: `L29793` → after: `L29814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29814) · [Before (L29793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29793)

```diff
-         }, , , , (ii, ui, Ui) => {
+         }, , , , , , (tt, rt, Bt) => {
```

#### 1886. `bundles/bloxd.io/main.js` (Changed code · before: `L29796` → after: `L29818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29818) · [Before (L29796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29796)

```diff
-             g: () => ti,
+             f: () => Zt,
```

#### 1887. `bundles/bloxd.io/main.js` (Changed code · before: `L29799-L29803` → after: `L29822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29822) · [Before (L29799-L29803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29799-L29803)

```diff
-             q: () => zi,
-             s: () => si,
-             t: () => Zi.m,
-             F: () => Qi,
-             w: () => gi,
+             n: () => Mt.i,
```

#### 1888. `bundles/bloxd.io/main.js` (Changed code · before: `L29805-L29806` → after: `L29824-L29827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29824-L29827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29824-L29827) · [Before (L29805-L29806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29805-L29806)

```diff
-             C: () => Yi,
-             H: () => ci
+             r: () => jt,
+             u: () => Ot,
+             w: () => Kt,
+             B: () => ut
```

#### 1889. `bundles/bloxd.io/main.js` (Changed code · before: `L29808-L29809` → after: `L29829-L29830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29829-L29830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29829-L29830) · [Before (L29808-L29809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29808-L29809)

```diff
-           var ei = Ui(80),
-             Ri = Ui(96);
+           var kt = Bt(69),
+             St = Bt(91);
```

#### 1890. `bundles/bloxd.io/main.js` (Changed code · before: `L29811` → after: `L29832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29832) · [Before (L29811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29811)

```diff
-           var mi = Ui(1476);
+           var gt = Bt(1458);
```

#### 1891. `bundles/bloxd.io/main.js` (Changed code · before: `L29814-L29819` → after: `L29835-L29840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29835-L29840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29835-L29840) · [Before (L29814-L29819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29814-L29819)

```diff
-           var Ii = Ui(1478),
-             vi = Ui(1521),
-             Si = Ui(458),
-             Pi = Ui(476),
-             Di = Ui(171),
-             Zi = Ui(1537);
+           var Dt = Bt(1465),
+             dt = Bt(1503),
+             xt = Bt(467),
+             nt = Bt(471),
+             Ut = Bt(155),
+             Mt = Bt(1518);
```

#### 1892. `bundles/bloxd.io/main.js` (Changed code · before: `L29821` → after: `L29842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29842) · [Before (L29821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29821)

```diff
-             [vi.b.ARABIC]: {
+             [dt.c.ARABIC]: {
```

#### 1893. `bundles/bloxd.io/main.js` (Changed code · before: `L29823` → after: `L29844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29844) · [Before (L29823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29823)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1894. `bundles/bloxd.io/main.js` (Changed code · before: `L29825` → after: `L29846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29846) · [Before (L29825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29825)

```diff
-             [vi.b.GERMAN]: {
+             [dt.c.GERMAN]: {
```

#### 1895. `bundles/bloxd.io/main.js` (Changed code · before: `L29827` → after: `L29848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29848) · [Before (L29827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29827)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1896. `bundles/bloxd.io/main.js` (Changed code · before: `L29829` → after: `L29850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29850) · [Before (L29829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29829)

```diff
-             [vi.b.ENGLISH]: {
+             [dt.c.ENGLISH]: {
```

#### 1897. `bundles/bloxd.io/main.js` (Changed code · before: `L29836` → after: `L29857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29857) · [Before (L29836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29836)

```diff
-             [vi.b.SPANISH]: {
+             [dt.c.SPANISH]: {
```

#### 1898. `bundles/bloxd.io/main.js` (Changed code · before: `L29838` → after: `L29859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29859) · [Before (L29838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29838)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1899. `bundles/bloxd.io/main.js` (Changed code · before: `L29840` → after: `L29861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29861) · [Before (L29840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29840)

```diff
-             [vi.b.FRENCH]: {
+             [dt.c.FRENCH]: {
```

#### 1900. `bundles/bloxd.io/main.js` (Changed code · before: `L29842` → after: `L29863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29863) · [Before (L29842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29842)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1901. `bundles/bloxd.io/main.js` (Changed code · before: `L29844` → after: `L29865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29865) · [Before (L29844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29844)

```diff
-             [vi.b.HINDI]: {
+             [dt.c.HINDI]: {
```

#### 1902. `bundles/bloxd.io/main.js` (Changed code · before: `L29846` → after: `L29867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29867) · [Before (L29846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29846)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1903. `bundles/bloxd.io/main.js` (Changed code · before: `L29848` → after: `L29869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29869) · [Before (L29848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29848)

```diff
-             [vi.b.INDONESIAN]: {
+             [dt.c.INDONESIAN]: {
```

#### 1904. `bundles/bloxd.io/main.js` (Changed code · before: `L29850` → after: `L29871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29871) · [Before (L29850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29850)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1905. `bundles/bloxd.io/main.js` (Changed code · before: `L29852` → after: `L29873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29873) · [Before (L29852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29852)

```diff
-             [vi.b.ITALIAN]: {
+             [dt.c.ITALIAN]: {
```

#### 1906. `bundles/bloxd.io/main.js` (Changed code · before: `L29854` → after: `L29875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29875) · [Before (L29854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29854)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1907. `bundles/bloxd.io/main.js` (Changed code · before: `L29856` → after: `L29877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29877) · [Before (L29856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29856)

```diff
-             [vi.b.JAPANESE]: {
+             [dt.c.JAPANESE]: {
```

#### 1908. `bundles/bloxd.io/main.js` (Changed code · before: `L29858` → after: `L29879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29879) · [Before (L29858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29858)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1909. `bundles/bloxd.io/main.js` (Changed code · before: `L29860` → after: `L29881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29881) · [Before (L29860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29860)

```diff
-             [vi.b.DUTCH]: {
+             [dt.c.DUTCH]: {
```

#### 1910. `bundles/bloxd.io/main.js` (Changed code · before: `L29862` → after: `L29883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29883) · [Before (L29862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29862)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1911. `bundles/bloxd.io/main.js` (Changed code · before: `L29864` → after: `L29885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29885) · [Before (L29864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29864)

```diff
-             [vi.b.PORTUGUESE]: {
+             [dt.c.PORTUGUESE]: {
```

#### 1912. `bundles/bloxd.io/main.js` (Changed code · before: `L29866` → after: `L29887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29887) · [Before (L29866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29866)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1913. `bundles/bloxd.io/main.js` (Changed code · before: `L29868` → after: `L29889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29889) · [Before (L29868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29868)

```diff
-             [vi.b.PORTUGUESE_BRAZILIAN]: {
+             [dt.c.PORTUGUESE_BRAZILIAN]: {
```

#### 1914. `bundles/bloxd.io/main.js` (Changed code · before: `L29870` → after: `L29891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29891) · [Before (L29870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29870)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1915. `bundles/bloxd.io/main.js` (Changed code · before: `L29872` → after: `L29893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29893) · [Before (L29872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29872)

```diff
-             [vi.b.RUSSIAN]: {
+             [dt.c.RUSSIAN]: {
```

#### 1916. `bundles/bloxd.io/main.js` (Changed code · before: `L29874` → after: `L29895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29895) · [Before (L29874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29874)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1917. `bundles/bloxd.io/main.js` (Changed code · before: `L29876` → after: `L29897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29897) · [Before (L29876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29876)

```diff
-             [vi.b.TAMIL]: {
+             [dt.c.TAMIL]: {
```

#### 1918. `bundles/bloxd.io/main.js` (Changed code · before: `L29878` → after: `L29899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29899) · [Before (L29878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29878)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1919. `bundles/bloxd.io/main.js` (Changed code · before: `L29880` → after: `L29901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29901) · [Before (L29880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29880)

```diff
-             [vi.b.TURKISH]: {
+             [dt.c.TURKISH]: {
```

#### 1920. `bundles/bloxd.io/main.js` (Changed code · before: `L29882` → after: `L29903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29903) · [Before (L29882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29882)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1921. `bundles/bloxd.io/main.js` (Changed code · before: `L29884` → after: `L29905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29905) · [Before (L29884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29884)

```diff
-             [vi.b.VIETNAMESE]: {
+             [dt.c.VIETNAMESE]: {
```

#### 1922. `bundles/bloxd.io/main.js` (Changed code · before: `L29886` → after: `L29907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29907) · [Before (L29886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29886)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1923. `bundles/bloxd.io/main.js` (Changed code · before: `L29888` → after: `L29909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29909) · [Before (L29888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29888)

```diff
-             [vi.b.CHINESE_SIMPLIFIED]: {
+             [dt.c.CHINESE_SIMPLIFIED]: {
```

#### 1924. `bundles/bloxd.io/main.js` (Changed code · before: `L29890` → after: `L29911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29911) · [Before (L29890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29890)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1925. `bundles/bloxd.io/main.js` (Changed code · before: `L29892` → after: `L29913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29913) · [Before (L29892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29892)

```diff
-             [vi.b.CHINESE_TRADITIONAL]: {
+             [dt.c.CHINESE_TRADITIONAL]: {
```

#### 1926. `bundles/bloxd.io/main.js` (Changed code · before: `L29894` → after: `L29915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29915) · [Before (L29894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29894)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1927. `bundles/bloxd.io/main.js` (Changed code · before: `L29896` → after: `L29917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29917) · [Before (L29896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29896)

```diff
-             [vi.b.POLISH]: {
+             [dt.c.POLISH]: {
```

#### 1928. `bundles/bloxd.io/main.js` (Changed code · before: `L29898` → after: `L29919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29919) · [Before (L29898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29898)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1929. `bundles/bloxd.io/main.js` (Changed code · before: `L29900` → after: `L29921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29921) · [Before (L29900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29900)

```diff
-             [vi.b.UKRAINIAN]: {
+             [dt.c.UKRAINIAN]: {
```

#### 1930. `bundles/bloxd.io/main.js` (Changed code · before: `L29902` → after: `L29923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29923) · [Before (L29902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29902)

```diff
-               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${Dt.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1931. `bundles/bloxd.io/main.js` (Changed code · before: `L29925` → after: `L29946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29946) · [Before (L29925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29925)

```diff
-             return di(ii, ui) ? ii : vi.b.ENGLISH
+             return Zt(tt, rt) ? tt : dt.c.ENGLISH
```

#### 1932. `bundles/bloxd.io/main.js` (Changed code · before: `L29931` → after: `L29952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29952) · [Before (L29931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29931)

```diff
-               Wi = `${Ri} ${JSON.stringify(ei)}`;
+               Nt = `${St} ${JSON.stringify(kt)}`;
```

#### 1933. `bundles/bloxd.io/main.js` (Changed code · before: `L29937` → after: `L29958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29958) · [Before (L29937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29937)

```diff
-             Object.assign(Xi[vi.b.ENGLISH].translations, ii)
+             Object.assign(it[dt.c.ENGLISH].translations, tt)
```

#### 1934. `bundles/bloxd.io/main.js` (Changed code · before: `L29953-L29954` → after: `L29974-L29975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29974-L29975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29974-L29975) · [Before (L29953-L29954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29953-L29954)

```diff
-             const Ui = ii.map((ii => "string" === typeof ii ? ii : `[[${ii.icon}]]`)).join("");
-             return ui ? Ui : (0, Pi.Yb)(Ui)
+             const Bt = tt.map((tt => "string" === typeof tt ? tt : `[[${tt.icon}]]`)).join("");
+             return rt ? Bt : (0, nt.Rb)(Bt)
```

#### 1935. `bundles/bloxd.io/main.js` (Changed code · before: `L29976` → after: `L29997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L29997) · [Before (L29976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29976)

```diff
-                 const Ri = Xi[vi.b.ENGLISH];
+                 const St = it[dt.c.ENGLISH];
```

#### 1936. `bundles/bloxd.io/main.js` (Changed code · before: `L29989` → after: `L30010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30010) · [Before (L29989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29989)

```diff
-             if (!mi) return console.error(`Missing translation key: ${ui}`), [ui];
+             if (!gt) return console.error(`Missing translation key: ${rt}`), [rt];
```

#### 1937. `bundles/bloxd.io/main.js` (Changed code · before: `L29993-L29994` → after: `L30014-L30015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30014-L30015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30014-L30015) · [Before (L29993-L29994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29993-L29994)

```diff
-               Si = Ui => (0, Di.bb)(si(ii, ui), Number(Ui));
-             return (0, Pi.Qc)(Wi).map((ii => "string" === typeof ii ? (ii => {
+               xt = Bt => (0, Ut.U)(Xt(tt, rt), Number(Bt));
+             return (0, nt.Lc)(Nt).map((tt => "string" === typeof tt ? (tt => {
```

#### 1938. `bundles/bloxd.io/main.js` (Changed code · before: `L29999` → after: `L30020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30020) · [Before (L29999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L29999)

```diff
-                   mi = String(null !== (Wi = null === Ui || void 0 === Ui ? void 0 : Ui[ii]) && void 0 !== Wi ? Wi : ""),
+                   gt = String(null !== (Nt = null === Bt || void 0 === Bt ? void 0 : Bt[tt]) && void 0 !== Nt ? Nt : ""),
```

#### 1939. `bundles/bloxd.io/main.js` (Changed code · before: `L30001` → after: `L30022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30022) · [Before (L30001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30001)

```diff
-                 let vi, Pi = null === li ? mi : Si(li[1]);
+                 let dt, nt = null === Lt ? gt : xt(Lt[1]);
```

#### 1940. `bundles/bloxd.io/main.js` (Changed code · before: `L30007` → after: `L30028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30028) · [Before (L30007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30007)

```diff
-                   Pi = Pi.replace(`$t(${ii})`, ui)
+                   nt = nt.replace(`$t(${tt})`, rt)
```

#### 1941. `bundles/bloxd.io/main.js` (Changed code · before: `L30009` → after: `L30030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30030) · [Before (L30009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30009)

```diff
-                 ei = ei.replace(`{{${ii}}}`, (() => Pi))
+                 kt = kt.replace(`{{${tt}}}`, (() => nt))
```

#### 1942. `bundles/bloxd.io/main.js` (Changed code · before: `L30017` → after: `L30038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30038) · [Before (L30017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30017)

```diff
-             return (0, Si.C)(ii.translations) && (0, Si.C)(ii.translationFetchInFlightPromise) ? (ii.translationFetchInFlightPromise = fetch(ii.translationsUrl).then((async ui => ui.ok ? ui.json() : (console.error(`Error fetching translations from ${ii.translationsUrl}`), {}))).c … [truncated]
+             return (0, xt.D)(tt.translations) && (0, xt.D)(tt.translationFetchInFlightPromise) ? (tt.translationFetchInFlightPromise = fetch(tt.translationsUrl).then((async rt => rt.ok ? rt.json() : (console.error(`Error fetching translations from ${tt.translationsUrl}`), {}))).c … [truncated]
```

#### 1943. `bundles/bloxd.io/main.js` (Changed code · before: `L30019` → after: `L30040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30040) · [Before (L30019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30019)

```diff
-             })), ii.translationFetchInFlightPromise) : null !== (ui = ii.translationFetchInFlightPromise) && void 0 !== ui ? ui : Promise.resolve()
+             })), tt.translationFetchInFlightPromise) : null !== (rt = tt.translationFetchInFlightPromise) && void 0 !== rt ? rt : Promise.resolve()
```

#### 1944. `bundles/bloxd.io/main.js` (Changed code · before: `L30035` → after: `L30056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30056) · [Before (L30035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30035)

```diff
-             return Hi(Xi[ii].translations ? ii : vi.b.ENGLISH)
+             return Ft(it[tt].translations ? tt : dt.c.ENGLISH)
```

#### 1945. `bundles/bloxd.io/main.js` (Changed code · before: `L30066` → after: `L30087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30087) · [Before (L30066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30066)

```diff
-         }, , (ii, ui, Ui) => {
+         }, , , , , , , (tt, rt, Bt) => {
```

#### 1946. `bundles/bloxd.io/main.js` (Changed code · before: `L30070-L30079` → after: `L30091-L30100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30091-L30100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30091-L30100) · [Before (L30070-L30079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30070-L30079)

```diff
-           var ei = Ui(1515),
-             Ri = Ui(147),
-             Wi = Ui(1488),
-             mi = Ui(871),
-             li = Ui(1500),
-             Gi = Ui(829),
-             Ii = Ui(1482),
-             vi = Ui(764),
-             Si = Ui(45),
-             Pi = Ui(1495);
+           var kt = Bt(1501),
+             St = Bt(141),
+             Nt = Bt(1479),
+             gt = Bt(899),
+             Lt = Bt(1491),
+             Yt = Bt(855),
+             Dt = Bt(1470),
+             dt = Bt(778),
+             xt = Bt(31),
+             nt = Bt(1487);
```

#### 1947. `bundles/bloxd.io/main.js` (Changed code · before: `L30086` → after: `L30107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30107) · [Before (L30086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30086)

```diff
-               "number" === typeof ei && Number.isInteger(ei) && ei >= 1 && ei <= ii ? this.index = ei : (null !== ei && console.warn(`Stored static server ${String(ei)} is not one of 1-${ii}; picking again`), this.index = 1 + Math.floor(Ui() * ii), ui.setItem(Di, this.index))
+               "number" === typeof kt && Number.isInteger(kt) && kt >= 1 && kt <= tt ? this.index = kt : (null !== kt && console.warn(`Stored static server ${String(kt)} is not one of 1-${tt}; picking again`), this.index = 1 + Math.floor(Bt() * tt), rt.setItem(Ut, this.index))
```

#### 1948. `bundles/bloxd.io/main.js` (Changed code · before: `L30097` → after: `L30118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30118) · [Before (L30097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30097)

```diff
-               null !== ei ? console.warn(`Static server ${this.index} failed its check twice (${ei}); static server ${Ui} from the next page load`) : this.storage.setItem(Di, this.index)
+               null !== kt ? console.warn(`Static server ${this.index} failed its check twice (${kt}); static server ${Bt} from the next page load`) : this.storage.setItem(Ut, this.index)
```

#### 1949. `bundles/bloxd.io/main.js` (Changed code · before: `L30101` → after: `L30122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30122) · [Before (L30101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30101)

```diff
-             const ui = await (0, Pi.l)(`${ii}/version`, {
+             const rt = await (0, nt.m)(`${tt}/version`, {
```

#### 1950. `bundles/bloxd.io/main.js` (Changed code · before: `L30104` → after: `L30125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30125) · [Before (L30104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30104)

```diff
-             return null === ui ? "no answer" : ui >= 200 && ui < 300 ? null : `HTTP ${ui}`
+             return null === rt ? "no answer" : rt >= 200 && rt < 300 ? null : `HTTP ${rt}`
```

#### 1951. `bundles/bloxd.io/main.js` (Changed code · before: `L30106` → after: `L30127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30127) · [Before (L30106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30106)

```diff
-           var Qi = Ui(952);
+           var Wt = Bt(956);
```

#### 1952. `bundles/bloxd.io/main.js` (Changed code · before: `L30110-L30111` → after: `L30131-L30132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30131-L30132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30131-L30132) · [Before (L30110-L30111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30110-L30111)

```diff
-                 if ((0, Ri.n)()) return "/no-cdn-static";
-                 const ii = new Zi((0, Ri.h)() ? 1 : 8, Si.i);
+                 if ((0, St.i)()) return "/no-cdn-static";
+                 const tt = new Mt((0, St.f)() ? 1 : 8, xt.i);
```

#### 1953. `bundles/bloxd.io/main.js` (Changed code · before: `L30113-L30114` → after: `L30134-L30135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30134-L30135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30134-L30135) · [Before (L30113-L30114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30113-L30114)

```diff
-                 let ui = `https://static${ii.index}.bloxd.io`;
-                 return (0, Gi.isThroughDiscordProxy)() ? ui = `https://${Ii.c.discordDomain}/bloxd-static/${ii.index}` : (0, Ri.h)() && (ui = `https://static${ii.index}.preprod.bloxd.io`), (0, Qi.f)((() => {
+                 let rt = `https://static${tt.index}.bloxd.io`;
+                 return (0, Yt.isThroughDiscordProxy)() ? rt = `https://${Dt.c.discordDomain}/bloxd-static/${tt.index}` : (0, St.f)() && (rt = `https://static${tt.index}.preprod.bloxd.io`), (0, Wt.c)((() => {
```

#### 1954. `bundles/bloxd.io/main.js` (Changed code · before: `L30117` → after: `L30138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30138) · [Before (L30117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30117)

```diff
-               })(), this.s3Url = Ii.c.urls.s3, this.texturePackUrl = (0, Gi.isThroughDiscordProxy)() ? `https://${Ii.c.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, Ri.n)() ? "ws://" : "wss://"
+               })(), this.s3Url = Dt.c.urls.s3, this.texturePackUrl = (0, Yt.isThroughDiscordProxy)() ? `https://${Dt.c.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, St.i)() ? "ws://" : "wss://"
```

#### 1955. `bundles/bloxd.io/main.js` (Changed code · before: `L30120` → after: `L30141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30141) · [Before (L30120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30120)

```diff
-               return (0, Gi.isThroughDiscordProxy)() ? `https://${Ii.c.discordDomain}/social/${ii}` : (0, li.Z)(ii)
+               return (0, Yt.isThroughDiscordProxy)() ? `https://${Dt.c.discordDomain}/social/${tt}` : (0, Lt.ab)(tt)
```

#### 1956. `bundles/bloxd.io/main.js` (Changed code · before: `L30124-L30125` → after: `L30145-L30146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30145-L30146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30145-L30146) · [Before (L30124-L30125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30124-L30125)

```diff
-               const Ui = (0, Wi.e)("game", !0);
-               if (null !== Ui) return ei.c.value(Ui);
+               const Bt = (0, Nt.f)("game", !0);
+               if (null !== Bt) return kt.b.value(Bt);
```

#### 1957. `bundles/bloxd.io/main.js` (Changed code · before: `L30128-L30129` → after: `L30149-L30150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30149-L30150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30149-L30150) · [Before (L30128-L30129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30128-L30129)

```diff
-                   if ((0, Ri.n)()) return "game";
-                   const ui = (0, vi.Z)(ii);
+                   if ((0, St.i)()) return "game";
+                   const rt = (0, dt.W)(tt);
```

#### 1958. `bundles/bloxd.io/main.js` (Changed code · before: `L30135` → after: `L30156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30156) · [Before (L30135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30135)

```diff
-                   return `game/${ei}/${Ui}`
+                   return `game/${kt}/${Bt}`
```

#### 1959. `bundles/bloxd.io/main.js` (Changed code · before: `L30137-L30140` → after: `L30158-L30161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30158-L30161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30158-L30161) · [Before (L30137-L30140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30137-L30140)

```diff
-                 if (null === Ui) return console.error("Invalid gameServerUrl for Discord client:", ii), ei.c.error("Badly formatted IP. Please report this error on Discord.");
-                 ui = `wss://${Ii.c.discordDomain}/${Ui}`
-               } else ui = `${zi.wsUrlPrefix}${(0,mi.v)(ii)}`;
-               return ei.c.value(ui)
+                 if (null === Bt) return console.error("Invalid gameServerUrl for Discord client:", tt), kt.b.error("Badly formatted IP. Please report this error on Discord.");
+                 rt = `wss://${Dt.c.discordDomain}/${Bt}`
+               } else rt = `${ft.wsUrlPrefix}${(0,gt.u)(tt)}`;
+               return kt.b.value(rt)
```

#### 1960. `bundles/bloxd.io/main.js` (Changed code · before: `L30146` → after: `L30167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30167) · [Before (L30146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30146)

```diff
-         }, , , , (ii, ui, Ui) => {
+         }, , , , , (tt, rt, Bt) => {
```

#### 1961. `bundles/bloxd.io/main.js` (Changed code · before: `L30150-L30155` → after: `L30171-L30176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30171-L30176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30171-L30176) · [Before (L30150-L30155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30150-L30155)

```diff
-           var ei = Ui(476),
-             Ri = Ui(914),
-             Wi = Ui(752),
-             mi = Ui(871),
-             li = Ui(1488),
-             Gi = Ui(147);
+           var kt = Bt(471),
+             St = Bt(931),
+             Nt = Bt(758),
+             gt = Bt(899),
+             Lt = Bt(1479),
+             Yt = Bt(141);
```

#### 1962. `bundles/bloxd.io/main.js` (Changed code · before: `L30157` → after: `L30178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30178) · [Before (L30157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30157)

```diff
-           var vi = Ui(829);
+           var dt = Bt(855);
```

#### 1963. `bundles/bloxd.io/main.js` (Changed code · before: `L30160` → after: `L30181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30181) · [Before (L30160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30160)

```diff
-               this.yS = ii, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.Rx = tt, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 1964. `bundles/bloxd.io/main.js` (Changed code · before: `L30169` → after: `L30190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30190) · [Before (L30169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30169)

```diff
-               return Ii ? ei.b.LOCAL : this.yS.isPreprod ? ei.b.PREPROD : ei.b.PRODUCTION
+               return Dt ? kt.b.LOCAL : this.Rx.isPreprod ? kt.b.PREPROD : kt.b.PRODUCTION
```

#### 1965. `bundles/bloxd.io/main.js` (Changed code · before: `L30173-L30176` → after: `L30194-L30197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30194-L30197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30194-L30197) · [Before (L30173-L30176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30173-L30176)

```diff
-               if (null !== (ii = this.yS.client) && void 0 !== ii && ii.throughDiscordProxy) return `https://${this.discordDomain}/index`;
-               if (Gi.d) return "https://bloxd.io";
-               const ui = (0, li.e)("index");
-               return null !== ui ? ui : (0, Gi.n)() ? `http://${(0,mi.r)()}:${Gi.l.indexServerPort}` : this.yS.urls.productionIndexUrl()
+               if (null !== (tt = this.Rx.client) && void 0 !== tt && tt.throughDiscordProxy) return `https://${this.discordDomain}/index`;
+               if (Yt.e) return "https://bloxd.io";
+               const rt = (0, Lt.f)("index");
+               return null !== rt ? rt : (0, Yt.i)() ? `http://${(0,gt.t)()}:${Yt.h.indexServerPort}` : this.Rx.urls.productionIndexUrl()
```

#### 1966. `bundles/bloxd.io/main.js` (Changed code · before: `L30180` → after: `L30201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30201) · [Before (L30180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30180)

```diff
-               return null !== (ui = this.yS.client) && void 0 !== ui && ui.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (Ii || null !== (0, li.b)()) && Wi.d.useLocalDatabase ? `${ii}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (rt = this.Rx.client) && void 0 !== rt && rt.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (Dt || null !== (0, Lt.c)()) && Nt.c.useLocalDatabase ? `${tt}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 1967. `bundles/bloxd.io/main.js` (Changed code · before: `L30196-L30197` → after: `L30217-L30218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30217-L30218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30217-L30218) · [Before (L30196-L30197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30196-L30197)

```diff
-                   console.warn(`The ${ii} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${ii} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${tt} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${tt} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 1968. `bundles/bloxd.io/main.js` (Changed code · before: `L30200` → after: `L30221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30221) · [Before (L30200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30200)

```diff
-               return this.yS.isPreprod ? Ri.e.discordPreprodId : Ri.e.discordProductionId
+               return this.Rx.isPreprod ? St.h.discordPreprodId : St.h.discordProductionId
```

#### 1969. `bundles/bloxd.io/main.js` (Changed code · before: `L30206` → after: `L30227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30227) · [Before (L30206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30206)

```diff
-             isPreprod: (0, Gi.h)(),
+             isPreprod: (0, Yt.f)(),
```

#### 1970. `bundles/bloxd.io/main.js` (Changed code · before: `L30214` → after: `L30235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30235) · [Before (L30214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30214)

```diff
-         }, , , , , , (ii, ui, Ui) => {
+         }, , , , , , , , , (tt, rt, Bt) => {
```

#### 1971. `bundles/bloxd.io/main.js` (Changed code · before: `L30216-L30217` → after: `L30237-L30238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30237-L30238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30237-L30238) · [Before (L30216-L30217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30216-L30217)

```diff
-             b: () => Ri,
-             e: () => Wi
+             c: () => St,
+             f: () => Nt
```

#### 1972. `bundles/bloxd.io/main.js` (Changed code · before: `L30237` → after: `L30258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30258) · [Before (L30237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30237)

```diff
-             return `${ui?Ui.replace(/^http/,"ws"):Ui}${ei}/${ii}`
+             return `${rt?Bt.replace(/^http/,"ws"):Bt}${kt}/${tt}`
```

#### 1973. `bundles/bloxd.io/main.js` (Changed code · before: `L30239` → after: `L30260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30260) · [Before (L30239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30239)

```diff
-         }, , , , , , , (ii, ui, Ui) => {
+         }, , , , , , , , (tt, rt, Bt) => {
```

#### 1974. `bundles/bloxd.io/main.js` (Changed code · before: `L30241-L30242` → after: `L30262-L30263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30262-L30263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30262-L30263) · [Before (L30241-L30242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30241-L30242)

```diff
-             d: () => vi,
-             f: () => Wi,
+             e: () => dt,
+             g: () => Nt,
```

#### 1975. `bundles/bloxd.io/main.js` (Changed code · before: `L30248-L30249` → after: `L30268-L30270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30268-L30270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30268-L30270) · [Before (L30248-L30249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30248-L30249)

```diff
-             n: () => mi,
-             o: () => li
+             p: () => nt,
+             s: () => gt,
+             t: () => Lt
```

#### 1976. `bundles/bloxd.io/main.js` (Changed code · before: `L30259` → after: `L30280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30280) · [Before (L30259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30259)

```diff
-             const Ui = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.reason) && void 0 !== ui ? ui : ii && ei.get(ii);
+             const Bt = null !== (rt = null === tt || void 0 === tt ? void 0 : tt.reason) && void 0 !== rt ? rt : tt && kt.get(tt);
```

#### 1977. `bundles/bloxd.io/main.js` (Changed code · before: `L30350` → after: `L30371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64...build/bloxd.io/bh5xp.f7492d1c#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/main.js#L30371) · [Before (L30350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/a9a3914696e17a1bec8086b7547e1e6ce7fbaf64/bundles/bloxd.io/main.js#L30350)

```diff
-         }, , , , , (ii, ui, Ui) => {
+         }, , , , (tt, rt, Bt) => {
```
