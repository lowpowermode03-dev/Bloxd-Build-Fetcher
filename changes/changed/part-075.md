# Changed — Bundle Modifications Report (Part 075 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `75 / 182` (**408** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 074](part-074.md) · [Part 076 →](part-076.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1354 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 999. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9763` → after: `L9805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9805) · [Before (L9763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9763)

```diff
-         } = mm, Am = () => mm.memory().buffer, Bm = () => Hm.isStopped ? null : Hm.rings.cmd, Pm = Mh(Hm, ((mm, Hm) => xm.n_(mm, Hm)), 0), Lm = () => xm.Y_();
+         } = mm, Om = () => mm.memory().buffer, gm = () => xm.isStopped ? null : xm.rings.cmd, Ym = AK(xm, ((mm, xm) => Xm.WH(mm, xm)), 0), cm = () => Xm.G9();
```

#### 1000. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9767-L9771` → after: `L9809-L9813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9809-L9813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9809-L9813) · [Before (L9767-L9771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9767-L9771)

```diff
-             y_: Mh(Hm, (mm => xm.y_(mm)), -1),
-             n_: Pm,
-             Y_: Lm,
-             r_: Mh(Hm, (mm => {
-               xm.r_(mm)
+             o4: AK(xm, (mm => Xm.o4(mm)), -1),
+             WH: Ym,
+             G9: cm,
+             u4: AK(xm, (mm => {
+               Xm.u4(mm)
```

#### 1001. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9775` → after: `L9817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9817) · [Before (L9775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9775)

```diff
-           load: async () => (Fm = await Um.e(93).then((() => Um(66089))), Fm.loadReplayModule()),
+           load: async () => (Km = await Qm.e(93).then((() => Qm(65794))), Km.loadReplayModule()),
```

#### 1002. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9793-L9796` → after: `L9835-L9838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9835-L9838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9835-L9838) · [Before (L9793-L9796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9793-L9796)

```diff
-             o_: Mh(Hm, (mm => xm.o_(mm)), 0),
-             J_: Mh(Hm, (mm => xm.J_(mm)), 0),
-             n_: Pm,
-             Y_: Lm
+             jH: AK(xm, (mm => Xm.jH(mm)), 0),
+             RH: AK(xm, (mm => Xm.RH(mm)), 0),
+             WH: Ym,
+             G9: cm
```

#### 1003. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9806` → after: `L9848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9848) · [Before (L9806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9806)

```diff
-               console.warn(`${hh} the recorder module didn't prefetch, so a save loads it:`, mm)
+               console.warn(`${yK} the recorder module didn't prefetch, so a save loads it:`, mm)
```

#### 1004. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9820` → after: `L9862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9862) · [Before (L9820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9820)

```diff
-           loadsAhead: () => !Ih(mm.options) && (0, HP.b)(),
+           loadsAhead: () => !uK(mm.options) && (0, QY.c)(),
```

#### 1005. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9822` → after: `L9864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9864) · [Before (L9822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9822)

```diff
-             (0, fB.R)({
+             (0, Lg.O)({
```

#### 1006. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9843-L9845` → after: `L9885-L9887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9885-L9887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9885-L9887) · [Before (L9843-L9845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9843-L9845)

```diff
-             bmm: Mh(Hm, (mm => xm.bmm(mm)), 0),
-             e_: Mh(Hm, (() => {
-               xm.e_()
+             Q_: AK(xm, (mm => Xm.Q_(mm)), 0),
+             O4: AK(xm, (() => {
+               Xm.O4()
```

#### 1007. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9847-L9848` → after: `L9889-L9890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9889-L9890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9889-L9890) · [Before (L9847-L9848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9847-L9848)

```diff
-             Bk: Mh(Hm, (() => xm.Bk()), 0),
-             E_: Mh(Hm, (() => xm.E_()), 0)
+             DF: AK(xm, (() => Xm.DF()), 0),
+             W4: AK(xm, (() => Xm.W4()), 0)
```

#### 1008. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9861` → after: `L9903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9903) · [Before (L9861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9861)

```diff
-             console.warn(`${hh} the recorded game's replay hooks:`, mm)
+             console.warn(`${yK} the recorded game's replay hooks:`, mm)
```

#### 1009. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9869` → after: `L9911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9911) · [Before (L9869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9869)

```diff
-             Um !== km && (km = Um, (0, mP.$)())
+             Qm !== bm && (bm = Qm, (0, xY.Y)())
```

#### 1010. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9877` → after: `L9919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9919) · [Before (L9877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9877)

```diff
-             notify: YB.j,
+             notify: Hg.l,
```

#### 1011. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9880` → after: `L9922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9922) · [Before (L9880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9880)

```diff
-               null === (mm = (0, UP.j)()) || void 0 === mm || mm.recorderChanged(), Rm()
+               null === (mm = (0, aY.k)()) || void 0 === mm || mm.recorderChanged(), Vm()
```

#### 1012. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9884` → after: `L9926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9926) · [Before (L9884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9884)

```diff
-               null === (mm = (0, UP.j)()) || void 0 === mm || mm.viewerChanged()
+               null === (mm = (0, aY.k)()) || void 0 === mm || mm.viewerChanged()
```

#### 1013. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9889` → after: `L9931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9931) · [Before (L9889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9889)

```diff
-                 const xm = hD.Wb[Hm.key];
+                 const Xm = vn.ac[xm.key];
```

#### 1014. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9891-L9892` → after: `L9933-L9934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9933-L9934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9933-L9934) · [Before (L9891-L9892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9891-L9892)

```diff
-                 let Am = null !== (Um = Hm.value) && void 0 !== Um ? Um : JSON.parse(JSON.stringify(null !== (dm = Ah.c[xm]) && void 0 !== dm ? dm : null));
-                 if (null !== Hm.value && Hm.key < hD.rc.Environment && "string" === typeof Am) try {
+                 let Om = null !== (Qm = xm.value) && void 0 !== Qm ? Qm : JSON.parse(JSON.stringify(null !== (am = nK.b[Xm]) && void 0 !== am ? am : null));
+                 if (null !== xm.value && xm.key < vn.zc.Environment && "string" === typeof Om) try {
```

#### 1015. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9895` → after: `L9937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9937) · [Before (L9895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9895)

```diff
-                   return void console.warn(`${Bh} a replay's ${xm} isn't JSON`, Dm)
+                   return void console.warn(`${YK} a replay's ${Xm} isn't JSON`, nm)
```

#### 1016. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9904` → after: `L9946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9946) · [Before (L9904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9904)

```diff
-               this.entityHooks.opened((0, Dm.Db)(Hm)), mm.replayShaderPack(Hm)
+               this.entityHooks.opened((0, nm.qb)(xm)), mm.replayShaderPack(xm)
```

#### 1017. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9910` → after: `L9952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9952) · [Before (L9910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9910)

```diff
-             viewerOpen: iB.c,
+             viewerOpen: mY.b,
```

#### 1018. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9912` → after: `L9954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9954) · [Before (L9912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9912)

```diff
-               (0, GB.k)(mm)
+               (0, Cg.n)(mm)
```

#### 1019. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9914` → after: `L9956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9956) · [Before (L9914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9914)

```diff
-             canDownload: GB.i
+             canDownload: Cg.j
```

#### 1020. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9916` → after: `L9958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9958) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9958) · [Before (L9916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9916)

```diff
-         this.runtime = lm, dm.replay = lm.sink, (0, UP.t)(lm, {
+         this.runtime = Dm, am.replay = Dm.sink, (0, aY.s)(Dm, {
```

#### 1021. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9929-L9930` → after: `L9971-L9972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9971) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9971-L9972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9971-L9972) · [Before (L9929-L9930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9929-L9930)

```diff
-         this.freecam = Im, (0, UP.s)(Im), this.recordedOptions = function(mm, Hm) {
-           const Um = hD.Wb,
+         this.freecam = um, (0, aY.r)(um), this.recordedOptions = function(mm, xm) {
+           const Qm = vn.ac,
```

#### 1022. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9942` → after: `L9984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9984) · [Before (L9942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9942)

```diff
-         }(lm.recorder, mm.options), this.stops = [(0, KD.o)((mm => {
+         }(Dm.recorder, mm.options), this.stops = [(0, tn.j)((mm => {
```

#### 1023. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9949` → after: `L9991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR9991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L9991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9991) · [Before (L9949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9949)

```diff
-         })), (0, KD.A)(((mm, Hm) => {
+         })), (0, tn.r)(((mm, xm) => {
```

#### 1024. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9974` → after: `L10016`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10016) · [Before (L9974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9974)

```diff
-           Um && (null === (dm = (0, UP.j)()) || void 0 === dm || dm.keyDown(Hm))
+           Qm && (null === (am = (0, aY.k)()) || void 0 === am || am.keyDown(xm))
```

#### 1025. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9980` → after: `L10022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10022) · [Before (L9980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9980)

```diff
-         (0, wB.d)({
+         (0, Rg.g)({
```

#### 1026. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10007` → after: `L10049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10049) · [Before (L10007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10007)

```diff
-           if (mm.phase === lm.I.Activated) {
+           if (mm.phase === Dm.N.Activated) {
```

#### 1027. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10011` → after: `L10053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10053) · [Before (L10011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10011)

```diff
-               lobbyType: (0, nm.o)(Hm.lobbyName),
+               lobbyType: (0, fm.i)(xm.lobbyName),
```

#### 1028. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10015` → after: `L10057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10057) · [Before (L10015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10015)

```diff
-           } else mm.phase !== lm.I.Left && mm.phase !== lm.I.Closed || mm.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
+           } else mm.phase !== Dm.N.Left && mm.phase !== Dm.N.Closed || mm.conn !== this.activeConn || (this.activeConn = 0, this.runtime.recorder.closed())
```

#### 1029. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10021` → after: `L10063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10063) · [Before (L10021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10021)

```diff
-           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, UP.p)() === this.runtime && (0, UP.t)(null), (0, UP.m)() === this.freecam && (0, UP.s)(null), (0, wB.d)(Kh), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
+           this.runtime.end(), this.entityHooks.ended(), this.replay.stop(), this.recorder.dispose(), (0, aY.o)() === this.runtime && (0, aY.s)(null), (0, aY.l)() === this.freecam && (0, aY.r)(null), (0, Rg.g)(ZK), null !== this.bench && window.wasmReplayBench === this.bench && (w … [truncated]
```

#### 1030. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10028-L10029` → after: `L10070-L10071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10070-L10071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10070-L10071) · [Before (L10028-L10029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10028-L10029)

```diff
-         if (Um.isStopped) throw new Error(YB.c.coreStopped.text);
-         if (mm.byteLength > ph) throw new Error(YB.c.cantOpen.text);
+         if (Qm.isStopped) throw new Error(Hg.d.coreStopped.text);
+         if (mm.byteLength > JK) throw new Error(Hg.d.cantOpen.text);
```

#### 1031. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10035` → after: `L10077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10077) · [Before (L10035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10035)

```diff
-             return Hm.inPlayback || (0, KD.K)().leaveGame(null), Hm
+             return xm.inPlayback || (0, tn.z)().leaveGame(null), xm
```

#### 1032. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10038` → after: `L10080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10080) · [Before (L10038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10038)

```diff
-           throw console.warn(`${hh} the replay viewer didn't load`, Am), new Error(YB.c.viewerLoadFailed.text)
+           throw console.warn(`${yK} the replay viewer didn't load`, Om), new Error(Hg.d.viewerLoadFailed.text)
```

#### 1033. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10040-L10041` → after: `L10082-L10083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10082-L10083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10082-L10083) · [Before (L10040-L10041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10040-L10041)

```diff
-         if (Um.isStopped) throw new Error(YB.c.coreStopped.text);
-         await xm.open(mm, Hm), (0, fB.T)(performance.now() - dm)
+         if (Qm.isStopped) throw new Error(Hg.d.coreStopped.text);
+         await Xm.open(mm, xm), (0, Lg.S)(performance.now() - am)
```

#### 1034. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10044-L10049` → after: `L10086-L10091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10086-L10091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10086-L10091) · [Before (L10044-L10049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10044-L10049)

```diff
-     var vh = Um(42394),
-       Xh = Um(42476),
-       th = Um(45013),
-       jh = Um(45113),
-       Zh = Um(4164),
-       Ch = Um(45044);
+     var TK = Qm(41997),
+       rK = Qm(42078),
+       dK = Qm(44638),
+       sK = Qm(44734),
+       GK = Qm(4176),
+       fK = Qm(44668);
```

#### 1035. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10057` → after: `L10099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10099) · [Before (L10057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10057)

```diff
-         super(`sky image decode abandoned, unsettled after ${th.b} ms`), this.name = "SkyDecodeAbandoned"
+         super(`sky image decode abandoned, unsettled after ${dK.e} ms`), this.name = "SkyDecodeAbandoned"
```

#### 1036. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10089` → after: `L10131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10131) · [Before (L10089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10089)

```diff
-               xm = null !== (Am = this.running) && void 0 !== Am ? Am : this.started()
+               Xm = null !== (Om = this.running) && void 0 !== Om ? Om : this.started()
```

#### 1037. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10144` → after: `L10186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10186) · [Before (L10144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10144)

```diff
-         takes: th.H,
+         takes: dK.C,
```

#### 1038. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10164` → after: `L10206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10206) · [Before (L10164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10164)

```diff
-         this.host = mm, this.sets = new Map, this.table = [], this.generation = 0, this.pk = !1
+         this.host = mm, this.sets = new Map, this.table = [], this.generation = 0, this.UF = !1
```

#### 1039. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10168` → after: `L10210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10210) · [Before (L10168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10168)

```diff
-           if (mm.byteLength !== lm.Hd) return null;
+           if (mm.byteLength !== Dm.Ad) return null;
```

#### 1040. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10175` → after: `L10217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10217) · [Before (L10175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10175)

```diff
-         Hm && !this.pk && (Hm.release !== lm.Jd && this.release(Hm.release), Hm.want !== lm.Jd && this.want(Hm.want))
+         xm && !this.UF && (xm.release !== Dm.Ed && this.release(xm.release), xm.want !== Dm.Ed && this.want(xm.want))
```

#### 1041. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10178` → after: `L10220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10220) · [Before (L10178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10178)

```diff
-         if (!this.pk) {
+         if (!this.UF) {
```

#### 1042. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10184-L10185` → after: `L10226-L10227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10226-L10227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10226-L10227) · [Before (L10184-L10185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10184-L10185)

```diff
-         if (this.pk) return;
-         this.pk = !0, this.generation++, this.table = [];
+         if (this.UF) return;
+         this.UF = !0, this.generation++, this.table = [];
```

#### 1043. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10191` → after: `L10233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10233) · [Before (L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10191)

```diff
-             this.host.WG(mm)
+             this.host.jW(mm)
```

#### 1044. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10208` → after: `L10250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10250) · [Before (L10208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10208)

```diff
-         if (!Um || 1 !== Um.urls.length && Um.urls.length !== hD.Gc.CubeFaces) return this.host.sendReady(Eh(mm)), void this.host.onLoadFailed(mm, "", new Error(`no image set ${mm}`));
+         if (!Qm || 1 !== Qm.urls.length && Qm.urls.length !== vn.Rc.CubeFaces) return this.host.sendReady(WK(mm)), void this.host.onLoadFailed(mm, "", new Error(`no image set ${mm}`));
```

#### 1045. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10226` → after: `L10268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10268) · [Before (L10226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10226)

```diff
-           if (!Pm || !Um.wanted) return this.pk ? void this.releaseAfterDispose(Bm.map(gh)) : (this.releaseAll(Bm.map(gh)), void(Pm && this.sets.delete(mm)));
+           if (!Ym || !Qm.wanted) return this.UF ? void this.releaseAfterDispose(gm.map(MK)) : (this.releaseAll(gm.map(MK)), void(Ym && this.sets.delete(mm)));
```

#### 1046. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10233` → after: `L10275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10275) · [Before (L10233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10233)

```diff
-         const [xm] = dm, Am = [xm.width, xm.height], Dm = dm.every((mm => mm.width === Am[0] && mm.height === Am[1])), Bm = Hm.urls.length === hD.Gc.CubeFaces;
+         const [Xm] = am, Om = [Xm.width, Xm.height], nm = am.every((mm => mm.width === Om[0] && mm.height === Om[1])), gm = xm.urls.length === vn.Rc.CubeFaces;
```

#### 1047. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10237` → after: `L10279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10279) · [Before (L10237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10237)

```diff
-           return void this.host.onLoadFailed(mm, Hm.urls[0], new Error(`set ${mm}'s images can't make its texture: ${Um.join(", ")}`))
+           return void this.host.onLoadFailed(mm, xm.urls[0], new Error(`set ${mm}'s images can't make its texture: ${Qm.join(", ")}`))
```

#### 1048. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10253` → after: `L10295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10295) · [Before (L10253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10253)

```diff
-         for (const Hm of mm) this.host.WG(Hm)
+         for (const xm of mm) this.host.jW(xm)
```

#### 1049. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10257` → after: `L10299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10299) · [Before (L10257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10257)

```diff
-           this.host.WG(Hm)
+           this.host.jW(xm)
```

#### 1050. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10267` → after: `L10309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10309) · [Before (L10267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10267)

```diff
-       const dm = new Uint8Array(hD.Gc.SkyImagesReadyBytes),
+       const am = new Uint8Array(vn.Rc.SkyImagesReadyBytes),
```

#### 1051. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10269` → after: `L10311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10311) · [Before (L10269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10269)

```diff
-       return xm.setUint16(0, mm, !0), xm.setUint16(2, Hm.length, !0), xm.setUint16(4, Um[0], !0), xm.setUint16(6, Um[1], !0), Hm.slice(0, hD.Gc.CubeFaces).forEach(((mm, Hm) => {
+       return Xm.setUint16(0, mm, !0), Xm.setUint16(2, xm.length, !0), Xm.setUint16(4, Qm[0], !0), Xm.setUint16(6, Qm[1], !0), xm.slice(0, vn.Rc.CubeFaces).forEach(((mm, xm) => {
```

#### 1052. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10275` → after: `L10317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10317) · [Before (L10275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10275)

```diff
-       const Hm = new Uint8Array(hD.Gc.SkyImagesReadyBytes),
+       const xm = new Uint8Array(vn.Rc.SkyImagesReadyBytes),
```

#### 1053. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10277` → after: `L10319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10319) · [Before (L10277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10277)

```diff
-       return Um.setUint16(0, mm, !0), Um.setUint16(2, hD.Gc.Failed, !0), Hm
+       return Qm.setUint16(0, mm, !0), Qm.setUint16(2, vn.Rc.Failed, !0), xm
```

#### 1054. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10303` → after: `L10345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10345) · [Before (L10303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10303)

```diff
-               dm = Um && (null !== (Bm = this.olderByKey.get(mm)) && void 0 !== Bm ? Bm : 0) >= 1;
+               am = Qm && (null !== (gm = this.olderByKey.get(mm)) && void 0 !== gm ? gm : 0) >= 1;
```

#### 1055. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10330` → after: `L10372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10372) · [Before (L10330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10330)

```diff
-         }), th.b);
+         }), dK.e);
```

#### 1056. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10347` → after: `L10389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10389) · [Before (L10347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10347)

```diff
-         const dm = (null !== (Um = this.olderByKey.get(mm)) && void 0 !== Um ? Um : 0) + Hm;
+         const am = (null !== (Qm = this.olderByKey.get(mm)) && void 0 !== Qm ? Qm : 0) + xm;
```

#### 1057. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10379` → after: `L10421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10421) · [Before (L10379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10379)

```diff
-         xm = await (0, Zh.J)(mm)
+         Xm = await (0, GK.C)(mm)
```

#### 1058. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10381` → after: `L10423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10423) · [Before (L10381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10381)

```diff
-         throw new th.e("fetch", mm, {
+         throw new dK.g("fetch", mm, {
```

#### 1059. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10405` → after: `L10447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10447) · [Before (L10405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10405)

```diff
-         throw new th.e("decode", mm, {
+         throw new dK.g("decode", mm, {
```

#### 1060. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10409` → after: `L10451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10451) · [Before (L10409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10409)

```diff
-       const Dm = xm.byteLength <= Am.width * Am.height * 4 ? xm : null;
+       const nm = Xm.byteLength <= Om.width * Om.height * 4 ? Xm : null;
```

#### 1061. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10411` → after: `L10453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10453) · [Before (L10411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10411)

```diff
-         id: (0, th.u)(Am, null !== Dm && void 0 !== Dm ? Dm : new Uint8Array(0), Oh(Dm, mm, dm), mm),
+         id: (0, dK.t)(Om, null !== nm && void 0 !== nm ? nm : new Uint8Array(0), zK(nm, mm, am), mm),
```

#### 1062. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10419` → after: `L10461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10461) · [Before (L10419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10419)

```diff
-       return () => Vh.request(dm, (async () => fh(null !== mm && void 0 !== mm ? mm : await (0, Zh.J)(Hm), Um)), {
+       return () => jK.request(am, (async () => LK(null !== mm && void 0 !== mm ? mm : await (0, GK.C)(xm), Qm)), {
```

#### 1063. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10447-L10449` → after: `L10489-L10491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10489-L10491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10489-L10491) · [Before (L10447-L10449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10447-L10449)

```diff
-     var Gh = Um(3181),
-       wh = Um(39667),
-       Yh = (Um(950), Um(6606));
+     var CK = Qm(3154),
+       RK = Qm(39356),
+       HK = (Qm(954), Qm(6670));
```

#### 1064. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10455-L10456` → after: `L10497-L10498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10497-L10498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10497-L10498) · [Before (L10455-L10456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10455-L10456)

```diff
-     const Hb = Gh.f.length,
-       Ub = new Set([...Gh.f, "earth"]);
+     const Qy = CK.i.length,
+       ay = new Set([...CK.i, "earth"]);
```

#### 1065. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10465` → after: `L10507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10507) · [Before (L10465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10465)

```diff
-               kind: hD.Gc.KindCustom,
+               kind: vn.Rc.KindCustom,
```

#### 1066. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10476` → after: `L10518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10518) · [Before (L10476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10476)

```diff
-             kind: hD.Gc.KindEarth,
+             kind: vn.Rc.KindEarth,
```

#### 1067. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10481` → after: `L10523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10523) · [Before (L10481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10481)

```diff
-       Gh.f.forEach(((Hm, Um) => {
+       CK.i.forEach(((xm, Qm) => {
```

#### 1068. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10483` → after: `L10525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10525) · [Before (L10483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10483)

```diff
-         dm(Um, null !== (xm = xb(mm[Hm])) && void 0 !== xm ? xm : wh.p[Hm])
+         am(Qm, null !== (Xm = Oy(mm[xm])) && void 0 !== Xm ? Xm : RK.s[xm])
```

#### 1069. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10494` → after: `L10536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10536) · [Before (L10494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10494)

```diff
-         Hm.length > 255 ? Bm.push(`Ignoring texture pack skybox ${am}, whose name is over 255 bytes`) : Dm.length === hD.Gc.MaxAdded ? Bm.push(`Ignoring texture pack skybox ${am}, past the ${hD.Gc.MaxAdded} skies a pack can add`) : (Dm.push(Hm), dm(hD.Gc.AddedId, mm))
+         xm.length > 255 ? gm.push(`Ignoring texture pack skybox ${Fm}, whose name is over 255 bytes`) : nm.length === vn.Rc.MaxAdded ? gm.push(`Ignoring texture pack skybox ${Fm}, past the ${vn.Rc.MaxAdded} skies a pack can add`) : (nm.push(xm), am(vn.Rc.AddedId, mm))
```

#### 1070. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10498` → after: `L10540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10540) · [Before (L10498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10498)

```diff
-         urls: wh.i.map((mm => wh.m + mm)),
+         urls: RK.g.map((mm => RK.k + mm)),
```

#### 1071. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10505` → after: `L10547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10547) · [Before (L10505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10505)

```diff
-         urls: [wh.e],
+         urls: [RK.c],
```

#### 1072. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10508` → after: `L10550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10550) · [Before (L10508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10508)

```diff
-       const Lm = hD.Gc.SkyTableHeaderBytes + Um.length * hD.Gc.SkyTableEntryBytes,
+       const cm = vn.Rc.SkyTableHeaderBytes + Qm.length * vn.Rc.SkyTableEntryBytes,
```

#### 1073. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10512` → after: `L10554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10554) · [Before (L10512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10512)

```diff
-         const Um = hD.Gc.SkyTableHeaderBytes + Hm * hD.Gc.SkyTableEntryBytes;
+         const Qm = vn.Rc.SkyTableHeaderBytes + xm * vn.Rc.SkyTableEntryBytes;
```

#### 1074. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10532` → after: `L10574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10574) · [Before (L10532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10532)

```diff
-             "number" === typeof Pm && Number.isFinite(Pm) && (Hm.setFloat32(Um + hD.Q.CameraOffsetAt + 4 * Am, Pm, !0), xm |= Bm)
+             "number" === typeof Ym && Number.isFinite(Ym) && (xm.setFloat32(Qm + vn.P.CameraOffsetAt + 4 * Om, Ym, !0), Xm |= gm)
```

#### 1075. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10538` → after: `L10580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10580) · [Before (L10538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10538)

```diff
-           Hm.setUint32(Um + hD.Q.PresentAt, xm, !0), Hm.setUint8(Um + hD.Q.FlagsAt, Am)
+           xm.setUint32(Qm + vn.P.PresentAt, Xm, !0), xm.setUint8(Qm + vn.P.FlagsAt, Om)
```

#### 1076. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10560-L10567` → after: `L10602-L10609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10602-L10609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10602-L10609) · [Before (L10560-L10567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10560-L10567)

```diff
-         ["inclination", hD.Q.Inclination],
-         ["turbidity", hD.Q.Turbidity],
-         ["luminance", hD.Q.Luminance],
-         ["rayleigh", hD.Q.Rayleigh],
-         ["mieCoefficient", hD.Q.MieCoefficient],
-         ["mieDirectionalG", hD.Q.MieDirectionalG],
-         ["distance", hD.Q.Distance],
-         ["azimuth", hD.Q.Azimuth]
+         ["inclination", vn.P.Inclination],
+         ["turbidity", vn.P.Turbidity],
+         ["luminance", vn.P.Luminance],
+         ["rayleigh", vn.P.Rayleigh],
+         ["mieCoefficient", vn.P.MieCoefficient],
+         ["mieDirectionalG", vn.P.MieDirectionalG],
+         ["distance", vn.P.Distance],
+         ["azimuth", vn.P.Azimuth]
```

#### 1077. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10570-L10572` → after: `L10612-L10614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10612-L10614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10612-L10614) · [Before (L10570-L10572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10570-L10572)

```diff
-         ["sunPosition", hD.Q.SunPosition, hD.Q.SunPositionAt],
-         ["up", hD.Q.Up, hD.Q.UpAt],
-         ["vertexTint", hD.Q.VertexTint, hD.Q.VertexTintAt]
+         ["sunPosition", vn.P.SunPosition, vn.P.SunPositionAt],
+         ["up", vn.P.Up, vn.P.UpAt],
+         ["vertexTint", vn.P.VertexTint, vn.P.VertexTintAt]
```

#### 1078. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10575-L10577` → after: `L10617-L10619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10617-L10619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10617-L10619) · [Before (L10575-L10577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10575-L10577)

```diff
-         ["xCameraOffset", hD.Q.CameraOffsetX],
-         ["yCameraOffset", hD.Q.CameraOffsetY],
-         ["zCameraOffset", hD.Q.CameraOffsetZ]
+         ["xCameraOffset", vn.P.CameraOffsetX],
+         ["yCameraOffset", vn.P.CameraOffsetY],
+         ["zCameraOffset", vn.P.CameraOffsetZ]
```

#### 1079. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10580-L10582` → after: `L10622-L10624`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10622-L10624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10622-L10624) · [Before (L10580-L10582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10580-L10582)

```diff
-         ["useSunPosition", hD.Q.UseSunPosition],
-         ["dithering", hD.Q.Dithering],
-         ["infiniteDistance", hD.Q.InfiniteDistance]
+         ["useSunPosition", vn.P.UseSunPosition],
+         ["dithering", vn.P.Dithering],
+         ["infiniteDistance", vn.P.InfiniteDistance]
```

#### 1080. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10612` → after: `L10654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10654) · [Before (L10612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10612)

```diff
-                       return "string" !== typeof mm ? null : null !== (Hm = null === (Um = bb.exec(mm)) || void 0 === Um || null === (dm = Um.groups) || void 0 === dm ? void 0 : dm.base64) && void 0 !== Hm ? Hm : null
+                       return "string" !== typeof mm ? null : null !== (xm = null === (Qm = ey.exec(mm)) || void 0 === Qm || null === (am = Qm.groups) || void 0 === am ? void 0 : am.base64) && void 0 !== xm ? xm : null
```

#### 1081. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10616` → after: `L10658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10658) · [Before (L10616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10616)

```diff
-                 }(dm) || (Um(`Ignoring texture pack skybox ${Hm}, whose faces are not all data URLs`, null), !1)
+                 }(am) || (Qm(`Ignoring texture pack skybox ${xm}, whose faces are not all data URLs`, null), !1)
```

#### 1082. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10629` → after: `L10671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10671) · [Before (L10629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10629)

```diff
-         this.host = mm, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.pk = !1, this.wait = null !== (Hm = mm.wait) && void 0 !== Hm ? Hm : (mm, Hm) => {
+         this.host = mm, this.loader = void 0, this.wait = void 0, this.queue = [], this.written = null, this.stopFollowing = () => {}, this.UF = !1, this.wait = null !== (xm = mm.wait) && void 0 !== xm ? xm : (mm, xm) => {
```

#### 1083. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10632-L10633` → after: `L10674-L10675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10674-L10675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10674-L10675) · [Before (L10632-L10633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10632-L10633)

```diff
-           loadImage: null !== (Um = mm.loadImage) && void 0 !== Um ? Um : Wh,
-           WG: null !== (dm = mm.WG) && void 0 !== dm ? dm : th.D,
+           loadImage: null !== (Qm = mm.loadImage) && void 0 !== Qm ? Qm : qK,
+           jW: null !== (am = mm.jW) && void 0 !== am ? am : dK.A,
```

#### 1084. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10636` → after: `L10678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10678) · [Before (L10636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10636)

```diff
-               kind: hD.Gc.SkyImagesReady,
+               kind: vn.Rc.SkyImagesReady,
```

#### 1085. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10641` → after: `L10683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10683) · [Before (L10641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10641)

```diff
-             mm.warn(`sky image set ${Hm} (${Um}) didn't load: the last sky stays`, dm)
+             mm.warn(`sky image set ${xm} (${Qm}) didn't load: the last sky stays`, am)
```

#### 1086. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10647` → after: `L10689`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10689)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10689) · [Before (L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10647)

```diff
-         this.wait(jh.b, (() => {
+         this.wait(sK.d, (() => {
```

#### 1087. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10663` → after: `L10705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10705) · [Before (L10663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10663)

```diff
-         this.pk = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
+         this.UF = !0, this.stopFollowing(), this.queue = [], this.loader.dispose()
```

#### 1088. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10666` → after: `L10708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10708) · [Before (L10666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10666)

```diff
-         if (this.pk) return;
+         if (this.UF) return;
```

#### 1089. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10674-L10675` → after: `L10716-L10717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10716-L10717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10716-L10717) · [Before (L10674-L10675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10674-L10675)

```diff
-           this.written = Hm, this.loader.reset(Hm.sets), this.queue = this.queue.filter((mm => mm.kind !== hD.Gc.SkyImagesReady)), this.queue.push({
-             kind: hD.Gc.SkyTable,
+           this.written = xm, this.loader.reset(xm.sets), this.queue = this.queue.filter((mm => mm.kind !== vn.Rc.SkyImagesReady)), this.queue.push({
+             kind: vn.Rc.SkyTable,
```

#### 1090. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10682` → after: `L10724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10724) · [Before (L10682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10682)

```diff
-     var ab = Um(4687);
+     var Fy = Qm(4772);
```

#### 1091. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10733` → after: `L10775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10775) · [Before (L10733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10733)

```diff
-       if (Am && Um > 60 && kb(Hm, 60)) return null === xm ? Ib.unclear : Ib[null !== (Bm = Nb(xm, Dm)) && void 0 !== Bm ? Bm : sb(xm, Dm)];
+       if (Om && Qm > 60 && by(xm, 60)) return null === Xm ? uy.unclear : uy[null !== (gm = Py(Xm, nm)) && void 0 !== gm ? gm : ty(Xm, nm)];
```

#### 1092. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10737` → after: `L10779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10779) · [Before (L10737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10737)

```diff
-       const Lm = Am ? null : null !== Um && void 0 !== Um ? Um : dm;
+       const cm = Om ? null : null !== Qm && void 0 !== Qm ? Qm : am;
```

#### 1093. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10740-L10741` → after: `L10782-L10784`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10782-L10784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10782-L10784) · [Before (L10740-L10741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10740-L10741)

```diff
-     var Mb = Um(1607),
-       Kb = Um(1669);
+     var Ay = Qm(1595),
+       Zy = Qm(2491),
+       ky = Qm(1670);
```

#### 1094. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10755` → after: `L10798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10798) · [Before (L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10755)

```diff
-         }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0
+         }, this.visibleSinceMs = null, this.worst = null, this.inGameAtLastWorstFrameWindow = !1, this.observer = null, this.blockingFromMs = 1 / 0, this.blockingMs = 0, this.spanEndMs = -1, this.sumsFromMs = 1 / 0, this.blockedMs = 0, this.scripts = new Zy.g
```

#### 1095. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10792` → after: `L10854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10854) · [Before (L10792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10792)

```diff
-           return xm < 5e3 ? Qb : {
+           return Xm < 5e3 ? oy : {
```

#### 1096. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10807` → after: `L10869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10869) · [Before (L10807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10807)

```diff
-         const mm = "inGame" === Wd.d.get("gameState");
+         const mm = "inGame" === Wa.e.get("gameState");
```

#### 1097. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10814` → after: `L10876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10876) · [Before (L10814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10814)

```diff
-             this.totals.count++, this.totals.durationMs += Um.duration, this.totals.scriptMs += (0, Kb.n)(Um), null === (Hm = this.worst) || void 0 === Hm || Hm.onEntry(Um), Um.startTime + Um.duration > this.blockingFromMs && (this.blockingMs += Um.blockingDuration)
+             this.totals.count++, this.totals.durationMs += Qm.duration, this.totals.scriptMs += (0, ky.p)(Qm), null === (xm = this.worst) || void 0 === xm || xm.onEntry(Qm), Qm.startTime + Qm.duration > this.blockingFromMs && (this.blockingMs += Qm.blockingDuration, this.addToSpa … [truncated]
```

#### 1098. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10835-L10836` → after: `L10897-L10898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10897-L10898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10897-L10898) · [Before (L10835-L10836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10835-L10836)

```diff
-             return cb.b.indexOf(mm[mm.length - 1]) % 4 === 0
-           }(mm) && !(0, jP.k)(), this.probedVisit && null === this.stopWorker) this.startWorker();
+             return Ty.c.indexOf(mm[mm.length - 1]) % 4 === 0
+           }(mm) && !(0, sY.h)(), this.probedVisit && null === this.stopWorker) this.startWorker();
```

#### 1099. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L10931` → after: `L10993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10993) · [Before (L10931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10931)

```diff
-         dm = Um.length >= 20 ? Um : mm;
+         am = Qm.length >= 20 ? Qm : mm;
```

#### 1100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11008` → after: `L11070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11070) · [Before (L11008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11008)

```diff
-     var ob = Um(1197);
+     var Ny = Qm(1189);
```

#### 1101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11032` → after: `L11094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11094) · [Before (L11032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11032)

```diff
-         this.gpuSource = mm, this.longAnimationFrameTracker.start(Hm), this.followVisit((0, ob.t)()), this.stopFollowingVisits = (0, ob.p)((mm => {
+         this.gpuSource = mm, this.longAnimationFrameTracker.start(xm), this.followVisit((0, Ny.s)()), this.stopFollowingVisits = (0, Ny.o)((mm => {
```

#### 1102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11087-L11088` → after: `L11149-L11150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11149-L11150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11149-L11150) · [Before (L11087-L11088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11087-L11088)

```diff
-             gpuPassMs: null !== (dm = null === Fm || void 0 === Fm ? void 0 : Fm.passMs) && void 0 !== dm ? dm : null,
-             gpuSubmitToDoneMs: null !== (xm = null === Fm || void 0 === Fm ? void 0 : Fm.submitToDoneMs) && void 0 !== xm ? xm : null
+             gpuPassMs: null !== (am = null === Km || void 0 === Km ? void 0 : Km.passMs) && void 0 !== am ? am : null,
+             gpuSubmitToDoneMs: null !== (Xm = null === Km || void 0 === Km ? void 0 : Km.submitToDoneMs) && void 0 !== Xm ? Xm : null
```

#### 1103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11108` → after: `L11170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11170) · [Before (L11108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11108)

```diff
-         } = this, Dm = null === Um ? null : Um + .5 * (null !== dm && void 0 !== dm ? dm : 0);
+         } = this, nm = null === Qm ? null : Qm + .5 * (null !== am && void 0 !== am ? am : 0);
```

#### 1104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11120` → after: `L11182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11182) · [Before (L11120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11120)

```diff
-       Pm.l.Oh("refreshRateChange", mm)
+       Ym.k.LK("refreshRateChange", mm)
```

#### 1105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11144` → after: `L11206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11206) · [Before (L11144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11144)

```diff
-         if (this.limiterTelemetry.onFrameStart(mm, -1 !== this.prevRenderTickBeginMs && Hm <= 400 ? Hm : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
+         if (this.limiterTelemetry.onFrameStart(mm, -1 !== this.prevRenderTickBeginMs && xm <= 400 ? xm : null, !0), -1 !== this.prevRenderTickBeginMs && !this.dropNextInterval) {
```

#### 1106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11160` → after: `L11222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11222) · [Before (L11160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11160)

```diff
-         this.isSampling() && this.limiterTelemetry.qN(mm)
+         this.isSampling() && this.limiterTelemetry.qP(mm)
```

#### 1107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11191` → after: `L11253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11253) · [Before (L11191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11191)

```diff
-           }(mm, Am ? 1e3 / xm : dm) >= .9 ? xm : Um
+           }(mm, Om ? 1e3 / Xm : am) >= .9 ? Xm : Qm
```

#### 1108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11201` → after: `L11263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11263) · [Before (L11201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11201)

```diff
-         null !== Um && this.refreshRateVoteCounts.set(Um, (null !== (Am = this.refreshRateVoteCounts.get(Um)) && void 0 !== Am ? Am : 0) + 1);
+         null !== Qm && this.refreshRateVoteCounts.set(Qm, (null !== (Om = this.refreshRateVoteCounts.get(Qm)) && void 0 !== Om ? Om : 0) + 1);
```

#### 1109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11249` → after: `L11311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11311) · [Before (L11249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11249)

```diff
-       let Hm = ab.d[0],
+       let xm = Fy.c[0],
```

#### 1110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11251` → after: `L11313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11313) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11313) · [Before (L11251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11251)

```diff
-       for (const dm of ab.d) {
+       for (const am of Fy.c) {
```

#### 1111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11257-L11258` → after: `L11319-L11320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11319-L11320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11319-L11320) · [Before (L11257-L11258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11257-L11258)

```diff
-     var rb = Um(6350),
-       gb = Um(6368);
+     var My = Qm(6434),
+       iy = Qm(6446);
```

#### 1112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11261-L11262` → after: `L11323-L11324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11323-L11324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11323-L11324) · [Before (L11261-L11262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11261-L11262)

```diff
-         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, sP.h)(SD.L, (mm => {
-           this.onReply((0, NP.i)(SD.L, mm), performance.now())
+         this.id = null, this.sentMs = null, this.roundTripMs = null, this.inFlight = [], this.answered = null, this.stopReplies = void 0, this.stopReplies = (0, tY.k)(En.B, (mm => {
+           this.onReply((0, PY.f)(En.B, mm), performance.now())
```

#### 1113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11276` → after: `L11338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11338) · [Before (L11276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11276)

```diff
-         if ("number" === typeof mm && mm > (null !== (Um = null === (dm = this.answered) || void 0 === dm ? void 0 : dm.id) && void 0 !== Um ? Um : 0)) {
+         if ("number" === typeof mm && mm > (null !== (Qm = null === (am = this.answered) || void 0 === am ? void 0 : am.id) && void 0 !== Qm ? Qm : 0)) {
```

#### 1114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11293` → after: `L11355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11355) · [Before (L11293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11293)

```diff
-         mm === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(Hm - this.sentMs), (0, kD.h)(this.roundTripMs, Hm), this.sentMs = null)
+         mm === this.id && null !== this.sentMs && (this.roundTripMs = Math.round(xm - this.sentMs), (0, yn.l)(this.roundTripMs, xm), this.sentMs = null)
```

#### 1115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11306` → after: `L11368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11368) · [Before (L11306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11306)

```diff
-     var Eb = Um(39929);
+     var jy = Qm(39639);
```

#### 1116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11316` → after: `L11378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11378) · [Before (L11316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11316)

```diff
-         return this.sampled = mm, this.timed = Hm, this.frameUs = Um, this.primed = !0, !(!Bm || xm > Eb.g || Am > Eb.g) && (dm && Dm <= Am * Eb.f && (this.windowTimed += Am, this.windowUs += Dm), dm && xm > 0)
+         return this.sampled = mm, this.timed = xm, this.frameUs = Qm, this.primed = !0, !(!gm || Xm > jy.h || Om > jy.h) && (am && nm <= Om * jy.f && (this.windowTimed += Om, this.windowUs += nm), am && Xm > 0)
```

#### 1117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11378-L11380` → after: `L11440-L11442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11440-L11442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11440-L11442) · [Before (L11378-L11380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11378-L11380)

```diff
-         const dm = mm.headerWord(hD.eb.Pacing),
-           xm = mm.headerWord(hD.eb.PacingLagUs),
-           Am = (dm >>> hD.Bb.LagsShift) - (this.word >>> hD.Bb.LagsShift) & hD.Bb.CountMask,
+         const am = mm.headerWord(vn.gb.Pacing),
+           Xm = mm.headerWord(vn.gb.PacingLagUs),
+           Om = (am >>> vn.Db.LagsShift) - (this.word >>> vn.Db.LagsShift) & vn.Db.CountMask,
```

#### 1118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11389` → after: `L11451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11451) · [Before (L11389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11389)

```diff
-         return 0 !== (this.word & hD.Bb.Defaulted)
+         return 0 !== (this.word & vn.Db.Defaulted)
```

#### 1119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11401` → after: `L11463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11463) · [Before (L11401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11401)

```diff
-     var wb = Um(54923);
+     var Hy = Qm(54658);
```

#### 1120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11413` → after: `L11475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11475) · [Before (L11413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11413)

```diff
-           Gh: 0,
+           RK: 0,
```

#### 1121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11418` → after: `L11480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11480) · [Before (L11418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11418)

```diff
-           Gh: 0,
+           RK: 0,
```

#### 1122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11430-L11431` → after: `L11492-L11493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11492-L11493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11492-L11493) · [Before (L11430-L11431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11430-L11431)

```diff
-           Bm = (0, wb.b)(Um.Gh, dm.Gh),
-           Pm = (0, wb.b)(Um.replaced, dm.replaced),
+           gm = (0, Hy.c)(Qm.RK, am.RK),
+           Ym = (0, Hy.c)(Qm.replaced, am.replaced),
```

#### 1123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11434-L11435` → after: `L11496-L11497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11496-L11497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11496-L11497) · [Before (L11434-L11435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11434-L11435)

```diff
-           busyness: Math.min(1, (0, wb.b)(Um.workerMs, dm.workerMs) / xm),
-           tasksPerMin: Dm((0, wb.b)(Um.results, dm.results)),
+           busyness: Math.min(1, (0, Hy.c)(Qm.workerMs, am.workerMs) / Xm),
+           tasksPerMin: nm((0, Hy.c)(Qm.results, am.results)),
```

#### 1124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11441` → after: `L11503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11503) · [Before (L11441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11441)

```diff
-     var ma = Um(44945);
+     var Qe = Qm(44573);
```

#### 1125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11444-L11445` → after: `L11506-L11508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11506-L11508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11506-L11508) · [Before (L11444-L11445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11444-L11445)

```diff
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1;
-         this.tracker = mm, this.stalled = Hm, this.lastBlockingLinkRead = Um, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new ma.d
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => -1,
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
+         this.tracker = mm, this.stalled = xm, this.lastBlockingLinkRead = Qm, this.firstDrawn = am, this.lastDrawnMs = -1, this.firstDrawnMs = -1, this.stallPending = !1, this.gap = new Qe.c
```

#### 1126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11472` → after: `L11543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11543) · [Before (L11472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11472)

```diff
-         this.lastDrawnMs = mm, Hm && this.firstDrawnMs < 0 && (this.firstDrawnMs = mm);
+         this.lastDrawnMs = mm, xm && this.firstDrawnMs < 0 && (this.firstDrawnMs = mm, this.firstDrawn(mm));
```

#### 1127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11474` → after: `L11545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11545) · [Before (L11474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11474)

```diff
-           Am = this.firstDrawnMs >= 0 && mm - this.firstDrawnMs <= 3e4,
+           Om = this.firstDrawnMs >= 0 && mm - this.firstDrawnMs <= Zy.b,
```

#### 1128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11477-L11478` → after: `L11552-L11557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11552-L11557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11552-L11557) · [Before (L11477-L11478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11477-L11478)

```diff
-         this.gap.restart(mm), this.stallPending || (null !== Bm ? (this.stallPending = !0, setTimeout((() => {
-           this.stallPending = !1, this.stalled(dm, Um.blockingSinceMark(), Dm, Bm)
+         this.gap.restart(mm), this.stallPending || (null !== ym ? (this.stallPending = !0, Qm.endSpan(mm), setTimeout((() => {
+           this.stallPending = !1;
+           const mm = Qm.blockersSinceMark(),
+             xm = null === mm ? Ym : (0, Zy.l)(am, mm, gm),
+             Xm = `${(0,Zy.s)(am)} ${Km} ${xm}${null===cm?"":` ${cm}`}`;
+           this.stalled(am, Qm.blockingSinceMark(), `${nm} ${Xm}`, ym, mm)
```

#### 1129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11485-L11489` → after: `L11564-L11568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11564-L11568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11564-L11568) · [Before (L11485-L11489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11485-L11489)

```diff
-     var Ua = Um(54927),
-       da = Um(906),
-       xa = Um(1974),
-       Aa = Um(45144),
-       Da = Um(44893);
+     var Xe = Qm(54662),
+       Oe = Qm(896),
+       ne = Qm(1977),
+       ge = Qm(44754),
+       Ye = Qm(44528);
```

#### 1130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11496` → after: `L11575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11575) · [Before (L11496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11496)

```diff
-         this.ms += mm, this.frames++, mm > da._ && this.long++, mm >= da.bb && this.stalls++
+         this.ms += mm, this.frames++, mm > Oe.gb && this.long++, mm >= Oe.ib && this.stalls++
```

#### 1131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11502` → after: `L11581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11581) · [Before (L11502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11502)

```diff
-         this.isLongEnough && Hm((0, da.yc)(mm, {
+         this.isLongEnough && xm((0, Oe.Bc)(mm, {
```

#### 1132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11627` → after: `L11706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11706) · [Before (L11627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11627)

```diff
-             dm ??= (0, xa.c)(), Um[Hm](mm.frameNowMs())
+             am ??= (0, ne.b)(), Qm[xm](mm.frameNowMs())
```

#### 1133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11629` → after: `L11708`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11708) · [Before (L11629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11629)

```diff
-           Dm = (0, Tm.o)((() => {
+           nm = (0, Im.m)((() => {
```

#### 1134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11632-L11634` → after: `L11711-L11713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11711-L11713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11711-L11713) · [Before (L11632-L11634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11632-L11634)

```diff
-           Bm = (0, sP.h)(hD.Nc.PlayerKilled, (mm => {
-             const Hm = (0, NP.m)(mm);
-             (0, NP.e)(Hm) && (0, Aa.b)(Hm.killerEId) && Am("killed")
+           gm = (0, tY.k)(vn.Wc.PlayerKilled, (mm => {
+             const xm = (0, PY.j)(mm);
+             (0, PY.b)(xm) && (0, ge.e)(xm.killerEId) && Om("killed")
```

#### 1135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11636-L11638` → after: `L11715-L11717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11715-L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11715-L11717) · [Before (L11636-L11638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11636-L11638)

```diff
-           Pm = (0, sP.h)(hD.Nc.CustomKillfeed, (mm => {
-             const Hm = (0, NP.m)(mm);
-             if ((0, NP.e)(Hm) && (0, NP.e)(Hm.victim) && (0, NP.e)(Hm.killer)) {
+           Ym = (0, tY.k)(vn.Wc.CustomKillfeed, (mm => {
+             const xm = (0, PY.j)(mm);
+             if ((0, PY.b)(xm) && (0, PY.b)(xm.victim) && (0, PY.b)(xm.killer)) {
```

#### 1136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11643` → after: `L11722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11722) · [Before (L11643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11643)

```diff
-               void 0 !== Um.eId && null !== Um.eId && (0, Aa.b)(mm.eId) && Am("killed")
+               void 0 !== Qm.eId && null !== Qm.eId && (0, ge.e)(mm.eId) && Om("killed")
```

#### 1137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11646` → after: `L11725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11725) · [Before (L11646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11646)

```diff
-           Lm = Da.c.events.localPlayerAliveSet.watch((Hm => {
+           cm = Ye.d.events.localPlayerAliveSet.watch((xm => {
```

#### 1138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11651` → after: `L11730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11730) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11730) · [Before (L11651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11651)

```diff
-               null !== xm && (0, fB.X)({
+               null !== Xm && (0, Lg.W)({
```

#### 1139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11664` → after: `L11743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11743) · [Before (L11664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11664)

```diff
-             Um.drawn(Am, mm.inGame() && !(0, Tm.d)()), Um.hasFight && null !== dm && null === xm && Hm.begun < 8 && (xm = dm, Hm.begun++, (0, fB.X)({
+             Qm.drawn(Om, mm.inGame() && !(0, Im.e)()), Qm.hasFight && null !== am && null === Xm && xm.begun < 8 && (Xm = am, xm.begun++, (0, Lg.W)({
```

#### 1140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11667` → after: `L11746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11746) · [Before (L11667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11667)

```diff
-               value: da.Y,
+               value: Oe.eb,
```

#### 1141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11721` → after: `L11800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11800) · [Before (L11721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11721)

```diff
-             Um = (0, Bx.e)((Hm => {
+             Qm = (0, OX.d)((xm => {
```

#### 1142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11734-L11738` → after: `L11813-L11822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11813-L11822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11813-L11822) · [Before (L11734-L11738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11734-L11738)

```diff
-     var la = Um(36),
-       Ia = Um(2297),
-       Na = Um(43124),
-       sa = Um(1336),
-       pa = Um(44914);
+     var ue = Qm(43),
+       Pe = Qm(2282),
+       te = Qm(13611),
+       Je = Qm(42728);
+ 
+     function Ae(mm, xm, Qm, am) {
+       return Qm > mm.worstMs && (mm.worstMs = Qm, mm.worstVerdict = am), xm - mm.firstFrameMs > 500
+     }
+     var Ze = Qm(1361),
+       ke = Qm(44548);
```

#### 1143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11741` → after: `L11825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11825) · [Before (L11741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11741)

```diff
-       let Hm = (0, pa.D)(),
+       let xm = (0, ke.B)(),
```

#### 1144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11743-L11744` → after: `L11827-L11828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11827-L11828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11827-L11828) · [Before (L11743-L11744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11743-L11744)

```diff
-       const dm = (0, pa.K)(((dm, xm) => {
-         Hm = dm, Hm ? mm.opened("open_lock") : ((0, pa.h)() && document.hasFocus() && mm.pressed(xm), null !== Um && (mm.opened(Um), Um = null))
+       const am = (0, ke.L)(((am, Xm) => {
+         xm = am, xm ? mm.opened("open_lock") : ((0, ke.l)() && document.hasFocus() && mm.pressed(Xm), null !== Qm && (mm.opened(Qm), Qm = null))
```

#### 1145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11746-L11747` → after: `L11830-L11831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11830-L11831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11830-L11831) · [Before (L11746-L11747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11746-L11747)

```diff
-       let xm = Wd.d.get("menuStack");
-       const Am = Pm.l.subscribe("appManagerUpdated|menuStack", (dm => {
+       let Xm = Wa.e.get("menuStack");
+       const Om = Ym.k.subscribe("appManagerUpdated|menuStack", (am => {
```

#### 1146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11749-L11750` → after: `L11833-L11834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11833-L11834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11833-L11834) · [Before (L11749-L11750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11749-L11750)

```diff
-           const Um = (0, sa.T)(Hm);
-           return null === Um || mm.includes(Um) ? null : "dialog" === Um.kind ? "open_dialog" : "page" === Um.kind && Um.page === tU.q.SHOP ? "open_shop" : "open_menu"
+           const Qm = (0, Ze.M)(xm);
+           return null === Qm || mm.includes(Qm) ? null : "dialog" === Qm.kind ? "open_dialog" : "page" === Qm.kind && Qm.page === rQ.r.SHOP ? "open_shop" : "open_menu"
```

#### 1147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11752` → after: `L11836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11836) · [Before (L11752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11752)

```diff
-         xm = dm, null !== Am && (!Hm || (0, pa.D)() ? mm.opened(Am) : Um = Am)
+         Xm = am, null !== Om && (!xm || (0, ke.B)() ? mm.opened(Om) : Qm = Om)
```

#### 1148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11755` → after: `L11839-L11891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11839-L11891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11839-L11891) · [Before (L11755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11755)

```diff
-         dm(), Pm.l.unsubscribe(Am)
+         am(), Ym.k.unsubscribe(Om)
+       }
+     }
+     class Se {
+       constructor(mm) {
+         this.deps = mm, this.controls = [], this.lastOpenMs = -1 / 0
+       }
+       opened(mm) {
+         this.lastOpenMs = mm
+       }
+       add(mm, xm, Qm, am) {
+         (function(mm) {
+           return Oe.Xb.includes(mm)
+         })(mm) && this.controls.push(this.picked(`${mm}:${xm}`, Qm, 1, am))
+       }
+       drawn(mm, xm, Qm) {
+ ... (37 more added lines; see GitHub link above)
```

#### 1149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11758-L11759` → after: `L11894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11894) · [Before (L11758-L11759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11758-L11759)

```diff
-     var Ka = Um(13708),
-       Qa = Um(1203);
+     var Te = Qm(1203);
```

#### 1150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11763` → after: `L11898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11898) · [Before (L11763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11763)

```diff
-       Xa = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((mm => la.i[mm]))),
+       Ge = new Set(["forward", "backward", "left", "right", "sprint", "jump", "crouch"].flatMap((mm => ue.k[mm]))),
```

#### 1151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11768-L11769` → after: `L11903-L11904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11903-L11904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11903-L11904) · [Before (L11768-L11769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11768-L11769)

```diff
-         this.deps = mm, this.page = Hm, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = mm => {
-           if ((0, Ia.r)(mm)) return;
+         this.deps = mm, this.page = xm, this.press = null, this.open = null, this.ending = null, this.emoteWheelAndZoom = null, this.controls = void 0, this.lastDrawnMs = -1 / 0, this.drewLast = !1, this.unlisten = null, this.onPointer = mm => {
+           if ((0, Pe.u)(mm)) return;
```

#### 1152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11786` → after: `L11921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11921) · [Before (L11786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11786)

```diff
-         }
+         }, this.controls = new Se(mm)
```

#### 1153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11826-L11827` → after: `L11961-L11962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11961-L11962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11961-L11962) · [Before (L11826-L11827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11826-L11827)

```diff
-           Am = (0, Na.j)((() => {
-             (0, Na.e)() && this.opened("open_chat", performance.now())
+           Om = (0, Je.i)((() => {
+             (0, Je.c)() && this.opened("open_chat", performance.now())
```

#### 1154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11840` → after: `L11975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11975) · [Before (L11840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11840)

```diff
-             Bm = (0, Qa.d)("pointermove", (mm => {
+             gm = (0, Te.e)("pointermove", (mm => {
```

#### 1155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11853` → after: `L11988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11988) · [Before (L11853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11853)

```diff
-           const Lm = Pm.l.subscribe("cameraZoomSet", (Um => {
+           const cm = Ym.k.subscribe("cameraZoomSet", (Qm => {
```

#### 1156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11858` → after: `L11993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR11993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L11993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11993) · [Before (L11858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11858)

```diff
-           return (0, Ka.G)((Hm => {
+           return (0, te.I)((xm => {
```

#### 1157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11873` → after: `L12008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12008) · [Before (L11873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11873)

```diff
-               }), Pm.l.unsubscribe(Lm), (0, Ka.G)(null)
+               }), Ym.k.unsubscribe(cm), (0, te.I)(null)
```

#### 1158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11891` → after: `L12026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12026) · [Before (L11891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11891)

```diff
-         null === (mm = this.unlisten) || void 0 === mm || mm.call(this), this.unlisten = null, this.hidden()
+         null === (mm = this.unlisten) || void 0 === mm || mm.call(this), this.unlisten = null, this.hidden(), this.controls.stop()
```

#### 1159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11895` → after: `L12030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12030) · [Before (L11895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11895)

```diff
-         this.lastDrawnMs = mm, this.drewLast = !0;
+         this.lastDrawnMs = mm, this.drewLast = !0, this.controls.drawn(mm, Qm, xm);
```

#### 1160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11900` → after: `L12035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12035) · [Before (L11900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11900)

```diff
-         if (null !== xm && (this.ending = null, Um <= Ba && this.deps.inGame() && (this.addFrame(xm, Um, Hm), this.reportWorst(xm))), null !== dm) {
+         if (null !== Xm && (this.ending = null, Qm <= ve && this.deps.inGame() && (Ae(Xm, mm, Qm, xm), this.reportWorst(Xm))), null !== am) {
```

#### 1161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11904` → after: `L12039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12039) · [Before (L11904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11904)

```diff
-           this.addFrame(dm, Um, Hm), mm - dm.firstFrameMs > 500 && (this.reportWorst(dm), this.open = null)
+           Ae(am, mm, Qm, xm) && (this.reportWorst(am), this.open = null, this.controls.add(am.moment, am.turn, am.inDrawnFrame, mm))
```

#### 1162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11914` → after: `L12046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12046) · [Before (L11914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11914)

```diff
-           value: `${mm.value}:${mm.worstVerdict}`
+           value: `${mm.moment}:${mm.turn}:${mm.worstVerdict}`
```

#### 1163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11931` → after: `L12063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12063) · [Before (L11931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11931)

```diff
-           value: Hm.value
+           value: `${xm.moment}:${xm.turn}`
```

#### 1164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11939` → after: `L12071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12071) · [Before (L11939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11939)

```diff
-         if (!this.deps.inGame()) return;
+         if (this.controls.opened(xm), !this.deps.inGame()) return;
```

#### 1165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11948` → after: `L12080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12080) · [Before (L11948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11948)

```diff
-         if (!this.deps.inGame()) return;
+         if (this.controls.opened(Qm), !this.deps.inGame()) return;
```

#### 1166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11951` → after: `L12083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12083) · [Before (L11951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11951)

```diff
-         } = this, Dm = Math.max(null !== (dm = null === (xm = this.press) || void 0 === xm ? void 0 : xm.atMs) && void 0 !== dm ? dm : -1 / 0, Hm);
+         } = this, nm = Math.max(null !== (am = null === (Xm = this.press) || void 0 === Xm ? void 0 : Xm.atMs) && void 0 !== am ? am : -1 / 0, xm);
```

#### 1167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11957` → after: `L12089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12089) · [Before (L11957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11957)

```diff
-         if (!this.deps.inGame()) return;
+         if (this.controls.opened(xm), !this.deps.inGame()) return;
```

#### 1168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11967` → after: `L12099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12099) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12099) · [Before (L11967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11967)

```diff
-         const Um = null !== (Hm = this.page.get(mm)) && void 0 !== Hm ? Hm : {
+         const Qm = null !== (xm = this.page.get(mm)) && void 0 !== xm ? xm : {
```

#### 1169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11986` → after: `L12118-L12119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12118-L12119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12118-L12119) · [Before (L11986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11986)

```diff
-           value: `${mm}:${xm}`,
+           turn: Xm,
+           inDrawnFrame: Om,
```

#### 1170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L11995-L11998` → after: `L12128-L12131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12128-L12131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12128-L12131) · [Before (L11995-L11998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L11995-L11998)

```diff
-     var Za = Um(2179),
-       Ca = Um(977),
-       na = Um(8564),
-       oa = Um(45162);
+     var Ue = Qm(2162),
+       Ne = Qm(989),
+       we = Qm(8522),
+       Ie = Qm(44760);
```

#### 1171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12013` → after: `L12146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12146) · [Before (L12013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12013)

```diff
-           xm = dm ? oa.g : this.deps.hideCauses.causeAt(this.hiddenAtMs);
+           Xm = am ? Ie.f : this.deps.hideCauses.causeAt(this.hiddenAtMs);
```

#### 1172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12050` → after: `L12183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12183) · [Before (L12050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12050)

```diff
-         null !== Um && ("skipped" === Hm ? Um.frameSkipped = !0 : (0, na.e)(Hm) && Um.coreRenderUs < 0 && (Um.coreRenderUs = mm.headerWord(hD.eb.RenderUs)))
+         null !== Qm && ("skipped" === xm ? Qm.frameSkipped = !0 : (0, we.e)(xm) && Qm.coreRenderUs < 0 && (Qm.coreRenderUs = mm.headerWord(vn.gb.RenderUs)))
```

#### 1173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12107-L12113` → after: `L12240-L12245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12240-L12245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12240-L12245) · [Before (L12107-L12113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12107-L12113)

```diff
-     var Ta = Um(39933),
-       ea = Um(44935);
-     var Sa = Um(6612),
-       ra = Um(4680),
-       ga = Um(831),
-       ya = Um(903),
-       Ea = Um(934),
+     var le = Qm(39642),
+       Me = Qm(44563);
+     var ie = Qm(6675),
+       We = Qm(4765),
+       je = Qm(811),
+       qe = Qm(892),
```

#### 1174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12115-L12117` → after: `L12247-L12253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12247-L12253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12247-L12253) · [Before (L12115-L12117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12115-L12117)

```diff
-       Wa = Um(7469),
-       Oa = Um(7445),
-       fa = Um(801),
+       Le = Qm(941),
+       Ce = Qm(7520),
+       Re = Qm(7492),
+       He = Qm(765),
+       mF = Qm(6529),
+       xF = Qm(7954),
+       QF = Qm(42585),
```

#### 1175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12119-L12124` → after: `L12255-L12257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12255-L12257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12255-L12257) · [Before (L12119-L12124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12119-L12124)

```diff
-       wa = Um(7944),
-       Ya = Um(43023),
-       ia = Um(6359),
-       mk = Um(42829),
-       Hk = Um(42764),
-       Uk = Um(39925);
+       XF = Qm(42395),
+       OF = Qm(42346),
+       nF = Qm(39637);
```

#### 1176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12155` → after: `L12288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12288) · [Before (L12155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12155)

```diff
-         this.update = mm, this.data = {}, this.fields = (Ak ??= (0, ra.d)(), Ak), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, Wa.d)({
+         this.update = mm, this.data = {}, this.fields = (vF ??= (0, We.f)(), vF), this.next = 0, this.deviceLabels = void 0, this.deviceLabels = (0, Ce.b)({
```

#### 1177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12158` → after: `L12291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12291) · [Before (L12158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12158)

```diff
-           autoMsaaOff: (0, Uk.c)()
+           autoMsaaOff: (0, nF.e)()
```

#### 1178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12190-L12192` → after: `L12323-L12325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12323-L12325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12323-L12325) · [Before (L12190-L12192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12190-L12192)

```diff
-       if ((0, ga.Fb)(mm)) pm = (0, rb.c)(mm);
-       else if ((0, rb.f)(mm)) pm = Rm[mm];
-       else if ((0, Wa.e)(mm)) pm = Um[mm];
+       if ((0, je.Kb)(mm)) Jm = (0, My.d)(mm);
+       else if ((0, My.k)(mm)) Jm = Vm[mm];
+       else if ((0, Ce.c)(mm)) Jm = Qm[mm];
```

#### 1179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12197` → after: `L12330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12330) · [Before (L12197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12197)

```diff
-         case "CL":
+         case "CY":
```

#### 1180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12200-L12201` → after: `L12333-L12334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12333-L12334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12333-L12334) · [Before (L12200-L12201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12200-L12201)

```diff
-         case "uL":
-           pm = (0, Yh.H)((0, ea.f)().n);
+         case "Qv":
+           Jm = (0, HK.w)((0, Me.c)().n);
```

#### 1181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12203` → after: `L12336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12336) · [Before (L12203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12203)

```diff
-         case "TL":
+         case "av":
```

#### 1182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12206` → after: `L12339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12339) · [Before (L12206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12206)

```diff
-         case "eL":
+         case "Xv":
```

#### 1183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12209` → after: `L12342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12342) · [Before (L12209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12209)

```diff
-         case "rL":
+         case "Ov":
```

#### 1184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12212` → after: `L12345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12345) · [Before (L12212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12212)

```diff
-         case "gL":
+         case "nv":
```

#### 1185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12215` → after: `L12348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12348) · [Before (L12215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12215)

```diff
-         case "yL":
+         case "gv":
```

#### 1186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12218` → after: `L12351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12351) · [Before (L12218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12218)

```diff
-         case "EL":
+         case "Yv":
```

#### 1187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12221` → after: `L12354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12354) · [Before (L12221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12221)

```diff
-         case "VL":
+         case "vv":
```

#### 1188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12224` → after: `L12357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12357) · [Before (L12224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12224)

```diff
-         case "WL":
+         case "cv":
```

#### 1189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12227` → after: `L12360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12360) · [Before (L12227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12227)

```diff
-         case "OL":
+         case "Kv":
```

#### 1190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12230` → after: `L12363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12363) · [Before (L12230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12230)

```diff
-         case "fL":
+         case "yv":
```

#### 1191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12233` → after: `L12366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12366) · [Before (L12233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12233)

```diff
-         case "GL":
+         case "ev":
```

#### 1192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12236` → after: `L12369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12369) · [Before (L12236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12236)

```diff
-         case "xF":
+         case "Jv":
```

#### 1193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12239` → after: `L12372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12372) · [Before (L12239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12239)

```diff
-         case "AF":
+         case "Av":
```

#### 1194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12242` → after: `L12375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12375) · [Before (L12242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12242)

```diff
-         case "wL":
+         case "Fv":
```

#### 1195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12245` → after: `L12378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12378) · [Before (L12245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12245)

```diff
-         case "YL":
+         case "bv":
```

#### 1196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12248` → after: `L12381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12381) · [Before (L12248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12248)

```diff
-         case "iL":
+         case "Vv":
```

#### 1197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12251` → after: `L12384`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12384) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12384) · [Before (L12251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12251)

```diff
-         case "mF":
+         case "Dv":
```

#### 1198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12254` → after: `L12387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12387) · [Before (L12254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12254)

```diff
-         case "HF":
+         case "uv":
```

#### 1199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12257` → after: `L12390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12390) · [Before (L12257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12257)

```diff
-         case "UF":
+         case "Pv":
```

#### 1200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12260` → after: `L12393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12393) · [Before (L12260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12260)

```diff
-         case "dF":
+         case "tv":
```

#### 1201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12263` → after: `L12396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12396) · [Before (L12263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12263)

```diff
-         case "DF":
+         case "Zv":
```

#### 1202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12266` → after: `L12399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12399) · [Before (L12266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12266)

```diff
-         case "BF":
+         case "kv":
```

#### 1203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12269` → after: `L12402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12402) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12402) · [Before (L12269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12269)

```diff
-         case "PF":
+         case "ov":
```

#### 1204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12272` → after: `L12405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12405) · [Before (L12272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12272)

```diff
-         case "LF":
+         case "Sv":
```

#### 1205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12275` → after: `L12408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12408) · [Before (L12275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12275)

```diff
-         case "FF":
+         case "Tv":
```

#### 1206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12278-L12279` → after: `L12411-L12412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12411-L12412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12411-L12412) · [Before (L12278-L12279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12278-L12279)

```diff
-         case "KF":
-           pm = (0, ab.k)(am);
+         case "Bv":
+           Jm = (0, Fy.g)(Fm);
```

#### 1207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12281` → after: `L12414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12414) · [Before (L12281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12281)

```diff
-         case "JL":
+         case "xv":
```

#### 1208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12284-L12296` → after: `L12417-L12429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12417-L12429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12417-L12429) · [Before (L12284-L12296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12284-L12296)

```diff
-         case "hF":
-         case "bF":
-         case "aF":
-         case "kF":
-         case "RF":
-         case "lF":
-         case "IF":
-         case "NF":
-         case "sF":
-         case "pF":
-         case "MF":
-         case "XF":
-         case "tF":
+         case "rv":
+         case "dv":
+         case "sv":
+         case "Gv":
+         case "fv":
+         case "hv":
+         case "Uv":
+         case "Nv":
+         case "wv":
+         case "Iv":
+         case "Ev":
+         case "Wv":
+         case "jv":
```

#### 1209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12299` → after: `L12432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12432) · [Before (L12299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12299)

```diff
-         case "QF":
+         case "pv":
```

#### 1210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12302` → after: `L12435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12435) · [Before (L12302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12302)

```diff
-         case "qF":
+         case "lv":
```

#### 1211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12305` → after: `L12438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12438) · [Before (L12305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12305)

```diff
-         case "cF":
+         case "Mv":
```

#### 1212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12308` → after: `L12441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12441) · [Before (L12308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12308)

```diff
-         case "vF":
+         case "iv":
```

#### 1213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12311` → after: `L12444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12444) · [Before (L12311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12311)

```diff
-         case "jF":
+         case "qv":
```

#### 1214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12314` → after: `L12447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12447) · [Before (L12314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12314)

```diff
-         case "GF":
+         case "bc":
```

#### 1215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12317` → after: `L12450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12450) · [Before (L12317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12317)

```diff
-         case "wF":
+         case "Vc":
```

#### 1216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12320` → after: `L12453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12453) · [Before (L12320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12320)

```diff
-         case "YF":
+         case "Dc":
```

#### 1217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12323` → after: `L12456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12456) · [Before (L12323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12323)

```diff
-         case "iF":
+         case "uc":
```

#### 1218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12326` → after: `L12459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12459) · [Before (L12326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12326)

```diff
-         case "mh":
+         case "Pc":
```

#### 1219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12329` → after: `L12462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12462) · [Before (L12329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12329)

```diff
-         case "Hh":
+         case "tc":
```

#### 1220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12332-L12333` → after: `L12465-L12466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12465-L12466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12465-L12466) · [Before (L12332-L12333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12332-L12333)

```diff
-         case "Uh":
-           pm = null !== (dm = Wd.d.get("gameEntrySource")) && void 0 !== dm ? dm : ya.f;
+         case "Jc":
+           Jm = null !== (am = Wa.e.get("gameEntrySource")) && void 0 !== am ? am : qe.g;
```

#### 1221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12335-L12336` → after: `L12468-L12469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12468-L12469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12468-L12469) · [Before (L12335-L12336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12335-L12336)

```diff
-         case "dh":
-           pm = null !== (xm = Lm.frameLimiter) && void 0 !== xm ? xm : ya.f;
+         case "Ac":
+           Jm = null !== (Xm = cm.frameLimiter) && void 0 !== Xm ? Xm : qe.g;
```

#### 1222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12338-L12339` → after: `L12471-L12472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12471-L12472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12471-L12472) · [Before (L12338-L12339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12338-L12339)

```diff
-         case "xh":
-           pm = (0, Ea.j)();
+         case "Zc":
+           Jm = (0, ze.k)();
```

#### 1223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12341-L12342` → after: `L12474-L12475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12474-L12475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12474-L12475) · [Before (L12341-L12342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12341-L12342)

```diff
-         case "Ah":
-           pm = null !== (Am = (0, Va.g)()) && void 0 !== Am ? Am : ya.f;
+         case "kc":
+           Jm = null !== (Om = (0, Le.f)()) && void 0 !== Om ? Om : qe.g;
```

#### 1224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12344-L12345` → after: `L12477-L12478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12477-L12478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12477-L12478) · [Before (L12344-L12345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12344-L12345)

```diff
-         case "Dh":
-           pm = (0, Ea.c)(sm.width, sm.height);
+         case "oc":
+           Jm = (0, ze.e)(tm.width, tm.height);
```

#### 1225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12347-L12348` → after: `L12480-L12481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12480-L12481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12480-L12481) · [Before (L12347-L12348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12347-L12348)

```diff
-         case "Bh":
-           pm = (0, ra.e)(-(new Date).getTimezoneOffset());
+         case "Sc":
+           Jm = (0, We.j)(-(new Date).getTimezoneOffset());
```

#### 1226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12350-L12351` → after: `L12483-L12484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12483-L12484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12483-L12484) · [Before (L12350-L12351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12350-L12351)

```diff
-         case "Rh":
-           pm = null !== (Dm = Pm.fallbackReason) && void 0 !== Dm ? Dm : ya.f;
+         case "Uc":
+           Jm = null !== (nm = Ym.fallbackReason) && void 0 !== nm ? nm : qe.g;
```

#### 1227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12353` → after: `L12486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12486) · [Before (L12353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12353)

```diff
-         case "sh":
+         case "Ic":
```

#### 1228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12356` → after: `L12489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12489) · [Before (L12356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12356)

```diff
-         case "ph":
+         case "Ec":
```

#### 1229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12359-L12360` → after: `L12492-L12493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12492-L12493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12492-L12493) · [Before (L12359-L12360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12359-L12360)

```diff
-         case "Lh":
-           pm = (0, Ga.c)();
+         case "rc":
+           Jm = (0, mF.e)();
```

#### 1230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12362` → after: `L12495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12495) · [Before (L12362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12362)

```diff
-         case "Fh":
+         case "dc":
```

#### 1231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12365` → after: `L12498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12498) · [Before (L12365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12365)

```diff
-         case "hh":
+         case "sc":
```

#### 1232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12368` → after: `L12501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12501) · [Before (L12368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12368)

```diff
-         case "bh":
+         case "Gc":
```

#### 1233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12371` → after: `L12504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12504) · [Before (L12371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12371)

```diff
-         case "ah":
+         case "fc":
```

#### 1234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12374` → after: `L12507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12507) · [Before (L12374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12374)

```diff
-         case "kh": {
+         case "hc": {
```

#### 1235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12379` → after: `L12512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12512) · [Before (L12379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12379)

```diff
-         case "Mh":
+         case "Bc":
```

#### 1236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12382-L12383` → after: `L12515-L12516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12515-L12516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12515-L12516) · [Before (L12382-L12383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12382-L12383)

```diff
-         case "Kh":
-           pm = (0, Hk.l)(Pm.shaderPackReach());
+         case "lc":
+           Jm = (0, OF.m)(Ym.shaderPackReach());
```

#### 1237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12385-L12386` → after: `L12518-L12519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12518-L12519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12518-L12519) · [Before (L12385-L12386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12385-L12386)

```diff
-         case "Qh":
-           pm = (0, ia.c)();
+         case "Mc":
+           Jm = (0, aF.b)();
```

#### 1238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12388-L12389` → after: `L12521-L12522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12521-L12522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12521-L12522) · [Before (L12388-L12389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12388-L12389)

```diff
-         case "qh":
-           pm = Ca.C;
+         case "Wc":
+           Jm = Ne.B;
```

#### 1239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12391-L12392` → after: `L12524-L12525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12524-L12525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12524-L12525) · [Before (L12391-L12392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12391-L12392)

```diff
-         case "Jh":
-           pm = (0, rb.g)();
+         case "Hc":
+           Jm = (0, My.o)();
```

#### 1240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12394-L12395` → after: `L12527-L12528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12527-L12528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12527-L12528) · [Before (L12394-L12395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12394-L12395)

```diff
-         case "uh":
-           pm = Oa.d;
+         case "mK":
+           Jm = Re.c;
```

#### 1241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12397` → after: `L12530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12530) · [Before (L12397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12397)

```diff
-         case "Th":
+         case "xK":
```

#### 1242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12400` → after: `L12533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12533) · [Before (L12400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12400)

```diff
-         case "eh":
+         case "QK":
```

#### 1243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12403-L12405` → after: `L12536-L12538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12536-L12538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12536-L12538) · [Before (L12403-L12405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12403-L12405)

```diff
-         case "Ph": {
-           const mm = Pm.mG();
-           pm = null === mm ? ya.f : String(mm);
+         case "Tc": {
+           const mm = Ym.pM();
+           Jm = null === mm ? qe.g : String(mm);
```

#### 1244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12408-L12410` → after: `L12541-L12543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12541-L12543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12541-L12543) · [Before (L12408-L12410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12408-L12410)

```diff
-         case "Ih":
-         case "Nh":
-           pm = ya.f;
+         case "Nc":
+         case "wc":
+           Jm = qe.g;
```

#### 1245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12425-L12427` → after: `L12558-L12562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12558-L12562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12558-L12562) · [Before (L12425-L12427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12425-L12427)

```diff
-         this.shell = mm, this.tracker = new eb, this.gpu = new Vb, this.pacing = new Gb, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new Ra, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, th … [truncated]
-           this.shell.mainStalled(mm, Hm, Um, dm)
-         }), (mm => this.shell.xG(mm))), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
+         this.shell = mm, this.tracker = new py, this.gpu = new qy, this.pacing = new Ry, this.worldgen = void 0, this.flushTimer = void 0, this.sending = new De, this.firstFlushPoll = null, this.inGameAtLastFlush = !1, this.ranSinceFlush = !1, this.hasFlushedSinceConnect = !1, th … [truncated]
+           this.shell.mainStalled(mm, xm, Qm, am, Xm)
+         }), (mm => this.shell.xW(mm)), (mm => {
+           this.shell.firstDrawn(mm)
+         })), this.showFrames = void 0, this.opens = void 0, this.fights = void 0, this.pollFirstFlush = () => {
```

#### 1246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12444` → after: `L12579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12579) · [Before (L12444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12444)

```diff
-           const dm = new oa.d,
+           const am = new Ie.c,
```

#### 1247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12448` → after: `L12583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12583) · [Before (L12448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12448)

```diff
-               menuOpen: Za.o,
+               menuOpen: Ue.s,
```

#### 1248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12450` → after: `L12585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12585) · [Before (L12450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12450)

```diff
-               renderLosses: () => Um + Ca.G.inPage(),
+               renderLosses: () => Qm + Ne.E.inPage(),
```

#### 1249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12474` → after: `L12611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12611) · [Before (L12474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12474)

```diff
-             report: fB.X
+             report: Lg.W
```

#### 1250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12479` → after: `L12616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12616) · [Before (L12479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12479)

```diff
-         }(mm, this.tracker.limiterTelemetry), this.fights = ka(mm), this.worldgen = new ib(mm.readWorldgenCounts), (0, Ta.g)(mm.backend, mm.canvas, mm.adapterVendor), this.tracker.start((() => !mm.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.on … [truncated]
+         }(mm, this.tracker.limiterTelemetry), this.fights = Ve(mm), this.worldgen = new xe(mm.readWorldgenCounts), (0, le.j)(mm.backend, mm.canvas, mm.adapterVendor), this.tracker.start((() => !mm.inGame()), this.gpu, "wasm"), document.addEventListener("visibilitychange", this.on … [truncated]
```

#### 1251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12485-L12486` → after: `L12622-L12623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12622-L12623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12622-L12623) · [Before (L12485-L12486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12485-L12486)

```diff
-           } = (0, ea.f)();
-           return `${mm.backend}, quality steps aim at up to ${Sa.d.target.maxFps} fps, pixel n ${Hm}, msaa ${Um}`
+           } = (0, Me.c)();
+           return `${mm.backend}, quality steps aim at up to ${ie.b.target.maxFps} fps, pixel n ${xm}, msaa ${Qm}`
```

#### 1252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12489` → after: `L12626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12626) · [Before (L12489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12489)

```diff
-         }, (0, Qx.q)("frame") && Um.e(44).then((() => Um(66097))).then((mm => {
+         }, (0, JX.o)("frame") && Qm.e(44).then((() => Qm(65813))).then((mm => {
```

#### 1253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12508` → after: `L12645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12645) · [Before (L12508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12508)

```diff
-         this.ping.onFrame(mm.headerWord(hD.eb.PingSent), Hm), this.sendsStartMs = Hm, this.sendsEndMs = Um
+         this.ping.onFrame(mm.headerWord(vn.gb.PingSent), xm), this.sendsStartMs = xm, this.sendsEndMs = Qm
```

#### 1254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12512` → after: `L12649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12649) · [Before (L12512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12512)

```diff
-         this.ping.onFrame(mm.headerWord(hD.eb.PingSent), Um);
+         this.ping.onFrame(mm.headerWord(vn.gb.PingSent), Qm);
```

#### 1255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12515` → after: `L12652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12652) · [Before (L12515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12515)

```diff
-         const Pm = mm.headerWord(hD.eb.TickUs) / 1e3 + (0, KD.O)();
+         const Ym = mm.headerWord(vn.gb.TickUs) / 1e3 + (0, tn.C)();
```

#### 1256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12517` → after: `L12654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12654) · [Before (L12517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12517)

```diff
-         (Bm.qN(Pm), this.showFrames.frameRan(mm, dm), null !== this.game) && (null === (Lm = this.frameDebug) || void 0 === Lm || Lm.inGame());
+         (gm.qP(Ym), this.showFrames.frameRan(mm, am), null !== this.game) && (null === (cm = this.frameDebug) || void 0 === cm || cm.inGame());
```

#### 1257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12527` → after: `L12664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12664) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12664) · [Before (L12527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12527)

```diff
-           return
+           return void this.frameTook(mm, Qm - xm, Ym)
```

#### 1258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12529-L12530` → after: `L12666-L12673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12666-L12673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12666-L12673) · [Before (L12529-L12530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12529-L12530)

```diff
-         this.followGame(), null === (xm = this.frameDebug) || void 0 === xm || xm.wasmFrame(mm, Hm, Um, dm, Bm.isSampling(), Pm), this.mainStall.drawn(Hm), Bm.onFrameStart(Hm), null === (Am = this.opens) || void 0 === Am || Am.drawn(Hm, Bm.limiterTelemetry.missedFrames.verdict),  … [truncated]
-         this.gpu.onFrame(mm.headerWord(hD.eb.GpuSampled), mm.headerWord(hD.eb.GpuTimed), mm.headerWord(hD.eb.GpuFrameUs), Bm.isSampling()) && Bm.onGpuSampleStarted(), Bm.onFrameCpu(hm + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(Hm)
+         this.followGame(), null === (Xm = this.frameDebug) || void 0 === Xm || Xm.wasmFrame(mm, xm, Qm, am, gm.isSampling(), Ym), this.mainStall.drawn(xm), this.frameTook(mm, Qm - xm, Ym), gm.onFrameStart(xm), null === (Om = this.opens) || void 0 === Om || Om.drawn(xm, gm.limiter … [truncated]
+         this.gpu.onFrame(mm.headerWord(vn.gb.GpuSampled), mm.headerWord(vn.gb.GpuTimed), mm.headerWord(vn.gb.GpuFrameUs), gm.isSampling()) && gm.onGpuSampleStarted(), gm.onFrameCpu(ym + this.pacedCpuMs), this.pacedCpuMs = 0, this.countFpsFrame(xm)
+       }
+       frameTook(mm, xm, Qm) {
+         this.mainStall.frameTook(xm, mm.headerWord(vn.gb.NetDrainUs) / 1e3, Qm, mm.headerWord(vn.gb.RenderPrepUs) / 1e3, mm.headerWord(vn.gb.RenderDrawUs) / 1e3)
+       }
+       peeked(mm, xm) {
+         this.mainStall.peeked(xm - mm)
```

#### 1259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12580` → after: `L12723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12723) · [Before (L12580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12580)

```diff
-             this.firstSpanFps ??= Um, this.initialFps = this.firstSpanFps, this.fpsOverTime = Um, (0, kD.g)({
+             this.firstSpanFps ??= Qm, this.initialFps = this.firstSpanFps, this.fpsOverTime = Qm, (0, yn.i)({
```

#### 1260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12601` → after: `L12744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12744) · [Before (L12601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12601)

```diff
-           Pm = Bm ? Am : function(mm) {
+           Ym = gm ? Om : function(mm) {
```

#### 1261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12623` → after: `L12766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12766) · [Before (L12623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12623)

```diff
-           sm = (0, rb.p)((0, rb.o)(Im), this.unsentPage),
+           tm = (0, My.A)((0, My.y)(um), this.unsentPage),
```

#### 1262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12647-L12650` → after: `L12790-L12793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12790-L12793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12790-L12793) · [Before (L12647-L12650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12647-L12650)

```diff
-           const Hm = (0, vU.e)((0, hA.g)(mm)),
-             Um = new Uint8Array(Nm.Jd.BYTES + Hm.length);
-           return new DataView(Um.buffer).setUint16(0, hA.c.AnalyticsUpdate, !0), Um.set(Hm, Nm.Jd.BYTES), Um
-         }(pm.data), !0), () => (Qm = null !== Km && this.send(Mm, sm, Km), !0), () => (Qm && (0, rb.k)(pm.data, "wasm", Im), !0)]), (document.hidden || lm) && this.sending.drain()
+           const xm = (0, SQ.h)((0, vO.i)(mm)),
+             Qm = new Uint8Array(Pm.be.BYTES + xm.length);
+           return new DataView(Qm.buffer).setUint16(0, vO.e.AnalyticsUpdate, !0), Qm.set(xm, Pm.be.BYTES), Qm
+         }(Jm.data), !0), () => (km = null !== Zm && this.send(Am, tm, Zm), !0), () => (km && (0, My.v)(Jm.data, "wasm", um), !0)]), (document.hidden || Dm) && this.sending.drain()
```

#### 1263. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12654-L12655` → after: `L12797-L12798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12797-L12798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12797-L12798) · [Before (L12654-L12655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12654-L12655)

```diff
-           return (0, LA.b)(), mm(Nm.q.Send, Hm, Um)
-         }(this.shell.writeCmd, lm.Fd, Um) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, ab.h), !0) : (this.unsentPage = Hm, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped" … [truncated]
+           return (0, gO.e)(), mm(Pm.l.Send, xm, Qm)
+         }(this.shell.writeCmd, Dm.xd, Qm) ? (this.unsentPage = null, this.pendingLightFailures -= Math.min(this.pendingLightFailures, Fy.f), !0) : (this.unsentPage = xm, 0 === this.sendsDropped++ && console.warn("[wasm-client] an analytics update found the cmd ring full: dropped" … [truncated]
```

#### 1264. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12658-L12664` → after: `L12801-L12807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12801-L12807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12801-L12807) · [Before (L12658-L12664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12658-L12664)

```diff
-     var Lk = Um(1867),
-       Fk = Um(1116),
-       hk = Um(1207),
-       bk = Um(843),
-       ak = Um(43141),
-       kk = Um(8343);
-     const Rk = new Set(["forward", "backward", "left", "right"].flatMap((mm => la.i[mm]))),
+     var eF = Qm(1851),
+       FF = Qm(1117),
+       bF = Qm(1210),
+       VF = Qm(822),
+       DF = Qm(42745),
+       uF = Qm(8336);
+     const PF = new Set(["forward", "backward", "left", "right"].flatMap((mm => ue.k[mm]))),
```

#### 1265. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12678` → after: `L12821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12821) · [Before (L12678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12678)

```diff
-         !this.reported && null !== dm && this.deps.inTouchLayout() && (this.held.add(dm), this.keys.add(`${mm||"none"}/${Hm}`), this.since ??= Um)
+         !this.reported && null !== am && this.deps.inTouchLayout() && (this.held.add(am), this.keys.add(`${mm||"none"}/${xm}`), this.since ??= Qm)
```

#### 1266. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12709` → after: `L12852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12852) · [Before (L12709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12709)

```diff
-       return lk.has(Um) ? Um : null
+       return tF.has(Qm) ? Qm : null
```

#### 1267. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12720` → after: `L12863`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12863) · [Before (L12720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12720)

```diff
-         ...(0, hk.d)(),
+         ...(0, bF.b)(),
```

#### 1268. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12725` → after: `L12868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12868) · [Before (L12725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12725)

```diff
-         active_device: Wd.d.get("activeInputDevice"),
+         active_device: Wa.e.get("activeInputDevice"),
```

#### 1269. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12731-L12732` → after: `L12874-L12875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12874-L12875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12874-L12875) · [Before (L12731-L12732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12731-L12732)

```diff
-         iF: (0, fa.c)(),
-         android: String((0, Fk.c)(navigator.userAgent, navigator.platform)),
+         uc: (0, He.c)(),
+         android: String((0, FF.b)(navigator.userAgent, navigator.platform)),
```

#### 1270. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12742` → after: `L12885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12885) · [Before (L12742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12742)

```diff
-           return Math.hypot(Nm.x.localVel(Hm, 0, 0), Nm.x.localVel(Hm, 0, 2))
+           return Math.hypot(Pm.u.localVel(xm, 0, 0), Pm.u.localVel(xm, 0, 2))
```

#### 1271. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12744-L12746` → after: `L12887-L12889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12887-L12889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12887-L12889) · [Before (L12744-L12746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12744-L12746)

```diff
-         inTouchLayout: () => Wd.d.get("isTouchScreen") && "inGame" === Wd.d.get("gameState") && !(0, Za.o)(),
-         joystickPushed: ak.h,
-         padActive: Lk.n,
+         inTouchLayout: () => Wa.e.get("isTouchScreen") && "inGame" === Wa.e.get("gameState") && !(0, Ue.s)(),
+         joystickPushed: DF.e,
+         padActive: eF.k,
```

#### 1272. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12754` → after: `L12897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12897) · [Before (L12754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12754)

```diff
-           mm.repeat || (0, kk.i)(mm.target) || (Hm.keyDown(mm.code, mm.key, performance.now()), Hm.timing && 0 === Um && (Um = window.setInterval((() => {
+           mm.repeat || (0, uF.d)(mm.target) || (xm.keyDown(mm.code, mm.key, performance.now()), xm.timing && 0 === Qm && (Qm = window.setInterval((() => {
```

#### 1273. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12780-L12782` → after: `L12923-L12925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12923-L12925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12923-L12925) · [Before (L12780-L12782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12780-L12782)

```diff
-     var Kk = Um(10500);
-     const Qk = (0, dd.m)("Noticeboard"),
-       qk = (0, dd.m)("Standing Noticeboard|meta|rot4|lrud");
+     var SF = Qm(10470);
+     const TF = (0, aa.l)("Noticeboard"),
+       rF = (0, aa.l)("Standing Noticeboard|meta|rot4|lrud");
```

#### 1274. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12788` → after: `L12931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12931) · [Before (L12788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12788)

```diff
-     for (let AR = Qk; AR <= qk; AR++) vk[AR - Qk] = (0, Kk.p)(dd.k[AR].meta.metaStr);
+     for (let Yb = TF; Yb <= rF; Yb++) sF[Yb - TF] = (0, SF.o)(aa.k[Yb].meta.metaStr);
```

#### 1275. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12800` → after: `L12943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12943) · [Before (L12800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12800)

```diff
-       const [xm, , Am] = Kk.t[mm][Zk];
+       const [Xm, , Om] = SF.u[mm][UF];
```

#### 1276. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12812-L12813` → after: `L12955-L12956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12955-L12956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12955-L12956) · [Before (L12812-L12813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12812-L12813)

```diff
-       const [Bm, Pm, Lm] = Kk.t[xm][Um], Fm = [Hm[0] + Bm, Hm[1] + Pm, Hm[2] + Lm], hm = mm(Fm[0], Fm[1], Fm[2]), bm = null === (Am = dd.k[hm]) || void 0 === Am ? void 0 : Am.meta;
-       return (null === bm || void 0 === bm ? void 0 : bm.rootId) === dm && bm.rot === xm && vk[hm - Qk] & 1 << (1 ^ Um) ? Fm : null
+       const [gm, Ym, cm] = SF.u[Xm][Qm], Km = [xm[0] + gm, xm[1] + Ym, xm[2] + cm], ym = mm(Km[0], Km[1], Km[2]), em = null === (Om = aa.k[ym]) || void 0 === Om ? void 0 : Om.meta;
+       return (null === em || void 0 === em ? void 0 : em.rootId) === am && em.rot === Xm && sF[ym - TF] & 1 << (1 ^ Qm) ? Km : null
```

#### 1277. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12830` → after: `L12973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12973) · [Before (L12830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12830)

```diff
-       }, Pm = Bm(Bm([Hm, Um, dm], jk).end, Ck).end, Lm = Bm(Pm, Zk).cells, [Fm, , hm] = Kk.t[Dm][Zk];
+       }, Ym = gm(gm([xm, Qm, am], hF).end, NF).end, cm = gm(Ym, UF).cells, [Km, , ym] = SF.u[nm][UF];
```

#### 1278. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12852` → after: `L12995`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12995) · [Before (L12852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12852)

```diff
-           const [Am, , Dm] = Kk.t[Um][Zk], Bm = [];
+           const [Om, , nm] = SF.u[Qm][UF], gm = [];
```

#### 1279. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12896` → after: `L13039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13039) · [Before (L12896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12896)

```diff
-           hm = Fm ? null !== (dm = Fm.textCell) && void 0 !== dm ? dm : Fm.rect.anchor : Um,
+           ym = Km ? null !== (am = Km.textCell) && void 0 !== am ? am : Km.rect.anchor : Qm,
```

#### 1280. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12904-L12905` → after: `L13047-L13048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13047-L13048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13047-L13048) · [Before (L12904-L12905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12904-L12905)

```diff
-           text: null !== (xm = null === bm || void 0 === bm || null === (Am = bm.persisted) || void 0 === Am || null === (Dm = Am.shared) || void 0 === Dm ? void 0 : Dm.text) && void 0 !== xm ? xm : "",
-           textSize: null !== (Bm = null === bm || void 0 === bm || null === (Pm = bm.persisted) || void 0 === Pm || null === (Lm = Pm.shared) || void 0 === Lm ? void 0 : Lm.textSize) && void 0 !== Bm ? Bm : null
+           text: null !== (Xm = null === em || void 0 === em || null === (Om = em.persisted) || void 0 === Om || null === (nm = Om.shared) || void 0 === nm ? void 0 : nm.text) && void 0 !== Xm ? Xm : "",
+           textSize: null !== (gm = null === em || void 0 === em || null === (Ym = em.persisted) || void 0 === Ym || null === (cm = Ym.shared) || void 0 === cm ? void 0 : cm.textSize) && void 0 !== gm ? gm : null
```

#### 1281. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12907-L12908` → after: `L13050-L13051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13050-L13051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13050-L13051) · [Before (L12907-L12908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12907-L12908)

```diff
-       }(((mm, Um, dm) => Hm.XP(mm, Um, dm)), ((Hm, Um, xm) => {
-         const Am = `${Hm},${Um},${xm}`;
+       }(((mm, Qm, am) => xm.qY(mm, Qm, am)), ((xm, Qm, Xm) => {
+         const Om = `${xm},${Qm},${Xm}`;
```

#### 1282. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12914` → after: `L13057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13057) · [Before (L12914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12914)

```diff
-       if (mm === nB.c) return 0;
+       if (mm === hg.e) return 0;
```

#### 1283. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12923-L12924` → after: `L13066-L13067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13066-L13067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13066-L13067) · [Before (L12923-L12924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12923-L12924)

```diff
-       const Hm = null !== mm && 0 !== (Nm.x.playerFlags(mm.api.apiView, 0) & Nm.sd.CursorAim);
-       Hm !== (0, pa.y)() && (0, pa.S)(Hm, null !== mm)
+       const xm = null !== mm && 0 !== (Pm.u.playerFlags(mm.api.apiView, 0) & Pm.Nd.CursorAim);
+       xm !== (0, ke.y)() && (0, ke.V)(xm, null !== mm)
```

#### 1284. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12928` → after: `L13071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13071) · [Before (L12928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12928)

```diff
-       return (0, eD.e)(SD.F, mm)
+       return (0, In.e)(En.x, mm)
```

#### 1285. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12930` → after: `L13073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13073) · [Before (L12930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12930)

```diff
-     var Wk = Um(45170);
+     var LF = Qm(44772);
```

#### 1286. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12936` → after: `L13079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13079) · [Before (L12936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12936)

```diff
-         const Hm = (0, Dm.Db)(mm);
+         const xm = (0, nm.qb)(mm);
```

#### 1287. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12941` → after: `L13084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13084) · [Before (L12941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12941)

```diff
-           if ("function" !== typeof Um) throw new Error(`${Hm}'s client code has no default-exported factory`);
+           if ("function" !== typeof Qm) throw new Error(`${xm}'s client code has no default-exported factory`);
```

#### 1288. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12948` → after: `L13091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13091) · [Before (L12948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12948)

```diff
-         const Hm = (0, Dm.Db)(mm);
+         const xm = (0, nm.qb)(mm);
```

#### 1289. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12951` → after: `L13094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13094) · [Before (L12951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12951)

```diff
-         if (!Um) throw new Error(`${Hm}'s client code started before it loaded`);
+         if (!Qm) throw new Error(`${xm}'s client code started before it loaded`);
```

#### 1290. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12954` → after: `L13097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13097) · [Before (L12954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12954)

```diff
-     }((mm => Um(54936)(`./${mm}/${mm}Client`)));
+     }((mm => Qm(54668)(`./${mm}/${mm}Client`)));
```

#### 1291. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12958` → after: `L13101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13101) · [Before (L12958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12958)

```diff
-       fk ??= Promise.all([Um.e(133), Um.e(36)]).then((() => Um(66037))).then((mm => {
+       RF ??= Promise.all([Qm.e(134), Qm.e(36)]).then((() => Qm(65738))).then((mm => {
```

#### 1292. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L12992` → after: `L13135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13135) · [Before (L12992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12992)

```diff
-       }(0, Fm.d)(WB(Um, Dm));
+       }(0, Km.g)(qg(Qm, nm));
```

#### 1293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13004` → after: `L13147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13147) · [Before (L13004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13004)

```diff
-       (0, KD.E)();
+       (0, tn.t)();
```

#### 1294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13023` → after: `L13166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13166) · [Before (L13023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13023)

```diff
-           HR(Am.o), HR(ZB), HR((() => {
+           Xb(Om.s), Xb(Gg), Xb((() => {
```

#### 1295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13035` → after: `L13178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13178) · [Before (L13035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13035)

```diff
-         screenBandY: Lm.j,
+         screenBandY: cm.l,
```

#### 1296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13049-L13051` → after: `L13192-L13194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13192-L13194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13192-L13194) · [Before (L13049-L13051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13049-L13051)

```diff
-           xR.set(mm, (0, Pm.p)("userContextUpdated", Hm))
-         }(bm), ik || (ik = !0, (0, Pm.p)("appManagerUpdated|menuStack", (mm => {
-           0 === mm.length && (0, hm.t)().includes(hm.h) && (0, hm.u)(hm.h)
+           gb.set(mm, (0, Ym.n)("userContextUpdated", xm))
+         }(em), Qb || (Qb = !0, (0, Ym.n)("appManagerUpdated|menuStack", (mm => {
+           0 === mm.length && (0, ym.x)().includes(ym.f) && (0, ym.B)(ym.f)
```

#### 1297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13065` → after: `L13208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13208) · [Before (L13065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13065)

```diff
-   39933: (mm, Hm, Um) => {
+   39642: (mm, xm, Qm) => {
```

#### 1298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13068-L13069` → after: `L13211-L13212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13211-L13212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13211-L13212) · [Before (L13068-L13069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13068-L13069)

```diff
-       e: () => Fm,
-       g: () => Dm
+       g: () => Km,
+       j: () => nm
```

#### 1299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13071-L13073` → after: `L13214-L13216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13214-L13216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13214-L13216) · [Before (L13071-L13073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13071-L13073)

```diff
-     var dm = Um(92),
-       xm = Um(812),
-       Am = Um(6637);
+     var am = Qm(89),
+       Xm = Qm(785),
+       Om = Qm(6702);
```

#### 1300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13082` → after: `L13225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13225) · [Before (L13082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13082)

```diff
-         "webgl" === mm && Um && (0, xm.D)(Um);
+         "webgl" === mm && Qm && (0, Xm.C)(Qm);
```

#### 1301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13087` → after: `L13230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13230) · [Before (L13087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13087)

```diff
-           return (0, dm.seedGpuVendor)(mm), (0, xm.I)(mm, Hm), (0, Am.p)(Hm), {
+           return (0, am.seedGpuVendor)(mm), (0, Xm.F)(mm, xm), (0, Om.m)(xm), {
```

#### 1302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13092` → after: `L13235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13235) · [Before (L13092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13092)

```diff
-         Um && (0, xm.I)(String(Um.getParameter(Um.VENDOR)), String(Um.getParameter(Um.RENDERER)))
+         Qm && (0, Xm.F)(String(Qm.getParameter(Qm.VENDOR)), String(Qm.getParameter(Qm.RENDERER)))
```

#### 1303. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13094` → after: `L13237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13237) · [Before (L13094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13094)

```diff
-       return (0, Am.y)(), null
+       return (0, Om.x)(), null
```

#### 1304. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13121` → after: `L13264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13264) · [Before (L13121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13121)

```diff
-   54899: (mm, Hm, Um) => {
+   54634: (mm, xm, Qm) => {
```

#### 1305. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13123-L13124` → after: `L13266-L13267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13266-L13267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13266-L13267) · [Before (L13123-L13124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13123-L13124)

```diff
-       c: () => bm,
-       g: () => Bm
+       d: () => em,
+       h: () => gm
```

#### 1306. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13126-L13129` → after: `L13269-L13272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR13269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L13269-L13272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13269-L13272) · [Before (L13126-L13129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13126-L13129)

```diff
-     var dm = Um(10487),
-       xm = Um(10466),
-       Am = Um(151),
-       Dm = Um(6818);
+     var am = Qm(10460),
+       Xm = Qm(10442),
+       Om = Qm(135),
+       nm = Qm(6877);
```

#### 1307. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16365-L16366` → after: `L16508-L16509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16508-L16509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16508-L16509) · [Before (L16365-L16366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16365-L16366)

```diff
-           const xm = 1 === Um ? "" : `|meta|rot${Um}`;
-           Hm[`${dm.b[0].block}${xm}`] = {
+           const Xm = 1 === Qm ? "" : `|meta|rot${Qm}`;
+           xm[`${am.b[0].block}${Xm}`] = {
```

#### 1308. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16374` → after: `L16517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16517) · [Before (L16374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16374)

```diff
-                 block: `${dm}${xm}`,
+                 block: `${am}${Xm}`,
```

#### 1309. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16385-L16387` → after: `L16528-L16530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16528-L16530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16528-L16530) · [Before (L16385-L16387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16385-L16387)

```diff
-         for (let Hm = 1; Hm <= dm.h; Hm++) {
-           const Um = (0, dm.Yb)(Hm),
-             xm = dm.j[Hm - 1],
+         for (let xm = 1; xm <= am.l; xm++) {
+           const Qm = (0, am.kc)(xm),
+             Xm = am.p[xm - 1],
```

#### 1310. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16394` → after: `L16537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16537) · [Before (L16394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16394)

```diff
-           for (const mm of dm.d)
+           for (const mm of am.h)
```

#### 1311. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16400` → after: `L16543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16543) · [Before (L16400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16400)

```diff
-               } = dm.e[mm];
+               } = am.k[mm];
```

#### 1312. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16402` → after: `L16545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16545) · [Before (L16402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16402)

```diff
-                 block: (0, dm.Vb)(mm, Hm),
+                 block: (0, am.jc)(mm, xm),
```

#### 1313. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16524` → after: `L16667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16667) · [Before (L16524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16524)

```diff
-                     block: (0, Dm.k)(`_${Hm} Top`, xm, Um),
+                     block: (0, nm.k)(`_${xm} Top`, Xm, Qm),
```

#### 1314. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16716` → after: `L16859`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16859) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16859) · [Before (L16716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16716)

```diff
-       const Hm = (0, Am.Lb)(mm);
+       const xm = (0, Om.Ab)(mm);
```

#### 1315. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16725` → after: `L16868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16868) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16868) · [Before (L16725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16725)

```diff
-             block: `_${Hm} Top Left`,
+             block: `_${xm} Top Left`,
```

#### 1316. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16730` → after: `L16873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16873) · [Before (L16730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16730)

```diff
-             block: `_${Hm} Top Right`,
+             block: `_${xm} Top Right`,
```

#### 1317. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16735` → after: `L16878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16878) · [Before (L16735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16735)

```diff
-             block: `_${Hm} Bottom Right`,
+             block: `_${xm} Bottom Right`,
```

#### 1318. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16741` → after: `L16884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16884) · [Before (L16741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16741)

```diff
-         [`${Hm}|meta|rot2`]: {
+         [`${xm}|meta|rot2`]: {
```

#### 1319. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16743` → after: `L16886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16886) · [Before (L16743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16743)

```diff
-             block: `${Hm}|meta|rot2`,
+             block: `${xm}|meta|rot2`,
```

#### 1320. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16748` → after: `L16891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16891) · [Before (L16748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16748)

```diff
-             block: `_${Hm} Top Left|meta|rot2`,
+             block: `_${xm} Top Left|meta|rot2`,
```

#### 1321. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16753` → after: `L16896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16896) · [Before (L16753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16753)

```diff
-             block: `_${Hm} Top Right|meta|rot2`,
+             block: `_${xm} Top Right|meta|rot2`,
```

#### 1322. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16758` → after: `L16901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16901) · [Before (L16758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16758)

```diff
-             block: `_${Hm} Bottom Right|meta|rot2`,
+             block: `_${xm} Bottom Right|meta|rot2`,
```

#### 1323. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16764` → after: `L16907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16907) · [Before (L16764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16764)

```diff
-         [`${Hm}|meta|rot3`]: {
+         [`${xm}|meta|rot3`]: {
```

#### 1324. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16766` → after: `L16909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16909) · [Before (L16766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16766)

```diff
-             block: `${Hm}|meta|rot3`,
+             block: `${xm}|meta|rot3`,
```

#### 1325. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16771` → after: `L16914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16914) · [Before (L16771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16771)

```diff
-             block: `_${Hm} Top Left|meta|rot3`,
+             block: `_${xm} Top Left|meta|rot3`,
```

#### 1326. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16776` → after: `L16919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16919) · [Before (L16776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16776)

```diff
-             block: `_${Hm} Top Right|meta|rot3`,
+             block: `_${xm} Top Right|meta|rot3`,
```

#### 1327. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16781` → after: `L16924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16924) · [Before (L16781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16781)

```diff
-             block: `_${Hm} Bottom Right|meta|rot3`,
+             block: `_${xm} Bottom Right|meta|rot3`,
```

#### 1328. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16787` → after: `L16930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16930) · [Before (L16787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16787)

```diff
-         [`${Hm}|meta|rot4`]: {
+         [`${xm}|meta|rot4`]: {
```

#### 1329. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16789` → after: `L16932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16932) · [Before (L16789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16789)

```diff
-             block: `${Hm}|meta|rot4`,
+             block: `${xm}|meta|rot4`,
```

#### 1330. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16794` → after: `L16937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16937) · [Before (L16794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16794)

```diff
-             block: `_${Hm} Top Left|meta|rot4`,
+             block: `_${xm} Top Left|meta|rot4`,
```

#### 1331. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16799` → after: `L16942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16942) · [Before (L16799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16799)

```diff
-             block: `_${Hm} Top Right|meta|rot4`,
+             block: `_${xm} Top Right|meta|rot4`,
```

#### 1332. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16804` → after: `L16947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16947) · [Before (L16804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16804)

```diff
-             block: `_${Hm} Bottom Right|meta|rot4`,
+             block: `_${xm} Bottom Right|meta|rot4`,
```

#### 1333. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16842` → after: `L16985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16985) · [Before (L16842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16842)

```diff
-             block: `${Hm}|meta|rot2`,
+             block: `${xm}|meta|rot2`,
```

#### 1334. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16847` → after: `L16990`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR16990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L16990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16990) · [Before (L16847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16847)

```diff
-             block: `${Um}|meta|rot2`,
+             block: `${Qm}|meta|rot2`,
```

#### 1335. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16860` → after: `L17003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17003) · [Before (L16860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16860)

```diff
-             block: `${Hm}|meta|rot3`,
+             block: `${xm}|meta|rot3`,
```

#### 1336. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16865` → after: `L17008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17008) · [Before (L16865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16865)

```diff
-             block: `${Um}|meta|rot3`,
+             block: `${Qm}|meta|rot3`,
```

#### 1337. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16878` → after: `L17021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17021) · [Before (L16878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16878)

```diff
-             block: `${Hm}|meta|rot4`,
+             block: `${xm}|meta|rot4`,
```

#### 1338. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16883` → after: `L17026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17026) · [Before (L16883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16883)

```diff
-             block: `${Um}|meta|rot4`,
+             block: `${Qm}|meta|rot4`,
```

#### 1339. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16917` → after: `L17060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17060) · [Before (L16917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16917)

```diff
-         if (mm.id = xm.k[mm.block].id, am === mm.block && (0 !== mm.x || 0 !== mm.y || 0 !== mm.z)) throw new Error(`Multiblock "${am}" has main block "${mm.block}" at non-origin position (${mm.x}, ${mm.y}, ${mm.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
+         if (mm.id = Xm.k[mm.block].id, Fm === mm.block && (0 !== mm.x || 0 !== mm.y || 0 !== mm.z)) throw new Error(`Multiblock "${Fm}" has main block "${mm.block}" at non-origin position (${mm.x}, ${mm.y}, ${mm.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
```

#### 1340. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16938` → after: `L17081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17081) · [Before (L16938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16938)

```diff
-   44815: (mm, Hm, Um) => {
+   44467: (mm, xm, Qm) => {
```

#### 1341. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16941` → after: `L17084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17084) · [Before (L16941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16941)

```diff
-       f: () => xm
+       c: () => Xm
```

#### 1342. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16949` → after: `L17092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17092) · [Before (L16949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16949)

```diff
-   39667: (mm, Hm, Um) => {
+   39356: (mm, xm, Qm) => {
```

#### 1343. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16951-L16953` → after: `L17094-L17096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17094-L17096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17094-L17096) · [Before (L16951-L16953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16951-L16953)

```diff
-       e: () => Am,
-       i: () => Bm,
-       m: () => Dm,
+       c: () => Om,
+       g: () => gm,
+       k: () => nm,
```

#### 1344. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L16955` → after: `L17098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17098) · [Before (L16955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L16955)

```diff
-       p: () => dm
+       s: () => am
```

#### 1345. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17049` → after: `L17192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17192) · [Before (L17049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17049)

```diff
-   46133: (mm, Hm, Um) => {
+   45703: (mm, xm, Qm) => {
```

#### 1346. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17052-L17055` → after: `L17195-L17198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17195-L17198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17195-L17198) · [Before (L17052-L17055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17052-L17055)

```diff
-       h: () => Am,
-       k: () => Bm,
-       l: () => Dm,
-       o: () => Lm
+       f: () => Om,
+       j: () => gm,
+       m: () => nm,
+       p: () => cm
```

#### 1347. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17066-L17068` → after: `L17209-L17211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17209-L17211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17209-L17211) · [Before (L17066-L17068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17066-L17068)

```diff
-       return 0 === mm.length || mm.length > dm || Um.length > xm ? (console.error(`Not sending game message ${JSON.stringify(mm.slice(0,dm))}: its type must be 1-${dm} characters and its data's JSON at most ${xm} (${Um.length})`), null) : {
-         aB: mm,
-         kB: Um
+       return 0 === mm.length || mm.length > am || Qm.length > Xm ? (console.error(`Not sending game message ${JSON.stringify(mm.slice(0,am))}: its type must be 1-${am} characters and its data's JSON at most ${Xm} (${Qm.length})`), null) : {
+         dY: mm,
+         sY: Qm
```

#### 1348. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17072` → after: `L17215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17215) · [Before (L17072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17072)

```diff
-   44803: (mm, Hm, Um) => {
+   44454: (mm, xm, Qm) => {
```

#### 1349. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17074-L17075` → after: `L17217-L17218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17217-L17218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17217-L17218) · [Before (L17074-L17075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17074-L17075)

```diff
-       c: () => Am,
-       g: () => Bm
+       d: () => Om,
+       h: () => gm
```

#### 1350. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17077-L17079` → after: `L17220-L17222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17220-L17222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17220-L17222) · [Before (L17077-L17079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17077-L17079)

```diff
-     var dm = Um(151),
-       xm = Um(10554);
-     const Am = new Set(xm.g),
+     var am = Qm(135),
+       Xm = Qm(10523);
+     const Om = new Set(Xm.j),
```

#### 1351. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17086` → after: `L17229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17229) · [Before (L17086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17086)

```diff
-       return void 0 === xm && (xm = `${mm}${(0,dm.m)(Hm)}`, Um.set(mm, xm)), xm
+       return void 0 === Xm && (Xm = `${mm}${(0,am.l)(xm)}`, Qm.set(mm, Xm)), Xm
```

#### 1352. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17089` → after: `L17232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17232) · [Before (L17089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17089)

```diff
-   54902: (mm, Hm, Um) => {
+   54640: (mm, xm, Qm) => {
```

#### 1353. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17091` → after: `L17234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17234) · [Before (L17091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17091)

```diff
-       e: () => dm
+       c: () => am
```

#### 1354. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L17094` → after: `L17237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17237) · [Before (L17094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17094)

```diff
-       cL: 1,
+       WY: 1,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L4)

```diff
-   10304: (mm, Hm, Um) => {
+   10254: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L6-L10) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L6-L10)

```diff
-       e: () => km,
-       g: () => pm,
-       j: () => Im,
-       k: () => Nm,
-       n: () => lm
+       b: () => bm,
+       c: () => Jm,
+       f: () => um,
+       h: () => Pm,
+       l: () => Dm
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L12-L15` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L12-L15) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L12-L15)

```diff
-     var dm = Um(10313),
-       xm = Um(1739),
-       Am = Um(25),
-       Dm = Um(843),
+     var am = Qm(10263),
+       Xm = Qm(1567),
+       Om = Qm(32),
+       nm = Qm(822),
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L17-L21` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L17-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L17-L21) · [Before (L17-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L17-L21)

```diff
-       Pm = Um(2400),
-       Lm = Um(10306),
-       Fm = Um(2512),
-       hm = Um(1729),
-       bm = Um(1712);
+       Ym = Qm(2365),
+       cm = Qm(10258),
+       Km = Qm(2507),
+       ym = Qm(1717),
+       em = Qm(1700);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L27) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L27)

```diff
-       return mm.replace(/\/\/[^/:?]+/, `//${Hm}`)
+       return mm.replace(/\/\/[^/:?]+/, `//${xm}`)
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L35)

```diff
-         dm = await (0, Bm.t)(mm, {
+         am = await (0, gm.p)(mm, {
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L44)

```diff
-       return null !== dm && void 0 !== dm ? dm : {
+       return null !== am && void 0 !== am ? am : {
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L62)

```diff
-         return (0, dm.r)(mm) && this.holdsAlias() ? (0, dm.i)(mm) : mm
+         return (0, am.p)(mm) && this.holdsAlias() ? (0, am.h)(mm) : mm
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L74) · [Before (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L74)

```diff
-         this.deps.enabled && void 0 !== Um && "refused" !== Um.at && (0, dm.r)(Im(mm)) && this.deps.report("game_server_route", `direct_join_failed:${Um.at}`, Um.code)
+         this.deps.enabled && void 0 !== Qm && "refused" !== Qm.at && (0, am.p)(um(mm)) && this.deps.report("game_server_route", `direct_join_failed:${Qm.at}`, Qm.code)
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L79-L80` → after: `L79-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L79-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L79-L80) · [Before (L79-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L79-L80)

```diff
-         if ((0, dm.n)(Um) && "cloudflare" === (null === xm || void 0 === xm ? void 0 : xm.route) && xm.until - this.deps.now() <= am && this.deps.storage.removeItem(Rm), !this.deps.enabled || !(0, dm.r)(Um)) return null;
-         const Am = (0, dm.i)(Um),
+         if ((0, am.n)(Qm) && "cloudflare" === (null === Xm || void 0 === Xm ? void 0 : Xm.route) && Xm.until - this.deps.now() <= Fm && this.deps.storage.removeItem(Vm), !this.deps.enabled || !(0, am.p)(Qm)) return null;
+         const Om = (0, am.h)(Qm),
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L119)

```diff
-         void 0 === Hm ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === Hm.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", Hm.code) : this.deps.report("game_server_route", `cf_retry_failed:${Hm.at}`, Hm.code)
+         void 0 === xm ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === xm.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", xm.code) : this.deps.report("game_server_route", `cf_retry_failed:${xm.at}`, xm.code)
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L141) · [Before (L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L141)

```diff
-         if (!Um && !(0, dm.r)(Hm)) return;
+         if (!Qm && !(0, am.p)(xm)) return;
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L147) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L147)

```diff
-         const Dm = Um ? (0, dm.m)(Hm) : Hm;
+         const nm = Qm ? (0, am.k)(xm) : xm;
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L149) · [Before (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L149)

```diff
-           await this.reportRtt(Dm, "direct", "direct_failed"), xm && await this.reportRtt((0, dm.i)(Dm), "cf", "cf_failed")
+           await this.reportRtt(nm, "direct", "direct_failed"), Xm && await this.reportRtt((0, am.h)(nm), "cf", "cf_failed")
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L158) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L158)

```diff
-         return void 0 === Am ? null : "refused" === Am.at ? (this.deps.report("game_server_route", "cf_join_refused", Am.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Am.at}`, Am.code), null !== Um && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
+         return void 0 === Om ? null : "refused" === Om.at ? (this.deps.report("game_server_route", "cf_join_refused", Om.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Om.at}`, Om.code), null !== Qm && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L164) · [Before (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L164)

```diff
-         return (0, dm.r)(mm) && "direct" !== this.heldRoute()
+         return (0, am.p)(mm) && "direct" !== this.heldRoute()
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L177) · [Before (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L177)

```diff
-         const Hm = this.probeHost((0, dm.i)(mm));
+         const xm = this.probeHost((0, am.h)(mm));
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L227) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L227)

```diff
-       silenceSwitchOff: () => (0, bm.e)(xm.i, {
+       silenceSwitchOff: () => (0, em.c)(Xm.m, {
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L232) · [Before (L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L232)

```diff
-       report: Fm.V,
+       report: Km.P,
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L240-L241` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L240-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L240-L241) · [Before (L240-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L240-L241)

```diff
-       sleep: Pm.c,
-       seatLegs: Lm.f
+       sleep: Ym.d,
+       seatLegs: cm.i
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L244)

```diff
-   44766: (mm, Hm, Um) => {
+   44412: (mm, xm, Qm) => {
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L247) · [Before (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L247)

```diff
-       e: () => Fm
+       h: () => Km
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L254) · [Before (L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L254)

```diff
-       if (Hm.at !== mm.length) throw new Error(`msgpack: ${mm.length-Hm.at} bytes after the value`);
+       if (xm.at !== mm.length) throw new Error(`msgpack: ${mm.length-xm.at} bytes after the value`);
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L337) · [Before (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L337)

```diff
-         if (Hm + mm > this.bytes.length) throw new Error(`msgpack: ${mm} bytes past the end at ${Hm}`);
+         if (xm + mm > this.bytes.length) throw new Error(`msgpack: ${mm} bytes past the end at ${xm}`);
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L409) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L409)

```diff
-           throw new Error(`msgpack: ext type ${Hm} of ${mm} bytes`)
+           throw new Error(`msgpack: ext type ${xm} of ${mm} bytes`)
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L450) · [Before (L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L450)

```diff
-               if (Object.getPrototypeOf(mm) !== Object.prototype && null !== Object.getPrototypeOf(mm)) throw new Error(`msgpack: can't encode a ${null!==(Um=null===(dm=mm.constructor)||void 0===dm?void 0:dm.name)&&void 0!==Um?Um:"object"}`);
+               if (Object.getPrototypeOf(mm) !== Object.prototype && null !== Object.getPrototypeOf(mm)) throw new Error(`msgpack: can't encode a ${null!==(Qm=null===(am=mm.constructor)||void 0===am?void 0:am.name)&&void 0!==Qm?Qm:"object"}`);
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L495) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L495)

```diff
-   56146: (mm, Hm, Um) => {
+   55893: (mm, xm, Qm) => {
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR497) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L497) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L497)

```diff
-       gameServerRoute: () => sm.g,
+       gameServerRoute: () => tm.c,
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L503-L504` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L503-L504) · [Before (L503-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L503-L504)

```diff
-     var dm = Um(454),
-       xm = Um(1603),
+     var am = Qm(433),
+       Xm = Qm(1588),
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L506-L511` → after: `L506-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L506-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L506-L511) · [Before (L506-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L506-L511)

```diff
-       Dm = Um(10306),
-       Bm = Um(44766),
-       Pm = Um(8570),
-       Lm = Um(42729),
-       Fm = Um(44964);
-     const hm = Uint8Array.of(13, ...(0, Bm.e)(dm.e));
+       nm = Qm(10258),
+       gm = Qm(44412),
+       Ym = Qm(8528),
+       cm = Qm(42317),
+       Km = Qm(44590);
+     const ym = Uint8Array.of(13, ...(0, gm.h)(am.f));
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L533` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L533) · [Before (L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L533)

```diff
-       } = Um, Bm = () => (0, Fm.n)(Hm.endpoint, Hm.roomName, Hm.joinOptions, Um), {
+       } = Qm, gm = () => (0, Km.g)(xm.endpoint, xm.roomName, xm.joinOptions, Qm), {
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L535-L536` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L535-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L535-L536) · [Before (L535-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L535-L536)

```diff
-       } = Um, Lm = Pm ? null !== (dm = await Pm.take(Dm)) && void 0 !== dm ? dm : await Pm.reserveInstead(Bm, Dm) : await Bm();
-       return (0, Am.A)(Dm), null === (xm = mm.seatTaken) || void 0 === xm || xm.call(mm, Lm), Im(mm, Hm.endpoint, Lm, Um, !1)
+       } = Qm, cm = Ym ? null !== (am = await Ym.take(nm)) && void 0 !== am ? am : await Ym.reserveInstead(gm, nm) : await gm();
+       return (0, Om.u)(nm), null === (Xm = mm.seatTaken) || void 0 === Xm || Xm.call(mm, cm), um(mm, xm.endpoint, cm, Qm, !1)
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L540-L541` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L540-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L540-L541) · [Before (L540-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L540-L541)

```diff
-       const Dm = await (0, Fm.j)(Hm, Um, dm, xm);
-       return (0, Am.A)(xm.signal), Im(mm, Hm, Dm, xm, !0)
+       const nm = await (0, Km.f)(xm, Qm, am, Xm);
+       return (0, Om.u)(Xm.signal), um(mm, xm, nm, Xm, !0)
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L545) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L545)

```diff
-       const dm = (0, Fm.q)(mm, Hm);
+       const am = (0, Km.j)(mm, xm);
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L552) · [Before (L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L552)

```diff
-       return (null !== (dm = mm.setTimer) && void 0 !== dm ? dm : (mm, Hm) => {
+       return (null !== (am = mm.setTimer) && void 0 !== am ? am : (mm, xm) => {
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L564) · [Before (L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L564)

```diff
-       Bm || (0, xm.eb)("wasm_socket_asked", performance.now());
+       gm || (0, Xm.db)("wasm_socket_asked", performance.now());
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L574` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L574) · [Before (L574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L574)

```diff
-         pm = !0, null === (Hm = Im) || void 0 === Hm || Hm.reject(new Lm.c("the room socket closed before the resume", "closed", mm.code))
+         Jm = !0, null === (xm = um) || void 0 === xm || xm.reject(new cm.d("the room socket closed before the resume", "closed", mm.code))
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L579-L581` → after: `L579-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L579-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L579-L581) · [Before (L579-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L579-L581)

```diff
-           if (mm === (Bm ? Pm.I.Resumed : Pm.I.Activated)) sm = !0, null === (Um = Im) || void 0 === Um || Um.resolve();
-           else if (!Bm || mm !== Pm.I.ResumeRefused && mm !== Pm.I.Activated)
-             if (mm === Pm.I.Error) {
+           if (mm === (gm ? Ym.N.Resumed : Ym.N.Activated)) tm = !0, null === (Qm = um) || void 0 === Qm || Qm.resolve();
+           else if (!gm || mm !== Ym.N.ResumeRefused && mm !== Ym.N.Activated)
+             if (mm === Ym.N.Error) {
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L583) · [Before (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L583)

```diff
-               null === (dm = Im) || void 0 === dm || dm.reject(new Lm.c(`the room refused the join (code ${Hm})`, "roomError", Hm))
+               null === (am = um) || void 0 === am || am.reject(new cm.d(`the room refused the join (code ${xm})`, "roomError", xm))
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L586) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L586)

```diff
-               null === (xm = Im) || void 0 === xm || xm.reject(new Lm.c("the room socket closed before the join", "closed", Hm, null, am))
+               null === (Xm = um) || void 0 === Xm || Xm.reject(new cm.d("the room socket closed before the join", "closed", xm, null, Fm))
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L590) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L590)

```diff
-             null === (Am = Im) || void 0 === Am || Am.reject(new Lm.p("the core refused the resume: it held no game"))
+             null === (Om = um) || void 0 === Om || Om.reject(new cm.q("the core refused the resume: it held no game"))
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L597) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L597)

```diff
-       if (null === qm) throw Qm(), new Lm.c("the core could not take the room socket", "attach");
+       if (null === om) throw km(), new cm.d("the core could not take the room socket", "attach");
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L600) · [Before (L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L600)

```diff
-       const Xm = Bm ? null : new Dm.c((() => {
+       const Tm = gm ? null : new nm.d((() => {
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L602) · [Before (L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L602)

```diff
-         null === (Hm = mm.flushNet) || void 0 === Hm || Hm.call(mm), null === (Um = Im) || void 0 === Um || Um.reject(new Dm.d(am ? "socket" : "socket_unopened"))
+         null === (xm = mm.flushNet) || void 0 === xm || xm.call(mm), null === (Qm = um) || void 0 === Qm || Qm.reject(new nm.h(Fm ? "socket" : "socket_unopened"))
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L612-L613` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L612-L613) · [Before (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L612-L613)

```diff
-         if (tm = !0, Qm(), Bm && (bm.removeEventListener("close", Mm), !sm && !(null !== Fm && void 0 !== Fm && Fm.aborted && (0, Am.i)(Fm) instanceof Lm.t))) return void(pm || mm.closeSocket(qm));
-         sm && mm.leaveRoom(qm) || mm.sendRaw(qm, Lm.j) ? lm(dm, (() => {
+         if (rm = !0, km(), gm && (em.removeEventListener("close", Am), !tm && !(null !== Km && void 0 !== Km && Km.aborted && (0, Om.h)(Km) instanceof cm.t))) return void(Jm || mm.closeSocket(om));
+         tm && mm.leaveRoom(om) || mm.sendRaw(om, cm.k) ? Dm(am, (() => {
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L615) · [Before (L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L615)

```diff
-         }), Lm.f) : mm.closeSocket(qm)
+         }), cm.e) : mm.closeSocket(om)
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L622) · [Before (L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L622)

```diff
-             Um((0, Am.i)(Fm))
+             Qm((0, Om.h)(Km))
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L655) · [Before (L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L655)

```diff
-         const xm = Rm(mm, await (0, Fm.j)(mm, Hm, Um, dm), dm);
+         const Xm = Vm(mm, await (0, Km.f)(mm, xm, Qm, am), am);
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L659) · [Before (L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L659)

```diff
-           }), Lm.f);
+           }), cm.e);
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L661) · [Before (L661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L661)

```diff
-             xm.send(Lm.j)
+             Xm.send(cm.k)
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L670-L677` → after: `L670-L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L670-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L670-L677) · [Before (L670-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L670-L677)

```diff
-     var sm = Um(10304),
-       pm = Um(10313),
-       Mm = Um(1739),
-       Km = Um(2512),
-       Qm = Um(2400),
-       qm = Um(843),
-       cm = Um(825),
-       Xm = Um(1712);
+     var tm = Qm(10254),
+       Jm = Qm(10263),
+       Am = Qm(1567),
+       Zm = Qm(2507),
+       km = Qm(2365),
+       om = Qm(822),
+       Sm = Qm(798),
+       Tm = Qm(1700);
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientJoin.js` (Changed code · before: `L693` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5eR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3f15f6b184e5bb7dbf0f16e9a54644e1e80cf95c24522b2ff50521505271e5e) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L693) · [Before (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/wasmClientJoin.js#L693)

```diff
-             cf: (0, sm.n)(mm, (0, pm.i)((0, sm.j)(mm)))
+             cf: (0, tm.l)(mm, (0, Jm.h)((0, tm.f)(mm)))
```
