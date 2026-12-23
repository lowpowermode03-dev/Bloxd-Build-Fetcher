# Changed — Bundle Modifications Report (Part 128 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `128 / 199` (**337** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 127](part-127.md) · [Part 129 →](part-129.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (682 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 564. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6214-L6216` → after: `L6214-L6216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6214-L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6214-L6216) · [Before (L6214-L6216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6214-L6216)

```diff
-       if (!(0, Qk.n)(mk) && !(0, hk.e)(mk)) throw new Error(`Refusing to write non-allowlisted path: ${mk}`);
-       if ((0, hk.e)(mk)) {
-         if (await uk(kk, mk) === Hk) throw new Error(`Move the binary schematic ${mk} outside the linked folder before syncing its placeholder`)
+       if (!(0, kV.v)(GV) && !(0, iV.b)(GV)) throw new Error(`Refusing to write non-allowlisted path: ${GV}`);
+       if ((0, iV.b)(GV)) {
+         if (await mV(VV, GV) === KV) throw new Error(`Move the binary schematic ${GV} outside the linked folder before syncing its placeholder`)
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6221` → after: `L6221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6221) · [Before (L6221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6221)

```diff
-       if (!Ck(mk)) throw new Error(`Refusing to remove unsafe path: ${mk}`);
+       if (!OV(GV)) throw new Error(`Refusing to remove unsafe path: ${GV}`);
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6246-L6248` → after: `L6246-L6248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6246-L6248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6246-L6248) · [Before (L6246-L6248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6246-L6248)

```diff
-       if ((0, Qk.n)(mk) || (0, hk.e)(mk)) {
-         if ((0, hk.e)(mk)) {
-           if (await uk(kk, mk) === Hk) throw new Error(`Refusing to remove a binary schematic: ${mk}`)
+       if ((0, kV.v)(GV) || (0, iV.b)(GV)) {
+         if ((0, iV.b)(GV)) {
+           if (await mV(VV, GV) === KV) throw new Error(`Refusing to remove a binary schematic: ${GV}`)
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6259` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6259) · [Before (L6259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6259)

```diff
-       })) ? Hk : mk
+       })) ? KV : GV
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6275-L6276` → after: `L6275-L6276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6275-L6276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6275-L6276) · [Before (L6275-L6276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6275-L6276)

```diff
-       for (const Qk of Object.keys(Gk)) Qk in mk || (0, hk.e)(Qk) || await vk(kk, Qk);
-       for (const [ck, xk] of Object.entries(mk))((0, Qk.n)(ck) || (0, hk.e)(ck)) && await ik(kk, ck, xk)
+       for (const kV of Object.keys(FV)) kV in GV || (0, iV.b)(kV) || await aV(VV, kV);
+       for (const [lV, fV] of Object.entries(GV))((0, kV.v)(lV) || (0, iV.b)(lV)) && await TV(VV, lV, fV)
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6282-L6283` → after: `L6282-L6283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6282-L6283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6282-L6283) · [Before (L6282-L6283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6282-L6283)

```diff
-       const ck = null !== (Gk = hk.debounceMs) && void 0 !== Gk ? Gk : 300,
-         xk = null !== (Qk = hk.pollMs) && void 0 !== Qk ? Qk : 1e3;
+       const lV = null !== (FV = iV.debounceMs) && void 0 !== FV ? FV : 300,
+         fV = null !== (kV = iV.pollMs) && void 0 !== kV ? kV : 1e3;
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6320` → after: `L6320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6320) · [Before (L6320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6320)

```diff
-   42152: (kk, mk, Gk) => {
+   42193: (VV, GV, FV) => {
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6322` → after: `L6322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6322) · [Before (L6322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6322)

```diff
-       e: () => lk
+       b: () => YV
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6324-L6328` → after: `L6324-L6328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6324-L6328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6324-L6328) · [Before (L6324-L6328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6324-L6328)

```diff
-     var Qk = Gk(1500),
-       hk = Gk(68),
-       ck = Gk(87),
-       xk = Gk(1424),
-       Hk = Gk(1291),
+     var kV = FV(1649),
+       iV = FV(76),
+       lV = FV(89),
+       fV = FV(1565),
+       KV = FV(1414),
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6330-L6337` → after: `L6330-L6337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6330-L6337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6330-L6337) · [Before (L6330-L6337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6330-L6337)

```diff
-       dk = Gk(2300),
-       Zk = Gk(1807),
-       jk = Gk(1513),
-       Mk = Gk(1935),
-       nk = Gk(2202),
-       ek = Gk(1931),
-       Xk = Gk(1909),
-       Uk = Gk(1322);
+       IV = FV(2423),
+       dV = FV(1897),
+       XV = FV(1664),
+       MV = FV(1996),
+       LV = FV(2325),
+       jV = FV(1992),
+       RV = FV(1971),
+       eV = FV(1444);
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6348` → after: `L6348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6348) · [Before (L6348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6348)

```diff
-       } = (0, xk.F)(), [pk, qk] = (0, hk.useState)(!1), [Ck, Rk] = (0, hk.useState)({
+       } = (0, fV.D)(), [wV, oV] = (0, iV.useState)(!1), [OV, tV] = (0, iV.useState)({
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6361` → after: `L6361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6361) · [Before (L6361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6361)

```diff
-             if (null === kk || !(0, ek.d)(kk, mk)) return;
+             if (null === VV || !(0, jV.e)(VV, GV)) return;
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6378` → after: `L6378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6378) · [Before (L6378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6378)

```diff
-         if (pk) return (0, nk.b)("pointerdown", (kk => {
+         if (wV) return (0, LV.c)("pointerdown", (VV => {
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6389` → after: `L6389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6389) · [Before (L6389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6389)

```diff
-       }), [pk, Ck]), (0, jk.w)("popup", Pk, (() => {
+       }), [wV, OV]), (0, XV.v)("popup", qV, (() => {
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6393` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6393) · [Before (L6393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6393)

```diff
-       return pk && 0 !== Lk.length ? (0, ck.createPortal)((0, Uk.jsx)(Qk.c, {
+       return wV && 0 !== AV.length ? (0, lV.createPortal)((0, eV.jsx)(kV.e, {
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6401` → after: `L6401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6401) · [Before (L6401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6401)

```diff
-           width: `${gk}rem`,
+           width: `${gV}rem`,
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6418` → after: `L6418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6418) · [Before (L6418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6418)

```diff
-             children: [(0, Uk.jsx)(Zk.c, {
+             children: [(0, eV.jsx)(dV.e, {
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6425` → after: `L6425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6425) · [Before (L6425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6425)

```diff
-       }), (0, Xk.c)()) : null
+       }), (0, RV.d)()) : null
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6428` → after: `L6428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6428) · [Before (L6428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6428)

```diff
-   42159: (kk, mk, Gk) => {
+   42197: (VV, GV, FV) => {
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6432-L6435` → after: `L6432-L6435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6432-L6435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6432-L6435) · [Before (L6432-L6435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6432-L6435)

```diff
-     var Qk = Gk(2600),
-       hk = Gk(4275),
-       ck = Gk(42168),
-       xk = Gk(42175);
+     var kV = FV(2674),
+       iV = FV(4316),
+       lV = FV(42204),
+       fV = FV(42213);
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6502` → after: `L6502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6502) · [Before (L6502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6502)

```diff
-           return null !== (Gk = null !== (Qk = kk.here.find((kk => kk.name === mk))) && void 0 !== Qk ? Qk : kk.away.find((kk => kk.name === mk))) && void 0 !== Gk ? Gk : null
+           return null !== (FV = null !== (kV = VV.here.find((VV => VV.name === GV))) && void 0 !== kV ? kV : VV.away.find((VV => VV.name === GV))) && void 0 !== FV ? FV : null
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6520) · [Before (L6520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6520)

```diff
-       const Zk = null !== Qk && (0, xk.h)(Qk).length > 0;
+       const dV = null !== kV && (0, fV.k)(kV).length > 0;
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6539` → after: `L6539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6539) · [Before (L6539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6539)

```diff
-       return Zk(null !== (mk = Qk.c.get("lobbyManage")) && void 0 !== mk ? mk : null, kk)
+       return dV(null !== (GV = kV.b.get("lobbyManage")) && void 0 !== GV ? GV : null, VV)
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6542` → after: `L6542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6542) · [Before (L6542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6542)

```diff
-   42168: (kk, mk, Gk) => {
+   42204: (VV, GV, FV) => {
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6544` → after: `L6544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6544) · [Before (L6544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6544)

```diff
-       d: () => Zk,
+       c: () => dV,
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6547-L6549` → after: `L6547-L6549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6547-L6549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6547-L6549) · [Before (L6547-L6549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6547-L6549)

```diff
-     var Qk = Gk(1935),
-       hk = Gk(2600),
-       ck = Gk(2579);
+     var kV = FV(1996),
+       iV = FV(2674),
+       lV = FV(2645);
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6562` → after: `L6562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6562) · [Before (L6562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6562)

```diff
-           Jk = hk.c.subscribe("lobbyManage", (kk => {
+           yV = iV.b.subscribe("lobbyManage", (VV => {
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6565` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6565) · [Before (L6565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6565)

```diff
-               return null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.results.find((kk => kk.requestId === mk))) && void 0 !== Gk ? Gk : null
+               return null !== (FV = null === VV || void 0 === VV ? void 0 : VV.results.find((VV => VV.requestId === GV))) && void 0 !== FV ? FV : null
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6588` → after: `L6588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6588) · [Before (L6588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6588)

```diff
-         return this.statuses.delete(mk), this.pending.set(mk, (null !== (Qk = this.pending.get(mk)) && void 0 !== Qk ? Qk : 0) + 1), this.sendAction(kk).then((kk => {
+         return this.statuses.delete(GV), this.pending.set(GV, (null !== (kV = this.pending.get(GV)) && void 0 !== kV ? kV : 0) + 1), this.sendAction(VV).then((VV => {
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6590` → after: `L6590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6590) · [Before (L6590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6590)

```diff
-           const hk = null !== kk && void 0 !== kk ? kk : {
+           const iV = null !== VV && void 0 !== VV ? VV : {
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6595` → after: `L6595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6595) · [Before (L6595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6595)

```diff
-             ck = (null !== (Qk = this.pending.get(mk)) && void 0 !== Qk ? Qk : 1) - 1;
+             lV = (null !== (kV = this.pending.get(GV)) && void 0 !== kV ? kV : 1) - 1;
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6618` → after: `L6618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6618) · [Before (L6618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6618)

```diff
-           kk = Math.min(null !== (mk = kk) && void 0 !== mk ? mk : 1 / 0, Gk.until)
+           VV = Math.min(null !== (GV = VV) && void 0 !== GV ? GV : 1 / 0, FV.until)
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6634` → after: `L6634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6634) · [Before (L6634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6634)

```diff
-   42175: (kk, mk, Gk) => {
+   42213: (VV, GV, FV) => {
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6641-L6642` → after: `L6639-L6642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6639-L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6639-L6642) · [Before (L6641-L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6641-L6642)

```diff
-       j: () => Qk,
-       n: () => ck
+       k: () => IV,
+       l: () => fV,
+       m: () => kV,
+       q: () => lV
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6708` → after: `L6708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6708) · [Before (L6708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6708)

```diff
-       return mk.some((mk => mk !== kk.role)) ? mk : []
+       return GV.some((GV => GV !== VV.role)) ? GV : []
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6734` → after: `L6734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6734) · [Before (L6734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6734)

```diff
-   42559: (kk, mk, Gk) => {
+   42550: (VV, GV, FV) => {
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6736-L6737` → after: `L6736-L6737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6736-L6737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6736-L6737) · [Before (L6736-L6737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6736-L6737)

```diff
-       b: () => xk,
-       e: () => Hk
+       d: () => fV,
+       h: () => KV
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6739-L6741` → after: `L6739-L6741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6739-L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6739-L6741) · [Before (L6739-L6741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6739-L6741)

```diff
-     var Qk = Gk(68),
-       hk = Gk(4249),
-       ck = Gk(42168);
+     var kV = FV(76),
+       iV = FV(4304),
+       lV = FV(42204);
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6744` → after: `L6744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6744) · [Before (L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6744)

```diff
-       const kk = (0, hk.n)("lobbyManage"),
+       const VV = (0, iV.l)("lobbyManage"),
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6746` → after: `L6746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6746) · [Before (L6746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6746)

```diff
-         [xk] = (0, Qk.useState)((() => new ck.d(Gk)));
+         [fV] = (0, kV.useState)((() => new lV.c(FV)));
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6759` → after: `L6759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6759) · [Before (L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6759)

```diff
-           const hk = xk.send(kk, mk, null !== Qk && void 0 !== Qk ? Qk : null);
+           const iV = fV.send(VV, GV, null !== kV && void 0 !== kV ? kV : null);
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6785` → after: `L6785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6785) · [Before (L6785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6785)

```diff
-   38753: (kk, mk, Gk) => {
+   38867: (VV, GV, FV) => {
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6787-L6788` → after: `L6787-L6788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6787-L6788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6787-L6788) · [Before (L6787-L6788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6787-L6788)

```diff
-       c: () => Mk,
-       e: () => ek
+       d: () => MV,
+       f: () => jV
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6790-L6798` → after: `L6790-L6798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6790-L6798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6790-L6798) · [Before (L6790-L6798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6790-L6798)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1757),
-       ck = Gk(1424),
-       xk = Gk(1922),
-       Hk = Gk(6471),
-       Jk = Gk(7932),
-       dk = Gk(1500),
-       Zk = Gk(1533),
-       jk = Gk(1322);
+     var kV = FV(76),
+       iV = FV(1863),
+       lV = FV(1565),
+       fV = FV(1988),
+       KV = FV(6512),
+       yV = FV(8007),
+       IV = FV(1649),
+       dV = FV(1683),
+       XV = FV(1444);
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6810` → after: `L6810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6810) · [Before (L6810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6810)

```diff
-       } = (0, ck.F)();
+       } = (0, lV.D)();
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6813` → after: `L6813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6813) · [Before (L6813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6813)

```diff
-         children: [mk && (0, jk.jsx)(xk.b, {}), !mk && 0 === Gk.length && (0, jk.jsx)("div", {
+         children: [GV && (0, XV.jsx)(fV.c, {}), !GV && 0 === FV.length && (0, XV.jsx)("div", {
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6816` → after: `L6816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6816) · [Before (L6816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6816)

```diff
-         }), !mk && Gk.map((kk => (0, jk.jsx)(Hk.c, {
+         }), !GV && FV.map((VV => (0, XV.jsx)(KV.f, {
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6845` → after: `L6845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6845) · [Before (L6845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6845)

```diff
-       } = (0, ck.F)(), [Hk, nk] = (0, Qk.useState)(null);
+       } = (0, lV.D)(), [KV, LV] = (0, kV.useState)(null);
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6858` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6858) · [Before (L6858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6858)

```diff
-             }), (0, jk.jsx)(dk.c, {
+             }), (0, XV.jsx)(IV.e, {
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6871` → after: `L6871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6871) · [Before (L6871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6871)

```diff
-         }), null !== Hk && (0, jk.jsx)(Jk.j, {
+         }), null !== KV && (0, XV.jsx)(yV.h, {
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6902` → after: `L6902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6902) · [Before (L6902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6902)

```diff
-   38892: (kk, mk, Gk) => {
+   39026: (VV, GV, FV) => {
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6904-L6907` → after: `L6904-L6907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6904-L6907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6904-L6907) · [Before (L6904-L6907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6904-L6907)

```diff
-       b: () => Lk,
-       c: () => Rk,
-       e: () => Pk,
-       i: () => ek
+       d: () => AV,
+       h: () => tV,
+       i: () => qV,
+       k: () => jV
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6909` → after: `L6909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6909) · [Before (L6909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6909)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6911-L6919` → after: `L6911-L6919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6911-L6919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6911-L6919) · [Before (L6911-L6919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6911-L6919)

```diff
-       ck = Gk(68),
-       xk = Gk(87),
-       Hk = Gk(1778),
-       Jk = Gk(1913),
-       dk = Gk(1770),
-       Zk = Gk(1513),
-       jk = Gk(1424),
-       Mk = Gk(38899),
-       nk = Gk(1322);
+       lV = FV(76),
+       fV = FV(89),
+       KV = FV(1880),
+       yV = FV(1979),
+       IV = FV(1878),
+       dV = FV(1664),
+       XV = FV(1565),
+       MV = FV(39031),
+       LV = FV(1444);
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6922-L6924` → after: `L6922-L6924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6922-L6924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6922-L6924) · [Before (L6922-L6924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6922-L6924)

```diff
-       const [mk, Gk] = (0, ck.useState)((() => (0, Mk.o)(kk)));
-       return (0, ck.useEffect)((() => (Gk((0, Mk.o)(kk)), (0, Mk.K)((() => {
-         Gk((0, Mk.o)(kk))
+       const [GV, FV] = (0, lV.useState)((() => (0, MV.r)(VV)));
+       return (0, lV.useEffect)((() => (FV((0, MV.r)(VV)), (0, MV.Q)((() => {
+         FV((0, MV.r)(VV))
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6943` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6943) · [Before (L6943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6943)

```diff
-       const Gk = (0, Mk.p)(kk),
+       const FV = (0, MV.u)(VV),
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6945` → after: `L6945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6945) · [Before (L6945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6945)

```diff
-       return !Gk.slice(Qk + 1).some((mk => (0, Mk.w)(kk, mk)))
+       return !FV.slice(kV + 1).some((GV => (0, MV.D)(VV, GV)))
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6955` → after: `L6955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6955) · [Before (L6955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6955)

```diff
-       const Jk = mk && (0, Mk.u)(hk, ck),
+       const yV = GV && (0, MV.z)(iV, lV),
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6957` → after: `L6957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6957) · [Before (L6957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6957)

```diff
-         jk = xk ? Qk : Gk;
+         XV = fV ? kV : FV;
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6960` → after: `L6960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6960) · [Before (L6960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6960)

```diff
-         null === Hk || void 0 === Hk || Hk(), (0, Mk.s)(hk, ck)
+         null === KV || void 0 === KV || KV(), (0, MV.w)(iV, lV)
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6962-L6963` → after: `L6962-L6963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6962-L6963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6962-L6963) · [Before (L6962-L6963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6962-L6963)

```diff
-         (0, Mk.m)(hk)
-       }), (0, Zk.w)("popup", null !== jk && void 0 !== jk ? jk : Gk, nk, mk && null !== jk, null, Jk ? void 0 : "controller:menusSkipTutorial")
+         (0, MV.n)(iV)
+       }), (0, dV.v)("popup", null !== XV && void 0 !== XV ? XV : FV, LV, GV && null !== XV, null, yV ? void 0 : "controller:menusSkipTutorial")
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6976` → after: `L6976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6976) · [Before (L6976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6976)

```diff
-       } = (0, jk.F)(), Hk = gk(mk, Gk);
+       } = (0, XV.D)(), KV = gV(GV, FV);
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6983` → after: `L6983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6983) · [Before (L6983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6983)

```diff
-           children: [(0, Mk.u)(mk, Gk) && (0, nk.jsx)(Jk.f, {
+           children: [(0, MV.z)(GV, FV) && (0, LV.jsx)(yV.e, {
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6986` → after: `L6986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6986) · [Before (L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6986)

```diff
-               null === ck || void 0 === ck || ck(), (0, Mk.s)(mk, Gk)
+               null === lV || void 0 === lV || lV(), (0, MV.w)(GV, FV)
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6992` → after: `L6992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6992) · [Before (L6992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6992)

```diff
-               (0, Mk.e)(Gk)
+               (0, MV.i)(FV)
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6996` → after: `L6996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6996) · [Before (L6996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6996)

```diff
-           }), !Hk && (0, nk.jsx)(Jk.f, {
+           }), !KV && (0, LV.jsx)(yV.e, {
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L6999` → after: `L6999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R6999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L6999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L6999) · [Before (L6999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L6999)

```diff
-               (0, Mk.m)(mk)
+               (0, MV.n)(GV)
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7070` → after: `L7070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7070) · [Before (L7070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7070)

```diff
-       } = (0, Hk.e)({
+       } = (0, KV.c)({
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7130` → after: `L7130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7130) · [Before (L7130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7130)

```diff
-       }), (0, dk.o)())
+       }), (0, IV.n)())
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7171` → after: `L7171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7171) · [Before (L7171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7171)

```diff
-       }), (0, dk.o)()) : null
+       }), (0, IV.n)()) : null
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7174` → after: `L7174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7174) · [Before (L7174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7174)

```diff
-   42183: (kk, mk, Gk) => {
+   42215: (VV, GV, FV) => {
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7176-L7178` → after: `L7176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7176) · [Before (L7176-L7178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7176-L7178)

```diff
-       e: () => Jk,
-       f: () => Xk,
-       g: () => Zk,
+       d: () => yV,
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7180` → after: `L7178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7178) · [Before (L7180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7180)

```diff
-       i: () => jk,
+       l: () => dV,
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7182-L7183` → after: `L7180-L7183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7180-L7183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7180-L7183) · [Before (L7182-L7183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7182-L7183)

```diff
-       o: () => xk,
-       p: () => nk
+       q: () => XV,
+       t: () => jV,
+       x: () => fV,
+       z: () => LV
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7185` → after: `L7185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7185) · [Before (L7185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7185)

```diff
-     var Qk = Gk(2300);
+     var kV = FV(2423);
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7229` → after: `L7229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7229) · [Before (L7229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7229)

```diff
-   42519: (kk, mk, Gk) => {
+   42512: (VV, GV, FV) => {
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7231` → after: `L7231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7231) · [Before (L7231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7231)

```diff
-       c: () => xk
+       d: () => fV
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7233-L7235` → after: `L7233-L7235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7233-L7235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7233-L7235) · [Before (L7233-L7235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7233-L7235)

```diff
-     var Qk = Gk(2609),
-       hk = Gk(2600),
-       ck = Gk(2579);
+     var kV = FV(2678),
+       iV = FV(2674),
+       lV = FV(2645);
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7239` → after: `L7239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7239) · [Before (L7239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7239)

```diff
-       const Gk = null === (kk = hk.c.get("shopInfo")) || void 0 === kk || null === (mk = kk[Qk.n]) || void 0 === mk ? void 0 : mk.items[Qk.p];
+       const FV = null === (VV = iV.b.get("shopInfo")) || void 0 === VV || null === (GV = VV[kV.n]) || void 0 === GV ? void 0 : GV.items[kV.o];
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7241` → after: `L7241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7241) · [Before (L7241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7241)

```diff
-         ej: "//export",
+         Nd: "//export",
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7245` → after: `L7245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7245) · [Before (L7245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7245)

```diff
-         itemKey: Qk.p,
+         itemKey: kV.o,
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7250` → after: `L7250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7250) · [Before (L7250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7250)

```diff
-   38899: (kk, mk, Gk) => {
+   39031: (VV, GV, FV) => {
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7252-L7256` → after: `L7252-L7257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7252-L7257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7252-L7257) · [Before (L7252-L7256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7252-L7256)

```diff
-       B: () => Yk,
-       E: () => Ok,
-       G: () => wk,
-       K: () => Kk,
-       c: () => Jk,
+       D: () => TV,
+       F: () => JV,
+       I: () => EV,
+       L: () => uV,
+       O: () => UV,
+       Q: () => rV,
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7260-L7262` → after: `L7261-L7262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7261-L7262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7261-L7262) · [Before (L7260-L7262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7260-L7262)

```diff
-       o: () => Ik,
-       p: () => Rk,
-       s: () => Dk,
+       n: () => CV,
+       r: () => cV,
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7267` → after: `L7267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7267) · [Before (L7267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7267)

```diff
-     var Qk = Gk(39);
+     var kV = FV(36);
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7309` → after: `L7309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7309) · [Before (L7309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7309)

```diff
-           ..."object" === typeof kk && null !== kk ? kk : {}
+           ..."object" === typeof VV && null !== VV ? VV : {}
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7324` → after: `L7324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7324) · [Before (L7324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7324)

```diff
-       return "docsOverview" === kk ? ck : "aiHelperOverview" === kk ? xk : nk ? hk[nk] : []
+       return "docsOverview" === VV ? lV : "aiHelperOverview" === VV ? fV : LV ? iV[LV] : []
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7338` → after: `L7338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7338) · [Before (L7338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7338)

```diff
-           return Uk ? Uk.name === kk : "welcome" === kk
+           return eV ? eV.name === VV : "welcome" === VV
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7347` → after: `L7347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7347) · [Before (L7347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7347)

```diff
-       return null !== (mk = Rk(kk).find((mk => ik(kk, mk)))) && void 0 !== mk ? mk : null
+       return null !== (GV = tV(VV).find((GV => TV(VV, GV)))) && void 0 !== GV ? GV : null
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7399` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7399) · [Before (L7399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7399)

```diff
-       const Gk = mk ? kk : nk === kk ? null : nk;
+       const FV = GV ? VV : LV === VV ? null : LV;
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7413` → after: `L7413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7413) · [Before (L7413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7413)

```diff
-   41571: (kk, mk, Gk) => {
+   41595: (VV, GV, FV) => {
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7416-L7422` → after: `L7416-L7421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7416-L7421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7416-L7421) · [Before (L7416-L7422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7416-L7422)

```diff
-       D: () => pk,
-       H: () => gk,
-       L: () => lk,
-       P: () => Ck,
-       c: () => hk,
-       g: () => ek,
-       h: () => xk,
+       E: () => wV,
+       G: () => gV,
+       K: () => YV,
+       O: () => OV,
+       e: () => iV,
+       f: () => jV,
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7424-L7428` → after: `L7423-L7428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7423-L7428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7423-L7428) · [Before (L7424-L7428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7424-L7428)

```diff
-       l: () => qk,
-       n: () => Mk,
-       q: () => Rk,
-       u: () => ck,
-       y: () => Zk
+       m: () => RV,
+       p: () => oV,
+       r: () => MV,
+       t: () => tV,
+       v: () => lV,
+       w: () => dV
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7430` → after: `L7430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7430) · [Before (L7430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7430)

```diff
-     var Qk = Gk(2542);
+     var kV = FV(2603);
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7449` → after: `L7449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7449) · [Before (L7449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7449)

```diff
-       return (0, Qk.o)(kk.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+       return (0, kV.p)(VV.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7519` → after: `L7519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7519) · [Before (L7519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7519)

```diff
-       jj: {
+       Hf: {
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7540` → after: `L7540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7540) · [Before (L7540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7540)

```diff
-       (hk || Qk) && (kk = kk.slice(0, null !== hk && void 0 !== hk ? hk : mk * Gk));
+       (iV || kV) && (VV = VV.slice(0, null !== iV && void 0 !== iV ? iV : GV * FV));
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7550` → after: `L7550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7550) · [Before (L7550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7550)

```diff
-   42598: (kk, mk, Gk) => {
+   42579: (VV, GV, FV) => {
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7552` → after: `L7552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7552) · [Before (L7552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7552)

```diff
-       return null === kk || null === mk ? kk === mk : kk[0] === mk[0] && kk[1] === mk[1] && kk[2] === mk[2]
+       return null === VV || null === GV ? VV === GV : VV[0] === GV[0] && VV[1] === GV[1] && VV[2] === GV[2]
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7559-L7560` → after: `L7559-L7560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7559-L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7559-L7560) · [Before (L7559-L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7559-L7560)

```diff
-       d: () => hk,
-       h: () => Qk
+       e: () => iV,
+       f: () => kV
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7563` → after: `L7563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7563) · [Before (L7563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7563)

```diff
-   42524: (kk, mk, Gk) => {
+   42520: (VV, GV, FV) => {
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7565-L7566` → after: `L7565-L7566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7565-L7566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7565-L7566) · [Before (L7565-L7566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7565-L7566)

```diff
-       e: () => Jk,
-       f: () => Hk
+       c: () => yV,
+       g: () => KV
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7668` → after: `L7668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7668) · [Before (L7668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7668)

```diff
-   42535: (kk, mk, Gk) => {
+   42531: (VV, GV, FV) => {
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7672-L7673` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7671) · [Before (L7672-L7673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7672-L7673)

```diff
-       h: () => xk,
-       i: () => ck,
+       f: () => KV,
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7676` → after: `L7675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7675) · [Before (L7676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7676)

```diff
-       n: () => ek,
+       q: () => dV,
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7678` → after: `L7677-L7678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7677) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7677-L7678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7677-L7678) · [Before (L7678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7678)

```diff
-       u: () => Mk
+       v: () => LV,
+       w: () => MV
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7680` → after: `L7680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7680) · [Before (L7680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7680)

```diff
-     var Qk = Gk(767);
+     var kV = FV(799);
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7688` → after: `L7688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7688) · [Before (L7688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7688)

```diff
-       return kk === Qk.h || kk === Qk.i
+       return VV === kV.c || VV === kV.f
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7692` → after: `L7692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7692) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7692) · [Before (L7692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7692)

```diff
-       return kk === Qk.h && mk === Qk.i || kk === Qk.i && mk === Qk.h
+       return VV === kV.c && GV === kV.f || VV === kV.f && GV === kV.c
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7696-L7698` → after: `L7696-L7698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7696-L7698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7696-L7698) · [Before (L7696-L7698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7696-L7698)

```diff
-       const mk = Qk.i in kk,
-         Gk = Qk.h in kk;
-       return mk && Gk ? null : mk ? Qk.i : Gk ? Qk.h : null
+       const GV = kV.f in VV,
+         FV = kV.c in VV;
+       return GV && FV ? null : GV ? kV.f : FV ? kV.c : null
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7702-L7703` → after: `L7702-L7703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7702-L7703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7702-L7703) · [Before (L7702-L7703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7702-L7703)

```diff
-       const Qk = `${mk}/`;
-       return kk.filter((kk => kk.startsWith(Qk))).map((kk => [kk, `${Gk}/${kk.slice(Qk.length)}`]))
+       const kV = `${GV}/`;
+       return VV.filter((VV => VV.startsWith(kV))).map((VV => [VV, `${FV}/${VV.slice(kV.length)}`]))
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7714` → after: `L7714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7714) · [Before (L7714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7714)

```diff
-       return `${jk}${kk}`
+       return `${XV}${VV}`
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7718` → after: `L7718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7718) · [Before (L7718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7718)

```diff
-       return `/node_modules/@plugins/${kk}/${mk}`
+       return `/node_modules/@plugins/${VV}/${GV}`
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7726` → after: `L7726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7726) · [Before (L7726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7726)

```diff
-       }(mk) ? mk : null
+       }(GV) ? GV : null
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7729` → after: `L7729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7729) · [Before (L7729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7729)

```diff
-   42541: (kk, mk, Gk) => {
+   42537: (VV, GV, FV) => {
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7731-L7735` → after: `L7731-L7735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7731-L7735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7731-L7735) · [Before (L7731-L7735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7731-L7735)

```diff
-       e: () => Hk,
-       h: () => hk,
-       k: () => xk,
-       l: () => Jk,
-       n: () => ck
+       b: () => KV,
+       f: () => iV,
+       j: () => fV,
+       n: () => yV,
+       p: () => lV
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7737` → after: `L7737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7737) · [Before (L7737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7737)

```diff
-     var Qk = Gk(4243);
+     var kV = FV(4299);
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7743` → after: `L7743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7743) · [Before (L7743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7743)

```diff
-       return kk.endsWith(".bloxdschem") && (0, Qk.n)(kk.slice(0, -11) + ".ts") && kk.length <= 64
+       return VV.endsWith(".bloxdschem") && (0, kV.v)(VV.slice(0, -11) + ".ts") && VV.length <= 64
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L7750` → after: `L7750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R7750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L7750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/265.js#L7750) · [Before (L7750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/265.js#L7750)

```diff
-   42191: () => {}
+   42217: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L4)

```diff
-   38775: (kk, mk, Gk) => {
+   38899: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L9-L10)

```diff
-     var Qk = Gk(215),
-       hk = Gk(439);
+     var kV = FV(545),
+       iV = FV(481);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L79` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L97) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L79)

```diff
-           menu: hk.p.COSMETIC_SHOP
+           menu: iV.j.COSMETIC_SHOP
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L86` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L104) · [Before (L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L86)

```diff
-             menu: hk.p.COSMETIC_SHOP
+             menu: iV.j.COSMETIC_SHOP
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L175` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L193) · [Before (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L175)

```diff
-           menu: hk.p.COSMETIC_SHOP
+           menu: iV.j.COSMETIC_SHOP
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L182` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L200) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L182)

```diff
-             menu: hk.p.COSMETIC_SHOP
+             menu: iV.j.COSMETIC_SHOP
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L330` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L348) · [Before (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L330)

```diff
-         date: Qk.c,
+         date: kV.b,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L356` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L374) · [Before (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L356)

```diff
-             menu: hk.p.SOCIAL
+             menu: iV.j.SOCIAL
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1024` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L1042) · [Before (L1024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L1024)

```diff
-             menu: hk.p.COSMETIC_SHOP
+             menu: iV.j.COSMETIC_SHOP
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1038` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L1056) · [Before (L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L1038)

```diff
-             menu: hk.p.COSMETIC_SHOP
+             menu: iV.j.COSMETIC_SHOP
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1114` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L1132) · [Before (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L1114)

```diff
-             menu: hk.p.COSMETIC_SHOP
+             menu: iV.j.COSMETIC_SHOP
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1294` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L1312) · [Before (L1294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L1294)

```diff
-             menu: hk.p.COSMETIC_SHOP
+             menu: iV.j.COSMETIC_SHOP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1586` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L1604) · [Before (L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L1586)

```diff
-         description: `1v1 Fights (previously known as Ranked PvP) has been updated!\n\t${ck}\u2022\tRANKS! What rank will you be?\n\t${ck}\u2022\tNew Mode: Build Fight! Use spikes and nets to win in a whole different way!\n\t${ck}\u2022\tDuels has become Sword Fight! How much can … [truncated]
+         description: `1v1 Fights (previously known as Ranked PvP) has been updated!\n\t${lV}\u2022\tRANKS! What rank will you be?\n\t${lV}\u2022\tNew Mode: Build Fight! Use spikes and nets to win in a whole different way!\n\t${lV}\u2022\tDuels has become Sword Fight! How much can … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1614` → after: `L1632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L1632) · [Before (L1614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L1614)

```diff
-         description: `Ranked PvP is here!\n\t${ck}\u2022\tPlay 1v1 Duels or 2v2 Bridge to test your skills!\n\t${ck}\u2022\tPlay your placement games to get an MMR value!\n\t${ck}\u2022\tCan you get a higher MMR than Arthur? (he's cracked)`,
+         description: `Ranked PvP is here!\n\t${lV}\u2022\tPlay 1v1 Duels or 2v2 Bridge to test your skills!\n\t${lV}\u2022\tPlay your placement games to get an MMR value!\n\t${lV}\u2022\tCan you get a higher MMR than Arthur? (he's cracked)`,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1710` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L1728) · [Before (L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L1710)

```diff
-         description: `Bunch of new stuff for One Block for you!\n\t\u2022\tCross-Lobby Islands!\n\t${ck}\u2022\tYou can now migrate your island to any lobby you want!\n\t${ck}\u2022\tYou can also freely switch between your different islands at any time.\n\t${ck}\u2022\tUse the Is … [truncated]
+         description: `Bunch of new stuff for One Block for you!\n\t\u2022\tCross-Lobby Islands!\n\t${lV}\u2022\tYou can now migrate your island to any lobby you want!\n\t${lV}\u2022\tYou can also freely switch between your different islands at any time.\n\t${lV}\u2022\tUse the Is … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1942` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L1960) · [Before (L1942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L1942)

```diff
-             menu: hk.p.CUSTOMISATION
+             menu: iV.j.CUSTOMISATION
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L1962` → after: `L1980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R1980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L1980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/266.js#L1980) · [Before (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/266.js#L1962)

```diff
-             menu: hk.p.CUSTOMISATION
+             menu: iV.j.CUSTOMISATION
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   38777: (kk, mk, Gk) => {
+   38905: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/267.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/267.js#L8-L9)

```diff
-     var Qk = Gk(1561),
-       hk = Gk(38783);
+     var kV = FV(1699),
+       iV = FV(38910);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/267.js#L22) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/267.js#L22)

```diff
-   38783: (kk, mk, Gk) => {
+   38910: (VV, GV, FV) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/267.js#L26-L27) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/267.js#L26-L27)

```diff
-     var Qk = Gk(3117),
-       hk = Gk(948);
+     var kV = FV(3143),
+       iV = FV(989);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/267.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/267.js#L36-L37)

```diff
-         gpu: null !== (kk = (0, hk.A)()) && void 0 !== kk ? kk : "unknown",
-         deviceMemory: ck((0, Qk.v)()),
+         gpu: null !== (VV = (0, iV.v)()) && void 0 !== VV ? VV : "unknown",
+         deviceMemory: lV((0, kV.n)()),
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/268.js#L4)

```diff
-   38783: (kk, mk, Gk) => {
+   38910: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/268.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/268.js#L8-L9)

```diff
-     var Qk = Gk(3117),
-       hk = Gk(948);
+     var kV = FV(3143),
+       iV = FV(989);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/268.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/268.js#L18-L19)

```diff
-         gpu: null !== (kk = (0, hk.A)()) && void 0 !== kk ? kk : "unknown",
-         deviceMemory: ck((0, Qk.v)()),
+         gpu: null !== (VV = (0, iV.v)()) && void 0 !== VV ? VV : "unknown",
+         deviceMemory: lV((0, kV.n)()),
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L4)

```diff
-   54524: (kk, mk, Gk) => {
+   54394: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L8)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(1414),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L10-L22` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L10-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L10-L22) · [Before (L10-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L10-L22)

```diff
-       ck = Gk(68),
-       xk = Gk(5760),
-       Hk = Gk(767),
-       Jk = Gk(4606),
-       dk = Gk(4504),
-       Zk = Gk(39215),
-       jk = Gk(5712),
-       Mk = Gk(4513),
-       nk = Gk(1561),
-       ek = Gk(4500),
-       Xk = Gk(4506),
-       Uk = Gk(38783),
-       gk = Gk(1322);
+       lV = FV(76),
+       fV = FV(5753),
+       KV = FV(799),
+       yV = FV(4661),
+       IV = FV(4554),
+       dV = FV(39350),
+       XV = FV(5705),
+       MV = FV(4576),
+       LV = FV(1699),
+       jV = FV(4552),
+       RV = FV(4562),
+       eV = FV(38910),
+       gV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L35)

```diff
-           client: Zk.g.client(),
+           client: dV.f.client(),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L52)

```diff
-         ij: Lk,
+         Qd: AV,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L60) · [Before (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L60)

```diff
-         xx: ak = !1
+         OF: CV = !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L66` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L66) · [Before (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L66)

```diff
-         } = (0, xk.b)(wk),
+         } = (0, fV.d)(UV),
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L103-L104` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L103-L104) · [Before (L103-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L103-L104)

```diff
-         Xm = Object.keys(Kk.current).length > 0 ? Kk.current : null !== Sk && void 0 !== Sk ? Sk : {},
-         Um = null !== nm && void 0 !== nm ? nm : (0, Xk.v)(Xm, Pk),
+         jG = Object.keys(rV.current).length > 0 ? rV.current : null !== BV && void 0 !== BV ? BV : {},
+         RG = null !== MG && void 0 !== MG ? MG : (0, RV.r)(jG, qV),
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L117-L118` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L117-L118) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L117-L118)

```diff
-             Gk && Ok.current === kk && em((0, Xk.v)(Kk.current, bk.current));
-             const hk = Promise.all(Hk.s.map((mk => kk.untilDrawn(mk)))),
+             FV && uV.current === VV && LG((0, RV.r)(rV.current, ZV.current));
+             const iV = Promise.all(KV.p.map((GV => VV.untilDrawn(GV)))),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L138) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L138)

```diff
-             Promise.race([Jk, xk]).then((kk => "capped" === kk ? kk : ck)).then((hk => {
+             Promise.race([yV, fV]).then((VV => "capped" === VV ? VV : lV)).then((iV => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L167)

```diff
-             for (const Qk of Hk.s) {
+             for (const kV of KV.p) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L169) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L169)

```diff
-               kk(Qk, null !== (Gk = mk[Qk]) && void 0 !== Gk ? Gk : (0, Jk.c)(Qk))
+               VV(kV, null !== (FV = GV[kV]) && void 0 !== FV ? FV : (0, yV.d)(kV))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L204) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L204)

```diff
-               (mm.current--, 0 === mm.current) && (null === (kk = Ok.current) || void 0 === kk || kk.setNametag(null !== (mk = rk.current) && void 0 !== mk ? mk : null))
+               (VG.current--, 0 === VG.current) && (null === (VV = uV.current) || void 0 === VV || VV.setNametag(null !== (GV = bV.current) && void 0 !== GV ? GV : null))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L209) · [Before (L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L209)

```diff
-         const kk = jk.e.register(Ck);
+         const VV = XV.c.register(OV);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L212) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L212)

```diff
-           const kk = Zk.g.openCharacter(wk.current, Rk);
+           const VV = dV.f.openCharacter(UV.current, tV);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L235)

```diff
-         for (const mk of Hk.s) {
+         for (const GV of KV.p) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L244)

```diff
-         Wk && Ok.current.playEmote(null !== Lk && void 0 !== Lk ? Lk : null)
+         PV && uV.current.playEmote(null !== AV && void 0 !== AV ? AV : null)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L248) · [Before (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L248)

```diff
-         Wk && 0 === mm.current && Ok.current.setNametag(null !== Tk && void 0 !== Tk ? Tk : null)
+         PV && 0 === VG.current && uV.current.setNametag(null !== pV && void 0 !== pV ? pV : null)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L263` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L263) · [Before (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L263)

```diff
-             yaw: (0, Xk.s)(Ik),
+             yaw: (0, RV.o)(cV),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L266) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L266)

```diff
-           }), (0, Mk.c)()) return () => {
+           }), (0, MV.e)()) return () => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L297) · [Before (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L297)

```diff
-   38783: (kk, mk, Gk) => {
+   38910: (VV, GV, FV) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L301-L302` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L301-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L301-L302) · [Before (L301-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L301-L302)

```diff
-     var Qk = Gk(3117),
-       hk = Gk(948);
+     var kV = FV(3143),
+       iV = FV(989);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L311-L312` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L311-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L311-L312) · [Before (L311-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L311-L312)

```diff
-         gpu: null !== (kk = (0, hk.A)()) && void 0 !== kk ? kk : "unknown",
-         deviceMemory: ck((0, Qk.v)()),
+         gpu: null !== (VV = (0, iV.v)()) && void 0 !== VV ? VV : "unknown",
+         deviceMemory: lV((0, kV.n)()),
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L317) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L317)

```diff
-   39223: (kk, mk, Gk) => {
+   39353: (VV, GV, FV) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L319-L320` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L319-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L319-L320) · [Before (L319-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L319-L320)

```diff
-       c: () => ck,
-       d: () => dk
+       b: () => lV,
+       c: () => IV
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L322-L323` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L322-L323) · [Before (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L322-L323)

```diff
-     var Qk = Gk(2024),
-       hk = Gk(4504);
+     var kV = FV(2099),
+       iV = FV(4554);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L329) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L329)

```diff
-         yaw: hk.e.store.yaw + (null !== (mk = Qk.c[kk].previewYaw) && void 0 !== mk ? mk : 0)
+         yaw: iV.e.store.yaw + (null !== (GV = kV.b[VV].previewYaw) && void 0 !== GV ? GV : 0)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L430) · [Before (L430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L430)

```diff
-         } : null !== (kk = null === (mk = (Gk = this.opened).drawWaitState) || void 0 === mk ? void 0 : mk.call(Gk)) && void 0 !== kk ? kk : {}
+         } : null !== (VV = null === (GV = (FV = this.opened).drawWaitState) || void 0 === GV ? void 0 : GV.call(FV)) && void 0 !== VV ? VV : {}
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L482) · [Before (L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L482)

```diff
-   39215: (kk, mk, Gk) => {
+   39350: (VV, GV, FV) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L484-L486` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L484-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L484-L486) · [Before (L484-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L484-L486)

```diff
-       e: () => Qk.c,
-       f: () => ck,
-       g: () => Qk.d
+       d: () => kV.b,
+       e: () => lV,
+       f: () => kV.c
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L488) · [Before (L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L488)

```diff
-     var Qk = Gk(39223);
+     var kV = FV(39353);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L494-L495` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L494-L495) · [Before (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L494-L495)

```diff
-         return Gk.e(228).then((() => Gk(13108))).then((kk => kk.loadWasmPreviews())).then((() => {
-           const mk = Qk.d.hostNow();
+         return FV.e(229).then((() => FV(13140))).then((VV => VV.loadWasmPreviews())).then((() => {
+           const GV = kV.c.hostNow();
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L515-L517` → after: `L515-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L515-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/269.js#L515-L517) · [Before (L515-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/269.js#L515-L517)

```diff
-       return Qk.d.openMobLineup(kk)
-     }
-     Qk.d.setDefaultHost((() => new hk))
+       return kV.c.openMobLineup(VV)
+     }
+     kV.c.setDefaultHost((() => new iV))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L7398` → after: `L4-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L51) · [Before (L4-L7398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L7398)

```diff
-   38785: function(module, __unused_webpack_exports, __webpack_require__) {
-     var n;
-     this || self, n = function() {
-       return function() {
-         var __webpack_modules__ = {
-             4264: function(kk, mk, Gk) {
-               kk.exports = Gk(7588)
-             },
-             5036: function(kk, mk, Gk) {
-               Gk(1719), Gk(5677), Gk(6394), Gk(5334), Gk(6969), Gk(2021), Gk(8328), Gk(2129);
-               var Qk = Gk(1287);
-               kk.exports = Qk.Promise
-             },
-             2582: function(kk, mk, Gk) {
-               Gk(1646), Gk(6394), Gk(2004), Gk(462), Gk(8407), Gk(2429), Gk(1172), Gk(8288), Gk(1274), Gk(8201), Gk(6626), Gk(3211), Gk(9952), Gk(15), Gk(9831), Gk(7521), Gk(2972), Gk(6956), Gk(5222), Gk(2257);
-               var Qk = Gk(1287);
- ... (7379 more removed lines; see GitHub link above)
+   38917: (VV, GV, FV) => {
+     FV.d(GV, {
+       encode: () => JV
+     });
+     var kV = (VV => (VV[VV.Border = -1] = "Border", VV[VV.Data = 0] = "Data", VV[VV.Function = 1] = "Function", VV[VV.Position = 2] = "Position", VV[VV.Timing = 3] = "Timing", VV[VV.Alignment = 4] = "Alignment", VV))(kV || {});
+     const iV = [1, 0],
+       lV = [2, 3],
+       fV = [3, 2],
+       KV = {
+         L: [0, 1],
+         M: iV,
+         Q: lV,
+         H: fV
+       },
+       yV = /^\d*$/,
+       IV = /^[A-Z0-9 $%*+./:-]*$/,
+ ... (32 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L7400-L10955` → after: `L53-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L53-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/270.js#L53-L131) · [Before (L7400-L10955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/270.js#L7400-L10955)

```diff
- 
-           function UG(kk, Gk, Qk) {
-             var hk = Gk.log,
-               ck = Gk.showTimestamps,
-               xk = void 0 !== ck && ck,
-               Jk = Gk.groupHeader,
-               dk = void 0 === Jk ? 0 : Jk,
-               Zk = (0, Hk.x)(),
-               jk = "",
-               Mk = function(kk, mk) {
-                 var Gk = "000" + kk;
-                 return Gk.substring(Gk.length - mk)
-               };
-             return (0, Hk.H3)((function() {
-               QG.use()
-             })), (0, Hk.ev)((function() {
- ... (3540 more removed lines; see GitHub link above)
+         }
+         this.mask = kV, this.applyMask(kV), this.drawFormatBits(kV)
+       }
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(VV, GV) {
+         return VV >= 0 && VV < this.size && GV >= 0 && GV < this.size && this.modules[GV][VV]
+       }
+       drawFunctionPatterns() {
+         for (let FV = 0; FV < this.size; FV++) this.setFunctionModule(6, FV, FV % 2 === 0, kV.Timing), this.setFunctionModule(FV, 6, FV % 2 === 0, kV.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const VV = this.getAlignmentPatternPositions(),
+           GV = VV.length;
+         for (let FV = 0; FV < GV; FV++)
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L10958-L11508` → after: `L134-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L134-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/270.js#L134-L156) · [Before (L10958-L11508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/270.js#L10958-L11508)

```diff
-           }
-           var Pc = function(kk) {
-               if (!kk || 0 === kk.length) return {};
-               for (var mk = {}, Gk = kk.split(";"), Qk = 0; Qk < Gk.length; Qk++) {
-                 var hk = Gk[Qk].indexOf("=");
-                 if (!(hk < 0)) {
-                   var ck = Gk[Qk].substring(0, hk).replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, ""),
-                     xk = Gk[Qk].substring(hk + 1, Gk[Qk].length);
-                   try {
-                     ck = decodeURIComponent(ck)
-                   } catch (kk) {}
-                   try {
-                     xk = decodeURIComponent(xk)
-                   } catch (kk) {}
-                   mk[ck] = xk
-                 }
- ... (535 more removed lines; see GitHub link above)
+           }(iV);
+         for (let XV = 0, MV = 0; XV < kV; XV++) {
+           const GV = VV.slice(MV, MV + KV - iV + (XV < fV ? 0 : 1));
+           MV += GV.length;
+           const FV = CV(GV, IV);
+           XV < fV && GV.push(0), yV.push(GV.concat(FV))
+         }
+         const dV = [];
+         for (let XV = 0; XV < yV[0].length; XV++) yV.forEach(((VV, GV) => {
+           (XV !== KV - iV || GV >= fV) && dV.push(VV[XV])
+         }));
+         return dV
+       }
+       drawCodewords(VV) {
+         if (VV.length !== Math.floor(mV(this.version) / 8)) throw new RangeError("Invalid argument");
+         let GV = 0;
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L11510-L11892` → after: `L158-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L158-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/270.js#L158-L423) · [Before (L11510-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/270.js#L11510-L11892)

```diff
-           }
- 
-           function bc(kk, Gk, Qk) {
-             var hk, ck = this && this.__awaiter || function(kk, mk, Gk, Qk) {
-                 return new(Gk || (Gk = Promise))((function(hk, ck) {
-                   function xk(kk) {
-                     try {
-                       Jk(Qk.next(kk))
-                     } catch (kk) {
-                       ck(kk)
-                     }
-                   }
- 
-                   function Hk(kk) {
-                     try {
-                       Jk(Qk.throw(kk))
- ... (367 more removed lines; see GitHub link above)
+         }
+       }
+       applyMask(VV) {
+         if (VV < 0 || VV > 7) throw new RangeError("Mask value out of range");
+         for (let GV = 0; GV < this.size; GV++)
+           for (let FV = 0; FV < this.size; FV++) {
+             let kV;
+             switch (VV) {
+               case 0:
+                 kV = (FV + GV) % 2 === 0;
+                 break;
+               case 1:
+                 kV = GV % 2 === 0;
+                 break;
+               case 2:
+                 kV = FV % 3 === 0;
+ ... (250 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L2)

```diff
- export const ids = [271];
+ export const ids = [270, 271];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L6) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L4-L8)

```diff
-   41982: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       isMoreOptionsInFooter: () => zk,
-       isOnboardingShort: () => Ak,
-       showOnboardingPopup: () => yk
+   39138: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => yV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L10-L32` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L12) · [Before (L10-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L10-L32)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
-       ck = Gk.n(hk),
-       xk = Gk(1424),
-       Hk = Gk(1520),
-       Jk = Gk(1757),
-       dk = Gk(2934),
-       Zk = Gk(1913),
-       jk = Gk(1533),
-       Mk = Gk(1111),
-       nk = Gk(6699),
-       ek = Gk(2024),
-       Xk = Gk(450),
-       Uk = Gk(2019),
-       gk = Gk(3305),
-       lk = Gk(1362),
- ... (7 more removed lines; see GitHub link above)
+     var kV = FV(5448),
+       iV = FV(1565),
+       lV = FV(5488),
+       fV = FV(1979),
+       KV = FV(1444);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L36-L37` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L16-L17) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L36-L37)

```diff
-         open: mk,
-         onToggle: Gk
+         text: GV,
+         shareLabel: FV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L41-L96` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L21) · [Before (L41-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L41-L96)

```diff
-       } = (0, xk.F)();
-       return (0, Lk.jsxs)("button", {
-         type: "button",
-         className: "OnboardingMoreOptions",
-         "aria-expanded": mk,
-         "aria-controls": mk ? ik : void 0,
-         onClick: () => {
-           mk || (0, nk.k)("more"), Gk()
-         },
-         children: [Qk("homePage:onboardingMoreOptions"), (0, Lk.jsx)(Pk.c, {
-           name: mk ? "caret-up" : "caret-down"
-         })]
-       })
-     }
-     const Tk = Object.entries(ek.c).filter((kk => {
-       let [, mk] = kk;
- ... (40 more removed lines; see GitHub link above)
+       } = (0, iV.D)(), [IV, dV] = (0, lV.j)(), XV = void 0 !== FV && (0, lV.f)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L98` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L23) · [Before (L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L98)

```diff
-         className: "OnboardingColours",
+         className: "CopyTextRow",
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L100` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L25) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L100)

```diff
-           className: "OnboardingColoursLabel",
+           className: "CopyTextRowText",
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L102-L125` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L27-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L27-L33) · [Before (L102-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L102-L125)

```diff
-         }), (0, Lk.jsx)("div", {
-           className: "OnboardingSwatches",
-           role: "radiogroup",
-           "aria-label": mk,
-           children: Gk.map(((kk, mk) => {
-             let {
-               rbg: Gk,
-               index: xk
-             } = kk;
-             return (0, Lk.jsx)("button", {
-               type: "button",
-               className: ck()("OnboardingSwatch", {
-                 OnboardingSwatchSelected: xk === Qk
-               }),
-               style: {
-                 backgroundColor: `rgb(${Gk.join(",")})`
- ... (8 more removed lines; see GitHub link above)
+         }), (0, KV.jsx)(fV.d, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             XV ? (0, lV.g)(GV, {
+               useShareSheet: !0,
+               onOutcome: VV => {
+                 "copied" === VV && dV()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L127-L128` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L35-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L35-L40) · [Before (L127-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L127-L128)

```diff
-             }, xk)
-           }))
+             }) : ((0, kV.f)(GV).catch((VV => {
+               console.error("Failed to copy text:", VV)
+             })), dV())
+           },
+           disabled: IV,
+           children: IV ? yV("general:copied") : XV ? FV : yV("general:copy")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L133-L210` → after: `L61-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L61-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L61-L74) · [Before (L133-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L133-L210)

```diff
-     function Ek(kk) {
-       let {
-         moreOptions: mk,
-         onToggleMoreOptions: Gk,
-         moreOptionsBelowPresets: hk
-       } = kk;
-       const {
-         t: Hk
-       } = (0, xk.F)(), {
-         userContext: Jk,
-         isUserContextUpdating: dk
-       } = (0, Rk.b)(), [, Zk] = (0, Qk.useReducer)((kk => kk + 1), 0), jk = (0, Qk.useRef)({}), Mk = (0, Qk.useRef)(null), ek = (0, Qk.useRef)({}), Uk = (0, Ck.b)(), gk = {
-         ...Jk.getPlayerCosmetics(),
-         ...Mk.current
-       }, Pk = (0, Qk.useRef)(null);
-       (0, Qk.useEffect)((() => {
- ... (62 more removed lines; see GitHub link above)
+     function jV() {
+       const [VV, GV] = (0, kV.useState)((() => {
+         if ((0, XV.m)(window.location.hostname, (0, dV.m)())) return window.location.href;
+         const VV = (0, dV.r)();
+         return null !== VV ? (0, XV.q)(window.location.href, VV) : void 0
+       }));
+       return (0, kV.useEffect)((() => {
+         if (void 0 !== VV) return;
+         let FV = !0;
+         return async function() {
+           if ((0, lV.n)(fV.c.localDomain)) return fV.c.localDomain;
+           try {
+             const VV = await fetch(lV.c, {
+                 cache: "no-store"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L212-L273` → after: `L76-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L76-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L76-L88) · [Before (L212-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L212-L273)

```diff
-               "aria-pressed": hk,
-               onClick: () => {
-                 (0, nk.k)(`preset.${Gk}`);
-                 const {
-                   eyes: kk,
-                   skin: mk
-                 } = jk.current;
-                 Ek({
-                   ...Qk,
-                   ...void 0 !== kk && {
-                     eyes: ak("eyes", Dk("eyes", Qk.eyes)[0], kk)
-                   },
-                   ...void 0 !== mk && {
-                     skin: ak("skin", "0", mk)
-                   }
-                 })
- ... (46 more removed lines; see GitHub link above)
+               {
+                 addresses: GV
+               } = await VV.json();
+             return Array.isArray(GV) && "string" === typeof GV[0] ? GV[0] : null
+           } catch (VV) {
+             return console.warn("The dev server gave no LAN address for the phone link", VV), null
+           }
+         }().then((VV => {
+           FV && GV((0, XV.o)(window.location.href, VV, (0, dV.m)()))
+         })), () => {
+           FV = !1
+         }
+       }), [VV]), VV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L280-L283` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L93) · [Before (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L280-L283)

```diff
-         disabled: mk,
-         loading: Gk,
-         onPress: Qk,
-         held: hk
+         text: GV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L286-L304` → after: `L96-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L96-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L96-L114) · [Before (L286-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L286-L304)

```diff
-         t: Hk
-       } = (0, xk.F)();
-       return (0, Lk.jsxs)("div", {
-         className: ck()("OnboardingSignIn", {
-           OnboardingSignInHeld: hk
-         }),
-         "aria-hidden": hk || void 0,
-         children: [(0, Lk.jsx)(Pk.c, {
-           className: "OnboardingSignInIcon",
-           name: "user"
-         }), (0, Lk.jsx)("div", {
-           className: "OnboardingSignInText",
-           children: Hk("appPrompts:signInTitleOptional")
-         }), (0, Lk.jsx)(Zk.d, {
-           className: "OnboardingSignInButton",
-           disabled: mk || hk,
- ... (3 more removed lines; see GitHub link above)
+         data: FV,
+         size: lV
+       } = (0, kV.useMemo)((() => (0, iV.encode)(GV, {
+         ecc: "M",
+         border: 4
+       })), [GV]), fV = FV.flatMap(((VV, GV) => VV.map(((VV, FV) => VV ? `M${FV} ${GV}h1v1h-1z` : "")))).join("");
+       return (0, MV.jsxs)("svg", {
+         className: "DevPhoneTestQr",
+         viewBox: `0 0 ${lV} ${lV}`,
+         shapeRendering: "crispEdges",
+         role: "img",
+         "aria-label": GV,
+         children: [(0, MV.jsx)("rect", {
+           width: lV,
+           height: lV,
+           fill: "white"
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L513-L514` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L121) · [Before (L513-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L513-L514)

```diff
-         onFinish: mk,
-         doneRef: Gk
+         onDismiss: GV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L516-L609` → after: `L123-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L123-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L123-L137) · [Before (L516-L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L516-L609)

```diff
-       const {
-         t: hk
-       } = (0, xk.F)(), [Jk, dk] = (0, Qk.useState)(!1), ek = (0, Qk.useRef)(!1), Xk = Vk((() => {
-         mk(ek.current)
-       })), Uk = kk => {
-         ek.current = kk, dk(kk), Xk.submit()
-       };
-       (0, Qk.useEffect)((() => {
-         !Xk.busy && Jk && dk(!1)
-       }), [Xk.busy, Jk]);
-       const gk = Xk.busy ? Jk ? "signIn" : "done" : null,
-         lk = kk => ({
-           loading: gk === kk,
-           disabled: !Xk.ready || null !== gk && gk !== kk
-         }),
-         pk = Xk.ready && !Xk.busy ? () => {
- ... (78 more removed lines; see GitHub link above)
+       const FV = jV(),
+         iV = (0, kV.useRef)({
+           run: 0,
+           at: -1 / 0
+         });
+       (0, yV.e)("skipped"), (0, kV.useEffect)((() => ((0, IV.w)(LV, {
+         overridesPause: !0
+       }), () => {
+         (0, IV.u)(LV)
+       })), []);
+       return (0, MV.jsxs)("div", {
+         className: "DevPhoneTestOverlay",
+         children: [(0, MV.jsxs)("h1", {
+           className: "DevPhoneTestTitle",
+           children: ["Test on your ", (0, MV.jsx)("span", {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L611` → after: `L139-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L139-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L139-L143) · [Before (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L611)

```diff
-               Uk(!1)
+               const VV = performance.now();
+               iV.current = {
+                 run: (0, XV.j)(iV.current.run, iV.current.at, VV),
+                 at: VV
+               }, iV.current.run >= XV.e && ((0, dV.b)(), GV())
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L613` → after: `L145-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L145-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L145-L158) · [Before (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L613)

```diff
-             children: hk("homePage:onboardingDone")
+             children: "p"
+           }), "hone"]
+         }), null === FV && (0, MV.jsx)("p", {
+           className: "DevPhoneTestBody",
+           children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
+         }), null !== FV && void 0 !== FV && (0, MV.jsxs)(MV.Fragment, {
+           children: [(0, MV.jsx)("p", {
+             className: "DevPhoneTestBody",
+             children: "Scan to open this page."
+           }), (0, MV.jsx)(RV, {
+             text: FV
+           }), (0, MV.jsx)(KV.c, {
+             text: FV,
+             shareLabel: "Send to phone"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L619` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L164) · [Before (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L619)

```diff
-   38809: (kk, mk, Gk) => {
+   38917: (VV, GV, FV) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L621-L622` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L166) · [Before (L621-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L621-L622)

```diff
-       c: () => Hk,
-       d: () => xk
+       encode: () => JV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L624-L628` → after: `L168-L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L168-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L168-L214) · [Before (L624-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L624-L628)

```diff
-     var Qk = Gk(2579),
-       hk = Gk(1958);
-     const ck = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
+     var kV = (VV => (VV[VV.Border = -1] = "Border", VV[VV.Data = 0] = "Data", VV[VV.Function = 1] = "Function", VV[VV.Position = 2] = "Position", VV[VV.Timing = 3] = "Timing", VV[VV.Alignment = 4] = "Alignment", VV))(kV || {});
+     const iV = [1, 0],
+       lV = [2, 3],
+       fV = [3, 2],
+       KV = {
+         L: [0, 1],
+         M: iV,
+         Q: lV,
+         H: fV
+       },
+       yV = /^\d*$/,
+       IV = /^[A-Z0-9 $%*+./:-]*$/,
+       dV = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
+       XV = 1,
+       MV = 40,
+       LV = [
+ ... (31 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L630-L639` → after: `L216-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L216-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L216-L221) · [Before (L630-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L630-L639)

```diff
-       save(kk, mk) {
-         kk !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = kk;
-         for (const [Qk, hk] of mk) this.pending.set(Qk, hk);
-         if (null !== this.timer) return;
-         const Gk = this.lastSentAt + 1100 - Date.now();
-         Gk <= 0 ? this.send(kk) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), Gk), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+       size;
+       mask;
+       modules = [];
+       types = [];
+       getModule(VV, GV) {
+         return VV >= 0 && VV < this.size && GV >= 0 && GV < this.size && this.modules[GV][VV]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L641-L642` → after: `L223-L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L223-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L223-L230) · [Before (L641-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L641-L642)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       drawFunctionPatterns() {
+         for (let FV = 0; FV < this.size; FV++) this.setFunctionModule(6, FV, FV % 2 === 0, kV.Timing), this.setFunctionModule(FV, 6, FV % 2 === 0, kV.Timing);
+         this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
+         const VV = this.getAlignmentPatternPositions(),
+           GV = VV.length;
+         for (let FV = 0; FV < GV; FV++)
+           for (let kV = 0; kV < GV; kV++) 0 === FV && 0 === kV || 0 === FV && kV === GV - 1 || FV === GV - 1 && 0 === kV || this.drawAlignmentPattern(VV[FV], VV[kV]);
+         this.drawFormatBits(0), this.drawVersion()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L644-L649` → after: `L232-L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L232-L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L232-L262) · [Before (L644-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L644-L649)

```diff
-       send(kk) {
-         const mk = Array.from(this.pending, (kk => {
-           let [mk, Gk] = kk;
-           return {
-             Vk: mk,
-             zk: Gk
+       drawFormatBits(VV) {
+         const GV = this.ecc[1] << 3 | VV;
+         let FV = GV;
+         for (let iV = 0; iV < 10; iV++) FV = FV << 1 ^ 1335 * (FV >>> 9);
+         const kV = 21522 ^ (GV << 10 | FV);
+         for (let iV = 0; iV <= 5; iV++) this.setFunctionModule(8, iV, gV(kV, iV));
+         this.setFunctionModule(8, 7, gV(kV, 6)), this.setFunctionModule(8, 8, gV(kV, 7)), this.setFunctionModule(7, 8, gV(kV, 8));
+         for (let iV = 9; iV < 15; iV++) this.setFunctionModule(14 - iV, 8, gV(kV, iV));
+         for (let iV = 0; iV < 8; iV++) this.setFunctionModule(this.size - 1 - iV, 8, gV(kV, iV));
+         for (let iV = 8; iV < 15; iV++) this.setFunctionModule(8, this.size - 15 + iV, gV(kV, iV));
+         this.setFunctionModule(8, this.size - 8, !0)
+       }
+       drawVersion() {
+         if (this.version < 7) return;
+         let VV = this.version;
+         for (let FV = 0; FV < 12; FV++) VV = VV << 1 ^ 7973 * (VV >>> 11);
+ ... (15 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L652-L655` → after: `L305-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L305-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L305-L352) · [Before (L652-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L652-L655)

```diff
-         this.pending.clear(), this.lastSentAt = Date.now();
-         const Gk = ++this.sends;
-         for (const {
-             Vk: hk
+         return dV
+       }
+       drawCodewords(VV) {
+         if (VV.length !== Math.floor(mV(this.version) / 8)) throw new RangeError("Invalid argument");
+         let GV = 0;
+         for (let FV = this.size - 1; FV >= 1; FV -= 2) {
+           6 === FV && (FV = 5);
+           for (let kV = 0; kV < this.size; kV++)
+             for (let iV = 0; iV < 2; iV++) {
+               const lV = FV - iV,
+                 fV = 0 === (FV + 1 & 2) ? this.size - 1 - kV : kV;
+               !this.types[fV][lV] && GV < 8 * VV.length && (this.modules[fV][lV] = gV(VV[GV >>> 3], 7 - (7 & GV)), GV++)
+             }
+         }
+       }
+       applyMask(VV) {
+ ... (32 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L675-L676` → after: `L355-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L355-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L355-L394) · [Before (L675-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L675-L676)

```diff
-       get sendCount() {
-         return this.sends
+       getPenaltyScore() {
+         let VV = 0;
+         for (let kV = 0; kV < this.size; kV++) {
+           let GV = !1,
+             FV = 0;
+           const iV = [0, 0, 0, 0, 0, 0, 0];
+           for (let lV = 0; lV < this.size; lV++) this.modules[kV][lV] === GV ? (FV++, 5 === FV ? VV += 3 : FV > 5 && VV++) : (this.finderPenaltyAddHistory(FV, iV), GV || (VV += 40 * this.finderPenaltyCountPatterns(iV)), GV = this.modules[kV][lV], FV = 1);
+           VV += 40 * this.finderPenaltyTerminateAndCount(GV, FV, iV)
+         }
+         for (let kV = 0; kV < this.size; kV++) {
+           let GV = !1,
+             FV = 0;
+           const iV = [0, 0, 0, 0, 0, 0, 0];
+           for (let lV = 0; lV < this.size; lV++) this.modules[lV][kV] === GV ? (FV++, 5 === FV ? VV += 3 : FV > 5 && VV++) : (this.finderPenaltyAddHistory(FV, iV), GV || (VV += 40 * this.finderPenaltyCountPatterns(iV)), GV = this.modules[lV][kV], FV = 1);
+           VV += 40 * this.finderPenaltyTerminateAndCount(GV, FV, iV)
+         }
+ ... (24 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L678-L679` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L396-L397) · [Before (L678-L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L678-L679)

```diff
-       failedSince(kk) {
-         return [...this.unsaved.values()].some((mk => mk > kk))
+       finderPenaltyTerminateAndCount(VV, GV, FV) {
+         return VV && (this.finderPenaltyAddHistory(GV, FV), GV = 0), GV += this.size, this.finderPenaltyAddHistory(GV, FV), this.finderPenaltyCountPatterns(FV)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L681-L684` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L399-L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L399-L400) · [Before (L681-L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L681-L684)

```diff
-       whenSaved() {
-         return null === this.timer ? this.inFlight : new Promise((kk => {
-           this.heldWaiters.push(kk)
-         }))
+       finderPenaltyAddHistory(VV, GV) {
+         0 === GV[0] && (VV += this.size), GV.pop(), GV.unshift(VV)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L686` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L402) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L686)

```diff
-     };
+     }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L688-L694` → after: `L404-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L404-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L404-L418) · [Before (L688-L694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L688-L694)

```diff
-     function xk() {
-       const kk = ck.sendCount;
-       return {
-         whenSaved: async () => {
-           const mk = await ck.whenSaved();
-           return ck.failedSince(kk) ? "failed" : mk ? "saved" : "unsaved"
-         }
+     function eV(VV, GV, FV) {
+       if (GV < 0 || GV > 31 || VV >>> GV !== 0) throw new RangeError("Value out of range");
+       for (let kV = GV - 1; kV >= 0; kV--) FV.push(VV >>> kV & 1)
+     }
+ 
+     function gV(VV, GV) {
+       return 0 !== (VV >>> GV & 1)
+     }
+     class YV {
+       constructor(VV, GV, FV) {
+         if (this.mode = VV, this.numChars = GV, this.bitData = FV, GV < 0) throw new RangeError("Invalid argument");
+         this.bitData = FV.slice()
+       }
+       getData() {
+         return this.bitData.slice()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L699-L705` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L426) · [Before (L699-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L699-L705)

```diff
-       for (const [Gk, Qk] of mk) kk.setPlayerCosmetics(Gk, Qk);
-       if (null === Qk.gameBridge.latest("connectedGame").websocketUrl) ck.save(kk, mk);
-       else
-         for (const [Gk, hk] of mk) Qk.gameBridge.send("updateMyCosmetic", {
-           Vk: Gk,
-           zk: hk
-         })
+       return VV[Math.floor((GV + 7) / 17) + 1]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L728` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L430-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L430-L432) · [Before (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L728)

```diff
-       return Jk[kk]
+       const GV = [];
+       for (const FV of VV) eV(FV, 8, GV);
+       return new YV(OV, VV.length, GV)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L732` → after: `L436-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L436-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L436-L442) · [Before (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L732)

```diff
-       return (0, Hk.b)(kk) ? "outdated" : kk instanceof Qk.b ? 429 === kk.httpCode ? "busy" : "server" : "offline"
+       if (!cV(VV)) throw new RangeError("String contains non-numeric characters");
+       const GV = [];
+       for (let FV = 0; FV < VV.length;) {
+         const kV = Math.min(VV.length - FV, 3);
+         eV(Number.parseInt(VV.substring(FV, FV + kV), 10), 3 * kV + 1, GV), FV += kV
+       }
+       return new YV(wV, VV.length, GV)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L735-L741` → after: `L445-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L445-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L445-L453) · [Before (L735-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L735-L741)

```diff
-     function jk(kk, mk, Gk) {
-       return (0, xk.postJsonWithMetricsCookiesAndJsonResponse)(`${ck.clientSideServerUrls.indexUrl}${mk}`, Gk, {
-         retries: 3
-       }, kk.getMetricsCookies()).catch((kk => (console.error("Bad response from the server when trying to change name:", mk, kk), {
-         outcome: "failed",
-         failure: Zk(kk)
-       })))
+     function TV(VV) {
+       if (!pV(VV)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
+       const GV = [];
+       let FV;
+       for (FV = 0; FV + 2 <= VV.length; FV += 2) {
+         let kV = 45 * dV.indexOf(VV.charAt(FV));
+         kV += dV.indexOf(VV.charAt(FV + 1)), eV(kV, 11, GV)
+       }
+       return FV < VV.length && eV(dV.indexOf(VV.charAt(FV)), 6, GV), new YV(oV, VV.length, GV)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L745` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L457) · [Before (L745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L745)

```diff
-       return "outcome" in kk && "failed" === kk.outcome
+       return yV.test(VV)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L749-L751` → after: `L461-L469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L461-L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L461-L469) · [Before (L749-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L749-L751)

```diff
-       return console.error("Error when trying to get with new name from DB", kk), {
-         outcome: "refused",
-         message: kk
+       return IV.test(VV)
+     }
+ 
+     function aV(VV, GV) {
+       let FV = 0;
+       for (const kV of VV) {
+         const VV = tV(kV.mode, GV);
+         if (kV.numChars >= 1 << VV) return Number.POSITIVE_INFINITY;
+         FV += 4 + VV + kV.bitData.length
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L754-L759` → after: `L473-L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L473-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L473-L478) · [Before (L754-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L754-L759)

```diff
-     async function ek(kk) {
-       const mk = await jk(kk, "/index/name/random", {});
-       return Mk(mk) ? mk : "err" in mk ? nk(mk.err) : (kk.setPlayerName(mk.name), {
-         outcome: "changed",
-         name: mk.name
-       })
+ 
+     function BV(VV) {
+       VV = encodeURI(VV);
+       const GV = [];
+       for (let FV = 0; FV < VV.length; FV++) "%" !== VV.charAt(FV) ? GV.push(VV.charCodeAt(FV)) : (GV.push(Number.parseInt(VV.substring(FV + 1, FV + 3), 16)), FV += 2);
+       return GV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L761-L770` → after: `L480-L488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L480-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L480-L488) · [Before (L761-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L761-L770)

```diff
-     async function Xk(kk, mk) {
-       const Gk = await jk(kk, "/index/name/update", {
-         name: mk
-       });
-       return Mk(Gk) ? Gk : "err" in Gk ? nk(Gk.err) : Gk.nameExists ? {
-         outcome: "taken"
-       } : (kk.setPlayerName(mk), {
-         outcome: "changed",
-         name: mk
-       })
+ 
+     function mV(VV) {
+       if (VV < XV || VV > MV) throw new RangeError("Version number out of range");
+       let GV = (16 * VV + 128) * VV + 64;
+       if (VV >= 2) {
+         const FV = Math.floor(VV / 7) + 2;
+         GV -= (25 * FV - 10) * FV - 55, VV >= 7 && (GV -= 36)
+       }
+       return GV
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L774-L777` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L492) · [Before (L774-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L774-L777)

```diff
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-       const Qk = 1 === mk ? 1 : 10 ** (mk - 1),
-         ck = String(Qk + Math.floor(Gk() * (10 ** mk - Qk)));
-       return `${kk.slice(0,hk.h-mk)}${ck}`
+       return Math.floor(mV(VV) / 8) - LV[GV[0]][VV] * jV[GV[0]][VV]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L779-L782` → after: `L494-L496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L494-L496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L494-L496) · [Before (L779-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L779-L782)

```diff
-     const gk = [1, 2, 3, 4];
-     async function lk(kk, mk) {
-       const Gk = await Xk(kk, mk);
-       if ("taken" !== Gk.outcome) return Gk;
+ 
+     function CV(VV, GV) {
+       const FV = GV.map((VV => 0));
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L784-L789` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L498-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/271.js#L498-L499) · [Before (L784-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/271.js#L784-L789)

```diff
-         const Gk = Uk(mk, Qk),
-           hk = await Xk(kk, Gk);
-         if ("taken" !== hk.outcome) return hk
-       }
-       return {
-         outcome: "taken"
+         const VV = kV ^ FV.shift();
+         FV.push(0), GV.forEach(((GV, kV) => FV[kV] ^= UV(GV, VV)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4-L90` → after: `L4-L5412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4-L5412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L4-L5412) · [Before (L4-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L4-L90)

```diff
-   54518: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       CharacterCustomisationUI: () => qm
-     });
-     var Qk = Gk(68),
-       hk = Gk(3940),
-       ck = Gk(1355),
-       xk = Gk(1362),
-       Hk = Gk(1291),
-       Jk = Gk.n(Hk),
-       dk = Gk(767),
-       Zk = Gk(722),
-       jk = Gk(711),
-       Mk = Gk(439),
-       nk = Gk(1424),
-       ek = Gk(3305),
- ... (71 more removed lines; see GitHub link above)
+   38919: function(module, __unused_webpack_exports, __webpack_require__) {
+     var n;
+     this || self, n = function() {
+       return function() {
+         var __webpack_modules__ = {
+             4264: function(VV, GV, FV) {
+               VV.exports = FV(7588)
+             },
+             5036: function(VV, GV, FV) {
+               FV(1719), FV(5677), FV(6394), FV(5334), FV(6969), FV(2021), FV(8328), FV(2129);
+               var kV = FV(1287);
+               VV.exports = kV.Promise
+             },
+             2582: function(VV, GV, FV) {
+               FV(1646), FV(6394), FV(2004), FV(462), FV(8407), FV(2429), FV(1172), FV(8288), FV(1274), FV(8201), FV(6626), FV(3211), FV(9952), FV(15), FV(9831), FV(7521), FV(2972), FV(6956), FV(5222), FV(2257);
+               var kV = FV(1287);
+ ... (5393 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L92-L105` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR5414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L5414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L5414) · [Before (L92-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L92-L105)

```diff
-             const kk = await xk.userContextManager.getCurrentUserContext();
-             if (Qk = kk.whamm, this.unsaved.moveTo(kk.whamm), 0 === this.unsaved.slots.size) {
-               this.refresh();
-               break
-             }
-             const {
-               accountId: mk,
-               data: hk
-             } = this.getState();
-             let ck = hk;
-             mk === kk.whamm && null !== ck || (ck = this.unsaved.overlay(await wk.b.getSavedOutfits(kk)), this.refresh()), await wk.b.setSavedOutfits(kk, ck), this.unsaved.isFor(kk.whamm) && ck.forEach(((kk, mk) => {
-               const Qk = this.unsaved.slots.get(mk);
-               void 0 === Qk || Qk === Gk.get(mk) ? this.unsaved.before.delete(mk) : this.unsaved.before.set(mk, kk)
-             }))
+             return this || new Function("return this")()
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L107-L116` → after: `L5416-L10686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR5416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L5416-L10686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L5416-L10686) · [Before (L107-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L107-L116)

```diff
-             if (console.error("Failed to save outfits", mk), this.getState().accountId === Qk && [...this.unsaved.slots].every((kk => {
-                 let [mk, Qk] = kk;
-                 return Gk.get(mk) === Qk
-               }))) {
-               const mk = [...Gk.values()].every(gk.n);
-               Ek.i.showMessage({
-                 translationKey: mk ? "homePage:deleteOutfitFailed" : "homePage:saveOutfitFailed"
-               });
-               const Qk = new Map(this.unsaved.before);
-               this.unsaved.before.clear(), this.update((kk => kk.map(((kk, mk) => {
+             if ("object" == typeof window) return window
+           }
+         }(), __nested_webpack_require_223763__.o = function(VV, GV) {
+           return Object.prototype.hasOwnProperty.call(VV, GV)
+         };
+         var __nested_webpack_exports__ = {};
+         return function() {
+           __nested_webpack_require_223763__.d(__nested_webpack_exports__, {
+             default: function() {
+               return xl
+             }
+           }), __nested_webpack_require_223763__(5441), __nested_webpack_require_223763__(8765);
+           var VV = __nested_webpack_require_223763__(4296),
+             GV = __nested_webpack_require_223763__(5103),
+             FV = {
+               one: function(VV, GV) {
+ ... (5255 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L118-L119` → after: `L10688-L10731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR10688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L10688-L10731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L10688-L10731) · [Before (L118-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L118-L119)

```diff
-                 return null !== (Gk = Qk.get(mk)) && void 0 !== Gk ? Gk : kk
-               })))), kk = !0
+                 return FV = GV.call(this) || this, (0, fV.S1n)((0, iV.Z)(FV), VV, Ml, Xl, fV.N8, {
+                   node: 0
+                 }), FV
+               }
+               return (0, lV.Z)(FV, GV), (0, VV.Z)(FV, [{
+                 key: "node",
+                 get: function() {
+                   return this.$$.ctx[0]
+                 },
+                 set: function(VV) {
+                   this.$$set({
+                     node: VV
+                   }), (0, fV.yl1)()
+                 }
+               }]), FV
+             }(fV.f_C),
+ ... (28 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L122-L218` → after: `L10734-L10791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR10734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L10734-L10791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L10734-L10791) · [Before (L122-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L122-L218)

```diff
-           for (const [kk, mk] of Gk) this.unsaved.slots.get(kk) === mk && this.unsaved.slots.delete(kk)
-         }
-         this.sending = !1, kk && this.refresh()
-       }
-     }
-     const Kk = new Ok;
-     var bk = Gk(1757),
-       tk = Gk(1322);
- 
-     function Bk(kk) {
-       let {
-         wornOutfit: mk,
-         onApply: Gk
-       } = kk;
-       const {
-         t: hk
- ... (81 more removed lines; see GitHub link above)
+ 
+           function el(VV, GV, FV) {
+             var kV;
+             return (0, fV.FIv)(VV, Wi, (function(VV) {
+               return FV(0, kV = VV)
+             })), [kV, function(GV) {
+               fV.cKT.call(this, VV, GV)
+             }]
+           }
+           var gl = function(VV) {
+               function GV(GV) {
+                 var FV;
+                 return FV = VV.call(this) || this, (0, fV.S1n)((0, iV.Z)(FV), GV, el, Rl, fV.N8, {}), FV
+               }
+               return (0, lV.Z)(GV, VV), GV
+             }(fV.f_C),
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L220-L265` → after: `L10793-L10912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR10793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L10793-L10912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L10793-L10912) · [Before (L220-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L220-L265)

```diff
-               })]
-             }, Qk)
-           }))
-         })]
-       })
-     }
-     var Nk = Gk(450),
-       Wk = Gk(1762),
-       Vk = Gk(3231);
- 
-     function zk() {
-       (0, Vk.p)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
- ... (30 more removed lines; see GitHub link above)
+               }, FV._handleMutation = function(VV) {
+                 switch (VV.type) {
+                   case "childList":
+                     VV.removedNodes.length > 0 && this._onChildRemove(VV), VV.addedNodes.length > 0 && this._onChildAdd(VV);
+                     break;
+                   case "attributes":
+                     this._onAttributesChange(VV);
+                     break;
+                   case "characterData":
+                     this._onCharacterDataChange(VV)
+                 }
+               }, FV._onChildRemove = function(VV) {
+                 var GV = this.nodeMap.get(VV.target);
+                 if (GV) {
+                   for (var FV = 0; FV < VV.removedNodes.length; FV++) {
+                     var kV = this.nodeMap.get(VV.removedNodes[FV]);
+ ... (104 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L267-L280` → after: `L10914-L10932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR10914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L10914-L10932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L10914-L10932) · [Before (L267-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L267-L280)

```diff
-           },
-           soldRankUnlocks: !1
-         };
-         const ck = {
-           rank: Zk.l[hk].chatTag[0].str
-         };
-         return {
-           title: "homePage:creatorCape",
-           subtitle: mk.some(Zk.o) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: ck,
-             subtitle: {
-               ...ck,
-               tierRank: Qk
+             KV.done ? GV(yV) : Promise.resolve(yV).then(kV, iV)
+           }
+ 
+           function Ol(VV) {
+             return function() {
+               var GV = this,
+                 FV = arguments;
+               return new Promise((function(kV, iV) {
+                 var lV = VV.apply(GV, FV);
+ 
+                 function fV(VV) {
+                   ol(lV, kV, iV, fV, KV, "next", VV)
+                 }
+ 
+                 function KV(VV) {
+                   ol(lV, kV, iV, fV, KV, "throw", VV)
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L282-L456` → after: `L10934-L11071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR10934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L10934-L11071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L10934-L11071) · [Before (L282-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L282-L456)

```diff
-           },
-           soldRankUnlocks: !1
-         }
-       }(Qk, hk, Jk, Mk), lk = ck && gk;
-       return (0, tk.jsx)(Wk.k, {
-         className: "RankLockedCosmeticPopup",
-         title: ek,
-         subtitle: Xk,
-         textOpts: Uk,
-         confirm: lk ? {
-           text: "general:getItNow",
-           onClick: () => {
-             xk(), zk()
-           }
-         } : {
-           text: "general:ok",
- ... (159 more removed lines; see GitHub link above)
+           }
+           var tl = __nested_webpack_require_223763__(8270);
+ 
+           function ql(VV, GV) {
+             var FV = Object.keys(VV);
+             if (Object.getOwnPropertySymbols) {
+               var kV = Object.getOwnPropertySymbols(VV);
+               GV && (kV = kV.filter((function(GV) {
+                 return Object.getOwnPropertyDescriptor(VV, GV).enumerable
+               }))), FV.push.apply(FV, kV)
+             }
+             return FV
+           }
+ 
+           function Al(VV) {
+             for (var GV = 1; GV < arguments.length; GV++) {
+ ... (122 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L458-L461` → after: `L11073-L11075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11073-L11075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11073-L11075) · [Before (L458-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L458-L461)

```diff
-                     children: (0, tk.jsx)(vk.c, {
-                       name: ek ? "minus" : "plus",
-                       "aria-hidden": !0
-                     })
+                     fail: function(VV) {
+                       kV(VV)
+                     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L463-L511` → after: `L11077-L11306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11077-L11306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11077-L11306) · [Before (L463-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L463-L511)

```diff
-                 })]
-               })]
-             }, Mk)
-           }))
-         })]
-       })
-     }
-     var Hm = Gk(1500);
- 
-     function Jm(kk) {
-       var mk;
-       let {
-         Vk: Gk,
-         zk: Qk,
-         colourGroup: hk,
-         onPickColour: ck
- ... (33 more removed lines; see GitHub link above)
+                 }))
+               }, kV.setItem = function(VV, FV) {
+                 return new Promise((function(kV, iV) {
+                   (0, GV.qt)("setStorage", {
+                     key: VV,
+                     data: FV,
+                     success: function(VV) {
+                       kV(VV)
+                     },
+                     fail: function(VV) {
+                       iV(VV)
+                     }
+                   })
+                 }))
+               }, kV.removeItem = function(VV) {
+                 return new Promise((function(FV, kV) {
+ ... (214 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L513-L654` → after: `L11308-L11309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11308-L11309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11308-L11309) · [Before (L513-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L513-L654)

```diff
-             }, mk.rbg.join())
-           }))
-         })]
-       })
-     }
-     var dm = Gk(45249),
-       Zm = Gk(6769);
- 
-     function jm(kk) {
-       let {
-         name: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, nk.F)(), {
-         clientEscMenuOptions: Qk
- ... (126 more removed lines; see GitHub link above)
+             }
+           }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L656-L668` → after: `L11311-L11328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11311-L11328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11311-L11328) · [Before (L656-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L656-L668)

```diff
-         function ek(kk, mk, Gk) {
-           let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-             hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 30;
-           const Hk = ck.current,
-             Jk = Hk.scrollTop,
-             dk = kk();
-           Hk.scrollTop = dk, xk.current = mk ? dk : Hk.scrollTop;
-           const jk = Hk.scrollTop === Jk ? Qk + 1 : 0;
-           if (hk <= 1 || jk > 2 && (!mk || Math.abs(Hk.scrollTop - dk) < 1)) return Zk.current = null, void Gk();
-           Zk.current = requestAnimationFrame((() => {
-             ek(kk, mk, Gk, jk, hk - 1)
-           }))
-         }
+           function Jl(VV) {
+             var GV, FV, kV, iV, lV, KV = VV[20] + "",
+               yV = VV[5](VV[21]) + "";
+             return {
+               c: function() {
+                 GV = (0, fV.bGB)("div"), FV = (0, fV.fLW)(KV), kV = (0, fV.DhX)(), iV = (0, fV.bGB)("div"), lV = (0, fV.fLW)(yV), (0, fV.Ljt)(GV, "class", "vc-table-col"), (0, fV.Ljt)(iV, "class", "vc-table-col vc-table-col-2")
+               },
+               m: function(VV, KV) {
+                 (0, fV.$Tr)(VV, GV, KV), (0, fV.R3I)(GV, FV), (0, fV.$Tr)(VV, kV, KV), (0, fV.$Tr)(VV, iV, KV), (0, fV.R3I)(iV, lV)
+               },
+               p: function(VV, GV) {
+                 1 & GV && KV !== (KV = VV[20] + "") && (0, fV.rTO)(FV, KV), 1 & GV && yV !== (yV = VV[5](VV[21]) + "") && (0, fV.rTO)(lV, yV)
+               },
+               d: function(VV) {
+                 VV && (0, fV.ogt)(GV), VV && (0, fV.ogt)(kV), VV && (0, fV.ogt)(iV)
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L670-L726` → after: `L11330-L11345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11330-L11345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11330-L11345) · [Before (L670-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L670-L726)

```diff
-         function Xk() {
-           if (null !== Zk.current) return;
-           const mk = ck.current;
-           xk.current = mk.scrollTop;
-           const Qk = mk.getBoundingClientRect().top,
-             hk = mk.scrollTop + mk.clientHeight >= mk.scrollHeight - 2;
-           let Hk = kk[0];
-           for (const Gk of kk) {
-             const kk = Jk.current.get(Gk);
-             kk && (hk || kk.getBoundingClientRect().top <= Qk + 48) && (Hk = Gk)
-           }
-           Hk !== dk.current && (dk.current = Hk, Gk(Hk))
-         }
-         return (0, Qk.useEffect)((() => {
-           if (Gm) return;
-           const kk = new Map;
- ... (41 more removed lines; see GitHub link above)
+           function El(VV) {
+             var GV, FV, kV, iV, lV, KV, yV;
+             return {
+               c: function() {
+                 GV = (0, fV.bGB)("div"), FV = (0, fV.bGB)("textarea"), kV = (0, fV.DhX)(), iV = (0, fV.bGB)("div"), lV = (0, fV.bGB)("textarea"), (0, fV.Ljt)(FV, "class", "vc-table-input"), (0, fV.Ljt)(GV, "class", "vc-table-col"), (0, fV.Ljt)(lV, "class", "vc-table-input"), (0,  … [truncated]
+               },
+               m: function(IV, dV) {
+                 (0, fV.$Tr)(IV, GV, dV), (0, fV.R3I)(GV, FV), (0, fV.BmG)(FV, VV[2]), (0, fV.$Tr)(IV, kV, dV), (0, fV.$Tr)(IV, iV, dV), (0, fV.R3I)(iV, lV), (0, fV.BmG)(lV, VV[3]), KV || (yV = [(0, fV.oLt)(FV, "input", VV[11]), (0, fV.oLt)(lV, "input", VV[12])], KV = !0)
+               },
+               p: function(VV, GV) {
+                 4 & GV && (0, fV.BmG)(FV, VV[2]), 8 & GV && (0, fV.BmG)(lV, VV[3])
+               },
+               d: function(VV) {
+                 VV && (0, fV.ogt)(GV), VV && (0, fV.ogt)(kV), VV && (0, fV.ogt)(iV), KV = !1, (0, fV.j7q)(yV)
+               }
+             }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L728-L899` → after: `L11347-L11492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11347-L11492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11347-L11492) · [Before (L728-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L728-L899)

```diff
-         }
-       }(Yk, Ok, Kk, null !== (ak = null === cm || void 0 === cm ? void 0 : cm.scrollTop) && void 0 !== ak ? ak : null);
-       (0, pm.i)(Vk, {
-         triedOn: Hm,
-         clicked: em,
-         colourIdx: Mm
-       }, Sm);
-       const [um, Dm] = (0, Qk.useState)(!1), am = (0, Qk.useRef)(null), wm = (0, Qk.useRef)(null);
- 
-       function Em() {
-         null !== am.current && (clearTimeout(am.current), am.current = null);
-         const kk = wm.current;
-         null !== kk && (wm.current = null, (0, yk.c)(Vk, [
-           ["emote", kk]
-         ]))
-       }
- ... (156 more removed lines; see GitHub link above)
+ 
+           function ul(VV) {
+             var GV, FV, kV, iV, lV, KV;
+             return (GV = new dG.Z({
+               props: {
+                 name: "delete"
+               }
+             })).$on("click", (function() {
+               return VV[14](VV[20])
+             })), kV = new jG({
+               props: {
+                 content: [VV[20], VV[21]].join("=")
+               }
+             }), (lV = new dG.Z({
+               props: {
+                 name: "edit"
+ ... (130 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L901-L903` → after: `L11494-L11498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11494-L11498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11494-L11498) · [Before (L901-L903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L901-L903)

```diff
-                 return {
-                   ...Gk,
-                   [kk]: mk
+               },
+               i: function(VV) {
+                 if (!iV) {
+                   for (var GV = 0; GV < lV.length; GV += 1)(0, fV.Ui)(KV[GV]);
+                   iV = !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L905-L946` → after: `L11500-L11537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11500-L11537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11500-L11537) · [Before (L905-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L905-L946)

```diff
-               }));
-               else {
-                 var Qk;
-                 if (Hm[kk] && Om(kk), mk === om.current[kk]) return;
-                 (um || null !== (Qk = Pm.current) && void 0 !== Qk && Qk.isReady()) && Ym(kk, mk, !0)
-               }
-             },
-             children: ["profileEffect" === kk && (0, tk.jsx)(Ik.d, {
-               profileEffect: mk,
-               name: Vk.getPlayerName(),
-               cosmetics: Vk.getPlayerCosmetics()
-             }), "profileEffect" !== kk && (0, tk.jsx)(uk.b, {
-               Vk: kk,
-               zk: mk
-             }), Hk && (0, tk.jsx)(vk.c, {
-               name: "lock",
- ... (26 more removed lines; see GitHub link above)
+               },
+               o: function(VV) {
+                 KV = KV.filter(Boolean);
+                 for (var GV = 0; GV < KV.length; GV += 1)(0, fV.etI)(KV[GV]);
+                 iV = !1
+               },
+               d: function(VV) {
+                 VV && (0, fV.ogt)(GV), (0, fV.RMB)(KV, VV), dV && dV.d()
+               }
+             }
+           }
+ 
+           function vl(VV, FV, kV) {
+             var iV, lV = this && this.__awaiter || function(VV, GV, FV, kV) {
+                 return new(FV || (FV = Promise))((function(iV, lV) {
+                   function fV(VV) {
+ ... (22 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L948-L963` → after: `L11539-L11805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11539-L11805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11539-L11805) · [Before (L948-L963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L948-L963)

```diff
-               }(tm, Qk), Hk = ck || xk, dk = (0, gk.f)(hk, Hm), Zk = !dk && (0, gk.f)(Qk, om.current);
-               return (0, tk.jsx)(gm, {
-                 locked: xk,
-                 children: (0, tk.jsxs)("div", {
-                   "data-pad-focusable": !0,
-                   className: Jk()("CharacterPresetCard", {
-                     CharacterPresetCardActive: Zk,
-                     CharacterPresetCardTryingOn: dk
-                   }),
-                   onClick: () => {
-                     lm({
-                       kind: "characters",
-                       setName: mk
-                     }), Hk && !(0, Fk.E)(Qk, bm) ? function(kk) {
-                       (0, gk.f)(kk, Hm) ? Zm({}): Zm({
-                         ...kk
+               },
+               KV = Dl.getSingleton(Dl, "VConsoleStorageModel"),
+               yV = ml.updateTime;
+             (0, fV.FIv)(VV, yV, (function(VV) {
+               return kV(10, iV = VV)
+             }));
+             var IV = [],
+               dV = -1,
+               XV = "",
+               MV = "",
+               LV = function() {
+                 kV(1, dV = -1), kV(2, XV = ""), kV(3, MV = "")
+               },
+               jV = function(VV) {
+                 return lV(void 0, void 0, void 0, TF().mark((function GV() {
+                   return TF().wrap((function(GV) {
+ ... (251 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L972-L1057` → after: `L11808-L11848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11808-L11848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11808-L11848) · [Before (L972-L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L972-L1057)

```diff
-                   }), Hk && (0, tk.jsx)(vk.c, {
-                     name: "lock",
-                     className: "LockedCosmeticIcon"
-                   })]
-                 })
-               }, mk)
-             }))
-           }), Fm.map((kk => {
-             let [mk, {
-               cosmetics: Gk
-             }] = kk;
-             return (0, Fk.E)(Gk, bm) && (0, tk.jsx)("div", {
-               className: "CharCustomisationSectionItems",
-               children: (0, Fk.d)(Gk).map((kk => {
-                 let [mk, Gk] = kk;
-                 return hG(mk, Gk)
- ... (70 more removed lines; see GitHub link above)
+                     GV.compInstance.pluginList[VV.id].topbarList = kV, GV.compInstance.pluginList = GV.compInstance.pluginList
+                   }
+                 })), VV.trigger("addTool", (function(FV) {
+                   if (FV) {
+                     for (var kV = [], iV = 0; iV < FV.length; iV++) {
+                       var lV = FV[iV];
+                       kV.push({
+                         name: lV.name || "Undefined",
+                         global: !!lV.global,
+                         data: lV.data,
+                         onClick: lV.onClick
+                       })
+                     }
+                     GV.compInstance.pluginList[VV.id].toolbarList = kV, GV.compInstance.pluginList = GV.compInstance.pluginList
+                   }
+                 })), VV.isReady = !0, VV.trigger("ready")
+ ... (25 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L1059-L1351` → after: `L11850-L11892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11850-L11892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/272.js#L11850-L11892) · [Before (L1059-L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/272.js#L1059-L1351)

```diff
-               })
-             }), !um && (0, tk.jsx)(Pk.CharacterPreview, {
-               ref: Pm,
-               forcedCosmetics: Hm,
-               ij: qm.id,
-               emotePlaySeq: qm.seq,
-               nametag: ym,
-               xx: !0,
-               loadingOutfit: Vk.getPlayerCosmetics(),
-               onReady: () => {
-                 for (const kk of dk.s) Ym(kk, om.current[kk], !1)
-               },
-               onDrawn: () => {},
-               onSetupFailed: () => {
-                 Dm(!0)
-               }
- ... (277 more removed lines; see GitHub link above)
+                 return this.compInstance.pluginList = this.compInstance.pluginList, this.compInstance.activedPluginId == VV && (this.compInstance.activedPluginId = "", this._showFirstPluginWhenEmpty()), !0
+               }, iV.show = function() {
+                 this.isInited && (this.compInstance.show = !0, this._triggerPluginsEvent("showConsole"))
+               }, iV.hide = function() {
+                 this.isInited && (this.compInstance.show = !1, this._triggerPluginsEvent("hideConsole"))
+               }, iV.showSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !0)
+               }, iV.hideSwitch = function() {
+                 this.isInited && (this.compInstance.showSwitchButton = !1)
+               }, iV.showPlugin = function(VV) {
+                 this.isInited && (this.pluginList[VV] || console.debug("[vConsole] Plugin `" + VV + "` does not exist."), this.compInstance.activedPluginId && this._triggerPluginEvent(this.compInstance.activedPluginId, "hide"), this.compInstance.activedPluginId = VV, this._trigge … [truncated]
+               }, iV.setOption = function(VV, FV) {
+                 if ("string" == typeof VV) {
+                   for (var kV = VV.split("."), iV = this.option, lV = 0; lV < kV.length; lV++) {
+                     if ("__proto__" === kV[lV] || "constructor" === kV[lV] || "prototype" === kV[lV]) return void console.debug("[vConsole] Cannot set `" + kV[lV] + "` in `vConsole.setOption()`.");
+                     void 0 === iV[kV[lV]] && (iV[kV[lV]] = {}), lV === kV.length - 1 && (iV[kV[lV]] = FV), iV = iV[kV[lV]]
+ ... (27 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L8` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L8) · [Before (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L8)

```diff
-   39309: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => qk,
-       g: () => Ck,
-       i: () => pk
+   42001: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       isMoreOptionsInFooter: () => nV,
+       isOnboardingShort: () => xV,
+       showOnboardingPopup: () => sV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L10` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L10-L11) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L10)

```diff
-     var Qk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L12-L31` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L13-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L13-L32) · [Before (L12-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L12-L31)

```diff
-       ck = Gk(2031),
-       xk = Gk(711),
-       Hk = Gk(4143),
-       Jk = Gk(1424),
-       dk = Gk(2672),
-       Zk = Gk(1913),
-       jk = Gk(2786),
-       Mk = Gk(3231),
-       nk = Gk(3317),
-       ek = Gk(4684),
-       Xk = Gk(3942),
-       Uk = Gk(4904),
-       gk = Gk(5365),
-       lk = Gk(1322);
- 
-     function pk(kk, mk) {
- ... (4 more removed lines; see GitHub link above)
+       fV = FV(1565),
+       KV = FV(1669),
+       yV = FV(1863),
+       IV = FV(2972),
+       dV = FV(1979),
+       XV = FV(1683),
+       MV = FV(1186),
+       LV = FV(6732),
+       jV = FV(2099),
+       RV = FV(169),
+       eV = FV(2091),
+       gV = FV(3315),
+       YV = FV(1475),
+       wV = FV(38945),
+       oV = FV(4254),
+       OV = FV(3024),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L35-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L36-L37) · [Before (L35-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L35-L37)

```diff
-         waitingCount: mk,
-         hasHyperRank: Gk,
-         accruing: Qk
+         open: GV,
+         onToggle: FV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L41-L48` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L41-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L41-L48) · [Before (L41-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L41-L48)

```diff
-       } = (0, Jk.F)(), Mk = pk(Gk, Qk), Xk = Qk && (0, ck.h)(xk.f.id, Date.now()), Uk = (0, gk.d)(Mk && Xk);
-       if (!Mk) return null;
-       const qk = () => {
-           (0, ek.e)({
-             productId: Hk.g.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
+       } = (0, fV.D)();
+       return (0, AV.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": GV,
+         "aria-controls": GV ? TV : void 0,
+         onClick: () => {
+           GV || (0, LV.m)("more"), FV()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L50-L103` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L50-L51) · [Before (L50-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L50-L103)

```diff
-         Rk = hk()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: Uk
-         });
-       return Gk ? (0, lk.jsxs)("div", {
-         className: Rk,
-         children: [(0, lk.jsxs)(Zk.r, {
-           className: "SeasonPassHyperUpsellButton",
-           onClick: qk,
-           children: [nk.e, " ", dk("homePage:giftHyperRank")]
-         }), Uk && (0, lk.jsx)(gk.b, {
-           className: "SeasonPassHyperUpsellButtonTierGift",
-           source: "seasonPassTierGift"
-         })]
-       }) : (0, lk.jsxs)("div", {
-         className: Rk,
-         children: [mk > 0 && (0, lk.jsx)("span", {
- ... (38 more removed lines; see GitHub link above)
+         children: [kV("homePage:onboardingMoreOptions"), (0, AV.jsx)(qV.e, {
+           name: GV ? "caret-up" : "caret-down"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L109-L117` → after: `L61-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L61-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L61-L84) · [Before (L109-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L109-L117)

```diff
-       (0, ck.h)(xk.f.id, Date.now()) ? (0, ek.e)({
-         productId: Hk.g.id,
-         start: "me",
-         source: kk
-       }) : (0, Mk.p)({
-         mode: "self",
-         source: kk,
-         openItem: "superRank"
-       })
+       return eV.b.default.colourGroups[VV].colours.map(((VV, GV) => {
+         let {
+           rbg: FV,
+           order: kV
+         } = VV;
+         return {
+           rbg: FV,
+           order: kV,
+           index: GV
+         }
+       })).sort(((VV, GV) => VV.order - GV.order))
+     }
+     const BV = aV("eyes"),
+       mV = aV("skin");
+ 
+     function DV(VV, GV) {
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L160` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L89-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L89-L92) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L160)

```diff
-         reward: mk
+         label: GV,
+         colours: FV,
+         picked: kV,
+         onPick: iV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L164-L184` → after: `L96-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L96-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L96-L129) · [Before (L164-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L164-L184)

```diff
-       } = (0, dk.F)(), {
-         userContext: Qk
-       } = (0, pk.b)(), hk = (0, Dk.e)(), ck = Qk.getOwnedCosmeticPacks(), xk = (0, jk.w)(mk);
-       if ("cosmetic" !== mk.kind || null === mk.pack || !ck.includes(mk.pack) || null === xk) return null;
-       const Hk = function(kk, mk, Gk) {
-         if (0 === Object.keys(Gk.cosmetics).length) return null === Gk.emote ? null : (0, uk.x)(kk).includes(Gk.emote) ? [] : [
-           ["emote", (0, uk.k)(kk, Gk.emote)]
-         ];
-         return (0, uk.u)(kk, Gk.cosmetics, mk)
-       }(Qk, ck, xk);
-       if (null === Hk) return null;
-       const Jk = 0 === Hk.length;
-       return (0, ak.jsxs)(Ik.d, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: Jk,
-         onClick: () => {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, fV.D)();
+       return (0, AV.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, AV.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: GV
+         }), (0, AV.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": GV,
+           children: FV.map(((VV, GV) => {
+             let {
+               rbg: FV,
+               index: fV
+             } = VV;
+             return (0, AV.jsx)("button", {
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L193-L203` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L135-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L135-L137) · [Before (L193-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L193-L203)

```diff
-         reward: mk,
-         rewardKey: Gk,
-         tileState: hk,
-         claiming: ck,
-         hasHyperRank: xk,
-         skipPrice: Hk,
-         confirmedSkipPrice: Jk,
-         boostChoice: Zk,
-         onClaim: jk,
-         closePreview: Mk,
-         reopenPreview: nk
+         moreOptions: GV,
+         onToggleMoreOptions: FV,
+         moreOptionsBelowPresets: iV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L206-L221` → after: `L140-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L140-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L140-L189) · [Before (L206-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L206-L221)

```diff
-         t: ek,
-         selectedLanguage: Uk
-       } = (0, dk.F)(), gk = (0, Pk.usePurchasesAllowed)(), [lk, pk] = (0, Qk.useState)(!1), [qk, Rk] = (0, Qk.useState)(null), Sk = (0, Qk.useRef)(!1), uk = (0, Qk.useRef)(!0), Dk = (0, Qk.useRef)(Gk);
-       Dk.current = Gk;
-       const {
-         tier: Kk
-       } = Gk, bk = (0, Ok.d)(mk);
-       (0, Qk.useEffect)((() => (uk.current = !0, () => {
-         uk.current = !1
-       })), []), (0, Qk.useEffect)((() => {
-         null === Jk || Sk.current || (Sk.current = !0, pk(!0), (0, Ek.e)(Kk, Jk).then((kk => {
-           uk.current ? (pk(!1), Rk(kk)) : null !== kk && Lk.i.showMessage({
-             translationKey: kk
-           })
-         })))
-       }), [Jk, Kk]);
+         t: KV
+       } = (0, fV.D)(), {
+         userContext: yV,
+         isUserContextUpdating: IV
+       } = (0, tV.e)(), [, dV] = (0, kV.useReducer)((VV => VV + 1), 0), XV = (0, kV.useRef)({}), MV = (0, kV.useRef)(null), jV = (0, kV.useRef)({}), eV = (0, OV.d)(), gV = {
+         ...yV.getPlayerCosmetics(),
+         ...MV.current
+       }, qV = (0, kV.useRef)(null);
+       (0, kV.useEffect)((() => {
+         var VV;
+         GV && (null === (VV = qV.current) || void 0 === VV || VV.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [GV]);
+       const aV = (VV, GV) => {
+           (0, wV.e)(VV, Object.entries(GV)), eV.current ? dV() : VV.publishUpdateIfCurrent()
+ ... (34 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L223-L257` → after: `L191-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L191-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L191-L247) · [Before (L223-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L223-L257)

```diff
-         children: [(0, ak.jsxs)("div", {
-           className: "SeasonPassRewardPreviewActions",
-           children: ["claimed" === hk && (0, ak.jsx)(wk, {
-             reward: mk
-           }), "claimable" === hk && (0, ak.jsx)(Ik.k, {
-             loading: ck,
-             padDefaultFocus: !0,
-             onClick: () => {
-               jk(Zk ? "use" : void 0)
-             },
-             children: ek(Zk ? "seasonPass:useNow" : "seasonPass:claimShort")
-           }), (null !== Hk || lk) && (0, ak.jsx)(Ik.k, {
-             className: "SeasonPassRewardPreviewSkip",
-             loading: lk,
-             padDefaultFocus: !0,
-             onClick: () => {
- ... (19 more removed lines; see GitHub link above)
+         children: [(0, AV.jsx)("div", {
+           className: "OnboardingPresets",
+           children: pV.map(((VV, GV) => {
+             let [FV, {
+               cosmetics: kV
+             }] = VV;
+             const iV = function(VV, GV) {
+               return Object.entries(GV).every((GV => {
+                 let [FV, kV] = GV;
+                 return "skin" === FV || ("eyes" === FV ? (null === (iV = DV("eyes", VV.eyes)) || void 0 === iV ? void 0 : iV[0]) === (null === (lV = DV("eyes", kV)) || void 0 === lV ? void 0 : lV[0]) : VV[FV] === kV);
+                 var iV, lV
+               }))
+             }(gV, kV);
+             return (0, AV.jsx)("button", {
+               type: "button",
+               className: lV()("OnboardingPreset", {
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L259-L268` → after: `L249-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L249-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L249-L270) · [Before (L259-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L259-L268)

```diff
-           }), !xk && gk && (0, ak.jsxs)(Ik.r, {
-             className: "SeasonPassRewardPreviewHyper",
-             onClick: () => {
-               Mk(), (0, Yk.g)(`seasonPassLocked:${bk}`)
-             },
-             analyticsClick: {
-               id: "season_pass.get_hyper",
-               value: bk
-             },
-             children: [(0, ak.jsx)(Ck.d, {}), " ", ek("homePage:getHyperRank")]
+           }), (0, AV.jsxs)("div", {
+             className: "OnboardingMoreColours",
+             children: [(0, AV.jsx)(UV, {
+               label: KV("homePage:onboardingEyeColour"),
+               colours: BV,
+               picked: null === uV || void 0 === uV ? void 0 : uV[1],
+               onPick: VV => {
+                 var GV;
+                 (0, LV.m)("eyes"), XV.current.eyes = VV, JV({
+                   eyes: CV("eyes", null !== (GV = null === uV || void 0 === uV ? void 0 : uV[0]) && void 0 !== GV ? GV : "0", VV)
+                 })
+               }
+             }), (0, AV.jsx)(UV, {
+               label: KV("homePage:onboardingSkinColour"),
+               colours: mV,
+               picked: null === rV || void 0 === rV ? void 0 : rV[1],
+ ... (6 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L289-L321` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L275-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L275-L276) · [Before (L289-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L289-L321)

```diff
-     var bk = Gk(5395),
-       tk = Gk(4873);
-     let Bk = null;
- 
-     function Nk(kk, mk) {
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       Wk((0, ak.jsx)(Ak, {
-         reward: kk,
-         rewardKey: mk,
-         confirmedSkipPrice: Gk
-       }))
-     }
- 
-     function Wk(kk) {
-       const mk = Zk.NotificationProvider.showCustomPopup({
-         body: kk
- ... (17 more removed lines; see GitHub link above)
+     var EV = FV(838),
+       uV = FV(2954);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L326-L328` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L280-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L280-L283) · [Before (L326-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L326-L328)

```diff
-         reward: Gk,
-         rewardKey: hk,
-         confirmedSkipPrice: Hk
+         disabled: GV,
+         loading: FV,
+         onPress: kV,
+         held: iV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L331-L341` → after: `L286-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L286-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L286-L287) · [Before (L331-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L331-L341)

```diff
-         t: Jk,
-         selectedLanguage: Zk
-       } = (0, dk.F)(), {
-         userContext: gk
-       } = (0, pk.b)(), qk = (0, nk.h)("listen"), Pk = "loaded" === qk.status ? qk.view : null, Lk = (0, jk.A)(Gk), ik = (0, Qk.useMemo)((() => null === Lk ? (0, jk.w)(Gk) : null), [Gk, Lk]), {
-         tier: Ik,
-         track: Tk
-       } = hk, vk = null !== Pk && Ik === Pk.config.tierCount, Sk = null !== (mk = null === Pk || void 0 === Pk ? void 0 : Pk.tileState(hk)) && void 0 !== mk ? mk : null, uk = (0, ek.e)((0, jk.q)(Gk)), Dk = (0, bk.D)(), wk = "superGemBonus" === Gk.kind && "claimed" === Sk ? Gk.bun … [truncated]
-         bonuses: Ek,
-         loading: Yk
-       } = (0, tk.b)(null !== wk), Ok = null === wk ? void 0 : Ek.get(wk), Bk = (null === Ok || void 0 === Ok ? void 0 : Ok.track) === Tk ? "held" : Sk;
+         t: KV
+       } = (0, fV.D)();
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L343-L344` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L289-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L289-L290) · [Before (L343-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L343-L344)

```diff
-         className: ck()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Tk}`, {
-           SeasonPassRewardPreviewFinal: vk
+         className: lV()("OnboardingSignIn", {
+           OnboardingSignInHeld: iV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L346-L376` → after: `L292-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L292-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L292-L374) · [Before (L346-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L346-L376)

```diff
-         children: [(0, ak.jsx)(Uk.d, {
-           children: (0, jk.o)(Gk, Jk, Zk.code)
-         }), (0, ak.jsxs)("div", {
-           className: "SeasonPassRewardPreviewHeader",
-           children: [(0, ak.jsx)("span", {
-             className: "SeasonPassRewardPreviewTier SmallTextBold",
-             children: Jk("seasonPass:previewTier", {
-               tier: Ik
-             })
-           }), (0, ak.jsxs)("span", {
-             className: "SeasonPassRewardPreviewTrack SmallTextBold",
-             children: ["hyper" === Tk ? (0, ak.jsx)(Ck.d, {}) : (0, ak.jsx)(Xk.c, {
-               name: "star"
-             }), Jk("hyper" === Tk ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
-           }), vk && (0, ak.jsx)("span", {
-             className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
- ... (15 more removed lines; see GitHub link above)
+         "aria-hidden": iV || void 0,
+         children: [(0, AV.jsx)(qV.e, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, AV.jsx)("div", {
+           className: "OnboardingSignInText",
+           children: KV("appPrompts:signInTitleOptional")
+         }), (0, AV.jsx)(dV.d, {
+           className: "OnboardingSignInButton",
+           disabled: GV || iV,
+           loading: FV,
+           onClick: kV,
+           children: KV("appPrompts:signInAction")
+         })]
+       })
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L378-L383` → after: `L376-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L376-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L376-L452) · [Before (L378-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L378-L383)

```diff
-           }), null !== ik && (0, ak.jsx)(fk, {
-             outfit: ik
-           }), null === Lk && null === ik && (0, ak.jsx)("div", {
-             className: "SeasonPassRewardPreviewIcon",
-             children: (0, ak.jsx)(Rk.b, {
-               reward: Gk
+           })) : UV()
+         };
+       (0, kV.useEffect)((() => {
+         if (!eV || null !== lV || !TV.current) return;
+         const VV = setTimeout((() => {
+           TV.current = !1, gV(!1), JV(pV, {
+             kind: "noAccount"
+           })
+         }), 2e4);
+         return () => {
+           clearTimeout(VV)
+         }
+       }), [eV, lV]), (0, kV.useEffect)((() => {
+         if (null === lV) return;
+         const VV = oV.current && "tX" === YV.current && FV.isLoggedIn();
+         oV.current = !1, cV.current = null, "noAccount" === (null === XV || void 0 === XV ? void 0 : XV.kind) && MV(null), VV && BV(lV), TV.current && (TV.current = !1, gV(!1), rV(VV ? lV : pV))
+ ... (61 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L386-L404` → after: `L458-L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L458-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L458-L463) · [Before (L386-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L386-L404)

```diff
-         }), null !== Pk && null !== Sk && "empty" !== Sk && (0, ak.jsxs)(ak.Fragment, {
-           children: [!Yk && null !== Bk && "empty" !== Bk && (0, ak.jsxs)("div", {
-             className: ck()("SeasonPassRewardPreviewState SmallTextBold", `SeasonPassRewardPreviewState-${Bk}`),
-             children: [(0, ak.jsx)(Xk.c, {
-               name: zk[Bk]
-             }), yk(Jk, Pk, hk, Bk, Gk)]
-           }), (0, ak.jsx)(Kk, {
-             reward: Gk,
-             rewardKey: hk,
-             tileState: Sk,
-             claiming: "loaded" === qk.status && qk.claimingKeys.has((0, Mk.s)(hk)),
-             hasHyperRank: Pk.state.hasHyperRank,
-             skipPrice: (0, Mk.n)(Pk) && ("free" === Tk || Pk.state.hasHyperRank) ? (0, xk.j)(Pk.config, Pk.state.xp, Ik) : null,
-             confirmedSkipPrice: Hk,
-             boostChoice: (0, Mk.r)(Gk, Pk, Dk),
-             onClaim: kk => nk.d.claim(hk, kk),
- ... (3 more removed lines; see GitHub link above)
+         }),
+         submit: () => {
+           if (!eV && null !== pV) {
+             if (null === lV) {
+               if (uV(pV)) return;
+               return mV.current = document.activeElement === KV.current, TV.current = !0, gV(!0), void MV(null)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L406-L408` → after: `L465-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L465-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L465-L471) · [Before (L406-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L406-L408)

```diff
-           })]
-         })]
-       })
+             rV(pV)
+           }
+         },
+         busy: eV,
+         ready: null !== pV,
+         hadFocus: jV
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L411-L432` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L474-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L474-L475) · [Before (L411-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L411-L432)

```diff
-     function yk(kk, mk, Gk, Qk, hk) {
-       let {
-         tier: ck,
-         track: xk
-       } = Gk;
-       const Hk = "hyper" === xk && !mk.state.hasHyperRank;
-       switch (Qk) {
-         case "held":
-           return "superGemBonus" === hk.kind ? kk("superGemBonuses:previewHeld", {
-             bonus: hk.bonusGems.toLocaleString()
-           }) : kk("seasonPass:claimed");
-         case "claimed":
-           return kk("seasonPass:claimed");
-         case "claimable":
-           return "superGemBonus" === hk.kind ? kk("superGemBonuses:previewClaimable") : kk("seasonPass:previewClaimable");
-         case "needsHyper":
- ... (6 more removed lines; see GitHub link above)
+     function nV(VV) {
+       return VV < 500
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L436-L437` → after: `L479-L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L479-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L479-L508) · [Before (L436-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L436-L437)

```diff
-       return void 0 !== kk && !((mk = kk).endsWith("_none") || mk === Jk.g);
-       var mk
+       return VV < 320
+     }
+ 
+     function sV() {
+       const VV = {
+           finished: !1,
+           signIn: !1
+         },
+         GV = {
+           press: null
+         };
+       return yV.NotificationProvider.showCustomPopup({
+         body: FV => (0, AV.jsx)(NV, {
+           onFinish: GV => {
+             VV.finished || ((0, LV.i)(), GV && (0, LV.y)(), VV.finished = !0, VV.signIn = GV, FV())
+           },
+ ... (14 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L442-L443` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L513-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L513-L514) · [Before (L442-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L442-L443)

```diff
-         outfit: mk,
-         fallback: Gk
+         onFinish: GV,
+         doneRef: FV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L446-L453` → after: `L517-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L517-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L517-L588) · [Before (L446-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L446-L453)

```diff
-         userContext: hk
-       } = (0, pk.b)(), ck = (0, Qk.useRef)(null), {
-         previewEmote: xk,
-         playEmote: Jk
-       } = (0, qk.h)(), [dk, Zk] = (0, Qk.useState)(!1), jk = mk.emote, Mk = Fk(mk.cosmetics.cape) || Fk(mk.cosmetics.back) ? Hk.e.showcase.yaw : null;
-       return dk && void 0 !== Gk ? Gk : (0, ak.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, ak.jsx)(gk.b, {
+         t: iV
+       } = (0, fV.D)(), [yV, IV] = (0, kV.useState)(!1), jV = (0, kV.useRef)(!1), RV = HV((() => {
+         GV(jV.current)
+       })), eV = VV => {
+         jV.current = VV, IV(VV), RV.submit()
+       };
+       (0, kV.useEffect)((() => {
+         !RV.busy && yV && IV(!1)
+       }), [RV.busy, yV]);
+       const gV = RV.busy ? yV ? "signIn" : "done" : null,
+         YV = VV => ({
+           loading: gV === VV,
+           disabled: !RV.ready || null !== gV && gV !== VV
+         }),
+         wV = RV.ready && !RV.busy ? () => {
+           eV(!1)
+ ... (56 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L455-L494` → after: `L590-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L590-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L590-L600) · [Before (L455-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L455-L494)

```diff
-           framing: "showcase",
-           forcedCosmetics: mk.cosmetics,
-           turntableFromYaw: Mk,
-           ij: xk.id,
-           emotePlaySeq: xk.seq,
-           onReady: () => {
-             var kk, mk;
-             null === (kk = ck.current) || void 0 === kk || kk.resetCamera(), null === (mk = ck.current) || void 0 === mk || mk.setAllCosmetics(hk.getPlayerCosmetics())
-           },
-           onDrawn: () => {
-             null !== jk && Jk(jk)
-           },
-           onSetupFailed: () => {
-             Zk(!0)
-           }
-         })
- ... (24 more removed lines; see GitHub link above)
+           children: [RV.field, null !== oV && (0, AV.jsx)(rV, {
+             ...YV("signIn"),
+             onPress: () => {
+               eV(!0)
+             },
+             held: "held" === oV
+           }), (0, AV.jsx)(JV, {
+             moreOptions: qV,
+             onToggleMoreOptions: mV,
+             moreOptionsBelowPresets: !BV
+           })]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L496-L504` → after: `L602-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L602-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L602-L613) · [Before (L496-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L496-L504)

```diff
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, dk.jsx)("b", {
-             children: kk("seasonPass:skipCardTitle", {
-               tier: Qk
-             })
-           }), (0, dk.jsx)("span", {
-             children: kk("seasonPass:skipCardDetail", {
-               reward: (0, ck.o)(Gk, kk, mk)
-             })
+           className: "OnboardingFooter",
+           children: [BV && (0, AV.jsx)(cV, {
+             open: qV,
+             onToggle: mV
+           }), (0, AV.jsx)(dV.h, {
+             className: "OnboardingPrimaryButton",
+             padDefaultFocus: !0,
+             ...YV("done"),
+             onClick: () => {
+               eV(!1)
+             },
+             children: iV("homePage:onboardingDone")
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L507-L515` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L616) · [Before (L507-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L507-L515)

```diff
-       });
-       return (0, Hk.g)(kk("seasonPass:skipTitle"), xk, hk, "seasonPassSkip")
-     }
-     async function jk(kk, mk) {
-       const Gk = await xk.d.skipToTier(kk, mk);
-       return hk.premiumCurrencyWalletStore.refresh(), null === Gk && (0, Qk.reportAnalyticsClick)({
-         id: "season_pass.skip_done",
-         value: `${kk}:${mk}`
-       }), Gk
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L518` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L619) · [Before (L518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L518)

```diff
-   38809: (kk, mk, Gk) => {
+   38945: (VV, GV, FV) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L520-L521` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L621-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L621-L622) · [Before (L520-L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L520-L521)

```diff
-       c: () => Hk,
-       d: () => xk
+       e: () => KV,
+       i: () => fV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L523-L524` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R624) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L624-L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L624-L625) · [Before (L523-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L523-L524)

```diff
-     var Qk = Gk(2579),
-       hk = Gk(1958);
+     var kV = FV(2645),
+       iV = FV(2019);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L547-L548` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L648-L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L648-L649) · [Before (L547-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L547-L548)

```diff
-             Vk: mk,
-             zk: Gk
+             Ii: GV,
+             di: FV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L554` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L655) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L554)

```diff
-             Vk: hk
+             Ii: iV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L559` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L660) · [Before (L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L559)

```diff
-                 Vk: Qk
+                 Ii: kV
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L565` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L666) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L565)

```diff
-         const xk = hk.b.updateCosmetics(kk, mk).then((() => (Qk(!0), !0)), (kk => (console.error("Failed to update cosmetics", kk), Qk(!1), !1))),
+         const fV = iV.e.updateCosmetics(VV, GV).then((() => (kV(!0), !0)), (VV => (console.error("Failed to update cosmetics", VV), kV(!1), !1))),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L602-L603` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L703-L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L703-L704) · [Before (L602-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L602-L603)

```diff
-           Vk: Gk,
-           zk: hk
+           Ii: FV,
+           di: iV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L607-L608` → after: `L708-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L708-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/273.js#L708-L792) · [Before (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/273.js#L607-L608)

```diff
-   39316: () => {},
-   39319: () => {}
+   38937: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => YV,
+       e: () => IV,
+       g: () => RV,
+       j: () => jV
+     });
+     var kV = FV(453),
+       iV = FV(1634),
+       lV = FV(1572),
+       fV = FV(1475),
+       KV = FV(2421);
+     const yV = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+ ... (69 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L2)

```diff
- export const ids = [274, 275];
+ export const ids = [274];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L4)

```diff
-   38827: (kk, mk, Gk) => {
+   54386: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L6)

```diff
-       GemsBought: () => Vk
+       CharacterCustomisationUI: () => wG
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L8-L9` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L8-L12) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L8-L9)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(3989),
+       lV = FV(1472),
+       fV = FV(1475),
+       KV = FV(1414),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L11-L24` → after: `L14-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L14-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L14-L77) · [Before (L11-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L11-L24)

```diff
-       xk = Gk(1424),
-       Hk = Gk(4513),
-       Jk = Gk(38836),
-       dk = Gk(6948),
-       Zk = Gk(4204),
-       jk = Gk(5038),
-       Mk = Gk(3240),
-       nk = Gk(6090),
-       ek = Gk(4784),
-       Xk = Gk(4658),
-       Uk = Gk(4650),
-       gk = Gk(4664),
-       lk = Gk(1322);
-     const pk = (0, Qk.forwardRef)((function(kk, mk) {
+       IV = FV(799),
+       dV = FV(448),
+       XV = FV(430),
+       MV = FV(481),
+       LV = FV(1565),
+       jV = FV(3315),
+       RV = FV(2099),
+       eV = FV(4661),
+       gV = FV(7227),
+       YV = FV(5010),
+       wV = FV(2696),
+       oV = FV(1979),
+       OV = FV(4189),
+       tV = FV(21),
+       qV = FV(54394),
+       AV = FV(2091),
+ ... (48 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L26-L36` → after: `L79-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L79-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L79-L308) · [Before (L26-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L26-L36)

```diff
-         let {
-           counting: hk
-         } = kk;
-         const ck = null !== (Gk = null === (Qk = (0, Xk.h)(Uk.premiumCurrencyWalletStore, !1).data) || void 0 === Qk ? void 0 : Qk.balance) && void 0 !== Gk ? Gk : null,
-           xk = (0, gk.l)(gk.e, null !== ck && void 0 !== ck ? ck : 0, hk);
-         return (0, lk.jsx)("div", {
-           ref: mk,
-           className: "GemsBoughtWallet",
-           children: (0, lk.jsx)(Zk.f, {
-             className: "PremiumCurrencyAmountBalance",
-             amount: null === ck ? null : xk
+         (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(VV)) || this.unsaved.before.set(VV, null !== (FV = null === (kV = this.getState().data) || void 0 === kV ? void 0 : kV[VV]) && void 0 !== FV ? FV : {});
+         this.unsaved.slots.set(VV, GV), this.update((FV => FV.map(((FV, kV) => kV === VV ? GV : FV)))), this.sending || this.sendUnsaved()
+       }
+       clear(VV) {
+         this.save(VV, {})
+       }
+       async sendUnsaved() {
+         this.sending = !0;
+         let VV = !1;
+         for (; this.unsaved.slots.size > 0;) {
+           const FV = new Map(this.unsaved.slots);
+           let kV = this.getState().accountId;
+           try {
+             const VV = await fV.userContextManager.getCurrentUserContext();
+             if (kV = VV.whamm, this.unsaved.moveTo(VV.whamm), 0 === this.unsaved.slots.size) {
+               this.refresh();
+ ... (214 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L39-L42` → after: `L311-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L311-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L311-L319) · [Before (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L39-L42)

```diff
-       })),
-       qk = 520,
-       Ck = 220,
-       Rk = 100;
+       })
+     }
+     var sV = FV(38945),
+       NV = FV(4634);
+ 
+     function zV(VV, GV) {
+       const FV = (0, jV.f)(VV, GV);
+       return void 0 === (null === FV || void 0 === FV ? void 0 : FV.colourGroup) ? null : `${FV.cosmeticPack}_${VV}_${FV.colourGroup}`
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L45-L50` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L322-L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L322-L327) · [Before (L45-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L45-L50)

```diff
-       let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       try {
-         const Qk = Jk.soundManager.play(kk, mk);
-         1 !== Gk && Qk.rate(Gk)
-       } catch (Qk) {
-         console.warn("[gems-bought] a sound failed to play", Qk)
+       const FV = new Set,
+         kV = new Set,
+         iV = new Set;
+       for (const lV of Object.keys(jV.d[VV])) {
+         const fV = zV(VV, lV);
+         null !== fV && ((0, NV.y)(VV, lV, GV) ? (kV.add(fV), (0, NV.C)((0, jV.f)(VV, lV).cosmeticPack, GV) || iV.add(fV)) : FV.add(fV))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L55-L61` → after: `L379-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L379-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L379-L468) · [Before (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L55-L61)

```diff
-       const mk = kk.getBoundingClientRect();
-       if (0 === mk.width || 0 === mk.height) return !1;
-       for (const Gk of document.elementsFromPoint(mk.left + mk.width / 2, mk.top + mk.height / 2))
-         if (null === Gk.closest(".GemsBoughtScreen")) {
-           if (kk.contains(Gk)) return !0;
-           if (!Ik(Gk)) return !1
-         } return !1
+       let {
+         emotes: GV,
+         equippedEmoteIds: FV,
+         ownedPacks: kV,
+         onUpdateLoadout: iV,
+         onEmoteSelected: lV,
+         onEquipPreviewSkin: fV
+       } = VV;
+       const {
+         t: KV
+       } = (0, LV.D)(), dV = new Set(FV), XV = FV.length >= IV.j;
+       return (0, WV.jsxs)(WV.Fragment, {
+         children: [!1, (0, WV.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, WV.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+ ... (74 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L63` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L470) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L63)

```diff
-     const ik = .9;
+     var fG = FV(1649);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L66-L71` → after: `L473-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L473-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L473-L516) · [Before (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L66-L71)

```diff
-       return !(kk instanceof HTMLImageElement || kk instanceof HTMLCanvasElement || kk instanceof HTMLVideoElement || kk instanceof HTMLIFrameElement || kk instanceof SVGElement) && [null, "::before", "::after"].every((mk => function(kk) {
-         var mk;
-         if ("none" !== kk.backgroundImage) return !1;
-         const Gk = null === (mk = /rgba?\(([^)]*)\)/.exec(kk.backgroundColor)) || void 0 === mk ? void 0 : mk[1].split(/[\s,/]+/).filter(Boolean)[3];
-         return "transparent" === kk.backgroundColor || void 0 !== Gk && Number(Gk) < ik
-       }(getComputedStyle(kk, mk))))
+       var GV;
+       let {
+         Ii: FV,
+         di: kV,
+         colourGroup: iV,
+         onPickColour: lV
+       } = VV;
+       const fV = null === (GV = (0, jV.e)(kV)) || void 0 === GV ? void 0 : GV[1].toString(),
+         KV = iV.colours.map(((VV, GV) => ({
+           colour: VV,
+           index: GV
+         }))).sort(((VV, GV) => VV.colour.order - GV.colour.order));
+       return (0, WV.jsxs)(fG.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+ ... (28 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L76-L81` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L523) · [Before (L76-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L76-L81)

```diff
-         flight: mk,
-         count: Gk,
-         total: hk,
-         endAfterMs: ck = Rk,
-         takeHeld: xk,
-         onDone: Hk
+         name: GV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L83-L147` → after: `L525-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L525-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L525-L571) · [Before (L83-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L83-L147)

```diff
-       const Jk = (0, Qk.useRef)([]),
-         dk = (0, Qk.useRef)(Hk);
-       dk.current = Hk;
-       const jk = (0, Qk.useRef)(xk);
-       jk.current = xk;
-       const Mk = (0, Qk.useRef)(null);
-       return (0, Qk.useEffect)((() => {
-         if (null === mk) return;
-         const {
-           landing: kk,
-           fromX: Qk,
-           fromY: xk
-         } = mk, Hk = kk.getBoundingClientRect(), Zk = Hk.left + Hk.width / 2, nk = Hk.top + Hk.height / 2, ek = null === Mk.current;
-         Mk.current ??= jk.current();
-         const Xk = Mk.current > 0 ? Mk.current : hk,
-           Uk = Math.floor(Xk / Gk);
- ... (49 more removed lines; see GitHub link above)
+       const {
+         t: FV
+       } = (0, LV.D)(), {
+         clientEscMenuOptions: kV
+       } = (0, tV.l)(["clientEscMenuOptions"]), iV = kV.ownCosmeticsInFirstPerson;
+       return (0, WV.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [FV("general:showInFirstPerson"), (0, WV.jsx)(IG.e, {
+           checked: (0, yG.i)(iV, GV),
+           onChange: VV => {
+             tV.e.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...iV,
+                 [GV]: VV.target.checked
+               }
+             })
+ ... (31 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L149-L158` → after: `L573-L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L573-L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L573-L586) · [Before (L149-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L149-L158)

```diff
-       }), [mk, Gk, hk, ck]), (0, lk.jsx)(lk.Fragment, {
-         children: Array.from({
-           length: Gk
-         }, ((kk, mk) => (0, lk.jsx)("div", {
-           ref: kk => {
-             Jk.current[mk] = kk
-           },
-           className: "GemsBoughtFlyingGem",
-           children: (0, lk.jsx)(Zk.g, {})
-         }, mk)))
+       } = VV;
+       const {
+         t: kV
+       } = (0, LV.D)();
+       return (0, WV.jsxs)(oV.M, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, XG.h)(FV, "triedOnGet")
+         },
+         children: [(0, WV.jsx)(aV.e, {
+           name: "store"
+         }), "characters" === GV ? kV("homePage:getPack", {
+           name: (0, MG.d)(FV)
+         }) : kV(LG[GV])]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L161-L234` → after: `L589-L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L589-L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L589-L599) · [Before (L161-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L161-L234)

```diff
-     var vk = Gk(4777);
-     const Sk = 2600,
-       uk = 1900,
-       Dk = 260,
-       ak = 600,
-       wk = 600,
-       Ek = 600,
-       Yk = new Set(["Escape", "Enter", " "]),
-       Ok = 240,
-       Kk = 250,
-       bk = 580,
-       tk = 920,
-       Bk = 1200,
-       Nk = [
-         [-90, 1],
-         [-150, .9],
- ... (58 more removed lines; see GitHub link above)
+     var RG = FV(4642);
+ 
+     function eG(VV) {
+       let {
+         locked: GV,
+         children: FV
+       } = VV;
+       return GV ? (0, WV.jsx)(gG, {
+         children: FV
+       }) : FV
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L239` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L604) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L239)

```diff
-         bought: Gk
+         children: FV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L243-L254` → after: `L608-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L608-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L608-L667) · [Before (L243-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L243-L254)

```diff
-       } = (0, xk.F)(), [Xk, Uk] = (0, Qk.useState)("load"), [qk, Ck] = (0, Qk.useState)(null), [Rk, ik] = (0, Qk.useState)(!1), [Ik] = (0, Qk.useState)(Hk.c), Vk = (0, Qk.useRef)(null), zk = (0, Qk.useRef)(null), Ak = (0, Qk.useRef)(Xk);
-       Ak.current = Xk;
-       const yk = null !== (mk = Wk[Gk.tier]) && void 0 !== mk ? mk : Wk[0],
-         Fk = Mk.c[Gk.tier],
-         fk = Gk.bonus > 0 && null !== Gk.bonusTrack,
-         [rk, sk] = (0, Qk.useState)(Ik);
-       (0, nk.h)(rk ? "unseen" : null), (0, Qk.useEffect)((() => {
-         const kk = setTimeout((() => {
-           sk(!0)
-         }), Kk + 100);
-         return () => {
-           clearTimeout(kk)
+       } = (0, LV.D)(), {
+         userContext: iV
+       } = (0, lV.e)(), fV = null !== (GV = iV.dailyDrop) && void 0 !== GV && GV.hidden ? kV("dailyDrop:lockedFromHidden") : kV("dailyDrop:lockedFrom");
+       return (0, WV.jsx)(iG.i, {
+         tooltipInner: (0, WV.jsx)(WV.Fragment, {
+           children: fV
+         }),
+         children: FV
+       })
+     }
+     var YG = FV(39244);
+     const wG = (0, kV.memo)((function(VV) {
+       var GV, FV, KV, CV, UV, JV;
+       let {
+         sections: EV,
+         jump: uV,
+ ... (44 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L256-L259` → after: `L669-L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L669-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L669-L735) · [Before (L256-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L256-L259)

```diff
-       }), []);
-       const km = !Ik && void 0 !== Gk.heldInWallet,
-         mm = (0, Qk.useRef)(null),
-         [Gm, Qm] = (0, Qk.useState)(!1);
+ 
+         function RV() {
+           if (null !== dV.current) return;
+           const GV = lV.current;
+           fV.current = GV.scrollTop;
+           const kV = GV.getBoundingClientRect().top,
+             iV = GV.scrollTop + GV.clientHeight >= GV.scrollHeight - 2;
+           let KV = VV[0];
+           for (const FV of VV) {
+             const VV = yV.current.get(FV);
+             VV && (iV || VV.getBoundingClientRect().top <= kV + 48) && (KV = FV)
+           }
+           KV !== IV.current && (IV.current = KV, FV(KV))
+         }
+         return (0, kV.useEffect)((() => {
+           if (GG) return;
+ ... (51 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L263-L279` → after: `L747-L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L747-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L747-L758) · [Before (L263-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L263-L279)

```diff
-         let mk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if ("show" !== Ak.current) return;
-         const Gk = km ? function() {
-           for (const kk of gk.i.getLandings(gk.e))
-             if (Lk(kk)) return kk;
-           return null
-         }() : null;
-         if (km && null === Gk && null === mm.current && !mk) return ik(!0), void setTimeout((() => {
-           Hm.current(!0)
-         }));
-         const Qk = null !== Gk && void 0 !== Gk ? Gk : km ? mm.current : null,
-           hk = null === (kk = Vk.current) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
-         null !== Qk && void 0 !== hk ? (Qm(null === Gk), Ck({
-           landing: Qk,
-           fromX: hk.left + hk.width / 2,
-           fromY: hk.top + hk.height / 2
- ... (1 more removed lines; see GitHub link above)
+         OG.current = {
+           ...OG.current,
+           [VV]: GV
+         }, FG(), FV && (0, sV.e)(HV, [
+           [VV, GV]
+         ]);
+         const iV = (0, jV.e)(GV),
+           lV = zV(VV, GV);
+         iV && null !== lV && MG((VV => ({
+           ...VV,
+           [lV]: parseInt(iV[1])
+         }))), null !== (kV = qG.current) && void 0 !== kV && kV.isReady() && qG.current.updateCosmetic(VV, GV)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L282-L284` → after: `L761-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L761-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L761-L767) · [Before (L282-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L282-L284)

```diff
-       function cm() {
-         const kk = zk.current;
-         "fly" === Ak.current ? (0, ek.g)(Gk) : "show" === Ak.current && null !== kk && performance.now() - kk >= Ek && hm()
+       function EG(VV) {
+         IG((GV => {
+           const FV = {
+             ...GV
+           };
+           return delete FV[VV], FV
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L286-L335` → after: `L769-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L769-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L769-L780) · [Before (L286-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L286-L335)

```diff
-       const xm = (0, Qk.useRef)(cm);
-       xm.current = cm;
-       const Hm = (0, Qk.useRef)(hm);
-       Hm.current = hm, (0, Qk.useEffect)((() => {
-         const kk = document.activeElement;
-         kk instanceof HTMLElement && !kk.matches("input, textarea, [contenteditable]") && kk.blur();
-         const mk = kk => {
-           (Yk.has(kk.key) || "Tab" === kk.key) && (kk.preventDefault(), kk.stopImmediatePropagation(), Yk.has(kk.key) && !kk.repeat && xm.current())
-         };
-         return window.addEventListener("keydown", mk, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("keydown", mk, {
-             capture: !0
-           })
-         }
- ... (34 more removed lines; see GitHub link above)
+ 
+       function uG(VV) {
+         Object.keys(fG).length > 0 && IG({});
+         const GV = (0, NV.l)(VV, OG.current, rG, WG);
+         for (const [FV, kV] of GV) JG(FV, kV, !1);
+         GV.length > 0 && (0, sV.e)(HV, GV)
+       }(0, wV.c)("cosmeticsUpdated", (VV => {
+         let GV = !1;
+         for (const {
+             local: FV,
+             Ii: kV,
+             di: iV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L338-L344` → after: `L786-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L786-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L786-L790) · [Before (L338-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L338-L344)

```diff
-         if ("exit" === Xk) {
-           const kk = setTimeout((() => {
-             (0, ek.g)(Gk)
-           }), Ik ? 0 : Dk);
-           return () => {
-             clearTimeout(kk)
-           }
+         GV && (tG.current = !0)
+       })), (0, kV.useEffect)((() => {
+         if (!QV) {
+           for (const [VV, GV] of Object.entries(HV.getPlayerCosmetics())) JG(VV, GV, !1);
+           FG()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L346-L373` → after: `L792-L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L792-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L792-L860) · [Before (L346-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L346-L373)

```diff
-       }), [Xk, yk, fk, Gk, Ik, km]);
-       const Zm = Gk.amount + Gk.bonus;
-       return (0, lk.jsx)(dk.b, {
-         className: "GemsBoughtScreen",
-         close: cm,
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "gemsBought",
-         closeOnPressBackground: !1,
-         escDoesExit: !1,
-         children: (0, lk.jsxs)("div", {
-           className: ck()("GemsBought", `GemsBought_${Xk}`, `GemsBought_tier${Gk.tier}`, {
-             GemsBoughtBig: yk.big,
-             GemsBoughtOwnWallet: Gm
-           }),
-           style: {
- ... (12 more removed lines; see GitHub link above)
+       }), [QV]), (0, kV.useEffect)((() => () => {
+         UG()
+       }), []);
+       const rG = HV.getOwnedCosmeticPacks(),
+         ZG = (0, RG.d)(HV.dailyDrop, rG),
+         WG = (VV, GV) => (0, RG.e)(ZG, VV, GV),
+         vG = (0, BV.usePurchasesAllowed)(),
+         SG = (0, kV.useMemo)((() => {
+           const VV = new Map;
+           for (const GV of EV) "characters" !== GV && VV.set(GV, VG(GV, rG, vG, XG));
+           return VV
+         }), [EV, rG, vG, XG]),
+         PG = HV.getPlayerRanks(),
+         HG = HV === fV.NULL_USER_CONTEXT ? "" : HV.getPlayerName(),
+         nG = null !== (UV = null !== (JV = fG.nameColour) && void 0 !== JV ? JV : HV.getPlayerCosmetics().nameColour) && void 0 !== UV ? UV : dV.e,
+         xG = (0, kV.useMemo)((() => ({
+ ... (53 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L375-L394` → after: `L862-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L862-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L862-L965) · [Before (L375-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L375-L394)

```diff
-           }), (0, lk.jsxs)("div", {
-             className: "GemsBoughtStage",
-             children: [(0, lk.jsx)("div", {
-               className: "GemsBoughtRays"
-             }), (0, lk.jsx)("div", {
-               className: "GemsBoughtGlow"
-             }), (0, lk.jsx)("div", {
-               className: "GemsBoughtRing"
-             }), yk.big && (0, lk.jsx)("div", {
-               className: "GemsBoughtRing GemsBoughtRingSecond"
-             }), (0, lk.jsx)("div", {
-               className: "GemsBoughtShards",
-               children: Nk.slice(0, yk.shards).map(((kk, mk) => {
-                 let [Gk, Qk] = kk;
-                 return (0, lk.jsx)("div", {
-                   className: "GemsBoughtShard",
- ... (4 more removed lines; see GitHub link above)
+             return "nameColour" !== VV || (0, SV.Pc)(FV, GV) ? [] : [XV.s.rank]
+           }(VV, GV, PG),
+           MV = 0 === IV.length;
+         return (0, WV.jsx)(eG, {
+           locked: fV,
+           children: (0, WV.jsxs)("div", {
+             "data-pad-focusable": !0,
+             className: yV()("CharCustomPartWrapper", {
+               SelectedCharCustomPartWrapper: kV && !iV,
+               TryingOnCharCustomPartWrapper: iV,
+               DisabledCharCustomPartWrapper: !MV,
+               CharCustomPartWrapperProfileEffect: "profileEffect" === VV
+             }),
+             onClick: () => {
+               if (!MV) return FV = {
+                 Ii: VV,
+ ... (88 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L396-L397` → after: `L967-L987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L967-L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L967-L987) · [Before (L396-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L396-L397)

```diff
-                   children: (0, lk.jsx)(Zk.g, {})
-                 }, mk)
+                   children: [(0, WV.jsx)("div", {
+                     className: "CharacterPresetCardPreview",
+                     style: {
+                       backgroundImage: `url(${(0,pV.i)(GV)})`
+                     }
+                   }), KV && (0, WV.jsx)(aV.e, {
+                     name: "lock",
+                     className: "LockedCosmeticIcon"
+                   })]
+                 })
+               }, GV)
+             }))
+           }), sG.map((VV => {
+             let [GV, {
+               cosmetics: FV
+             }] = VV;
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L399-L406` → after: `L989-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R989) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L989-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L989-L1020) · [Before (L399-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L399-L406)

```diff
-             }), (0, lk.jsx)("div", {
-               className: "GemsBoughtPileDrop",
-               children: (0, lk.jsx)("img", {
-                 ref: Vk,
-                 className: "GemsBoughtPile",
-                 src: Fk,
-                 alt: "",
-                 draggable: !1
+             }, GV)
+           }))]
+         })
+       }
+ 
+       function iF(VV) {
+         return (0, WV.jsxs)(WV.Fragment, {
+           children: [("cape" === VV || "nameColour" === VV) && !(0, XV.d)(PG) && (0, WV.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, WV.jsx)(OV.h, {}), PV((0, OV.q)(Date.now()).unlockWithKey), vG && (0, WV.jsx)(oV.h, {
+               onClick: () => {
+                 nV()
+               },
+               children: PV("general:getItNow")
+             })]
+           }), "characters" === VV && kF(), "emote" === VV && (0, WV.jsx)(lG, {
+ ... (16 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L409-L425` → after: `L1042-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1042-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1042-L1053) · [Before (L409-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L409-L425)

```diff
-           }), (0, lk.jsxs)("div", {
-             className: "GemsBoughtText",
-             children: [(0, lk.jsx)("div", {
-               className: "GemsBoughtTitle SmallTextBold",
-               children: hk("gemsBought:title")
-             }), (0, lk.jsxs)("div", {
-               className: "GemsBoughtAmount",
-               children: [(0, lk.jsx)("div", {
-                 className: "GemsBoughtAmountFlash"
-               }), (0, lk.jsx)(Zk.g, {}), (0, lk.jsx)("span", {
-                 children: Gk.amount.toLocaleString()
-               })]
-             }), (0, lk.jsx)("div", {
-               className: "GemsBoughtName SmallTextBold",
-               children: hk("gemsBought:superGems")
-             }), fk && (0, lk.jsx)("div", {
- ... (1 more removed lines; see GitHub link above)
+           }))]
+         });
+         var GV
+       }
+       return (0, WV.jsx)("div", {
+         className: "CharCustomisationBody",
+         children: (0, WV.jsxs)("div", {
+           className: "CharCustomisationBodyInner",
+           children: [(0, WV.jsxs)("div", {
+             className: "CharCustomisationPreviewColumn",
+             children: [BG && (0, WV.jsx)("div", {
+               className: "CharCustomisationPreview CharCustomisationPreviewFallback",
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L427-L432` → after: `L1055-L1058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1055-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1055-L1058) · [Before (L427-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L427-L432)

```diff
-                 track: Gk.bonusTrack,
-                 compact: !0,
-                 kicker: hk("seasonPass:title"),
-                 name: hk("superGemBonuses:bonus", {
-                   bonus: Gk.bonus.toLocaleString()
-                 })
+                 cosmetics: {
+                   ...OG.current,
+                   ...fG
+                 }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L434-L436` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1060) · [Before (L434-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L434-L436)

```diff
-             })]
-           }), km && (Rk || null !== qk) && (0, lk.jsxs)(lk.Fragment, {
-             children: [(0, lk.jsx)(pk, {
+             }), !BG && (0, WV.jsx)(qV.CharacterPreview, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L438-L446` → after: `L1062-L1080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1062-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1062-L1080) · [Before (L438-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L438-L446)

```diff
-               counting: Gm
-             }), (0, lk.jsx)(Tk, {
-               flight: qk,
-               count: yk.walletGems,
-               total: Zm,
-               endAfterMs: Gm ? ak : void 0,
-               takeHeld: () => (0, ek.y)(Gk),
-               onDone: () => {
-                 Gm ? Uk("exit") : (0, ek.g)(Gk)
+               forcedCosmetics: fG,
+               Qd: wG.id,
+               emotePlaySeq: wG.seq,
+               nametag: xG,
+               OF: !0,
+               loadingOutfit: HV.getPlayerCosmetics(),
+               onReady: () => {
+                 for (const VV of IV.p) JG(VV, OG.current[VV], !1)
+               },
+               onDrawn: () => {},
+               onSetupFailed: () => {
+                 mG(!0)
+               }
+             }), null !== QG && (0, WV.jsx)(KG, {
+               Ii: QG.Ii,
+               di: QG.di,
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L449-L454` → after: `L1088-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1088-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1088-L1110) · [Before (L449-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L449-L454)

```diff
-           }), (0, lk.jsx)("button", {
-             type: "button",
-             className: "GemsBoughtTap",
-             "data-pad-default-focus": !0,
-             "aria-label": hk("gemsBought:tapToContinue"),
-             onClick: cm
+           }), (0, WV.jsx)("div", {
+             ref: AG,
+             className: "CharCustomisPartSelectorWrapper",
+             ...TG,
+             children: EV.map((VV => {
+               const GV = (0, yG.e)(VV, OG.current);
+               return (0, WV.jsxs)("section", {
+                 ref: pG(VV),
+                 className: yV()("CharCustomisationSection", {
+                   CharCustomisationSectionPending: !cG(VV)
+                 }),
+                 children: [(0, WV.jsxs)("h3", {
+                   className: yV()("CharCustomisationSectionHeading SmallTextBold", {
+                     CharCustomisationSectionHeadingSwitch: null !== GV
+                   }),
+                   children: [(0, WV.jsx)(aV.e, {
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L458` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1114) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L458)

```diff
-     }
+     }))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L460-L463` → after: `L1116-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1116-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1116-L1119) · [Before (L460-L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L460-L463)

```diff
-   38836: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       soundManager: () => gk,
-       soundVolumes: () => Xk
+   38945: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => KV,
+       i: () => fV
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L465-L514` → after: `L1121-L1125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1121-L1125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1121-L1125) · [Before (L465-L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L465-L514)

```diff
-     var Qk = Gk(13480),
-       hk = Gk(7847),
-       ck = Gk(13473),
-       xk = Gk(38839),
-       Hk = Gk(38873),
-       Jk = Gk(27),
-       dk = Gk(19),
-       Zk = Gk(38841),
-       jk = Gk(38843),
-       Mk = Gk(38849),
-       nk = Gk(38858),
-       ek = Gk(38871);
-     const Xk = {
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
- ... (34 more removed lines; see GitHub link above)
+     var kV = FV(2645),
+       iV = FV(2019);
+     const lV = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L516-L517` → after: `L1127-L1136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1127-L1136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1127-L1136) · [Before (L516-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L516-L517)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       save(VV, GV) {
+         VV !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = VV;
+         for (const [kV, iV] of GV) this.pending.set(kV, iV);
+         if (null !== this.timer) return;
+         const FV = this.lastSentAt + 1100 - Date.now();
+         FV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), FV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L519-L520` → after: `L1138-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1138-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1138-L1139) · [Before (L519-L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L519-L520)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L522-L524` → after: `L1141-L1169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1141-L1169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1141-L1169) · [Before (L522-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L522-L524)

```diff
-       unloadOnceIdle() {
-         (0, ck.g)(this._howl, (() => {
-           this._unloaded = !0
+       send(VV) {
+         const GV = Array.from(this.pending, (VV => {
+           let [GV, FV] = VV;
+           return {
+             Ii: GV,
+             di: FV
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const FV = ++this.sends;
+         for (const {
+             Ii: iV
+           }
+           of GV) this.latestSend.set(iV, FV);
+         const kV = VV => {
+             for (const {
+ ... (13 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L527-L528` → after: `L1172-L1173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1172-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1172-L1173) · [Before (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L527-L528)

```diff
-       setGlobalVolume(kk) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
+       get sendCount() {
+         return this.sends
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L530-L535` → after: `L1175-L1176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1175-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1175-L1176) · [Before (L530-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L530-L535)

```diff
-     }
-     const gk = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
-           for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
-         }))
+       failedSince(VV) {
+         return [...this.unsaved.values()].some((GV => GV > VV))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L537-L539` → after: `L1178-L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1178-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1178-L1181) · [Before (L537-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L537-L539)

```diff
-       play(kk, mk) {
-         const Gk = this.loadSound(this.stereoSounds, kk).play();
-         return Gk.setRelativeVolume(mk), Gk
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((VV => {
+           this.heldWaiters.push(VV)
+         }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L541-L544` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1183-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1183-L1191) · [Before (L541-L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L541-L544)

```diff
-       preload(kk) {
-         const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
-         if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
-         for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
+     };
+ 
+     function fV() {
+       const VV = lV.sendCount;
+       return {
+         whenSaved: async () => {
+           const GV = await lV.whenSaved();
+           return lV.failedSince(VV) ? "failed" : GV ? "saved" : "unsaved"
+         }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L546-L561` → after: `L1193-L1201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1193-L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1193-L1201) · [Before (L546-L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L546-L561)

```diff
-       preloadAtIdle(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
-         const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
-         for (const hk of Gk) this.idlePreloads.add(hk);
-         const Qk = this.idlePreloadGeneration;
-         (0, jk.d)(Gk, {
-           ...mk,
-           Nm: () => Qk !== this.idlePreloadGeneration,
-           fetchFile: kk => {
-             this.idlePreloads.delete(kk);
-             try {
-               return this.preload(kk), Promise.resolve()
-             } catch (mk) {
-               return Promise.reject(mk)
-             }
-           }
+     }
+ 
+     function KV(VV, GV) {
+       for (const [FV, kV] of GV) VV.setPlayerCosmetics(FV, kV);
+       if (null === kV.gameBridge.latest("connectedGame").websocketUrl) lV.save(VV, GV);
+       else
+         for (const [FV, iV] of GV) kV.gameBridge.send("updateMyCosmetic", {
+           Ii: FV,
+           di: iV
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L563-L564` → after: `L1203-L1232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1203-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1203-L1232) · [Before (L563-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L563-L564)

```diff
-       }
-       loadSound(kk, mk) {
+     }
+   },
+   39244: (VV, GV, FV) => {
+     FV.d(GV, {
+       e: () => XV,
+       i: () => RV,
+       l: () => eV
+     });
+     var kV = FV(76),
+       iV = FV(481),
+       lV = FV(21),
+       fV = FV(1428),
+       KV = FV(4634),
+       yV = FV(4642),
+       IV = FV(27);
+     let dV = null;
+ ... (14 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L566-L583` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R1234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/274.js#L1234) · [Before (L566-L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/274.js#L566-L583)

```diff
-         if (Gk) return Gk;
-         const hk = this.makeSound(kk, mk);
-         for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
-           var ck;
-           kk[xk] || this.makeSound(kk, xk)
-         }
-         return hk
-       }
-       makeSound(kk, mk) {
-         (0, nk.e)(mk);
-         const Gk = new Uk(mk, dk.b.get("soundVolume"));
-         return kk[mk] = Gk, Gk
-       }
-       freeSoundsAfterGame() {
-         (0, ek.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
- ... (2 more removed lines; see GitHub link above)
+         void 0 !== iV && GV(kV, iV) && (FV[kV] = iV)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L8) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L7)

```diff
-   38836: (kk, mk, Gk) => {
-     Gk.r(mk), Gk.d(mk, {
-       soundManager: () => gk,
-       soundVolumes: () => Xk
+   39447: (VV, GV, FV) => {
+     FV.d(GV, {
+       b: () => oV,
+       e: () => OV,
+       i: () => wV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L9-L20` → after: `L10-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L10-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L10-L314) · [Before (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/275.js#L9-L20)

```diff
-     var Qk = Gk(13480),
-       hk = Gk(7847),
-       ck = Gk(13473),
-       xk = Gk(38839),
-       Hk = Gk(38873),
-       Jk = Gk(27),
-       dk = Gk(19),
-       Zk = Gk(38841),
-       jk = Gk(38843),
-       Mk = Gk(38849),
-       nk = Gk(38858),
-       ek = Gk(38871);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(2102),
+       fV = FV(430),
+       KV = FV(4198),
+       yV = FV(1565),
+       IV = FV(2727),
+       dV = FV(1979),
+       XV = FV(2841),
+       MV = FV(3249),
+       LV = FV(3329),
+       jV = FV(4748),
+       RV = FV(3993),
+       eV = FV(4955),
+       gV = FV(5356),
+       YV = FV(1444);
+ ... (289 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L22-L26` → after: `L316-L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L316-L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L316-L320) · [Before (L22-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/275.js#L22-L26)

```diff
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
-       thirdPersonReload: .08,
-       gunShot: .4
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L28-L41` → after: `L322-L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L322-L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L322-L462) · [Before (L28-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/275.js#L28-L41)

```diff
-     class Uk {
-       constructor(kk, mk) {
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new Hk.g, this._volumeMultiplier.setMultiplierType("globalVolume", mk), this._howl = (0, xk.countDecodesAs)(new hk.Howl({
-           src: [...(0, Qk.q)(kk).src],
-           pool: 15
-         }), "sound")
-       }
-       play() {
-         const kk = this._howl.play(ck.c);
-         (0, ck.e)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
-         const mk = {
-           stop: () => {
-             var Gk;
-             return null === (Gk = this.liveHowl()) || void 0 === Gk || Gk.stop(kk), mk
+ 
+     function xV(VV) {
+       var GV;
+       let {
+         reward: FV,
+         rewardKey: iV,
+         confirmedSkipPrice: KV
+       } = VV;
+       const {
+         t: yV,
+         selectedLanguage: dV
+       } = (0, IV.D)(), {
+         userContext: gV
+       } = (0, wV.e)(), oV = (0, LV.d)("listen"), qV = "loaded" === oV.status ? oV.view : null, AV = (0, XV.C)(FV), TV = (0, kV.useMemo)((() => null === AV ? (0, XV.u)(FV) : null), [FV, AV]), {
+         tier: cV,
+         track: pV
+ ... (125 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L43-L45` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L464-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L464-L465) · [Before (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/275.js#L43-L45)

```diff
-           fade: (Gk, Qk, hk) => {
-             var ck;
-             return null === (ck = this.liveHowl()) || void 0 === ck || ck.fade(Gk, Qk, hk, kk), mk
+           onDrawn: () => {
+             null !== XV && yV(XV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L47-L55` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L467-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L467-L468) · [Before (L47-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/275.js#L47-L55)

```diff
-           rate: Gk => {
-             var Qk;
-             return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.rate(Gk, kk), mk
-           },
-           setRelativeVolume: Gk => {
-             if (Gk > 1) throw new Error("Volume should be <= 1");
-             const Qk = dk.b.get("soundOnFromAd") ? Gk : 0,
-               hk = this.liveHowl();
-             return hk && (0, ck.e)(hk, Math.min(1, Qk * this._volumeMultiplier.getTotalMultipliedVal()), kk), mk
+           onSetupFailed: () => {
+             dV(!0)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L57-L74` → after: `L470-L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L470-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L470-L524) · [Before (L57-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/275.js#L57-L74)

```diff
-         };
-         return mk
-       }
-       liveHowl() {
-         return this._unloaded ? null : this._howl
-       }
-       loaded() {
-         return "loaded" === this._howl.state()
-       }
-       unloadOnceIdle() {
-         (0, ck.g)(this._howl, (() => {
-           this._unloaded = !0
-         }))
-       }
-       setGlobalVolume(kk) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
- ... (2 more removed lines; see GitHub link above)
+         })
+       })
+     }
+   },
+   39442: (VV, GV, FV) => {
+     FV.d(GV, {
+       c: () => dV,
+       d: () => XV
+     });
+     FV(5364);
+     var kV = FV(1996),
+       iV = FV(4713),
+       lV = FV(5167),
+       fV = FV(5387),
+       KV = FV(4784),
+       yV = FV(5232),
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L77-L78` → after: `L527-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L527-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L527-L571) · [Before (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/275.js#L77-L78)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Jk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
-           for (const mk of Object.values(this.stereoSounds)) mk.setGlobalVolume(kk)
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1, this.inFlight = Promise.resolve(!0), this.sendsInFlight = 0, this.heldWaiters = [], this.sends = 0, this.latestSend = new Map, this.unsaved = new Ma … [truncated]
+       }
+       save(VV, GV) {
+         VV !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = VV;
+         for (const [kV, iV] of GV) this.pending.set(kV, iV);
+         if (null !== this.timer) return;
+         const FV = this.lastSentAt + 1100 - Date.now();
+         FV <= 0 ? this.send(VV) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), FV), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L81-L105` → after: `L574-L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L574-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L574-L603) · [Before (L81-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/275.js#L81-L105)

```diff
-       play(kk, mk) {
-         const Gk = this.loadSound(this.stereoSounds, kk).play();
-         return Gk.setRelativeVolume(mk), Gk
-       }
-       preload(kk) {
-         const mk = (0, Qk.n)(kk) ? [kk] : (0, Qk.s)(kk);
-         if (0 === mk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
-         for (const Gk of mk) this.loadSound(this.stereoSounds, Gk)
-       }
-       preloadAtIdle(kk) {
-         let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mk.f;
-         const Gk = kk.filter((kk => !this.idlePreloads.has(kk)));
-         for (const hk of Gk) this.idlePreloads.add(hk);
-         const Qk = this.idlePreloadGeneration;
-         (0, jk.d)(Gk, {
-           ...mk,
- ... (9 more removed lines; see GitHub link above)
+       get sendCount() {
+         return this.sends
+       }
+       failedSince(VV) {
+         return [...this.unsaved.values()].some((GV => GV > VV))
+       }
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((VV => {
+           this.heldWaiters.push(VV)
+         }))
+       }
+     };
+ 
+     function fV() {
+       const VV = lV.sendCount;
+       return {
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L107-L130` → after: `L605-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L605-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/275.js#L605-L608) · [Before (L107-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/275.js#L107-L130)

```diff
-       }
-       loadSound(kk, mk) {
-         const Gk = kk[mk];
-         if (Gk) return Gk;
-         const hk = this.makeSound(kk, mk);
-         for (const xk of null !== (ck = (0, Qk.o)(mk)) && void 0 !== ck ? ck : []) {
-           var ck;
-           kk[xk] || this.makeSound(kk, xk)
-         }
-         return hk
-       }
-       makeSound(kk, mk) {
-         (0, nk.e)(mk);
-         const Gk = new Uk(mk, dk.b.get("soundVolume"));
-         return kk[mk] = Gk, Gk
-       }
- ... (8 more removed lines; see GitHub link above)
+     }
+   },
+   39460: () => {},
+   39469: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/276.js#L2)

```diff
- export const ids = [275, 276];
+ export const ids = [276, 277];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   41995: (kk, mk, Gk) => {
+   38956: (VV, GV, FV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/276.js#L6)

```diff
-       GiftOpening: () => Hm
+       GemsBought: () => HV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L9)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
+     var kV = FV(76),
+       iV = FV(1414),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L11-L45` → after: `L11-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L11-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L11-L31) · [Before (L11-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/276.js#L11-L45)

```diff
-       xk = Gk(1424),
-       Hk = Gk(19),
-       Jk = Gk(1935),
-       dk = Gk(4504),
-       Zk = Gk(6948),
-       jk = Gk(1913),
-       Mk = Gk(1807),
-       nk = Gk(4204),
-       ek = Gk(4493),
-       Xk = Gk(4191),
-       Uk = Gk(1355),
-       gk = Gk(6090),
-       lk = Gk(1322);
-     const pk = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (19 more removed lines; see GitHub link above)
+       fV = FV(1565),
+       KV = FV(4576),
+       yV = FV(38965),
+       IV = FV(7017),
+       dV = FV(4260),
+       XV = FV(5064),
+       MV = FV(3258),
+       LV = FV(6095),
+       jV = FV(4847),
+       RV = FV(4722),
+       eV = FV(4713),
+       gV = FV(4725),
+       YV = FV(1444);
+     const wV = (0, kV.forwardRef)((function(VV, GV) {
+         var FV, kV;
+         let {
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L47-L97` → after: `L33-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L33-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/276.js#L33-L42) · [Before (L47-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/276.js#L47-L97)

```diff
-           children: [(0, lk.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, lk.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [Jk && (0, lk.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: Jk
-               }), "blocks" === mk && (0, lk.jsxs)("svg", {
-                 className: "GiftBoxCracks",
-                 viewBox: "0 0 100 80",
-                 "aria-hidden": !0,
-                 children: [(0, lk.jsx)("polyline", {
-                   points: "50,0 44,18 56,30 47,48 58,62 52,80"
-                 }), (0, lk.jsx)("polyline", {
-                   points: "44,18 24,26 14,44"
-                 }), (0, lk.jsx)("polyline", {
- ... (35 more removed lines; see GitHub link above)
+           className: "GemsBoughtWallet",
+           children: (0, YV.jsx)(dV.j, {
+             className: "PremiumCurrencyAmountBalance",
+             amount: null === lV ? null : fV
+           })
+         })
+       })),
+       oV = 520,
+       OV = 220,
+       tV = 100;
```
