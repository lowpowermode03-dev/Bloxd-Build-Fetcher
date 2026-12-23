# Changed — Bundle Modifications Report (Part 154 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `154 / 199` (**374** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 153](part-153.md) · [Part 155 →](part-155.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (700 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904)

#### 544. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10317` → after: `L10018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10018) · [Before (L10317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10317)

```diff
-         const mk = this.unlocked ? this.portal.unlockedBlock : null !== (kk = this.portal.lockedBlock) && void 0 !== kk ? kk : "Light Gray Portal",
+         const GV = this.unlocked ? this.portal.unlockedBlock : null !== (VV = this.portal.lockedBlock) && void 0 !== VV ? VV : "Light Gray Portal",
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10324` → after: `L10025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10025) · [Before (L10324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10324)

```diff
-             for (let ck = Gk[2]; ck <= Qk[2]; ck++) this.presentation.hasChunk(hk, kk, ck) && this.presentation.Yq(hk, kk, ck) !== mk && this.presentation.IM(hk, kk, ck, mk)
+             for (let lV = FV[2]; lV <= kV[2]; lV++) this.presentation.hasChunk(iV, VV, lV) && this.presentation.rY(iV, VV, lV) !== GV && this.presentation.tM(iV, VV, lV, GV)
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10327-L10329` → after: `L10028-L10030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10028-L10030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10028-L10030) · [Before (L10327-L10329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10327-L10329)

```diff
-     var DH = Gk(1307),
-       aH = Gk(65828);
-     Gk(65819);
+     var EK = FV(1428),
+       uK = FV(65702);
+     FV(65692);
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10345-L10346` → after: `L10046-L10047`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10046-L10047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10046-L10047) · [Before (L10345-L10346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10345-L10346)

```diff
-           translate: (kk, mk) => (0, Mh.y)(pH.e.get().getCurrentLanguageCode(), kk, mk),
-           translateWithIcons: (kk, mk) => (0, Mh.t)(pH.e.get().getCurrentLanguageCode(), kk, mk),
+           translate: (VV, GV) => (0, Xi.A)(tK.f.get().getCurrentLanguageCode(), VV, GV),
+           translateWithIcons: (VV, GV) => (0, Xi.w)(tK.f.get().getCurrentLanguageCode(), VV, GV),
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10348` → after: `L10049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10049) · [Before (L10348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10348)

```diff
-             kk ? (0, Ak.E)() : (0, Ak.p)()
+             VV ? (0, xV.C)() : (0, xV.m)()
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10350` → after: `L10051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10051) · [Before (L10350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10350)

```diff
-           dismissMenu: Ak.r,
+           dismissMenu: xV.o,
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10352` → after: `L10053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10053) · [Before (L10352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10352)

```diff
-             yk.l.Ij(Wm, kk, !0)
+             sV.i.wX(SG, VV, !0)
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10355` → after: `L10056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10056) · [Before (L10355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10355)

```diff
-             yk.l.Ij(ym, kk, !0)
+             sV.i.wX(xG, VV, !0)
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10358` → after: `L10059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10059) · [Before (L10358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10358)

```diff
-             yk.l.Ij(Fm, kk, !0)
+             sV.i.wX(sG, VV, !0)
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10361` → after: `L10062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10062) · [Before (L10361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10361)

```diff
-             yk.l.Ij(sm, kk, !0)
+             sV.i.wX(bG, VV, !0)
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10364` → after: `L10065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10065) · [Before (L10364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10364)

```diff
-             yk.l.Ij(qG, kk, !0)
+             sV.i.wX(YF, VV, !0)
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10367` → after: `L10068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10068) · [Before (L10367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10367)

```diff
-             yk.l.Ij(Zk, kk, !0)
+             sV.i.wX(dV, VV, !0)
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10370` → after: `L10071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10071) · [Before (L10370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10370)

```diff
-             yk.l.Ij(kh, kk, !0)
+             sV.i.wX(Qk, VV, !0)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10373` → after: `L10074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10074) · [Before (L10373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10373)

```diff
-             yk.l.Ij(oG, kk, !0)
+             sV.i.wX(oF, VV, !0)
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10375` → after: `L10076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10076) · [Before (L10375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10375)

```diff
-           isLoadingScreenUp: () => xh.b.get("loadingOverlayVisible"),
+           isLoadingScreenUp: () => li.e.get("loadingOverlayVisible"),
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10377` → after: `L10078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10078) · [Before (L10377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10377)

```diff
-             yk.l.Ij(LG, kk, !0)
+             sV.i.wX(qF, VV, !0)
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10380` → after: `L10081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10081) · [Before (L10380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10380)

```diff
-             yk.l.Ij(SG, kk, !0)
+             sV.i.wX(aF, VV, !0)
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10383` → after: `L10084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10084) · [Before (L10383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10383)

```diff
-             yk.l.Ij(DG, kk, !0)
+             sV.i.wX(mF, VV, !0)
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10386` → after: `L10087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10087) · [Before (L10386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10386)

```diff
-             yk.l.Ij(kQ, kk, !0)
+             sV.i.wX(hF, VV, !0)
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10389` → after: `L10090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10090) · [Before (L10389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10389)

```diff
-             yk.l.Ij(QQ, kk, !0)
+             sV.i.wX(Gk, VV, !0)
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10392` → after: `L10093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10093) · [Before (L10392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10392)

```diff
-             yk.l.Ij(jQ, kk, !0)
+             sV.i.wX(Ik, VV, !0)
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10395` → after: `L10096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10096) · [Before (L10395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10395)

```diff
-             yk.l.Ij(nQ, kk, !0)
+             sV.i.wX(Xk, VV, !0)
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10398` → after: `L10099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10099) · [Before (L10398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10398)

```diff
-             yk.l.Ij(pQ, kk, !0)
+             sV.i.wX(gk, VV, !0)
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10401` → after: `L10102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10102) · [Before (L10401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10401)

```diff
-             yk.l.Ij(CQ, kk, !0)
+             sV.i.wX(wk, VV, !0)
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10404` → after: `L10105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10105) · [Before (L10404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10404)

```diff
-             yk.l.Ij(RQ, kk, !0)
+             sV.i.wX(tk, VV, !0)
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10407` → after: `L10108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10108) · [Before (L10407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10407)

```diff
-             yk.l.Ij(LQ, kk, !0)
+             sV.i.wX(Ak, VV, !0)
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10410` → after: `L10111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10111) · [Before (L10410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10410)

```diff
-             yk.l.Ij(IQ, kk, !0)
+             sV.i.wX(ck, VV, !0)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10413` → after: `L10114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10114) · [Before (L10413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10413)

```diff
-             yk.l.Ij(xQ, kk, !0)
+             sV.i.wX(ik, VV, !0)
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10416` → after: `L10117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10117) · [Before (L10416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10416)

```diff
-             yk.l.Ij(vQ, kk, !0)
+             sV.i.wX(ak, VV, !0)
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10419` → after: `L10120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10120) · [Before (L10419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10419)

```diff
-             yk.l.Ij(OQ, kk, !0)
+             sV.i.wX(uk, VV, !0)
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10422` → after: `L10123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10123) · [Before (L10422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10422)

```diff
-             yk.l.Ij(NQ, kk, !0)
+             sV.i.wX(Sk, VV, !0)
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10425` → after: `L10126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10126) · [Before (L10425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10425)

```diff
-             yk.l.Ij(VQ, kk, !0)
+             sV.i.wX(Hk, VV, !0)
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10428` → after: `L10129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10129) · [Before (L10428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10428)

```diff
-             yk.l.Ij(fQ, kk, !0)
+             sV.i.wX(zk, VV, !0)
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10434` → after: `L10135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10135) · [Before (L10434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10434)

```diff
-             uk.playSound(ck, "exp_collect", .35, 1 + .6 * kk / (mk - 1)), yk.l.Ij(iG, kk === mk - 1)
+             mV.playSound(lV, "exp_collect", .35, 1 + .6 * VV / (GV - 1)), sV.i.wX(AF, VV === GV - 1)
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10445` → after: `L10146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10146) · [Before (L10445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10445)

```diff
-           journeyStorage: CH.l,
+           journeyStorage: AK.m,
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10507` → after: `L10208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10208) · [Before (L10507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10507)

```diff
-         const wk = wH[null !== Gk && void 0 !== Gk ? Gk : ""],
+         const UV = rK[null !== FV && void 0 !== FV ? FV : ""],
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10514` → after: `L10215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10215) · [Before (L10514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10514)

```diff
-               return null !== kk && uk.checkValid(kk) ? uk.zC(kk) : null
+               return null !== VV && mV.checkValid(VV) ? mV.Yq(VV) : null
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10528` → after: `L10229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10229) · [Before (L10528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10528)

```diff
-               const [mk, , Gk] = uk.zC(kk);
+               const [GV, , FV] = mV.Yq(VV);
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10548` → after: `L10249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10249) · [Before (L10548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10548)

```diff
-             playerPosition: () => uk.checkValid(ck) ? uk.zC(ck) : null,
+             playerPosition: () => mV.checkValid(lV) ? mV.Yq(lV) : null,
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10550` → after: `L10251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10251) · [Before (L10550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10550)

```diff
-               Ek: Gk,
+               MG: FV,
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10559` → after: `L10260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10260) · [Before (L10559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10559)

```diff
-             lavaParticles: (0, zk.c)(ck, (() => !fk.listsLava))
+             lavaParticles: (0, nV.d)(lV, (() => !zV.listsLava))
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10562-L10563` → after: `L10263-L10264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10263-L10264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10263-L10264) · [Before (L10562-L10563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10562-L10563)

```diff
-             uk = kk, Dk = new IH.SkyblockEntityFacing(kk, wk ? Kk : null), xk.portalTransit.resumeArrival(null !== Gk && void 0 !== Gk ? Gk : null), (null !== Gk && void 0 !== Gk ? Gk : hk) === hk && (sk = yk.l.subscribe("appManagerUpdated|menuStack", (kk => {
-               const mk = (0, DH.D)(kk);
+             mV = VV, DV = new mK.SkyblockEntityFacing(VV, UV ? rV : null), fV.portalTransit.resumeArrival(null !== FV && void 0 !== FV ? FV : null), (null !== FV && void 0 !== FV ? FV : iV) === iV && (hV = sV.i.subscribe("appManagerUpdated|menuStack", (VV => {
+               const GV = (0, EK.N)(VV);
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10566` → after: `L10267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10267) · [Before (L10566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10566)

```diff
-             for (const [Qk, hk] of Object.entries(null !== (mk = Ek[null !== Gk && void 0 !== Gk ? Gk : ""]) && void 0 !== mk ? mk : {})) {
+             for (const [kV, iV] of Object.entries(null !== (GV = JV[null !== FV && void 0 !== FV ? FV : ""]) && void 0 !== GV ? GV : {})) {
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10570-L10572` → after: `L10271-L10273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10271-L10273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10271-L10273) · [Before (L10570-L10572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10570-L10572)

```diff
-                 Yq: (mk, Gk, Qk) => kk.blockIdToBlockName(kk.getBlockId(mk, Gk, Qk)),
-                 IM: (mk, Gk, Qk, hk) => {
-                   kk.IM(mk, Gk, Qk, hk)
+                 rY: (GV, FV, kV) => VV.blockIdToBlockName(VV.getBlockId(GV, FV, kV)),
+                 tM: (GV, FV, kV, iV) => {
+                   VV.tM(GV, FV, kV, iV)
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10579` → after: `L10280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10280) · [Before (L10579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10579)

```diff
-             Sk = (0, iH.d)((kk => (0, Im.f)(kk) ? (0, Im.b)(kk) : null)), xk.resolveItemName = (mk, Gk) => {
+             BV = (0, BK.d)((VV => (0, cG.e)(VV) ? (0, cG.b)(VV) : null)), fV.resolveItemName = (GV, FV) => {
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10581` → after: `L10282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10282) · [Before (L10581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10581)

```diff
-               return Qk && "object" === typeof Qk && "translationKey" in Qk ? Gk(Qk.translationKey, (0, Mh.q)(Qk.params, qH.d.shown)) : "string" === typeof Qk ? Gk(Qk) : mk
+               return kV && "object" === typeof kV && "translationKey" in kV ? FV(kV.translationKey, (0, Xi.s)(kV.params, qK.b.shown)) : "string" === typeof kV ? FV(kV) : GV
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10583` → after: `L10284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10284) · [Before (L10583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10583)

```diff
-               "quest" === kk ? uk.playSound(ck, "magicAccent1", 1, 1) : "skillLevel" === kk ? uk.playSound(ck, "magicAccent1", 1, .6) : "landmark" === kk ? uk.playSound(ck, "trumpetFlare", 1, .6) : "npcNote" === kk ? uk.playSound(ck, "magicAccent2", .8, 1.1) : "started" === kk ?  … [truncated]
+               "quest" === VV ? mV.playSound(lV, "magicAccent1", 1, 1) : "skillLevel" === VV ? mV.playSound(lV, "magicAccent1", 1, .6) : "landmark" === VV ? mV.playSound(lV, "trumpetFlare", 1, .6) : "npcNote" === VV ? mV.playSound(lV, "magicAccent2", .8, 1.1) : "started" === VV ?  … [truncated]
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10594` → after: `L10295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10295) · [Before (L10594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10594)

```diff
-                   const Qk = kk.playSound(mk, Gk.Ue ? (0, jH.f)(Gk.sound) : Gk.sound, Gk.volume, Gk.rate);
+                   const kV = VV.playSound(GV, FV.Rj ? (0, jK.h)(FV.sound) : FV.sound, FV.volume, FV.rate);
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10607` → after: `L10308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10308) · [Before (L10607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10607)

```diff
-               (0, oH.c)(uk, ck)
+               (0, TK.d)(mV, lV)
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10609` → after: `L10310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10310) · [Before (L10609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10609)

```diff
-             for (const Gk of ["enemy", "npc"]) xk.compass.register(new Uk(xk.map, Gk, (mk => kk.checkValid(mk) ? kk.zC(mk) : void 0), (mk => kk.isAlive(mk))))
+             for (const FV of ["enemy", "npc"]) fV.compass.register(new eV(fV.map, FV, (GV => VV.checkValid(GV) ? VV.Yq(GV) : void 0), (GV => VV.isAlive(GV))))
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10612` → after: `L10313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10313) · [Before (L10612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10612)

```diff
-             const Gk = uk.checkValid(ck) ? uk.zC(ck) : null;
+             const FV = mV.checkValid(lV) ? mV.Yq(lV) : null;
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10617` → after: `L10318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10318) · [Before (L10617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10617)

```diff
-             sk && yk.l.unsubscribe(sk), null === (kk = Sk) || void 0 === kk || kk(), fk.dispose(), null === (mk = Dk) || void 0 === mk || mk.dispose(), Nk.dispose(), xk.dispose(), null === (Gk = Hk) || void 0 === Gk || Gk(), null === (Qk = Jk) || void 0 === Qk || Qk(), null === ( … [truncated]
+             hV && sV.i.unsubscribe(hV), null === (VV = BV) || void 0 === VV || VV(), zV.dispose(), null === (GV = DV) || void 0 === GV || GV.dispose(), SV.dispose(), fV.dispose(), null === (FV = KV) || void 0 === FV || FV(), null === (kV = yV) || void 0 === kV || kV(), null === ( … [truncated]
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10626-L10627` → after: `L10327-L10328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10327-L10328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10327-L10328) · [Before (L10626-L10627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10626-L10627)

```diff
-                 dk = ("hub" === Gk || "mining_1" === Gk) && (Mk.Kc.some((kk => kk === Hk)) || Object.hasOwn(tk, Hk) || "mining_1" === Gk && "Block of Coal" === Hk);
-               kk || void 0 === Jk && !dk || uk.IM(mk, Qk, hk, null !== Jk && void 0 !== Jk ? Jk : Yk)
+                 IV = ("hub" === FV || "mining_1" === FV) && (MV.Hc.some((VV => VV === KV)) || Object.hasOwn(WV, KV) || "mining_1" === FV && "Block of Coal" === KV);
+               VV || void 0 === yV && !IV || mV.tM(GV, kV, iV, null !== yV && void 0 !== yV ? yV : EV)
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10632` → after: `L10333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10333) · [Before (L10632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10632)

```diff
-             const [Gk, Qk, hk] = uk.zC(mk);
+             const [FV, kV, iV] = mV.Yq(GV);
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10637` → after: `L10338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10338) · [Before (L10637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10637)

```diff
-                 rk: mk
+                 QV: GV
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10645` → after: `L10346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10346) · [Before (L10645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10645)

```diff
-               return void(null === (Gk = rk.get(kk)) || void 0 === Gk || Gk.fj(Qk))
+               return void(null === (FV = bV.get(VV)) || void 0 === FV || FV.WX(kV))
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10647-L10655` → after: `L10348-L10356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10348-L10356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10348-L10356) · [Before (L10647-L10655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10647-L10655)

```diff
-             if ("skyblockDailyReward" === kk) return void xk.dailyReward.fj(mk);
-             if ("skyblockMailbox" === kk) return void xk.mailbox.fj(mk);
-             if ("skyblockPortalTransit" === kk) return void xk.portalTransit.fj(mk);
-             if ("skyblockLava" === kk) return void fk.fj(mk);
-             if ("skyblockForge" === kk) return void xk.forge.fj(mk);
-             if ("skyblockMagmaward" === kk) return void xk.magmaward.fj(mk);
-             if ("skyblockGlowtide" === kk) return void xk.glowtide.fj(mk);
-             if ("skyblockGlowMeter" === kk) return void xk.glowMeter.fj(mk);
-             if ("skyblockHushWait" === kk) return void xk.hushWait.fj(mk);
+             if ("skyblockDailyReward" === VV) return void fV.dailyReward.WX(GV);
+             if ("skyblockMailbox" === VV) return void fV.mailbox.WX(GV);
+             if ("skyblockPortalTransit" === VV) return void fV.portalTransit.WX(GV);
+             if ("skyblockLava" === VV) return void zV.WX(GV);
+             if ("skyblockForge" === VV) return void fV.forge.WX(GV);
+             if ("skyblockMagmaward" === VV) return void fV.magmaward.WX(GV);
+             if ("skyblockGlowtide" === VV) return void fV.glowtide.WX(GV);
+             if ("skyblockGlowMeter" === VV) return void fV.glowMeter.WX(GV);
+             if ("skyblockHushWait" === VV) return void fV.hushWait.WX(GV);
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10658` → after: `L10359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10359) · [Before (L10658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10658)

```diff
-               return xk.passage.fj(kk), xk.reachLog.receivePassagePhase(kk.passagePhase), Rk ??= (0, Pk.u)({
+               return fV.passage.WX(VV), fV.reachLog.receivePassagePhase(VV.passagePhase), tV ??= (0, qV.u)({
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10676` → after: `L10377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10377) · [Before (L10676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10676)

```diff
-               return xk.tideCharts.fj(kk), void(kk.tideCharts.length > 0 && (ik ??= (0, Pk.u)({
+               return fV.tideCharts.WX(VV), void(VV.tideCharts.length > 0 && (TV ??= (0, qV.u)({
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10688` → after: `L10389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10389) · [Before (L10688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10688)

```diff
-             if (kk === Wk.z) {
+             if (VV === PV.x) {
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10694` → after: `L10395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10395) · [Before (L10694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10694)

```diff
-               return void Nk.hookWaiting(kk, null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.remainingMs) && void 0 !== Qk ? Qk : null)
+               return void SV.hookWaiting(VV, null !== (kV = null === FV || void 0 === FV ? void 0 : FV.remainingMs) && void 0 !== kV ? kV : null)
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10697-L10698` → after: `L10398-L10399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10398-L10399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10398-L10399) · [Before (L10697-L10698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10697-L10698)

```diff
-             if ("skyblockSmuggler" === kk) return void xk.smuggler.fj(mk);
-             if ("skyblockKeepersChair" === kk) return xk.keepersChair.fj(mk), void xk.lampLight.setAtChair(xk.keepersChair.isAtChair());
+             if ("skyblockSmuggler" === VV) return void fV.smuggler.WX(GV);
+             if ("skyblockKeepersChair" === VV) return fV.keepersChair.WX(GV), void fV.lampLight.setAtChair(fV.keepersChair.isAtChair());
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10702` → after: `L10403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10403) · [Before (L10702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10702)

```diff
-               if (xk.lampLight.fj(kk), kk.lampLightReleasing) Ck ??= (0, Pk.u)({
+               if (fV.lampLight.WX(VV), VV.lampLightReleasing) OV ??= (0, qV.u)({
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10717-L10719` → after: `L10418-L10420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10418-L10420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10418-L10420) · [Before (L10717-L10719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10717-L10719)

```diff
-             if ("skyblockRegulars" === kk) return void xk.regulars.fj(mk);
-             if ("skyblockHiddenWaters" === kk) return void xk.hiddenWaters.fj(mk);
-             if ("skyblockReachLog" === kk) return xk.reachLog.fj(mk), void(qk ??= (0, Pk.u)({
+             if ("skyblockRegulars" === VV) return void fV.regulars.WX(GV);
+             if ("skyblockHiddenWaters" === VV) return void fV.hiddenWaters.WX(GV);
+             if ("skyblockReachLog" === VV) return fV.reachLog.WX(GV), void(oV ??= (0, qV.u)({
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10730` → after: `L10431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10431) · [Before (L10730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10730)

```diff
-               for (const [kk, Gk, Qk, hk] of mk) uk.IM(kk, Gk, Qk, hk);
+               for (const [VV, FV, kV, iV] of GV) mV.tM(VV, FV, kV, iV);
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10734-L10740` → after: `L10435-L10441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10435-L10441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10435-L10441) · [Before (L10734-L10740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10734-L10740)

```diff
-             else if ("skyblockMap" === kk) xk.map.fj(mk);
-             else if (kk === Vk.e) xk.skills.fj(mk);
-             else if (kk === vk && "dialogue" === mk.kind) xk.dialogue.fj(mk);
-             else if (kk === vk) xk.quests.fj(mk);
-             else if ("skyblockDungeons" === kk) xk.dungeons.fj(mk);
-             else if ("sbCollections" === kk) xk.collections.fj(mk);
-             else if ("skyblockQuestGraph" === kk) xk.questGraph.fj(mk);
+             else if ("skyblockMap" === VV) fV.map.WX(GV);
+             else if (VV === HV.g) fV.skills.WX(GV);
+             else if (VV === aV && "dialogue" === GV.kind) fV.dialogue.WX(GV);
+             else if (VV === aV) fV.quests.WX(GV);
+             else if ("skyblockDungeons" === VV) fV.dungeons.WX(GV);
+             else if ("sbCollections" === VV) fV.collections.WX(GV);
+             else if ("skyblockQuestGraph" === VV) fV.questGraph.WX(GV);
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10743` → after: `L10444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10444) · [Before (L10743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10743)

```diff
-               xk.autographs.fj(mk)
+               fV.autographs.WX(GV)
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10816` → after: `L10517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10517) · [Before (L10816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10816)

```diff
-             Hk || (Hk = (0, Ak.S)((0, Lk.createElement)(dH, {
+             KV || (KV = (0, xV.Q)((0, AV.createElement)(MK, {
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10825` → after: `L10526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10526) · [Before (L10825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10825)

```diff
-           kM: () => {
+           PX: () => {
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10827-L10828` → after: `L10528-L10529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10528-L10529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10528-L10529) · [Before (L10827-L10828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10827-L10828)

```diff
-             for (const mk of rk.values()) mk.kM();
-             fk.kM(), null === (kk = Dk) || void 0 === kk || kk.kM(), xk.skills.kM(), xk.quests.kM(), xk.dailyReward.kM(), xk.mailbox.kM(), xk.map.kM()
+             for (const GV of bV.values()) GV.PX();
+             zV.PX(), null === (VV = DV) || void 0 === VV || VV.PX(), fV.skills.PX(), fV.quests.PX(), fV.dailyReward.PX(), fV.mailbox.PX(), fV.map.PX()
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10833` → after: `L10534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10534) · [Before (L10833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10833)

```diff
-   65974: (kk, mk, Gk) => {
+   65848: (VV, GV, FV) => {
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10835-L10836` → after: `L10536-L10537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10536-L10537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10536-L10537) · [Before (L10835-L10836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10835-L10836)

```diff
-       e: () => ck,
-       g: () => hk
+       c: () => lV,
+       f: () => iV
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10838-L10839` → after: `L10539-L10540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10539-L10540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10539-L10540) · [Before (L10838-L10839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10838-L10839)

```diff
-     var Qk = Gk(450);
-     const hk = (0, Qk.pb)([0, 0, -1]),
+     var kV = FV(169);
+     const iV = (0, kV.sb)([0, 0, -1]),
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10842` → after: `L10543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10543) · [Before (L10842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10842)

```diff
-         bearing: (0, Qk.pb)([0, 0, 1])
+         bearing: (0, kV.sb)([0, 0, 1])
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10845` → after: `L10546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10546) · [Before (L10845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10845)

```diff
-         bearing: (0, Qk.pb)([-1, 0, 0])
+         bearing: (0, kV.sb)([-1, 0, 0])
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10851` → after: `L10552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10552) · [Before (L10851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10851)

```diff
-         bearing: (0, Qk.pb)([1, 0, 0])
+         bearing: (0, kV.sb)([1, 0, 0])
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10854` → after: `L10555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10555) · [Before (L10854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10854)

```diff
-   65537: (kk, mk, Gk) => {
+   65386: (VV, GV, FV) => {
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10893` → after: `L10594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10594) · [Before (L10893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10893)

```diff
-   65982: (kk, mk, Gk) => {
+   65851: (VV, GV, FV) => {
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10895-L10896` → after: `L10596-L10597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10596-L10597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10596-L10597) · [Before (L10895-L10896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10895-L10896)

```diff
-       d: () => hk,
-       h: () => ck
+       e: () => iV,
+       f: () => lV
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10898` → after: `L10599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10599) · [Before (L10898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10898)

```diff
-     var Qk = Gk(65974);
+     var kV = FV(65848);
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10905` → after: `L10606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10606) · [Before (L10905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10905)

```diff
-       const [xk, Hk] = hk(kk, mk, ck), Jk = Qk.g - Gk;
+       const [fV, KV] = iV(VV, GV, lV), yV = kV.f - FV;
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10908` → after: `L10609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10609) · [Before (L10908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10908)

```diff
-         transform: `rotate(${Jk}rad) translate(-${xk}%, -${Hk}%)`
+         transform: `rotate(${yV}rad) translate(-${fV}%, -${KV}%)`
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10912` → after: `L10613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10613) · [Before (L10912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10912)

```diff
-   12999: (kk, mk, Gk) => {
+   13027: (VV, GV, FV) => {
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10917-L10919` → after: `L10618-L10620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10618-L10620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10618-L10620) · [Before (L10917-L10919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10917-L10919)

```diff
-     var Qk = Gk(19),
-       hk = Gk(1724),
-       ck = Gk(110);
+     var kV = FV(21),
+       iV = FV(1837),
+       lV = FV(116);
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10979` → after: `L10680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10680) · [Before (L10979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10979)

```diff
-           hk = null !== mk && void 0 !== mk ? mk : Qk.pattern;
+           iV = null !== GV && void 0 !== GV ? GV : kV.pattern;
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10982` → after: `L10683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10683) · [Before (L10982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10982)

```diff
-         ck - this.lastAnyAt < 40 && Qk.priority < this.playingPriority || ck - (null !== (Gk = this.lastAt.get(kk)) && void 0 !== Gk ? Gk : -1 / 0) < Qk.minGapMs || ck < this.playingUntil && Qk.priority < this.playingPriority || (this.lastAt.set(kk, ck), this.lastAnyAt = ck, this … [truncated]
+         lV - this.lastAnyAt < 40 && kV.priority < this.playingPriority || lV - (null !== (FV = this.lastAt.get(VV)) && void 0 !== FV ? FV : -1 / 0) < kV.minGapMs || lV < this.playingUntil && kV.priority < this.playingPriority || (this.lastAt.set(VV, lV), this.lastAnyAt = lV, this … [truncated]
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10989` → after: `L10690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10690) · [Before (L10989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10989)

```diff
-       enabled: () => Hk() && Qk.b.get("isTouchScreen") && Qk.b.get("clientEscMenuOptions").vibration && !(0, hk.g)()
+       enabled: () => KV() && kV.e.get("isTouchScreen") && kV.e.get("clientEscMenuOptions").vibration && !(0, iV.d)()
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10992` → after: `L10693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10693) · [Before (L10992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10992)

```diff
-   65545: (kk, mk, Gk) => {
+   65393: (VV, GV, FV) => {
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10994` → after: `L10695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10695) · [Before (L10994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10994)

```diff
-       c: () => ek
+       b: () => jV
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L10996-L10997` → after: `L10697-L10698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10697-L10698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10697-L10698) · [Before (L10996-L10997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10996-L10997)

```diff
-     var Qk = Gk(906),
-       hk = Gk(54207);
+     var kV = FV(948),
+       iV = FV(54005);
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11011-L11012` → after: `L10712-L10713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10712-L10713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10712-L10713) · [Before (L11011-L11012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11011-L11012)

```diff
-         ZJ: .5,
-         CGk: !1
+         Yy: .5,
+         OFV: !1
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11025-L11026` → after: `L10726-L10727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10726-L10727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10726-L10727) · [Before (L11025-L11026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11025-L11026)

```diff
-         ZJ: .5,
-         CGk: !1
+         Yy: .5,
+         OFV: !1
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11030-L11031` → after: `L10731-L10732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10731-L10732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10731-L10732) · [Before (L11030-L11031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11030-L11031)

```diff
-           width: Qk.f.de,
-           height: Qk.f.Ze
+           width: kV.h.yj,
+           height: kV.h.Ij
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11034-L11035` → after: `L10735-L10736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10735-L10736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10735-L10736) · [Before (L11034-L11035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11034-L11035)

```diff
-           width: Qk.f.de + .4,
-           height: Qk.f.Ze + .6
+           width: kV.h.yj + .4,
+           height: kV.h.Ij + .6
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11037-L11040` → after: `L10738-L10741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10738-L10741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10738-L10741) · [Before (L11037-L11040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11037-L11040)

```diff
-         eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
-         rideHeight: Qk.f.Ze - .3,
-         ZJ: .5,
-         CGk: !1
+         eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
+         rideHeight: kV.h.Ij - .3,
+         Yy: .5,
+         OFV: !1
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11053-L11054` → after: `L10754-L10755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10754-L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10754-L10755) · [Before (L11053-L11054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11053-L11054)

```diff
-         ZJ: .5,
-         CGk: !1
+         Yy: .5,
+         OFV: !1
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11067-L11068` → after: `L10768-L10769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10768-L10769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10768-L10769) · [Before (L11067-L11068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11067-L11068)

```diff
-         ZJ: .5,
-         CGk: !1
+         Yy: .5,
+         OFV: !1
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11081-L11082` → after: `L10782-L10783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10782-L10783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10782-L10783) · [Before (L11081-L11082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11081-L11082)

```diff
-         ZJ: .5,
-         CGk: !1
+         Yy: .5,
+         OFV: !1
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11095-L11096` → after: `L10796-L10797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10796-L10797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10796-L10797) · [Before (L11095-L11096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11095-L11096)

```diff
-         ZJ: .5,
-         CGk: !1
+         Yy: .5,
+         OFV: !1
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11102-L11103` → after: `L10803-L10804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10803-L10804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10803-L10804) · [Before (L11102-L11103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11102-L11103)

```diff
-             width: Qk.f.de,
-             height: Qk.f.Ze
+             width: kV.h.yj,
+             height: kV.h.Ij
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11106-L11107` → after: `L10807-L10808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10807-L10808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10807-L10808) · [Before (L11106-L11107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11106-L11107)

```diff
-             width: Qk.f.de + .4,
-             height: Qk.f.Ze + .6
+             width: kV.h.yj + .4,
+             height: kV.h.Ij + .6
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11109-L11112` → after: `L10810-L10813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10810-L10813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10810-L10813) · [Before (L11109-L11112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11109-L11112)

```diff
-           eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
-           rideHeight: Qk.f.Ze - .1,
-           ZJ: hk.e.ZJ,
-           CGk: !0
+           eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
+           rideHeight: kV.h.Ij - .1,
+           Yy: iV.b.Yy,
+           OFV: !0
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11128-L11129` → after: `L10829-L10830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10829-L10830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10829-L10830) · [Before (L11128-L11129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11128-L11129)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11142-L11143` → after: `L10843-L10844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10843-L10844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10843-L10844) · [Before (L11142-L11143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11142-L11143)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11156-L11157` → after: `L10857-L10858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10857-L10858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10857-L10858) · [Before (L11156-L11157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11156-L11157)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11170-L11171` → after: `L10871-L10872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10871-L10872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10871-L10872) · [Before (L11170-L11171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11170-L11171)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11185-L11186` → after: `L10886-L10887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10886-L10887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10886-L10887) · [Before (L11185-L11186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11185-L11186)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11199-L11200` → after: `L10900-L10901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10900-L10901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10900-L10901) · [Before (L11199-L11200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11199-L11200)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11216-L11217` → after: `L10917-L10918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10917-L10918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10917-L10918) · [Before (L11216-L11217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11216-L11217)

```diff
-             width: Qk.f.de,
-             height: Qk.f.Ze
+             width: kV.h.yj,
+             height: kV.h.Ij
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11220` → after: `L10921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10921) · [Before (L11220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11220)

```diff
-             width: Qk.f.de + .4,
+             width: kV.h.yj + .4,
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11225-L11226` → after: `L10926-L10927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10926-L10927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10926-L10927) · [Before (L11225-L11226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11225-L11226)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11241-L11242` → after: `L10942-L10943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10942-L10943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10942-L10943) · [Before (L11241-L11242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11241-L11242)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11256-L11257` → after: `L10957-L10958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10957-L10958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10957-L10958) · [Before (L11256-L11257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11256-L11257)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11271-L11272` → after: `L10972-L10973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10972-L10973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10972-L10973) · [Before (L11271-L11272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11271-L11272)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11292-L11293` → after: `L10993-L10994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R10993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L10993-L10994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L10993-L10994) · [Before (L11292-L11293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11292-L11293)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11307-L11308` → after: `L11008-L11009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11008-L11009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11008-L11009) · [Before (L11307-L11308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11307-L11308)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11321-L11322` → after: `L11022-L11023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11022-L11023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11022-L11023) · [Before (L11321-L11322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11321-L11322)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11326-L11327` → after: `L11027-L11028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11027-L11028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11027-L11028) · [Before (L11326-L11327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11326-L11327)

```diff
-             width: Qk.f.de,
-             height: Qk.f.Ze
+             width: kV.h.yj,
+             height: kV.h.Ij
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11330-L11331` → after: `L11031-L11032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11031-L11032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11031-L11032) · [Before (L11330-L11331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11330-L11331)

```diff
-             width: Qk.f.de + .4,
-             height: Qk.f.Ze + .6
+             width: kV.h.yj + .4,
+             height: kV.h.Ij + .6
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11333-L11336` → after: `L11034-L11037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11034-L11037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11034-L11037) · [Before (L11333-L11336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11333-L11336)

```diff
-           eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
-           rideHeight: Qk.f.Ze - .1,
-           ZJ: .5,
-           CGk: !1
+           eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
+           rideHeight: kV.h.Ij - .1,
+           Yy: .5,
+           OFV: !1
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11349-L11350` → after: `L11050-L11051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11050-L11051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11050-L11051) · [Before (L11349-L11350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11349-L11350)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11354-L11355` → after: `L11055-L11056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11055-L11056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11055-L11056) · [Before (L11354-L11355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11354-L11355)

```diff
-             width: Qk.f.de,
-             height: Qk.f.Ze
+             width: kV.h.yj,
+             height: kV.h.Ij
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11358-L11359` → after: `L11059-L11060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11059-L11060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11059-L11060) · [Before (L11358-L11359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11358-L11359)

```diff
-             width: Qk.f.de + .4,
-             height: Qk.f.Ze + .6
+             width: kV.h.yj + .4,
+             height: kV.h.Ij + .6
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11361-L11364` → after: `L11062-L11065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11062-L11065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11062-L11065) · [Before (L11361-L11364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11361-L11364)

```diff
-           eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
-           rideHeight: Qk.f.Ze - .1,
-           ZJ: .5,
-           CGk: !1
+           eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
+           rideHeight: kV.h.Ij - .1,
+           Yy: .5,
+           OFV: !1
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11377-L11378` → after: `L11078-L11079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11078-L11079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11078-L11079) · [Before (L11377-L11378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11377-L11378)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11391-L11392` → after: `L11092-L11093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11092-L11093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11092-L11093) · [Before (L11391-L11392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11391-L11392)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11405-L11406` → after: `L11106-L11107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11106-L11107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11106-L11107) · [Before (L11405-L11406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11405-L11406)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11419-L11420` → after: `L11120-L11121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11120-L11121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11120-L11121) · [Before (L11419-L11420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11419-L11420)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11433-L11434` → after: `L11134-L11135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11134-L11135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11134-L11135) · [Before (L11433-L11434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11433-L11434)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11447-L11448` → after: `L11148-L11149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11148-L11149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11148-L11149) · [Before (L11447-L11448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11447-L11448)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11461-L11462` → after: `L11162-L11163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11162-L11163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11162-L11163) · [Before (L11461-L11462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11461-L11462)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11475-L11476` → after: `L11176-L11177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11176-L11177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11176-L11177) · [Before (L11475-L11476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11475-L11476)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11498-L11499` → after: `L11199-L11200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11199-L11200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11199-L11200) · [Before (L11498-L11499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11498-L11499)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11512-L11513` → after: `L11213-L11214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11213-L11214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11213-L11214) · [Before (L11512-L11513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11512-L11513)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11526-L11527` → after: `L11227-L11228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11227-L11228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11227-L11228) · [Before (L11526-L11527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11526-L11527)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11540-L11541` → after: `L11241-L11242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11241-L11242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11241-L11242) · [Before (L11540-L11541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11540-L11541)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11554-L11555` → after: `L11255-L11256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11255-L11256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11255-L11256) · [Before (L11554-L11555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11554-L11555)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11569-L11570` → after: `L11270-L11271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11270-L11271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11270-L11271) · [Before (L11569-L11570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11569-L11570)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11592-L11593` → after: `L11293-L11294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11293-L11294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11293-L11294) · [Before (L11592-L11593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11592-L11593)

```diff
-           ZJ: .5,
-           CGk: !1
+           Yy: .5,
+           OFV: !1
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11601` → after: `L11302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11302) · [Before (L11601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11601)

```diff
-   9903: (kk, mk, Gk) => {
+   9951: (VV, GV, FV) => {
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11603` → after: `L11304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11304) · [Before (L11603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11603)

```diff
-       b: () => Qk
+       d: () => kV
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11765` → after: `L11466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11466) · [Before (L11765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11765)

```diff
-   13324: (kk, mk, Gk) => {
+   13358: (VV, GV, FV) => {
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11767-L11768` → after: `L11468-L11469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11468-L11469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11468-L11469) · [Before (L11767-L11768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11767-L11768)

```diff
-       d: () => hk,
-       e: () => Qk
+       c: () => iV,
+       g: () => kV
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11773` → after: `L11474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11474) · [Before (L11773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11773)

```diff
-   66006: (kk, mk, Gk) => {
+   65884: (VV, GV, FV) => {
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11776` → after: `L11477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11477) · [Before (L11776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11776)

```diff
-   66011: (kk, mk, Gk) => {
+   65888: (VV, GV, FV) => {
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11779` → after: `L11480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11480) · [Before (L11779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11779)

```diff
-   66013: (kk, mk, Gk) => {
+   65890: (VV, GV, FV) => {
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11782` → after: `L11483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11483) · [Before (L11782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11782)

```diff
-   66016: (kk, mk, Gk) => {
+   65896: (VV, GV, FV) => {
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11785` → after: `L11486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11486) · [Before (L11785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11785)

```diff
-   66020: (kk, mk, Gk) => {
+   65902: (VV, GV, FV) => {
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11788` → after: `L11489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11489) · [Before (L11788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11788)

```diff
-   66023: (kk, mk, Gk) => {
+   65911: (VV, GV, FV) => {
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11791` → after: `L11492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11492) · [Before (L11791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11791)

```diff
-   66028: (kk, mk, Gk) => {
+   65919: (VV, GV, FV) => {
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11794` → after: `L11495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11495) · [Before (L11794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11794)

```diff
-   66035: (kk, mk, Gk) => {
+   65925: (VV, GV, FV) => {
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11797` → after: `L11498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11498) · [Before (L11797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11797)

```diff
-   66040: (kk, mk, Gk) => {
+   65932: (VV, GV, FV) => {
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11800` → after: `L11501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11501) · [Before (L11800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11800)

```diff
-   66043: (kk, mk, Gk) => {
+   65935: (VV, GV, FV) => {
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11803` → after: `L11504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11504) · [Before (L11803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11803)

```diff
-   66052: (kk, mk, Gk) => {
+   65941: (VV, GV, FV) => {
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11806` → after: `L11507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11507) · [Before (L11806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11806)

```diff
-   66055: (kk, mk, Gk) => {
+   65946: (VV, GV, FV) => {
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11809` → after: `L11510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11510) · [Before (L11809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11809)

```diff
-   66060: (kk, mk, Gk) => {
+   65949: (VV, GV, FV) => {
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L11812` → after: `L11513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904R11513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-cd761143affb2119000d3951fefdd590d166736641f2a763fb5cf065ff277904) · [After (L11513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11513) · [Before (L11812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L11812)

```diff
-   66067: (kk, mk, Gk) => {
+   65951: (VV, GV, FV) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (128 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L4)

```diff
-   39338: (kk, mk, Gk) => {
+   39486: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L6)

```diff
-       e: () => hk
+       b: () => iV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L8)

```diff
-     var Qk = Gk(68);
+     var kV = FV(76);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L20)

```diff
-   65756: (kk, mk, Gk) => {
+   65628: (VV, GV, FV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L26) · [Before (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L26)

```diff
-       } = Gk, xk = null !== (Qk = kk.text) && void 0 !== Qk ? Qk : kk, Hk = (xk.x / 100 - .5) * hk, Jk = (xk.y / 100 - .5) * ck, dk = hk / 2 - mk.x;
+       } = FV, fV = null !== (kV = VV.text) && void 0 !== kV ? kV : VV, KV = (fV.x / 100 - .5) * iV, yV = (fV.y / 100 - .5) * lV, IV = iV / 2 - GV.x;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L31)

```diff
-       const Zk = Math.min(0 === Hk ? 1 / 0 : dk / Math.abs(Hk), Jk > 0 ? (ck / 2 - mk.bottom) / Jk : Jk < 0 ? (mk.top - ck / 2) / Jk : 1 / 0);
+       const dV = Math.min(0 === KV ? 1 / 0 : IV / Math.abs(KV), yV > 0 ? (lV / 2 - GV.bottom) / yV : yV < 0 ? (GV.top - lV / 2) / yV : 1 / 0);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L41)

```diff
-       e: () => Qk
+       c: () => kV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L44-L55` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L44) · [Before (L44-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L44-L55)

```diff
-   65416: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       d: () => hk
-     });
-     const Qk = 1e3;
- 
-     function hk(kk, mk) {
-       const Gk = performance.now() + kk;
-       return 0 !== mk && Math.abs(Gk - mk) < Qk ? mk : Gk
-     }
-   },
-   66073: (kk, mk, Gk) => {
+   65956: (VV, GV, FV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L71-L75` → after: `L60-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L60-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L60-L64) · [Before (L71-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L71-L75)

```diff
-     var Jk = Gk(68),
-       dk = Gk(4287),
-       Zk = Gk(65842),
-       jk = Gk(65848),
-       Mk = Gk(1291),
+     var yV = FV(76),
+       IV = FV(4327),
+       dV = FV(65721),
+       XV = FV(65727),
+       MV = FV(1414),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L77-L82` → after: `L66-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L66-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L66-L71) · [Before (L77-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L77-L82)

```diff
-       ek = Gk(42350),
-       Xk = Gk(1424),
-       Uk = Gk(13034),
-       gk = Gk(1905),
-       lk = Gk(39338),
-       pk = Gk(42359),
+       jV = FV(42367),
+       RV = FV(1565),
+       eV = FV(6669),
+       gV = FV(1966),
+       YV = FV(39486),
+       wV = FV(42374),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L84-L85` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L73-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L73-L74) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L84-L85)

```diff
-       Ck = Gk(39),
-       Rk = Gk(65416);
+       OV = FV(36),
+       tV = FV(65278);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L130` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L119) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L130)

```diff
-       if (0 === Qk.length) return null === Gk.plate && 0 === Gk.waiting.length ? Gk : {
+       if (0 === kV.length) return null === FV.plate && 0 === FV.waiting.length ? FV : {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L160` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L149) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L160)

```diff
-       return null !== (kk = Ck.j.getItem(bk)) && void 0 !== kk ? kk : []
+       return null !== (VV = OV.j.getItem(ZV)) && void 0 !== VV ? VV : []
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L166` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L155) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L166)

```diff
-       return null !== (mk = hk.find((kk => kk === Gk))) && void 0 !== mk ? mk : null
+       return null !== (GV = iV.find((VV => VV === FV))) && void 0 !== GV ? GV : null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L200` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L189) · [Before (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L200)

```diff
-         const mk = "round" === kk[0] && "starting" !== kk[5] ? (0, Rk.d)(kk[4], this.round.endsAt) : 0;
+         const GV = "round" === VV[0] && "starting" !== VV[5] ? (0, tV.e)(VV[4], this.round.endsAt) : 0;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L205` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L194) · [Before (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L205)

```diff
-         }, "round" === kk[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === kk[0] && this.receiveBoard(Kk), qk.l.Ij(vk, this.round, !0)
+         }, "round" === VV[0] && "none" !== this.roundEnd.wire[0] && this.receiveRoundEnd(["none"]), "none" === VV[0] && this.receiveBoard(rV), oV.i.wX(aV, this.round, !0)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L219` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L208) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L219)

```diff
-           rows: Hk ? xk.rows + hk : hk,
+           rows: KV ? fV.rows + iV : iV,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L228-L229` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L217-L218) · [Before (L228-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L228-L229)

```diff
-           frozenEndsAt: mk > 0 ? hk + mk : 0,
-           frozenMs: mk > 0 ? ck ? this.self.frozenMs : mk : 1,
+           frozenEndsAt: GV > 0 ? iV + GV : 0,
+           frozenMs: GV > 0 ? lV ? this.self.frozenMs : GV : 1,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L231-L232` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L220-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L220-L221) · [Before (L231-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L231-L232)

```diff
-           protectedEndsAt: Qk > 0 ? hk + Qk : 0
-         }, qk.l.Ij(Sk, this.self, !0)
+           protectedEndsAt: kV > 0 ? iV + kV : 0
+         }, oV.i.wX(BV, this.self, !0)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L274` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L263) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L274)

```diff
-         }, qk.l.Ij(Ok, this.intro, !0)
+         }, oV.i.wX(uV, this.intro, !0)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L277` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L266) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L277)

```diff
-         this.markers = kk, this.markersAt = performance.now(), qk.l.Ij(Dk, this.markers, !0)
+         this.markers = VV, this.markersAt = performance.now(), oV.i.wX(DV, this.markers, !0)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L285` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L274) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L285)

```diff
-         }, qk.l.Ij(ak, this.roundEnd, !0)
+         }, oV.i.wX(CV, this.roundEnd, !0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L294` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L283) · [Before (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L294)

```diff
-         }, qk.l.Ij(Ek, this.item, !0)
+         }, oV.i.wX(JV, this.item, !0)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L299-L300` → after: `L288-L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L288-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L288-L289) · [Before (L299-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L299-L300)

```diff
-           startsAt: (0, Rk.d)(kk[2], this.board.startsAt)
-         }, qk.l.Ij(Yk, this.board, !0)
+           startsAt: (0, tV.e)(VV[2], this.board.startsAt)
+         }, oV.i.wX(EV, this.board, !0)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L303` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L292) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L303)

```diff
-         this.frozenBy = kk, qk.l.Ij(wk, this.frozenBy, !0)
+         this.frozenBy = VV, oV.i.wX(UV, this.frozenBy, !0)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L322` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L311) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L322)

```diff
-         }(Gk.wire), kk !== this.toasts && (this.toasts = kk, qk.l.Ij(uk, this.toasts, !0));
+         }(FV.wire), VV !== this.toasts && (this.toasts = VV, oV.i.wX(mV, this.toasts, !0));
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L458` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L447) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L458)

```diff
-       return kk.length > 12 ? `${kk.slice(0,12)}\u2026` : kk
+       return VV.length > 12 ? `${VV.slice(0,12)}\u2026` : VV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L460` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L449) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L460)

```diff
-     var sk = Gk(1322);
+     var hV = FV(1444);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L476` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L465) · [Before (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L476)

```diff
-             transform: `rotate(${kk})`,
+             transform: `rotate(${VV})`,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L610` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L599) · [Before (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L610)

```diff
-         } = (0, Xk.F)(), Qk = (0, gk.k)(ak, mk.roundEnd), hk = Math.max(0, Math.ceil((0, pk.d)(Qk.closesAt))), {
+         } = (0, RV.D)(), kV = (0, gV.f)(CV, GV.roundEnd), iV = Math.max(0, Math.ceil((0, wV.f)(kV.closesAt))), {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L613` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L602) · [Before (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L613)

```diff
-         if ((0, lk.e)("FortsStateRoundOver", xk), !xk) return null;
+         if ((0, YV.b)("FortsStateRoundOver", fV), !fV) return null;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L619` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L608) · [Before (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L619)

```diff
-             Jk = "Ice" === Gk ? Qk : hk - Qk;
+             yV = "Ice" === FV ? kV : iV - kV;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L652` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L641) · [Before (L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L652)

```diff
-           className: nk()("FortsRoundEnd", `Result-${Hk}`, Jk && `Winner-${Jk}`),
+           className: LV()("FortsRoundEnd", `Result-${KV}`, yV && `Winner-${yV}`),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L693` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L682) · [Before (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L693)

```diff
-                 className: nk()("FortsAward", `Team-${ck}`),
+                 className: LV()("FortsAward", `Team-${lV}`),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L722-L723` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L711-L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L711-L712) · [Before (L722-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L722-L723)

```diff
-     var Hm = Gk(19),
-       Jm = Gk(1830);
+     var fG = FV(21),
+       KG = FV(1909);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1015` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1004) · [Before (L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1015)

```diff
-         className: `FortsBadge Fill-${hk}${Gk?` ${Gk}`:""}`,
+         className: `FortsBadge Fill-${iV}${FV?` ${FV}`:""}`,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1023` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1012) · [Before (L1023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1023)

```diff
-       const Gk = (0, gk.k)(Ok, kk.intro),
+       const FV = (0, gV.f)(uV, VV.intro),
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1029` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1018) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1018) · [Before (L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1029)

```diff
-         const Qk = null !== (kk = Ck.j.getItem(jm)) && void 0 !== kk ? kk : 0;
+         const kV = null !== (VV = OV.j.getItem(dG)) && void 0 !== VV ? VV : 0;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1052` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1041) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1052)

```diff
-         }(null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.until) && void 0 !== mk ? mk : 0) ? Qk : null,
+         }(null !== (GV = null === kV || void 0 === kV ? void 0 : kV.until) && void 0 !== GV ? GV : 0) ? kV : null,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1065` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1054) · [Before (L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1065)

```diff
-       } = (0, Xk.F)();
+       } = (0, RV.D)();
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1070` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1059) · [Before (L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1070)

```diff
-         }), mk.modifier && `${mk.map?" \xb7 ":""}${Gk(zk[mk.modifier].name)}`]
+         }), GV.modifier && `${GV.map?" \xb7 ":""}${FV(nV[GV.modifier].name)}`]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1083` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1072) · [Before (L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1083)

```diff
-       } = (0, Xk.F)(), {
+       } = (0, RV.D)(), {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1085` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1074) · [Before (L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1085)

```diff
-       } = (0, Hm.o)(["isTouchScreen"]), dk = (0, Jm.s)(), [Zk, jk] = (0, Jk.useState)(null), {
+       } = (0, fG.l)(["isTouchScreen"]), IV = (0, KG.x)(), [dV, XV] = (0, yV.useState)(null), {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1087-L1089` → after: `L1076-L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1076-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1076-L1078) · [Before (L1087-L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1087-L1089)

```diff
-       } = (0, Uk.O)(Zk), ek = null !== (mk = null === Qk || void 0 === Qk ? void 0 : Qk.card) && void 0 !== mk && mk;
-       (0, lk.e)("FortsStateIntro", ek);
-       const gk = null !== (Gk = null === Qk || void 0 === Qk ? void 0 : Qk.closableAt) && void 0 !== Gk ? Gk : 0;
+       } = (0, eV.J)(dV), jV = null !== (GV = null === kV || void 0 === kV ? void 0 : kV.card) && void 0 !== GV && GV;
+       (0, YV.b)("FortsStateIntro", jV);
+       const gV = null !== (FV = null === kV || void 0 === kV ? void 0 : kV.closableAt) && void 0 !== FV ? FV : 0;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1102` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1091) · [Before (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1102)

```diff
-         className: nk()("FortsIntro", `Team-${hk}`),
+         className: LV()("FortsIntro", `Team-${iV}`),
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1104` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1093) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1093) · [Before (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1104)

```diff
-           top: `max(${Mk}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
+           top: `max(${MV}px, calc(var(--fortsTopBarBottom, 0px) + 0.75rem))`
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1150` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1139) · [Before (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1150)

```diff
-       } = (0, Xk.F)();
+       } = (0, RV.D)();
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1154` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1143) · [Before (L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1154)

```diff
-         className: nk()("FortsTeamChip", `Team-${Gk}`),
+         className: LV()("FortsTeamChip", `Team-${FV}`),
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1184-L1185` → after: `L1173-L1174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1173-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1173-L1174) · [Before (L1184-L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1184-L1185)

```diff
-     var gm = Gk(65419),
-       lm = Gk(65425);
+     var eG = FV(65282),
+       gG = FV(65290);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1194` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1183) · [Before (L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1194)

```diff
-       } = (0, Xk.F)(), {
+       } = (0, RV.D)(), {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1197-L1199` → after: `L1186-L1188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1186-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1186-L1188) · [Before (L1197-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1197-L1199)

```diff
-       } = (0, gk.k)(Yk, mk.board), [xk, Hk, , Jk, , dk] = hk, Zk = Jk > 0;
-       return !xk || Gk && !Zk ? null : (0, sk.jsx)(gm.e, {
-         status: (0, sk.jsx)(lm.f, {
+       } = (0, gV.f)(EV, GV.board), [fV, KV, , yV, , IV] = iV, dV = yV > 0;
+       return !fV || FV && !dV ? null : (0, hV.jsx)(eG.c, {
+         status: (0, hV.jsx)(gG.j, {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1223` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1212) · [Before (L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1223)

```diff
-       } = (0, Xk.F)(), Qk = (0, gk.k)(Yk, mk.board).wire[4];
+       } = (0, RV.D)(), kV = (0, gV.f)(EV, GV.board).wire[4];
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1256` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1245) · [Before (L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1256)

```diff
-       } = (0, Xk.F)();
+       } = (0, RV.D)();
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1300` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1289) · [Before (L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1300)

```diff
-       } = (0, Xk.F)(), Qk = (0, gk.k)(Ek, mk.item), hk = (0, pk.d)(Qk.endsAt);
+       } = (0, RV.D)(), kV = (0, gV.f)(JV, GV.item), iV = (0, wV.f)(kV.endsAt);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1304` → after: `L1293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1293) · [Before (L1304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1304)

```diff
-         className: nk()("FortsItemChip", `Item-${Qk.item}`),
+         className: LV()("FortsItemChip", `Item-${kV.item}`),
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1329-L1330` → after: `L1318-L1319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1318-L1319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1318-L1319) · [Before (L1329-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1329-L1330)

```diff
-                 animationDuration: `${Qk.ms}ms`,
-                 animationDelay: `${Math.round(1e3*hk-Qk.ms)}ms`
+                 animationDuration: `${kV.ms}ms`,
+                 animationDelay: `${Math.round(1e3*iV-kV.ms)}ms`
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1335` → after: `L1324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1324) · [Before (L1335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1335)

```diff
-       }, `${Qk.item}${Qk.endsAt}`)
+       }, `${kV.item}${kV.endsAt}`)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1343` → after: `L1332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1332) · [Before (L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1343)

```diff
-         } = (0, Xk.F)(), {
+         } = (0, RV.D)(), {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1346` → after: `L1335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1335) · [Before (L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1346)

```diff
-         } = dm[Gk && Gk in dm ? Gk : "crate"];
+         } = yG[FV && FV in yG ? FV : "crate"];
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1351` → after: `L1340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1340) · [Before (L1351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1351)

```diff
-             className: `FortsCrateBadge Fill-${ck}`,
+             className: `FortsCrateBadge Fill-${lV}`,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1369-L1374` → after: `L1358-L1363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1358-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1358-L1363) · [Before (L1369-L1374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1369-L1374)

```diff
-       const hk = (0, gk.k)(vk, mk.round),
-         ck = (0, gk.k)(Sk, mk.self),
-         xk = (0, gk.k)(uk, mk.toasts),
-         Hk = (0, gk.k)(Dk, mk.markers),
-         Jk = (0, gk.k)(wk, mk.frozenBy),
-         dk = "roundEnd" === (0, gk.k)(ak, mk.roundEnd).wire[0],
+       const iV = (0, gV.f)(aV, GV.round),
+         lV = (0, gV.f)(BV, GV.self),
+         fV = (0, gV.f)(mV, GV.toasts),
+         KV = (0, gV.f)(DV, GV.markers),
+         yV = (0, gV.f)(UV, GV.frozenBy),
+         IV = "roundEnd" === (0, gV.f)(CV, GV.roundEnd).wire[0],
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1405` → after: `L1394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1394) · [Before (L1405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1405)

```diff
-         }), (0, sk.jsxs)(ek.g, {
+         }), (0, hV.jsxs)(jV.f, {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1423` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1412) · [Before (L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1423)

```diff
-       } = (0, Xk.F)(), [ck, xk] = (0, Jk.useState)(null), {
+       } = (0, RV.D)(), [lV, fV] = (0, yV.useState)(null), {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1425` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1414) · [Before (L1425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1425)

```diff
-       } = (0, Uk.O)(ck), dk = "round" === mk.wire[0] ? mk.wire[5] : null;
+       } = (0, eV.J)(lV), IV = "round" === GV.wire[0] ? GV.wire[5] : null;
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1431` → after: `L1420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1420) · [Before (L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1431)

```diff
-               const hk = (null !== kk && void 0 !== kk ? kk : ck).getBoundingClientRect().bottom;
+               const iV = (null !== VV && void 0 !== VV ? VV : lV).getBoundingClientRect().bottom;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1433-L1434` → after: `L1422-L1423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1422-L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1422-L1423) · [Before (L1433-L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1433-L1434)

```diff
-               const xk = null !== (mk = null === (Qk = ck.offsetParent) || void 0 === Qk ? void 0 : Qk.getBoundingClientRect().top) && void 0 !== mk ? mk : 0;
-               document.documentElement.style.setProperty(Lm, `${Math.ceil(hk-xk)}px`)
+               const fV = null !== (GV = null === (kV = lV.offsetParent) || void 0 === kV ? void 0 : kV.getBoundingClientRect().top) && void 0 !== GV ? GV : 0;
+               document.documentElement.style.setProperty(AG, `${Math.ceil(iV-fV)}px`)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1445` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1434) · [Before (L1445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1445)

```diff
-         className: nk()("FortsTopBar", `You-${Zk}`, `Phase-${ek}`),
+         className: LV()("FortsTopBar", `You-${dV}`, `Phase-${jV}`),
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1468` → after: `L1457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1457) · [Before (L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1468)

```diff
-               width: `${gk}%`
+               width: `${gV}%`
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1473` → after: `L1462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1462) · [Before (L1473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1473)

```diff
-               left: `${gk}%`
+               left: `${gV}%`
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1507-L1508` → after: `L1496-L1497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1496-L1497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1496-L1497) · [Before (L1507-L1508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1507-L1508)

```diff
-       const Hk = (null === xk || void 0 === xk ? void 0 : xk.gainer) === Qk ? xk : null,
-         [dk, Zk] = (0, Jk.useState)(null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.key) && void 0 !== mk ? mk : 0),
+       const KV = (null === fV || void 0 === fV ? void 0 : fV.gainer) === kV ? fV : null,
+         [IV, dV] = (0, yV.useState)(null !== (GV = null === KV || void 0 === KV ? void 0 : KV.key) && void 0 !== GV ? GV : 0),
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1519` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1508) · [Before (L1519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1519)

```diff
-         }, `rows${null!==(Gk=null===Hk||void 0===Hk?void 0:Hk.key)&&void 0!==Gk?Gk:0}`), jk && (0, sk.jsxs)("span", {
+         }, `rows${null!==(FV=null===KV||void 0===KV?void 0:KV.key)&&void 0!==FV?FV:0}`), XV && (0, hV.jsxs)("span", {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1525` → after: `L1514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1514) · [Before (L1525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1525)

```diff
-         }, `gain${Hk.key}`)]
+         }, `gain${KV.key}`)]
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1535` → after: `L1524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1524) · [Before (L1535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1535)

```diff
-       } = (0, Xk.F)(), Qk = Math.max(0, Math.ceil((0, pk.d)(mk.endsAt)));
+       } = (0, RV.D)(), kV = Math.max(0, Math.ceil((0, wV.f)(GV.endsAt)));
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1553` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1542) · [Before (L1553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1553)

```diff
-         }, xk ? ck : "time")]
+         }, fV ? lV : "time")]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1595-L1596` → after: `L1584-L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1584-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1584-L1585) · [Before (L1595-L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1595-L1596)

```diff
-       } = (0, Xk.F)(), ck = (0, pk.d)(mk.frozenEndsAt), xk = 0 !== mk.frozenEndsAt && ck > 0, Hk = (0, pk.d)(mk.protectedEndsAt) > 0 && 0 !== mk.protectedEndsAt;
-       return (0, lk.e)("FortsStateFrozen", xk), xk ? (0, sk.jsxs)("div", {
+       } = (0, RV.D)(), lV = (0, wV.f)(GV.frozenEndsAt), fV = 0 !== GV.frozenEndsAt && lV > 0, KV = (0, wV.f)(GV.protectedEndsAt) > 0 && 0 !== GV.protectedEndsAt;
+       return (0, YV.b)("FortsStateFrozen", fV), fV ? (0, hV.jsxs)("div", {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1624-L1625` → after: `L1613-L1614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1613-L1614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1613-L1614) · [Before (L1624-L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1624-L1625)

```diff
-                   animationDuration: `${mk.frozenMs}ms`,
-                   animationDelay: `${Math.round(1e3*ck-mk.frozenMs)}ms`
+                   animationDuration: `${GV.frozenMs}ms`,
+                   animationDelay: `${Math.round(1e3*lV-GV.frozenMs)}ms`
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1649` → after: `L1638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1638) · [Before (L1649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1649)

```diff
-       } = (0, Xk.F)();
+       } = (0, RV.D)();
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1681` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1670) · [Before (L1681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1681)

```diff
-             }, `${Qk}${mk}`) : null
+             }, `${kV}${GV}`) : null
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1687-L1688` → after: `L1676-L1677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1676-L1677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1676-L1677) · [Before (L1687-L1688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1687-L1688)

```diff
-             item: null !== ck && void 0 !== ck ? ck : ""
-           }, `${hk}${mk}`) : "present" === hk ? (0, sk.jsxs)("div", {
+             item: null !== lV && void 0 !== lV ? lV : ""
+           }, `${iV}${GV}`) : "present" === iV ? (0, hV.jsxs)("div", {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1696` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1685) · [Before (L1696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1696)

```diff
-           }, `${hk}${mk}`) : (0, sk.jsxs)("div", {
+           }, `${iV}${GV}`) : (0, hV.jsxs)("div", {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1726` → after: `L1715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1715) · [Before (L1726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1726)

```diff
-           }, `${hk}${mk}`)
+           }, `${iV}${GV}`)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1738` → after: `L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1727) · [Before (L1738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1738)

```diff
-       } = (0, Xk.F)(), hk = function(kk) {
+       } = (0, RV.D)(), iV = function(VV) {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1876` → after: `L1865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1865) · [Before (L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1876)

```diff
-         className: nk()(Gk, `Tone-${xk}`, {
+         className: LV()(FV, `Tone-${fV}`, {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1882` → after: `L1871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1871) · [Before (L1882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1882)

```diff
-           className: `${Gk}Badge`
+           className: `${FV}Badge`
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1884` → after: `L1873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1873) · [Before (L1884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1884)

```diff
-           className: `${Gk}Text`,
+           className: `${FV}Text`,
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1886` → after: `L1875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1875) · [Before (L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1886)

```diff
-             className: `${Gk}Title`,
+             className: `${FV}Title`,
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1889` → after: `L1878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1878) · [Before (L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1889)

```diff
-             className: `${Gk}Detail`,
+             className: `${FV}Detail`,
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1901-L1902` → after: `L1890-L1891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1890-L1891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1890-L1891) · [Before (L1901-L1902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1901-L1902)

```diff
-     var Ym = Gk(65519),
-       Om = Gk(65756);
+     var JG = FV(65374),
+       EG = FV(65628);
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1923` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1912) · [Before (L1923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1923)

```diff
-         }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.Aq = () => {
+         }, this.shownMarkerEls = new Map, this.shownEdgeDeg = new Map, this.edgePlaced = [], this.screenPlaced = [], this.vY = () => {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1928` → after: `L1917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1917) · [Before (L1928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1928)

```diff
-         }, window.addEventListener("resize", this.Aq)
+         }, window.addEventListener("resize", this.vY)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1962` → after: `L1951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1951) · [Before (L1962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1962)

```diff
-           Qk = this.api.checkValid(this.localPlayerId) ? this.api.zC(this.localPlayerId) : null,
+           kV = this.api.checkValid(this.localPlayerId) ? this.api.Yq(this.localPlayerId) : null,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1974` → after: `L1963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1963) · [Before (L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1974)

```diff
-             return (null !== (Gk = Km[this.store.markers[kk][0]]) && void 0 !== Gk ? Gk : 9) - (null !== (Qk = Km[this.store.markers[mk][0]]) && void 0 !== Qk ? Qk : 9)
+             return (null !== (FV = uG[this.store.markers[VV][0]]) && void 0 !== FV ? FV : 9) - (null !== (kV = uG[this.store.markers[GV][0]]) && void 0 !== kV ? kV : 9)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1981-L1982` → after: `L1970-L1971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1970-L1971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1970-L1971) · [Before (L1981-L1982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1981-L1982)

```diff
-             gk = null !== Uk && void 0 !== Uk ? Uk : kk.projectWorldPosToScreenPos(this.target),
-             lk = (0, Om.e)({
+             gV = null !== eV && void 0 !== eV ? eV : VV.projectWorldPosToScreenPos(this.target),
+             YV = (0, EG.c)({
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L1995` → after: `L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1984) · [Before (L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1995)

```diff
-           if (this.showFlags(Zk, Xk.marker, pk, qk), (0, Ym.d)(Xk.marker, Math.round(100 * lk.x) / 100, Math.round(100 * lk.y) / 100), "frozenFriend" === mk) {
+           if (this.showFlags(dV, RV.marker, wV, oV), (0, JG.e)(RV.marker, Math.round(100 * YV.x) / 100, Math.round(100 * YV.y) / 100), "frozenFriend" === GV) {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2004` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R1993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L1993) · [Before (L2004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2004)

```diff
-         window.removeEventListener("resize", this.Aq), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
+         window.removeEventListener("resize", this.vY), this.markers.clear(), this.rings.clear(), this.refs.clear(), this.ringRefs.clear(), this.thaw.clear(), this.shownFlags.clear(), this.shownMarkerEls.clear(), this.shownEdgeDeg.clear(), this.arrow = null, this.root = null, this … [truncated]
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2062` → after: `L2051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2051) · [Before (L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2062)

```diff
-         null === (mk = this.bar.fill) || void 0 === mk || mk.style.setProperty("transform", `scaleX(${Gk/100})`);
+         null === (GV = this.bar.fill) || void 0 === GV || GV.style.setProperty("transform", `scaleX(${FV/100})`);
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2082` → after: `L2071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2071) · [Before (L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2082)

```diff
-             Jk ? (Zk += `${kk?"L":"M"}${Jk.x.toFixed(2)} ${Jk.y.toFixed(2)}`, kk = !0) : kk = !1
+             yV ? (dV += `${VV?"L":"M"}${yV.x.toFixed(2)} ${yV.y.toFixed(2)}`, VV = !0) : VV = !1
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2091` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2080) · [Before (L2091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2091)

```diff
-         const hk = this.api.zC(this.localPlayerId),
+         const iV = this.api.Yq(this.localPlayerId),
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2093` → after: `L2082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2082) · [Before (L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2093)

```diff
-         ck !== this.shownArrowDeg && (this.shownArrowDeg = ck, this.arrow.style.transform = `rotate(${ck}deg)`)
+         lV !== this.shownArrowDeg && (this.shownArrowDeg = lV, this.arrow.style.transform = `rotate(${lV}deg)`)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2097-L2099` → after: `L2086-L2088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2086-L2088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2086-L2088) · [Before (L2097-L2099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2097-L2099)

```diff
-       Bm = kk => `${Math.max(0,(100-kk)/100*1.5).toFixed(1)}s`;
-     Gk(906).f.clientTicksPerSecond;
-     var Nm = Gk(39059);
+       WG = VV => `${Math.max(0,(100-VV)/100*1.5).toFixed(1)}s`;
+     FV(948).h.clientTicksPerSecond;
+     var vG = FV(39198);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2123` → after: `L2112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2112) · [Before (L2123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2123)

```diff
-         }, document.body.classList.add(Wm), this.barToken = qk.l.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
+         }, document.body.classList.add(SG), this.barToken = oV.i.subscribe("middleScreenBarInitiate", this.onBar), document.addEventListener("touchend", this.onTouchEnd, {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2138` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2127) · [Before (L2138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2138)

```diff
-         const xk = (0, Nm.e)();
+         const fV = (0, vG.c)();
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2149` → after: `L2138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2138) · [Before (L2149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2149)

```diff
-           if ((0, Nm.e)()) {
+           if ((0, vG.c)()) {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2158` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2147) · [Before (L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2158)

```diff
-         qk.l.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
+         oV.i.unsubscribe(this.barToken), document.removeEventListener("touchend", this.onTouchEnd, {
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2164` → after: `L2153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2153) · [Before (L2164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2164)

```diff
-         return "Snowball Launcher" === (null === (kk = this.api.zK(this.localPlayerId)) || void 0 === kk ? void 0 : kk.name)
+         return "Snowball Launcher" === (null === (VV = this.api.uE(this.localPlayerId)) || void 0 === VV ? void 0 : VV.name)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2202` → after: `L2191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2191) · [Before (L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2202)

```diff
-           const hk = null !== (Qk = this.api.getPositionView(Gk.victimId)) && void 0 !== Qk ? Qk : Gk.feet;
+           const iV = null !== (kV = this.api.getPositionView(FV.victimId)) && void 0 !== kV ? kV : FV.feet;
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2205` → after: `L2194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2194) · [Before (L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2205)

```diff
-           return (0, Ym.g)(Gk.element, !ck), ck && (0, Ym.d)(Gk.element, ck.x, ck.y), !0
+           return (0, JG.f)(FV.element, !lV), lV && (0, JG.e)(FV.element, lV.x, lV.y), !0
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2213` → after: `L2202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2202) · [Before (L2213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2213)

```diff
-       ...jk.h,
+       ...XV.f,
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2236` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2225) · [Before (L2236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2236)

```diff
-           xk = new Vm(kk, hk, ck), Hk = new bm(kk, hk, ck), jk = new zm(kk), Mk = new Zk.b(kk, Am), nk = (0, dk.S)((0, Jk.createElement)(Im, {
+           fV = new PG(VV, iV, lV), KV = new rG(VV, iV, lV), XV = new HG(VV), MV = new dV.c(VV, nG), LV = (0, IV.Q)((0, yV.createElement)(cG, {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2296-L2315` → after: `L2285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2285) · [Before (L2296-L2315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2296-L2315)

```diff
-   65419: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       e: () => xk
-     });
-     var Qk = Gk(2629),
-       hk = Gk(65400),
-       ck = Gk(1322);
- 
-     function xk(kk) {
-       let {
-         status: mk,
-         cards: Gk
-       } = kk;
-       const xk = (0, Qk.l)("localPlayerAlive");
-       return (0, hk.m)() ? null : (0, ck.jsxs)(ck.Fragment, {
-         children: [mk, xk && Gk]
- ... (4 more removed lines; see GitHub link above)
+   65188: (VV, GV, FV) => {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2317-L2320` → after: `L2287-L2289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2287-L2289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2287-L2289) · [Before (L2317-L2320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2317-L2320)

```diff
-       b: () => Ck,
-       e: () => Pk,
-       f: () => pk,
-       i: () => Rk
+       d: () => kV,
+       h: () => KV,
+       j: () => iV
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2322-L2337` → after: `L2291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2291) · [Before (L2322-L2337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2322-L2337)

```diff
-     var Qk = Gk(68),
-       hk = Gk(1291),
-       ck = Gk.n(hk),
-       xk = Gk(1807),
-       Hk = Gk(1500),
-       Jk = Gk(13034),
-       dk = Gk(1347),
-       Zk = Gk(42359),
-       jk = Gk(1111),
-       Mk = Gk(19),
-       nk = Gk(1424),
-       ek = Gk(27),
-       Xk = Gk(65431),
-       Uk = Gk(65441),
-       gk = Gk(1322);
-     const lk = 10;
+     const kV = 1 / .6;
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2339-L2444` → after: `L2293-L2298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2293-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2293-L2298) · [Before (L2339-L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2339-L2444)

```diff
-     function pk(kk) {
-       let {
-         waiting: mk,
-         waitingFor: Gk,
-         startsAt: hk,
-         lead: ck,
-         children: xk
-       } = kk;
-       const [Zk, nk] = (0, Qk.useState)(null), [lk, pk] = (0, Qk.useState)(null), {
-         isTouchScreen: Ck
-       } = (0, Mk.o)(["isTouchScreen"]), Rk = (0, jk.i)(dk.s) && Ck, {
-         top: Pk,
-         belowToasts: Lk
-       } = (0, Jk.O)(Zk, lk, !1, Rk);
-       (0, Xk.b)(Rk ? null : Zk, Pk);
-       const ik = null === Lk ? Pk : Math.max(null !== Pk && void 0 !== Pk ? Pk : 0, Lk);
- ... (90 more removed lines; see GitHub link above)
+     function iV(VV, GV, FV) {
+       return {
+         at: VV,
+         colours: [GV, FV],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2448-L2459` → after: `L2305-L2322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2305-L2322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2305-L2322) · [Before (L2448-L2459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2448-L2459)

```diff
-       let {
-         onPad: mk
-       } = kk;
-       const {
-         t: Gk
-       } = (0, nk.F)(), {
-         isTouchScreen: Qk
-       } = (0, Mk.o)(["isTouchScreen"]);
-       return (0, gk.jsx)("span", {
-         className: "LobbyTeamHint",
-         children: Gk(Qk ? "clientGameLobby:teamHintTouch" : mk ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
-       })
+       const [
+         [GV, FV, kV],
+         [iV, lV, fV]
+       ] = VV.colours, [KV, yV] = "number" === typeof VV.alpha ? [VV.alpha, VV.alpha] : VV.alpha, IV = {
+         minColor: [GV, FV, kV, KV],
+         maxColor: [iV, lV, fV, yV]
+       }, dV = [{
+         timeFraction: 0,
+         ...IV
+       }];
+       return VV.hold && dV.push({
+         timeFraction: VV.hold,
+         ...IV
+       }), dV.push({
+         timeFraction: 1,
+         minColor: [GV, FV, kV, 0],
+ ... (2 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2461-L2478` → after: `L2324-L2384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2324-L2384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2324-L2384) · [Before (L2461-L2478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2461-L2478)

```diff
- 
-     function Pk(kk) {
-       let {
-         count: mk,
-         max: Gk
-       } = kk;
-       const {
-         t: Qk
-       } = (0, nk.F)();
-       return (0, gk.jsxs)("span", {
-         className: "LobbyPlayers",
-         children: [(0, gk.jsx)(xk.c, {
-           name: "user-group"
-         }), Qk("clientGameLobby:players", {
-           count: mk,
-           max: Gk
- ... (2 more removed lines; see GitHub link above)
+     class KV {
+       constructor(VV, GV, FV) {
+         this.style = VV, this.capacity = GV, this.half = FV, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+       }
+       emit(VV, GV, FV) {
+         var kV;
+         let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+         if (FV === this.lastFrame) return !1;
+         if (this.lastFrame = FV, this.hidden) return !0;
+         this.particles && !this.particles.isLive() && this.dispose();
+         const lV = null !== (kV = this.particles) && void 0 !== kV ? kV : this.make(VV, GV, FV);
+         return lV && (lV.moveTo(GV, this.half), lV.emit(iV)), !0
+       }
+       make(VV, GV, FV) {
+         if (FV - this.failedFrame < this.retryFrames && FV >= this.failedFrame) return null;
+         const iV = VV.createParticles(function(VV, GV) {
+ ... (45 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2481` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2387) · [Before (L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2481)

```diff
-   65441: (kk, mk, Gk) => {
+   65721: (VV, GV, FV) => {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2483-L2484` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2389) · [Before (L2483-L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2483-L2484)

```diff
-       b: () => dk,
-       e: () => gk
+       c: () => iV
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2486-L2526` → after: `L2391-L2436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2391-L2436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2391-L2436) · [Before (L2486-L2526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2486-L2526)

```diff
-     var Qk = Gk(68),
-       hk = Gk(4408),
-       ck = Gk(2770),
-       xk = Gk(6400),
-       Hk = Gk(1347),
-       Jk = Gk(27);
-     const dk = "lobbyStatusMoved",
-       Zk = 4,
-       jk = 1e3,
-       Mk = [".LobbyStatus"],
-       nk = [...Mk, ".ChatIconWrapper", ".ChatInputWrapper"],
-       ek = [...nk, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       Xk = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
-       Uk = [...Xk, ".HotBarContainer.Touch .TouchInventoryKey"];
- 
-     function gk(kk, mk) {
- ... (25 more removed lines; see GitHub link above)
+     var kV = FV(116);
+     class iV {
+       constructor(VV, GV) {
+         this.api = VV, this.style = GV, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, kV.isMobile)() ? GV.touch : GV.d … [truncated]
+         const {
+           half: FV,
+           low: iV,
+           high: lV
+         } = GV.box;
+         this.boxHalfExtents = [FV, (lV - iV) / 2, FV]
+       }
+       onAfterRender(VV) {
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const FV = performance.now(),
+           kV = 0 === this.lastMs ? 0 : Math.min(FV - this.lastMs, 250) / 1e3;
+         this.lastMs = FV;
+ ... (30 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2528-L2615` → after: `L2438-L2441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2438-L2441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2438-L2441) · [Before (L2528-L2615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2528-L2615)

```diff
-         const lk = () => {
-           cancelAnimationFrame(Qk), Qk = requestAnimationFrame(Gk)
-         };
-         Gk();
-         const pk = setInterval(Gk, jk);
-         window.addEventListener("resize", lk);
-         const qk = [(0, Jk.n)(hk.d, lk), (0, Jk.n)(xk.e, lk), (0, Jk.n)(dk, lk)];
-         return () => {
-           clearInterval(pk), cancelAnimationFrame(Qk), window.removeEventListener("resize", lk);
-           for (const kk of qk) kk()
-         }
-       }), [kk, mk]), Gk
-     }
-   },
-   65400: (kk, mk, Gk) => {
-     Gk.d(mk, {
- ... (72 more removed lines; see GitHub link above)
+         for (let KV = Math.floor(FV) + 1; KV <= Math.floor(FV) + this.style.box.high; KV++)
+           if (fV = this.api.isSolidToPlayerBlockId(this.api.getBlockId(iV, KV, lV)) ? fV + 1 : 0, fV >= this.style.roofThickness) return !0;
+         return !1
+       }
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2618` → after: `L2444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2444) · [Before (L2618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2618)

```diff
-   65433: (kk, mk, Gk) => {
+   65727: (VV, GV, FV) => {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2620` → after: `L2446-L2447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2446-L2447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2446-L2447) · [Before (L2620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2620)

```diff
-       b: () => Hk
+       d: () => XV,
+       f: () => yV
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2622-L2625` → after: `L2449-L2450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2449-L2450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2449-L2450) · [Before (L2622-L2625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2622-L2625)

```diff
-     var Qk = Gk(68),
-       hk = Gk(13034),
-       ck = Gk(27),
-       xk = Gk(2300);
+     var kV = FV(3972),
+       iV = FV(65188);
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2628-L2666` → after: `L2453-L2466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2453-L2466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2453-L2466) · [Before (L2628-L2666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2628-L2666)

```diff
-       const Jk = (0, Qk.useRef)(Hk);
-       Jk.current = Hk, (0, Qk.useLayoutEffect)((() => {
-         if (!kk) return;
-         const {
-           offsetVar: mk,
-           gapRem: Qk,
-           find: Hk,
-           watch: dk
-         } = Gk, Zk = kk => {
-           const Gk = null === kk ? "" : `${kk}px`;
-           document.body.style.getPropertyValue(mk) !== Gk && (document.body.style.setProperty(mk, Gk), ck.l.Ij(hk.f))
-         }, jk = new ResizeObserver((() => {
-           nk()
-         }));
-         jk.observe(kk);
-         let Mk = [];
- ... (23 more removed lines; see GitHub link above)
+       let [iV, lV, fV] = VV;
+       return [{
+         timeFraction: 0,
+         minColor: [iV, lV, fV, 0]
+       }, {
+         timeFraction: FV,
+         minColor: [iV, lV, fV, GV]
+       }, {
+         timeFraction: kV,
+         minColor: [iV, lV, fV, GV]
+       }, {
+         timeFraction: 1,
+         minColor: [iV, lV, fV, 0]
+       }]
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2668-L2680` → after: `L2468-L2501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2468-L2501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2468-L2501) · [Before (L2668-L2680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2668-L2680)

```diff
-   },
-   65431: (kk, mk, Gk) => {
-     Gk.d(mk, {
-       b: () => xk
-     });
-     var Qk = Gk(13034),
-       hk = Gk(65433);
-     const ck = {
-       offsetVar: "--clientGameToastsOffset",
-       gapRem: .6,
-       find: kk => {
-         const mk = document.querySelector(Qk.o);
-         return mk && (0, Qk.I)(mk, kk) ? mk : null
+     const fV = [8, 12],
+       KV = .3,
+       yV = {
+         box: {
+           half: 20,
+           low: -2,
+           high: 16
+         },
+         desktop: {
+           capacity: 900,
+           perS: 80
+         },
+         touch: {
+           capacity: 360,
+           perS: 34
+         },
+ ... (18 more added lines; see GitHub link above)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2682-L2689` → after: `L2503-L2535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2503-L2535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2503-L2535) · [Before (L2682-L2689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2682-L2689)

```diff
-       watch: Qk.o
-     };
- 
-     function xk(kk, mk, Gk) {
-       (0, hk.b)(kk, mk, ck, Gk && (kk => {
-         Gk(null !== kk && (0, Qk.K)(kk.part, kk.rect))
-       }))
-     }
+       IV = [.9, 1.2],
+       dV = [.04, .1],
+       XV = {
+         box: {
+           half: 16,
+           low: -2,
+           high: 14
+         },
+         desktop: {
+           capacity: 1200,
+           perS: 900
+         },
+         touch: {
+           capacity: 480,
+           perS: 360
+         },
+ ... (17 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2691` → after: `L2537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2537) · [Before (L2691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2691)

```diff
-   65519: (kk, mk, Gk) => {
+   65374: (VV, GV, FV) => {
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2693-L2694` → after: `L2539-L2540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2539-L2540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2539-L2540) · [Before (L2693-L2694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2693-L2694)

```diff
-       d: () => xk,
-       g: () => ck
+       e: () => fV,
+       f: () => lV
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js` (Changed code · before: `L2714` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18R2560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-352b9e6761adce4ba53eda7c6e60e17fc20c194184b46375a5b7dcee0d393b18) · [After (L2560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2560) · [Before (L2714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-snowballForts-snowballFortsClient.js#L2714)

```diff
-       Qk.x === mk && Qk.y === Gk || (Qk.x = mk, Qk.y = Gk, kk.style.translate = `${mk}vw ${Gk}vh`)
+       kV.x === GV && kV.y === FV || (kV.x = GV, kV.y = FV, VV.style.translate = `${GV}vw ${FV}vh`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L4)

```diff
-   66076: (kk, mk, Gk) => {
+   65959: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L8)

```diff
-     var Qk = Gk(9928);
+     var kV = FV(9974);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L12-L14` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L12-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14) · [Before (L12-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L12-L14)

```diff
-       if ("parenthetical-seconds" === mk) return ` (${kk}s)`;
-       const Qk = `${Math.floor(kk/60)}:${(kk%60).toString().padStart(2,"0")}`;
-       return Gk ? `${Gk}${Qk}` : Qk
+       if ("parenthetical-seconds" === GV) return ` (${VV}s)`;
+       const kV = `${Math.floor(VV/60)}:${(VV%60).toString().padStart(2,"0")}`;
+       return FV ? `${FV}${kV}` : kV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L22)

```diff
-       Hk.content = [...null !== (xk = hk.baseNametag.content) && void 0 !== xk ? xk : [], {
+       KV.content = [...null !== (fV = iV.baseNametag.content) && void 0 !== fV ? fV : [], {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L27)

```diff
-         str: `: ${(0,Qk.d)(ck)}`
+         str: `: ${(0,kV.b)(lV)}`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L42)

```diff
-         kM: kk => {
+         PX: VV => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L57)

```diff
-             if ("content" === hk.location) jk.content = [...null !== (Gk = hk.baseNametag.content) && void 0 !== Gk ? Gk : [], Zk];
+             if ("content" === iV.location) XV.content = [...null !== (FV = iV.baseNametag.content) && void 0 !== FV ? FV : [], dV];
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L108)

```diff
-   9928: (kk, mk, Gk) => {
+   9974: (VV, GV, FV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L110)

```diff
-       d: () => hk,
+       b: () => iV,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L302)

```diff
-           return Gk >= 10 ? `${mk}${Gk.toFixed(1).replace(/\.0$/,"")}` : `${mk}${Gk.toFixed(2).replace(/\.?0+$/,"")}`
+           return FV >= 10 ? `${GV}${FV.toFixed(1).replace(/\.0$/,"")}` : `${GV}${FV.toFixed(2).replace(/\.?0+$/,"")}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306) · [Before (L306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L306)

```diff
-       const hk = mk < 0n ? -mk : mk,
+       const iV = GV < 0n ? -GV : GV,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L309)

```diff
-       if (xk.length <= Gk) return `${ck}${xk}`;
+       if (fV.length <= FV) return `${lV}${fV}`;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311) · [Before (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L311)

```diff
-       if (Hk < 3) return `${ck}${xk}`;
+       if (KV < 3) return `${lV}${fV}`;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315) · [Before (L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L315)

```diff
-         return `${ck}${mk?`${kk}.${mk}`:kk}e${xk.length-1}`
+         return `${lV}${GV?`${VV}.${GV}`:VV}e${fV.length-1}`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L322)

```diff
-       return nk = Mk >= 100 ? Math.floor(Mk).toString() : Mk >= 10 ? Mk.toFixed(1).replace(/\.0$/, "") : Mk.toFixed(2).replace(/\.?0+$/, ""), `${ck}${nk}${dk}`
+       return LV = MV >= 100 ? Math.floor(MV).toString() : MV >= 10 ? MV.toFixed(1).replace(/\.0$/, "") : MV.toFixed(2).replace(/\.?0+$/, ""), `${lV}${LV}${IV}`
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L350)

```diff
-           if (kk >= 1e3) return `${Gk}${mk.toExponential(2).replace("e+","e")}`;
+           if (VV >= 1e3) return `${FV}${GV.toExponential(2).replace("e+","e")}`;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js` (Changed code · before: `L352-L353` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-5366e05f4ea14776226cc80aec2d384c8cb3f4d6a60567ab9711d4156866a484) · [After (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353) · [Before (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGame-tsunami-tsunamiClient.js#L352-L353)

```diff
-           return ck = kk >= 100 ? Math.floor(kk).toString() : kk >= 10 ? kk.toFixed(1).replace(/\.0$/, "") : kk.toFixed(2).replace(/\.?0+$/, ""), `${Gk}${ck}${hk}`
-         } return `${Gk}${mk}`
+           return lV = VV >= 100 ? Math.floor(VV).toString() : VV >= 10 ? VV.toFixed(1).replace(/\.0$/, "") : VV.toFixed(2).replace(/\.?0+$/, ""), `${FV}${lV}${iV}`
+         } return `${FV}${GV}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (n07lhx.7a0e17e6 → teh2lt.de3f7299)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (118 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L4)

```diff
-   42347: (kk, mk, Gk) => {
+   42365: (VV, GV, FV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L6-L7)

```diff
-       e: () => Hk,
-       h: () => Jk
+       d: () => KV,
+       e: () => yV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L9)

```diff
-     var Qk = Gk(68),
+     var kV = FV(76),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L11)

```diff
-       ck = Gk(1905);
+       lV = FV(1966);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L15)

```diff
-       hk.l.Ij(xk, kk)
+       iV.i.wX(fV, VV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L20) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L20)

```diff
-       return (0, ck.h)("crouchKeyHint", (kk => {
+       return (0, lV.d)("crouchKeyHint", (VV => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L29)

```diff
-   65314: (kk, mk, Gk) => {
+   65215: (VV, GV, FV) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L35)

```diff
-       n: () => xk
+       o: () => fV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L62)

```diff
-   54557: (kk, mk, Gk) => {
+   54424: (VV, GV, FV) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L64-L65` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L64-L65) · [Before (L64-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L64-L65)

```diff
-       b: () => ck,
-       d: () => xk
+       e: () => lV,
+       g: () => fV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L67) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L67)

```diff
-     var Qk = Gk(3922);
+     var kV = FV(3972);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L99) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L99)

```diff
-           case Qk.e.OneOne:
+           case kV.b.OneOne:
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L101)

```diff
-           case Qk.e.Multiply:
+           case kV.b.Multiply:
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L119)

```diff
-   7844: (kk, mk, Gk) => {
+   7938: (VV, GV, FV) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L122) · [Before (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L122)

```diff
-       h: () => jk
+       g: () => XV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L124-L125` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L124-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L124-L125) · [Before (L124-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L124-L125)

```diff
-     var Qk = Gk(7847),
-       hk = Gk(19);
+     var kV = FV(7941),
+       iV = FV(21);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L182) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L182)

```diff
-       if (!ck || !xk || !hk.b.get("soundOnFromAd")) return () => {};
+       if (!lV || !fV || !iV.e.get("soundOnFromAd")) return () => {};
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L184) · [Before (L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L184)

```diff
-       return null === (Gk = Hk._autoResume) || void 0 === Gk || Gk.call(Hk), Zk(ck, xk, kk, mk, hk.b.get("soundVolume"), (() => {
+       return null === (FV = KV._autoResume) || void 0 === FV || FV.call(KV), dV(lV, fV, VV, GV, iV.e.get("soundVolume"), (() => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L190) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L190)

```diff
-   65287: (kk, mk, Gk) => {
+   65186: (VV, GV, FV) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L195) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L195)

```diff
-     var Qk = Gk(450);
+     var kV = FV(169);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L214) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L214)

```diff
-               color: Qk.t.redUiText
+               color: kV.s.redUiText
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L220-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L220-L221) · [Before (L220-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L220-L221)

```diff
-     var ck = Gk(3922),
-       xk = Gk(767);
+     var lV = FV(3972),
+       fV = FV(799);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L246` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L246) · [Before (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L246)

```diff
-         blendMode: ck.e.Standard
+         blendMode: lV.b.Standard
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L272) · [Before (L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L272)

```diff
-         blendMode: ck.e.Standard
+         blendMode: lV.b.Standard
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L333) · [Before (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L333)

```diff
-           if (kk !== xk.z) return;
+           if (VV !== fV.x) return;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L355-L356` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L355-L356) · [Before (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L355-L356)

```diff
-     var lk = Gk(7844),
-       pk = Gk(7837);
+     var YV = FV(7938),
+       wV = FV(7931);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L377-L378` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L377-L378) · [Before (L377-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L377-L378)

```diff
-           } = (0, pk.c)(ck);
-           Hk && (Qk = (0, lk.h)(Hk, xk.blips))
+           } = (0, wV.e)(lV);
+           KV && (kV = (0, YV.g)(KV, fV.blips))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L383-L384` → after: `L383-L384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L383-L384) · [Before (L383-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L383-L384)

```diff
-     var Ck = Gk(9882),
-       Rk = Gk(65289);
+     var OV = FV(9907),
+       tV = FV(65188);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L398) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L398)

```diff
-       const Hk = ((null !== (Qk = kk.getMetaInfo(Gk).rot) && void 0 !== Qk ? Qk : 1) - 1) * Math.PI / 2,
+       const KV = ((null !== (kV = VV.getMetaInfo(FV).rot) && void 0 !== kV ? kV : 1) - 1) * Math.PI / 2,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L425) · [Before (L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L425)

```diff
-       uk = Ck.c,
+       mV = OV.d,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L439) · [Before (L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L439)

```diff
-           blendMode: ck.e.Standard,
+           blendMode: lV.b.Standard,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L456) · [Before (L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L456)

```diff
-           blendMode: ck.e.Add,
+           blendMode: lV.b.Add,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L465) · [Before (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L465)

```diff
-       return "Furnace" === Qk.rootName ? null !== (Gk = Qk.rot) && void 0 !== Gk ? Gk : 1 : null
+       return "Furnace" === kV.rootName ? null !== (FV = kV.rot) && void 0 !== FV ? FV : 1 : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L485) · [Before (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L485)

```diff
-           const mk = this.smokes.reduce(((kk, mk) => mk.endMs < kk.endMs ? mk : kk));
+           const GV = this.smokes.reduce(((VV, GV) => GV.endMs < VV.endMs ? GV : VV));
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L528) · [Before (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L528)

```diff
-         for (const Gk of null !== (mk = this.puffers) && void 0 !== mk ? mk : []) {
+         for (const FV of null !== (GV = this.puffers) && void 0 !== GV ? GV : []) {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L558) · [Before (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L558)

```diff
-           Gk === xk.D && mk.start(kk, Qk)
+           FV === fV.B && GV.start(VV, kV)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L568-L573` → after: `L568-L573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L568-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L568-L573) · [Before (L568-L573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L568-L573)

```diff
-     var Ok = Gk(906),
-       Kk = Gk(54224),
-       bk = Gk(39186),
-       tk = Gk(151),
-       Bk = Gk(3305),
-       Nk = Gk(4509);
+     var uV = FV(948),
+       rV = FV(54032),
+       ZV = FV(39330),
+       WV = FV(162),
+       vV = FV(3315),
+       SV = FV(4570);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L709` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L709) · [Before (L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L709)

```diff
-         }, this.qD = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+         }, this.eC = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L719) · [Before (L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L719)

```diff
-           qD: Hk,
+           eC: KV,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L746` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L746) · [Before (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L746)

```diff
-         return this.started ? xk.yaw += ((Uk = Xk - xk.yaw) - 2 * Math.PI * Math.round(Uk / (2 * Math.PI))) * Math.min(8 * ck, 1) : xk.yaw = Xk, this.started = !0, xk.seated = "perched" === Zk && this.perchLocked, xk.clip = null === (mk = hk.clips) || void 0 === mk ? void 0 : mk[ … [truncated]
+         return this.started ? fV.yaw += ((eV = RV - fV.yaw) - 2 * Math.PI * Math.round(eV / (2 * Math.PI))) * Math.min(8 * lV, 1) : fV.yaw = RV, this.started = !0, fV.seated = "perched" === dV && this.perchLocked, fV.clip = null === (GV = iV.clips) || void 0 === GV ? void 0 : GV[ … [truncated]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L775` → after: `L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L775) · [Before (L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L775)

```diff
-       let Gk = Nk.d;
+       let FV = SV.f;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L779-L780` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L779-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L779-L780) · [Before (L779-L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L779-L780)

```diff
-         const ck = (0, tk.e)(Wk[Qk], hk);
-         void 0 !== ck && ck > Gk && !yk((0, tk.e)(Bk.c[Qk], hk), mk) && (Gk = ck)
+         const lV = (0, WV.d)(PV[kV], iV);
+         void 0 !== lV && lV > FV && !sV((0, WV.d)(vV.d[kV], iV), GV) && (FV = lV)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L782` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L782) · [Before (L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L782)

```diff
-       return (Gk - Nk.d) / 64
+       return (FV - SV.f) / 64
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L787) · [Before (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L787)

```diff
-       const Qk = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.attachments) && void 0 !== Gk ? Gk : [];
+       const kV = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.attachments) && void 0 !== FV ? FV : [];
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L798` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L798) · [Before (L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L798)

```diff
-     var fk = Gk(54557);
+     var zV = FV(54424);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L819-L820` → after: `L819-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L819-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L819-L820) · [Before (L819-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L819-L820)

```diff
-         this.model.setPose(Qk.pos, Qk.yaw + Math.PI), this.model.setClip(null !== (mk = Qk.clip) && void 0 !== mk ? mk : null);
-         const hk = Qk.seated && kk.onDrawnHead ? Gk : null;
+         this.model.setPose(kV.pos, kV.yaw + Math.PI), this.model.setClip(null !== (GV = kV.clip) && void 0 !== GV ? GV : null);
+         const iV = kV.seated && VV.onDrawnHead ? FV : null;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L852` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L852) · [Before (L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L852)

```diff
-           vc: this.wearer,
+           CV: this.wearer,
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L869) · [Before (L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L869)

```diff
-         particles: (0, fk.d)(kk.particles, mk),
+         particles: (0, zV.g)(VV.particles, GV),
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L887` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L887) · [Before (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L887)

```diff
-             const mk = (0, fk.b)(kk);
+             const GV = (0, zV.e)(VV);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L911` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L911) · [Before (L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L911)

```diff
-         const mk = (0, bk.d)(this.name),
+         const GV = (0, ZV.g)(this.name),
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L926) · [Before (L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L926)

```diff
-       Zm = 1 / Ok.f.playerEyeToHeightRatio;
+       IG = 1 / uV.h.playerEyeToHeightRatio;
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L939` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L939) · [Before (L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L939)

```diff
-         ck = (0, Kk.d)();
+         lV = (0, rV.i)();
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L987` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L987) · [Before (L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L987)

```diff
-             (0, Kk.b)(ck);
+             (0, rV.e)(lV);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L991-L992` → after: `L991-L992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L991-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L991-L992) · [Before (L991-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L991-L992)

```diff
-               const Jk = (0, bk.c)(Hk, "pet"),
-                 dk = (0, bk.c)(Hk, "aura"),
+               const yV = (0, ZV.e)(KV, "pet"),
+                 IV = (0, ZV.e)(KV, "aura"),
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L994) · [Before (L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L994)

```diff
-               if (Zk <= hm && kk.isAlive(xk) && (kk.isLocalPlayer(xk) || kk.isEntityDrawn(xk)) && (0, Kk.m)(ck, Hk, null !== dk, null !== Jk), null === Jk && null === dk) continue;
+               if (dV <= kG && VV.isAlive(fV) && (VV.isLocalPlayer(fV) || VV.isEntityDrawn(fV)) && (0, rV.l)(lV, KV, null !== IV, null !== yV), null === yV && null === IV) continue;
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1001-L1002` → after: `L1001-L1002`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1001-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1001-L1002) · [Before (L1001-L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1001-L1002)

```diff
-                 petDist: null === Jk ? 1 / 0 : Zk - (null !== jk && void 0 !== jk && jk.pet ? cm : 0),
-                 auraDist: null === dk ? 1 / 0 : Zk - (null !== jk && void 0 !== jk && jk.aura ? cm : 0)
+                 petDist: null === yV ? 1 / 0 : dV - (null !== XV && void 0 !== XV && XV.pet ? iG : 0),
+                 auraDist: null === IV ? 1 / 0 : dV - (null !== XV && void 0 !== XV && XV.aura ? iG : 0)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1021` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1021) · [Before (L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1021)

```diff
-               const Gk = null !== (nk = mk.get(hk)) && void 0 !== nk ? nk : {
+               const FV = null !== (LV = GV.get(iV)) && void 0 !== LV ? LV : {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1027-L1028` → after: `L1027-L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1027-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1027-L1028) · [Before (L1027-L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1027-L1028)

```diff
-                 Qk = Hk.has(hk) ? ck : null,
-                 Jk = Zk.has(hk) ? xk : null;
+                 kV = KV.has(iV) ? lV : null,
+                 yV = dV.has(iV) ? fV : null;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1036) · [Before (L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1036)

```diff
-           xk && (xk = !1, (0, Kk.g)(ck, Hk))
+           fV && (fV = !1, (0, rV.j)(lV, KV))
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1044-L1055` → after: `L1044-L1055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1044-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1044-L1055) · [Before (L1044-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1044-L1055)

```diff
-     var nm = Gk(12790),
-       em = Gk(9761),
-       Xm = Gk(9876),
-       Um = Gk(65295),
-       gm = Gk(1698),
-       lm = Gk(2563),
-       pm = Gk(19),
-       qm = Gk(2600),
-       Cm = Gk(1830),
-       om = Gk(42347),
-       Rm = Gk(2560),
-       Pm = Gk(1655),
+     var MG = FV(12833),
+       LG = FV(9799),
+       jG = FV(65193),
+       RG = FV(9886),
+       eG = FV(1828),
+       gG = FV(2626),
+       YG = FV(21),
+       wG = FV(2674),
+       oG = FV(1909),
+       OG = FV(42365),
+       tG = FV(2619),
+       qG = FV(1795),
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1057` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1057) · [Before (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1057)

```diff
-       im = Gk(39);
+       TG = FV(36);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1079) · [Before (L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1079)

```diff
-       bm() || ("separate" !== kk ? (Ym ??= Number(im.j.getItem(Tm)) || 0, Ym < Im && (Ym++, im.j.setItem(Tm, Ym)), Ym < Im || Om || !1 === qm.c.values.canCrouch || Nm() || (Om = !0, (0, Pm.o)(gm.r, {
+       rG() || ("separate" !== VV ? (JG ??= Number(TG.j.getItem(pG)) || 0, JG < cG && (JG++, TG.j.setItem(pG, JG)), JG < cG || EG || !1 === wG.b.values.canCrouch || vG() || (EG = !0, (0, qG.o)(eG.w, {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1084` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1084) · [Before (L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1084)

```diff
-               if (pm.b.get("isTouchScreen")) return Lm.l.Ij("showBottomMessage", {
+               if (YG.e.get("isTouchScreen")) return AG.i.wX("showBottomMessage", {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1091` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1091) · [Before (L1091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1091)

```diff
-               }), (0, om.e)(um), !0;
+               }), (0, OG.d)(BG), !0;
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1094-L1096` → after: `L1094-L1096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1094-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1094-L1096) · [Before (L1094-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1094-L1096)

```diff
-                 if ((0, Cm.j)()) return "";
-                 const mk = null === (kk = Rm.A.crouch) || void 0 === kk ? void 0 : kk.find((kk => !(0, lm.g)(kk) && "ControlLeft" !== kk && "ControlRight" !== kk));
-                 return (0, Rm.o)(null !== mk && void 0 !== mk ? mk : (0, Rm.s)("crouch"))
+                 if ((0, oG.k)()) return "";
+                 const GV = null === (VV = tG.y.crouch) || void 0 === VV ? void 0 : VV.find((VV => !(0, gG.g)(VV) && "ControlLeft" !== VV && "ControlRight" !== VV));
+                 return (0, tG.n)(null !== GV && void 0 !== GV ? GV : (0, tG.p)("crouch"))
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1098) · [Before (L1098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1098)

```diff
-               return Lm.l.Ij("showBottomMessage", {
+               return AG.i.wX("showBottomMessage", {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1111-L1112` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1111-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1111-L1112) · [Before (L1111-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1111-L1112)

```diff
-             const kk = (0, Lm.n)("showBottomMessage", (() => {
-                 clearTimeout(mk), kk(), (0, om.e)(0)
+             const VV = (0, AG.m)("showBottomMessage", (() => {
+                 clearTimeout(GV), VV(), (0, OG.d)(0)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1116) · [Before (L1116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1116)

```diff
-           const kk = (0, Lm.n)("showBottomMessage", (() => {
+           const VV = (0, AG.m)("showBottomMessage", (() => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1127` → after: `L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1127) · [Before (L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1127)

```diff
-       return pm.b.get("isUiHiddenByCamera") || pm.b.get("isUiHiddenByPostMatch")
+       return YG.e.get("isUiHiddenByCamera") || YG.e.get("isUiHiddenByPostMatch")
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1137-L1144` → after: `L1137-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1137-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1137-L1143) · [Before (L1137-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1137-L1144)

```diff
-           var Jk, dk;
-           if (Gk !== kk) return;
-           const Zk = null === (Jk = em.g[Hk]) || void 0 === Jk || null === (dk = Jk.meta) || void 0 === dk ? void 0 : dk.rootName;
-           if (void 0 === Zk || !(0, Xm.q)(Zk, em.g)) return;
-           if (Hk === (0, Xm.r)(Zk)) return void Bm("separate");
-           const jk = (0, em.h)(Hk),
-             Mk = (0, Um.e)(jk);
-           Xm.e.some(((kk, Gk) => {
+           if (FV !== VV || !(KV in LG.l)) return;
+           const yV = (0, LG.n)(KV);
+           if (void 0 === (0, jG.D)(yV) || 0 !== (0, jG.p)(yV)) return;
+           const IV = (0, jG.i)(yV),
+             dV = (0, jG.m)(yV);
+           if (0 === (IV & dV)) return void WG("separate");
+           RG.h.some(((VV, FV) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1147` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1146) · [Before (L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1147)

```diff
-             return 0 !== (Mk & 1 << Gk) && (0, Um.v)(jk, dk) && 0 !== ((0, Um.e)(dk) & 1 << (0, Xm.n)(Gk))
+             return 0 !== (IV & dV & 1 << FV) && (0, jG.I)(yV, MV) && 0 !== ((0, jG.i)(MV) & 1 << (0, RG.p)(FV))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js` (Changed code · before: `L1154` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dceR1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/preprod.bloxd.io/teh2lt.de3f7299#diff-9a33b90cd1d60f89b330301756e111b2bfcc6a2071ac83c8a9164b6891634dce) · [After (L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/teh2lt.de3f7299/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1153) · [Before (L1154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/preprod.bloxd.io/chunks/js/clientGamePlugins.js#L1154)

```diff
-     var Am = Gk(2194);
+     var nG = FV(2316);
```
