# Changed — Bundle Modifications Report (Part 172 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `172 / 182` (**373** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 171](part-171.md) · [Part 173 →](part-173.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1294 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 803. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7940` → after: `L8027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8027) · [Before (L7940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7940)

```diff
-           console.warn(`${xn} ${Bh.detail}: picking again in ${GH} ms`), await new Promise((hh => {
+           console.warn(`${Jc} ${Qm.detail}: picking again in ${gb} ms`), await new Promise((mm => {
```

#### 804. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7943` → after: `L8030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8030) · [Before (L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7943)

```diff
-           const xh = await (0, fv.jb)();
+           const am = await (0, Ng.cb)();
```

#### 805. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7948-L7949` → after: `L8035-L8036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8035-L8036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8035-L8036) · [Before (L7948-L7949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7948-L7949)

```diff
-               backend: null !== (Vh = null === xh || void 0 === xh ? void 0 : xh.backend) && void 0 !== Vh ? Vh : "none"
-             }, Bh.facts), null !== xh && (0, fv.bb)(xh.backend)
+               backend: null !== (Xm = null === am || void 0 === am ? void 0 : am.backend) && void 0 !== Xm ? Xm : "none"
+             }, Qm.facts), null !== am && (0, Ng.W)(am.backend)
```

#### 806. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7953` → after: `L8040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8040) · [Before (L7953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7953)

```diff
-         if ((0, ZV.setCrashBackend)((0, Kx.y)(Th) ? "unsupported" : null !== (bh = null === Th || void 0 === Th ? void 0 : Th.backend) && void 0 !== bh ? bh : "none"), (0, Kx.y)(Th)) return function(hh) {
+         if ((0, AX.setCrashBackend)((0, ta.y)(Fm) ? "unsupported" : null !== (xm = null === Fm || void 0 === Fm ? void 0 : Fm.backend) && void 0 !== xm ? xm : "none"), (0, ta.y)(Fm)) return function(mm) {
```

#### 807. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7961` → after: `L8048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8048) · [Before (L7961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7961)

```diff
-           if (kh && (0, Ub.i)()) return (0, ZV.reportNoBackendRetry)("reload", bh, Bh, xh, Vh), void AH(`${Bh}, again after ${GH} ms`);
+           if (Om && (0, zx.j)()) return (0, AX.reportNoBackendRetry)("reload", xm, Qm, am, Xm), void yb(`${Qm}, again after ${gb} ms`);
```

#### 808. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7966` → after: `L8053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8053) · [Before (L7966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7966)

```diff
-               afterReload: String(Ub.u)
+               afterReload: String(zx.z)
```

#### 809. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7970` → after: `L8057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8057) · [Before (L7970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7970)

```diff
-         if ((0, nk.m)("render")) try {
+         if ((0, SO.o)("render")) try {
```

#### 810. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7973` → after: `L8060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8060) · [Before (L7973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7973)

```diff
-           } = await Promise.all([Bh.e(106), Bh.e(67)]).then((() => Bh(8104)));
+           } = await Promise.all([Qm.e(107), Qm.e(67)]).then((() => Qm(8245)));
```

#### 811. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7978` → after: `L8065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8065) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8065) · [Before (L7978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7978)

```diff
-         if ((0, nk.m)("renderlite")) try {
+         if ((0, SO.o)("renderlite")) try {
```

#### 812. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7981` → after: `L8068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8068) · [Before (L7981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7981)

```diff
-           } = await Promise.all([Bh.e(347), Bh.e(68)]).then((() => Bh(56038)));
+           } = await Promise.all([Qm.e(349), Qm.e(68)]).then((() => Qm(55902)));
```

#### 813. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7986` → after: `L8073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8073) · [Before (L7986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7986)

```diff
-         if ((0, nk.m)("stall")) try {
+         if ((0, SO.o)("stall")) try {
```

#### 814. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7989` → after: `L8076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8076) · [Before (L7989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7989)

```diff
-           } = await Bh.e(77).then((() => Bh(56044)));
+           } = await Qm.e(77).then((() => Qm(55905)));
```

#### 815. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7994` → after: `L8081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8081) · [Before (L7994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7994)

```diff
-         if ((0, nk.m)("spawn")) try {
+         if ((0, SO.o)("spawn")) try {
```

#### 816. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7997` → after: `L8084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8084) · [Before (L7997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7997)

```diff
-           } = await Bh.e(76).then((() => Bh(56049)));
+           } = await Qm.e(76).then((() => Qm(55910)));
```

#### 817. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8002` → after: `L8089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8089) · [Before (L8002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8002)

```diff
-               return null !== (xh = null === (Vh = (0, hb.h)()) || void 0 === Vh ? void 0 : Vh.chunks.isLoaded(hh, bh, Bh)) && void 0 !== xh && xh
+               return null !== (am = null === (Xm = (0, Hm.g)()) || void 0 === Xm ? void 0 : Xm.chunks.isLoaded(mm, xm, Qm)) && void 0 !== am && am
```

#### 818. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8008` → after: `L8095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8095) · [Before (L8008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8008)

```diff
-         if ((0, nk.m)("playercount")) try {
+         if ((0, SO.o)("playercount")) try {
```

#### 819. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8011` → after: `L8098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8098) · [Before (L8011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8011)

```diff
-           } = await Promise.all([Bh.e(348), Bh.e(66)]).then((() => Bh(56053)));
+           } = await Promise.all([Qm.e(350), Qm.e(66)]).then((() => Qm(55917)));
```

#### 820. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8016` → after: `L8103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8103) · [Before (L8016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8016)

```diff
-         if ((0, nk.m)("renderprobe")) try {
+         if ((0, SO.o)("renderprobe")) try {
```

#### 821. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8019` → after: `L8106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8106) · [Before (L8019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8019)

```diff
-           } = await Bh.e(69).then((() => Bh(56061)));
+           } = await Qm.e(69).then((() => Qm(55923)));
```

#### 822. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8024-L8026` → after: `L8111-L8113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8111-L8113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8111-L8113) · [Before (L8024-L8026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8024-L8026)

```diff
-         if ("webgl" === (null === Th || void 0 === Th ? void 0 : Th.backend) && lT && "address" !== Ub.m.reason) {
-           const hh = (0, TO.e)(Th);
-           null !== hh && (0, Ab.e)(hh)
+         if ("webgl" === (null === Fm || void 0 === Fm ? void 0 : Fm.backend) && Ie && "address" !== zx.o.reason) {
+           const mm = (0, dn.c)(Fm);
+           null !== mm && (0, Lx.k)(mm)
```

#### 823. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8028-L8030` → after: `L8115-L8117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8115-L8117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8115-L8117) · [Before (L8028-L8030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8028-L8030)

```diff
-         const Hh = null !== (xh = null === Th || void 0 === Th ? void 0 : Th.backend) && void 0 !== xh ? xh : null;
-         pW.adapter = null !== (Vh = null === Th || void 0 === Th ? void 0 : Th.adapter) && void 0 !== Vh ? Vh : null, pW.boundAtMs = null, ao = null, pW.indirectHangs = null, pW.restoresSkipped = null;
-         const fh = !(0, Kx.Jb)();
+         const bm = null !== (am = null === Fm || void 0 === Fm ? void 0 : Fm.backend) && void 0 !== am ? am : null;
+         My.adapter = null !== (Xm = null === Fm || void 0 === Fm ? void 0 : Fm.adapter) && void 0 !== Xm ? Xm : null, My.boundAtMs = null, zK = null, My.indirectHangs = null, My.restoresSkipped = null;
+         const Dm = !(0, ta.Mb)();
```

#### 824. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8032-L8035` → after: `L8119-L8122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8119-L8122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8119-L8122) · [Before (L8032-L8035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8032-L8035)

```diff
-           tt(hh, Vx.id.WEBGPU, YB.b.losses, Vx.id.LOST, fh, Hh)
-         }, null === Th || (0, Kx.K)(Th.reason) || console.info(`${xn} drawing with ${Th.backend}: ${Th.reason}`);
-         const Xh = (0, fv.G)();
-         ah("previews"), Gn(!0), (0, hb.u)((hh => {
+           Gb(mm, na.dd.WEBGPU, oQ.e.losses, na.dd.LOST, Dm, bm)
+         }, null === Fm || (0, ta.O)(Fm.reason) || console.info(`${Jc} drawing with ${Fm.backend}: ${Fm.reason}`);
+         const um = (0, Ng.D)();
+         hm("previews"), nK(!0), (0, Hm.t)((mm => {
```

#### 825. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8039` → after: `L8126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8126) · [Before (L8039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8039)

```diff
-               aW = hh.rasterText, xW = hh.setTextLocalPlayer, VW = hh.reloadTextImages, hh.setTextLocalPlayer(null !== (bh = null === (Bh = BW) || void 0 === Bh ? void 0 : Bh.info.playerDbId) && void 0 !== bh ? bh : null), NW = hh.drainTextRerasters, gW = hh.loadTextIcons, hh.war … [truncated]
+               zy = mm.rasterText, uy = mm.setTextLocalPlayer, Py = mm.reloadTextImages, mm.setTextLocalPlayer(null !== (xm = null === (Qm = Dy) || void 0 === Qm ? void 0 : Qm.info.playerDbId) && void 0 !== xm ? xm : null), Ly = mm.drainTextRerasters, Cy = mm.loadTextIcons, mm.war … [truncated]
```

#### 826. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8047` → after: `L8134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8134) · [Before (L8047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8047)

```diff
-             }), rW = hh.watchTouchWalkKeys(hb.h))
+             }), ve = mm.watchTouchWalkKeys(Hm.g))
```

#### 827. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8049-L8050` → after: `L8136-L8137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8136-L8137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8136-L8137) · [Before (L8049-L8050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8049-L8050)

```diff
-         })), (0, hb.m)(sn).catch((hh => {
-           console.warn(`${xn} the game code did not load: a join asks again`, hh)
+         })), (0, Hm.l)(Hc).catch((mm => {
+           console.warn(`${Jc} the game code did not load: a join asks again`, mm)
```

#### 828. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8052` → after: `L8139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8139) · [Before (L8052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8052)

```diff
-         const Kh = (0, fv.l)(Th);
+         const Pm = (0, Ng.o)(Fm);
```

#### 829. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8054` → after: `L8141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8141) · [Before (L8054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8054)

```diff
-         const mh = "webgl" === Hh ? (0, Gv.g)() : null;
+         const tm = "webgl" === bm ? (0, Ia.h)() : null;
```

#### 830. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8056` → after: `L8143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8143) · [Before (L8056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8056)

```diff
-           console.warn(`${xn} WebGL2's ${mh} look did not download: a join asks again`, hh)
+           console.warn(`${Jc} WebGL2's ${tm} look did not download: a join asks again`, mm)
```

#### 831. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8059` → after: `L8146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8146) · [Before (L8059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8059)

```diff
-         "loading" === (0, zb.s)() && (gh(), ah("load"));
+         "loading" === (0, Ex.y)() && (Nm(), hm("load"));
```

#### 832. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8064-L8068` → after: `L8151-L8155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8151-L8155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8151-L8155) · [Before (L8064-L8068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8064-L8068)

```diff
-               const bh = null !== hh && void 0 !== hh ? hh : document.createElement("canvas");
-               bh.id = "wasm-game-canvas", (0, gv.q)();
-               const Bh = (0, yB.f)(),
-                 xh = (0, yB.j)(Bh);
-               bh.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Yx.g)(bh, xh), (0, yB.e)(bh, Bh), bh.width = xh.bufferWidth, bh.height = xh.bufferHeight;
+               const xm = null !== mm && void 0 !== mm ? mm : document.createElement("canvas");
+               xm.id = "wasm-game-canvas", (0, xY.p)();
+               const Qm = (0, qQ.c)(),
+                 am = (0, qQ.f)(Qm);
+               xm.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Sa.f)(xm, am), (0, qQ.b)(xm, Qm), xm.width = am.bufferWidth, xm.height = am.bufferHeight;
```

#### 833. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8074` → after: `L8161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8161) · [Before (L8074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8074)

```diff
-             } = Ik(wh, (0, lV.b)(), "webgl" === Hh, null === hh && null === (0, fv.R)())), null !== Hh)(0, lV.l)(null !== (Sh = null === (Fh = Qh) || void 0 === Fh ? void 0 : Fh.outcome) && void 0 !== Sh ? Sh : null);
+             } = WO(Jm, (0, NX.b)(), "webgl" === bm, null === mm && null === (0, Ng.L)())), null !== bm)(0, NX.i)(null !== (fm = null === (wm = Sm) || void 0 === wm ? void 0 : wm.outcome) && void 0 !== fm ? fm : null);
```

#### 834. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8078` → after: `L8165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8165) · [Before (L8078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8078)

```diff
-             }, mT.watch(lh, yt), wT.watch(lh, yt), dB.b.watch(lh, fv.K),
+             }, Ne.watch(Am, YV), we.watch(Am, YV), sQ.c.watch(Am, Ng.F),
```

#### 835. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8088` → after: `L8175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8175) · [Before (L8088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8088)

```diff
-                   null === (hh = eW) || void 0 === hh || hh.glContextLost(Bh, xh, null !== (bh = null !== (Vh = xf()) && void 0 !== Vh ? Vh : null === (kh = Bf()) || void 0 === kh ? void 0 : kh.horizontal) && void 0 !== bh ? bh : null)
+                   null === (mm = Oe) || void 0 === mm || mm.glContextLost(Qm, am, null !== (xm = null !== (Xm = PV()) && void 0 !== Xm ? Xm : null === (Om = uV()) || void 0 === Om ? void 0 : Om.horizontal) && void 0 !== xm ? xm : null)
```

#### 836. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8099` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8186) · [Before (L8099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8099)

```diff
-             (0, ZV.showUnsupported)((0, Qb.m)("fetch"), JZ.h.fetch, `the previews did not load: ${String(Eb)}`)
+             (0, AX.showUnsupported)((0, kx.w)("fetch"), LY.g.fetch, `the previews did not load: ${String(mQ)}`)
```

#### 837. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8102` → after: `L8189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8189) · [Before (L8102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8102)

```diff
-         gh(), ah("loading" === (0, zb.s)() ? "load" : "build");
+         Nm(), hm("loading" === (0, Ex.y)() ? "load" : "build");
```

#### 838. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8110` → after: `L8197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8197) · [Before (L8110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8110)

```diff
-             (0, ZV.showUnsupported)((0, Qb.m)("fetch"), JZ.h.fetch, `the ${null!==Hh&&void 0!==Hh?Hh:"client"} build did not load: ${String(Eb)}`)
+             (0, AX.showUnsupported)((0, kx.w)("fetch"), LY.g.fetch, `the ${null!==bm&&void 0!==bm?bm:"client"} build did not load: ${String(mQ)}`)
```

#### 839. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8113-L8116` → after: `L8200-L8203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8200-L8203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8200-L8203) · [Before (L8113-L8116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8113-L8116)

```diff
-         const sh = (0, fv.i)(),
-           zh = !sh && !0 !== Gh.g.getItem(Vn),
-           ch = !sh && "loading" === (0, zb.s)();
-         ah("load"), await (0, Xv.d)(Ch, {
+         const Im = (0, Ng.m)(),
+           Bm = !Im && !0 !== rQ.i.getItem(Ac),
+           pm = !Im && "loading" === (0, Ex.y)();
+         hm("load"), await (0, wg.c)(Zm, {
```

#### 840. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8118` → after: `L8205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8205) · [Before (L8118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8118)

```diff
-         }), ch && !(0, zb.G)() && await (0, Xv.d)(Ch, {
+         }), pm && !(0, Ex.Q)() && await (0, wg.c)(Zm, {
```

#### 841. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8123-L8126` → after: `L8210-L8213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8210-L8213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8210-L8213) · [Before (L8123-L8126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8123-L8126)

```diff
-         const yh = (0, zb.l)();
-         if (!(0, zb.G)() && ("compile" === yh || "instantiate" === yh) && (0, zb.C)()) {
-           const hh = (0, zb.d)();
-           console.warn(`${xn} the wasm client did not ${yh} here (${hh}): loading it again`);
+         const im = (0, Ex.p)();
+         if (!(0, Ex.Q)() && ("compile" === im || "instantiate" === im) && (0, Ex.I)()) {
+           const mm = (0, Ex.i)();
+           console.warn(`${Jc} the wasm client did not ${im} here (${mm}): loading it again`);
```

#### 842. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8153-L8157` → after: `L8240-L8244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8240-L8244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8240-L8244) · [Before (L8153-L8157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8153-L8157)

```diff
-             sleep: hh => (0, OB.e)(hh),
-             outOfMemory: () => (0, vx.c)((0, zb.j)()),
-             retryable: zb.C,
-             stepDownMemory: () => "instantiate" !== (0, zb.l)() || !MH() || (0, VV.v)() ? "none" : "halve" === (0, VV.r)() ? "halved" : "spent",
-             retry: Xv.g
+             sleep: mm => (0, nQ.d)(mm),
+             outOfMemory: () => (0, va.d)((0, Ex.m)()),
+             retryable: Ex.I,
+             stepDownMemory: () => "instantiate" !== (0, Ex.p)() || !eb() || (0, uX.s)() ? "none" : "halve" === (0, uX.p)() ? "halved" : "spent",
+             retry: wg.d
```

#### 843. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8163` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8250) · [Before (L8163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8163)

```diff
-           } = bh, Vh = xh ? hh : (0, zb.d)();
+           } = xm, Xm = am ? mm : (0, Ex.i)();
```

#### 844. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8175-L8180` → after: `L8262-L8267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8262-L8267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8262-L8267) · [Before (L8175-L8180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8175-L8180)

```diff
-         if (!(0, zb.G)()) {
-           (0, zb.F)() && "compile" !== yh && "instantiate" !== yh && Gh.g.setItem(Vn, !0);
-           const hh = (0, zb.l)();
-           if (qh("instantiate" === hh || null === hh ? `instantiate_${Nh((0,zb.j)())}` : hh), "call" === hh) Mt({
-             site: Fx.t,
-             error: (0, zb.j)(),
+         if (!(0, Ex.Q)()) {
+           (0, Ex.M)() && "compile" !== im && "instantiate" !== im && rQ.i.setItem(Ac, !0);
+           const mm = (0, Ex.p)();
+           if (Em("instantiate" === mm || null === mm ? `instantiate_${Um((0,Ex.m)())}` : mm), "call" === mm) eV({
+             site: Ca.s,
+             error: (0, Ex.m)(),
```

#### 845. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8184` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8271) · [Before (L8184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8184)

```diff
-             const bh = null !== hh && void 0 !== hh ? hh : "instantiate",
+             const xm = null !== mm && void 0 !== mm ? mm : "instantiate",
```

#### 846. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8186` → after: `L8273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8273) · [Before (L8186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8186)

```diff
-                 (0, ZV.showUnsupported)((0, Qb.m)(bh), JZ.h[bh], (0, zb.d)())
+                 (0, AX.showUnsupported)((0, kx.w)(xm), LY.g[xm], (0, Ex.i)())
```

#### 847. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8188` → after: `L8275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8275) · [Before (L8188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8188)

```diff
-               xh = "compile" === yh || "instantiate" === yh ? yh : hh;
+               am = "compile" === im || "instantiate" === im ? im : mm;
```

#### 848. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8190-L8194` → after: `L8277-L8281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8277-L8281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8277-L8281) · [Before (L8190-L8194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8190-L8194)

```diff
-               const hh = Dh || (0, vx.c)((0, zb.j)());
-               if (lT && (hh && MH() ? !eh && "spent" !== (0, VV.r)(Date.now(), !0) : (0, Ub.i)())) {
-                 const bh = (0, zb.d)();
-                 return (0, ZV.reportLoadReload)((0, Qb.m)(xh), JZ.h[xh], bh), AH(`the wasm client ${hh?"ran out of memory to":"did not"} ${xh} here (${bh})`), null
-               }(0, ZV.showUnsupported)(hh ? "memory" : (0, Qb.m)(xh), JZ.h[xh], (0, zb.d)())
+               const mm = lm || (0, va.d)((0, Ex.m)());
+               if (Ie && (mm && eb() ? !Mm && "spent" !== (0, uX.p)(Date.now(), !0) : (0, zx.j)())) {
+                 const xm = (0, Ex.i)();
+                 return (0, AX.reportLoadReload)((0, kx.w)(am), LY.g[am], xm), yb(`the wasm client ${mm?"ran out of memory to":"did not"} ${am} here (${xm})`), null
+               }(0, AX.showUnsupported)(mm ? "memory" : (0, kx.w)(am), LY.g[am], (0, Ex.i)())
```

#### 849. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8196` → after: `L8283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8283) · [Before (L8196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8196)

```diff
-               const hh = [Ch.url().href, Pb.f.url().href];
+               const mm = [Zm.url().href, jx.g.url().href];
```

#### 850. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8199` → after: `L8286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8286) · [Before (L8199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8199)

```diff
-                 error: (0, zb.d)(),
+                 error: (0, Ex.i)(),
```

#### 851. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8208-L8209` → after: `L8295-L8296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8295-L8296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8295-L8296) · [Before (L8208-L8209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8208-L8209)

```diff
-         0 === NT && (0, Db.R)(Ch.url()) && (0, ZV.reportUnstreamedCoreLoad)();
-         const rh = (0, zb.v)();
+         0 === Ce && (0, px.J)(Zm.url()) && (0, AX.reportUnstreamedCoreLoad)();
+         const jm = (0, Ex.A)();
```

#### 852. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8215` → after: `L8302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8302) · [Before (L8215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8215)

```diff
-             wasm: rh.nT()
+             wasm: jm.Ye()
```

#### 853. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8218-L8222` → after: `L8305-L8309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8305-L8309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8305-L8309) · [Before (L8218-L8222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8218-L8222)

```diff
-             YH: hh
-           } = Ch.bindings, bh = hh.WU();
-           if (bh !== Vx.M) return qh("core_other"), Mt({
-             site: Fx.e,
-             error: `core ABI ${bh}, page ABI ${Vx.M}`,
+             cF: mm
+           } = Zm.bindings, xm = mm.gM();
+           if (xm !== na.I) return Em("core_other"), eV({
+             site: Ca.d,
+             error: `core ABI ${xm}, page ABI ${na.I}`,
```

#### 854. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8225` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8312) · [Before (L8225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8225)

```diff
-           const [Bh, xh] = (0, Vx.Be)();
+           const [Qm, am] = (0, na.De)();
```

#### 855. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8228-L8229` → after: `L8315-L8316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8315-L8316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8315-L8316) · [Before (L8228-L8229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8228-L8229)

```diff
-           return qh(`core_${Nh(Eb)}`), Mt({
-             site: Fx.e,
+           return Em(`core_${Um(mQ)}`), eV({
+             site: Ca.d,
```

#### 856. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8235` → after: `L8322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8322) · [Before (L8235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8235)

```diff
-         const Mh = new Fx.g(Uh, zb.m, {
+         const Cm = new Ca.f(qm, Ex.t, {
```

#### 857. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8240-L8241` → after: `L8327-L8328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8327-L8328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8327-L8328) · [Before (L8240-L8241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8240-L8241)

```diff
-                 if ("webgpu" !== bh || (0, fv.d)()) return !1;
-                 const Vh = (0, Kx.Nb)(hh.site, hh.error);
+                 if ("webgpu" !== xm || (0, Ng.g)()) return !1;
+                 const Xm = (0, ta.Tb)(mm.site, mm.error);
```

#### 858. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8243-L8244` → after: `L8330-L8331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8330-L8331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8330-L8331) · [Before (L8243-L8244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8243-L8244)

```diff
-                 if (null !== (0, Kx.yb)(Vh, xh, (0, lx.b)(hh.error))) return (0, ZV.countRenderLost)(Vh, hh.error, pW), !1;
-                 return TB.I.reloaded(null, !1), (0, ZV.reportRenderReload)("webgpu", "start_failed" === Vh ? 0 : 1, Bh, {
+                 if (null !== (0, ta.Hb)(Xm, am, (0, Za.b)(mm.error))) return (0, AX.countRenderLost)(Xm, mm.error, My), !1;
+                 return FQ.E.reloaded(null, !1), (0, AX.reportRenderReload)("webgpu", "start_failed" === Xm ? 0 : 1, Qm, {
```

#### 859. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8249` → after: `L8336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8336) · [Before (L8249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8249)

```diff
-                   hiddenRestores: YB.b.restored
+                   hiddenRestores: oQ.e.restored
```

#### 860. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8263-L8265` → after: `L8350-L8353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8350-L8353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8350-L8353) · [Before (L8263-L8265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8263-L8265)

```diff
-                 return bh === Vx.X.RenderDeviceLost
-               })) && ((0, fv.A)(), (0, HB.g)(), (0, yb.m)((0, TB.n)((0, oB.e)())), KT.deviceLost(), kh = dW.lossContext(vf(Hh), performance.now()), dW.lost(performance.now()), "webgpu" === Hh)) {
-               const hh = (0, lx.d)(JW);
+                 return xm === na.R.RenderDeviceLost
+               })) && ((0, Ng.y)(), (0, bQ.d)(), (0, Wx.j)((0, FQ.l)((0, KQ.h)())), Ue.deviceLost(), Om = iy.lossContext(ZV(bm), performance.now()), iy.lost(performance.now()), "webgpu" === bm)) {
+               var gm;
+               const mm = (0, Za.e)(jy);
```

#### 861. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8272` → after: `L8360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8360) · [Before (L8272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8272)

```diff
-                   visibilityChangedAtMs: (0, oB.d)(),
+                   visibilityChangedAtMs: (0, KQ.g)(),
```

#### 862. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8274` → after: `L8362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8362) · [Before (L8274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8274)

```diff
-                   animationFrameAtMs: Number.isFinite(So) ? So : null
+                   animationFrameAtMs: Number.isFinite(qK) && !0 !== (null === (gm = JK) || void 0 === gm ? void 0 : gm.resting) ? qK : null
```

#### 863. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8276` → after: `L8364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8364) · [Before (L8276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8276)

```diff
-               }, TB.I.lost(), Oh = YB.b.lost(zn, null === hh || void 0 === hh ? void 0 : hh.message) ? YB.b.restored : 0, Vh = Oh > 0 ? `hiddenRestore${Oh}` : void 0
+               }, FQ.E.lost(), nm = oQ.e.lost(xK, null === mm || void 0 === mm ? void 0 : mm.message) ? oQ.e.restored : 0, Xm = nm > 0 ? `hiddenRestore${nm}` : void 0
```

#### 864. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8282` → after: `L8370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8370) · [Before (L8282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8282)

```diff
-                 return hh === Vx.X.EnvUnknownSky ? (0, ZV.unknownSkyWords)(Mb.c.get("skyBox")) : hh === Vx.X.RenderDeviceLost ? (0, ZV.deviceLossWords)(bh, pW.boundAtMs, performance.now(), Oh, (0, yb.j)()) : hh === Vx.X.PresentationStateFull ? (0, uO.e)(bh) : (0, DB.D)(null === ( … [truncated]
+                 return mm === na.R.EnvUnknownSky ? (0, AX.unknownSkyWords)(Cx.d.get("skyBox")) : mm === na.R.RenderDeviceLost ? (0, AX.deviceLossWords)(xm, My.boundAtMs, performance.now(), nm, (0, Wx.h)()) : mm === na.R.PresentationStateFull ? (0, ug.f)(xm) : (0, MQ.F)(null === ( … [truncated]
```

#### 865. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8289` → after: `L8377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8377) · [Before (L8289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8289)

```diff
-               return bh === Vx.X.EnvUnknownSky
+               return xm === na.R.EnvUnknownSky
```

#### 866. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8297` → after: `L8385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8385) · [Before (L8297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8297)

```diff
-             hh.kind === Vx.lb.SkyImages ? null === (bh = oo) || void 0 === bh || bh.onEvent(hh.payload) : hh.kind === Vx.lb.EnvLighting && (Wo = 1 === hh.payload[0])
+             mm.kind === na.cb.SkyImages ? null === (xm = TK) || void 0 === xm || xm.onEvent(mm.payload) : mm.kind === na.cb.EnvLighting && (rK = 1 === mm.payload[0])
```

#### 867. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8319` → after: `L8407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8407) · [Before (L8319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8319)

```diff
-                   !1 !== bh || hh.isStopped ? !0 === bh && console.info(`${xn} terrain textures handed over again after the renderer lost them`) : console.warn(`${xn} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== xm || mm.isStopped ? !0 === xm && console.info(`${Jc} terrain textures handed over again after the renderer lost them`) : console.warn(`${Jc} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 868. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8331` → after: `L8419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8419) · [Before (L8331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8331)

```diff
-               if (hh.forEachNetOut(et), zt(hh), (0, Fx.M)(hh, {
+               if (mm.forEachNetOut(nV), QV(mm), (0, Ca.O)(mm, {
```

#### 869. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8343` → after: `L8431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8431) · [Before (L8343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8343)

```diff
-           Mh.setAntiCheatProbes(rR(zb.m, hh.checks)), hh.watchHeld(AR.CoreFrame, (() => Mh.frame)), hh.watchHeld(AR.GlueFrame, (() => Uh.frame));
+           Cm.setAntiCheatProbes(yc(Ex.t, mm.checks)), mm.watchHeld(Fc.CoreFrame, (() => Cm.frame)), mm.watchHeld(Fc.GlueFrame, (() => qm.frame));
```

#### 870. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8347-L8349` → after: `L8435-L8437`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8435-L8437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8435-L8437) · [Before (L8347-L8349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8347-L8349)

```diff
-             Bh.pW(hh.pW());
-             const Vh = (0, lO.bb)((() => {
-               Bh.pW(hh.pW())
+             Qm.Py(mm.Py());
+             const Xm = (0, En.eb)((() => {
+               Qm.Py(mm.Py())
```

#### 871. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8351` → after: `L8439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8439) · [Before (L8351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8351)

```diff
-             let kh = 6 * (0, lO.V)() | 0;
+             let Om = 6 * (0, En.R)() | 0;
```

#### 872. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8355` → after: `L8443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8443) · [Before (L8355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8355)

```diff
-             (0, RR.h)(Oh);
+             (0, Tv.m)(nm);
```

#### 873. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8360` → after: `L8448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8448) · [Before (L8360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8360)

```diff
-             return (0, ZR.f)(vh), {
+             return (0, Sv.j)(gm), {
```

#### 874. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8367` → after: `L8455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8455) · [Before (L8367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8367)

```diff
-                 Bh.value(Vx.w.ProbeUsedProp, hh.usedProp()), 0 !== xh && Bh.setFlags(xh)
+                 Qm.value(na.s.ProbeUsedProp, mm.usedProp()), 0 !== am && Qm.setFlags(am)
```

#### 875. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8370` → after: `L8458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8458) · [Before (L8370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8370)

```diff
-                 (0, lO.db)(Vh), (0, RR.f)(Oh), (0, ZR.d)(vh)
+                 (0, En.gb)(Xm), (0, Tv.i)(nm), (0, Sv.g)(gm)
```

#### 876. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8376` → after: `L8464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8464) · [Before (L8376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8376)

```diff
-               xh = Mh.rings.input.writeRecord(Vx.Kb.AntiCheat, hh, bh, Bh, 0)
+               am = Cm.rings.input.writeRecord(na.Cb.AntiCheat, mm, xm, Qm, 0)
```

#### 877. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8381` → after: `L8469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8469) · [Before (L8381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8381)

```diff
-         Yn = (hh, bh, Bh) => Mh.rings.cmd.writeCmd(hh, bh, Bh), Qn = hh => Mh.rings.cmd.growForCmd(hh), Do = !1, uH(), (0, hb.w)(Mh, {
+         Bc = (mm, xm, Qm) => Cm.rings.cmd.writeCmd(mm, xm, Qm), pc = mm => Cm.rings.cmd.growForCmd(mm), ay = !1, bb(), (0, Hm.x)(Cm, {
```

#### 878. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8383` → after: `L8471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8471) · [Before (L8383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8383)

```diff
-           memory: zb.m,
+           memory: Ex.t,
```

#### 879. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8395` → after: `L8483`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8483) · [Before (L8395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8395)

```diff
-           options: Mb.c,
+           options: Cx.d,
```

#### 880. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8404` → after: `L8492-L8494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8492-L8494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8492-L8494) · [Before (L8404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8404)

```diff
-             null === (bh = fo) || void 0 === bh || bh.replay(hh)
+             Promise.resolve(null === (xm = fK) || void 0 === xm ? void 0 : xm.replay(mm)).then((() => {
+               ja(UK())
+             }))
```

#### 881. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8408` → after: `L8498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8498) · [Before (L8408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8408)

```diff
-             return null !== (null !== (bh = null === (Bh = ht()) || void 0 === Bh ? void 0 : Bh.modelUrl(hh)) && void 0 !== bh ? bh : null)
+             return null !== (null !== (xm = null === (Qm = Vb()) || void 0 === Qm ? void 0 : Qm.modelUrl(mm)) && void 0 !== xm ? xm : null)
```

#### 882. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8416` → after: `L8506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8506) · [Before (L8416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8416)

```diff
-         }), (0, GB.z)({
+         }), (0, jQ.x)({
```

#### 883. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8427` → after: `L8517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8517) · [Before (L8427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8427)

```diff
-             (0, Yb.d)()
+             (0, Zx.b)()
```

#### 884. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8433` → after: `L8523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8523) · [Before (L8433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8433)

```diff
-         }), vo = (0, GB.r)((() => {
+         }), ZK = (0, jQ.q)((() => {
```

#### 885. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8435-L8436` → after: `L8525-L8526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8525-L8526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8525-L8526) · [Before (L8435-L8436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8435-L8436)

```diff
-           const bh = (0, hb.h)();
-           null === (hh = (0, hb.q)()) || void 0 === hh || hh.followCursorAim(!0 === (null === bh || void 0 === bh ? void 0 : bh.isSessionLive) ? bh : null)
+           const xm = (0, Hm.g)();
+           null === (mm = (0, Hm.q)()) || void 0 === mm || mm.followCursorAim(!0 === (null === xm || void 0 === xm ? void 0 : xm.isSessionLive) ? xm : null)
```

#### 886. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8442` → after: `L8532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8532) · [Before (L8442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8442)

```diff
-         const uh = (0, VV.j)(),
+         const mx = (0, uX.m)(),
```

#### 887. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8444` → after: `L8534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8534) · [Before (L8444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8444)

```diff
-         Vo = uh.basis, (0, IV.g)((0, TV.c)(null === bb ? null : (0, xV.r)(bb), (0, TV.h)())), xo = bb;
+         PK = mx.basis, (0, iX.g)((0, TX.b)(null === xx ? null : (0, DX.q)(xx), (0, TX.g)())), uK = xx;
```

#### 888. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8449-L8450` → after: `L8539-L8540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8539-L8540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8539-L8540) · [Before (L8449-L8450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8449-L8450)

```diff
-         const Ob = new qO.b(Bb, (() => Uh.uH()), (hh => {
-           Mh.crash(Fx.n, hh)
+         const nx = new Xg.b(Qx, (() => qm.IF()), (mm => {
+           Cm.crash(Ca.k, mm)
```

#### 889. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8452` → after: `L8542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8542) · [Before (L8452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8452)

```diff
-         bo = Ob, Bo = Ob, (0, tV.h)(of), null !== bb && Ob.setCeiling(Math.min((0, qO.k)(bb), xb, (0, VV.n)()));
+         VK = nx, DK = nx, (0, dX.l)(TV), null !== xx && nx.setCeiling(Math.min((0, Xg.g)(xx), ax, (0, uX.o)()));
```

#### 890. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8456` → after: `L8546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8546) · [Before (L8456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8456)

```diff
-             return null !== bh && (null === xo || bh < xo) && (xo = bh, (0, IV.g)((0, TV.c)((0, xV.r)(bh), (0, TV.h)()))), bh
+             return null !== xm && (null === uK || xm < uK) && (uK = xm, (0, iX.g)((0, TX.b)((0, DX.q)(xm), (0, TX.g)()))), xm
```

#### 891. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8458` → after: `L8548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8548) · [Before (L8458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8458)

```diff
-             1 === bh ? (0, ZV.reportMemoryShed)(hh, Bh, qn) : console.warn(`${xn} wasm memory: shed again (${hh}): shed ${bh}`, Bh.wasmMemoryShed)
+             1 === xm ? (0, AX.reportMemoryShed)(mm, Qm, mK) : console.warn(`${Jc} wasm memory: shed again (${mm}): shed ${xm}`, Qm.wasmMemoryShed)
```

#### 892. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8460-L8462` → after: `L8550-L8552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8550-L8552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8550-L8552) · [Before (L8460-L8462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8460-L8462)

```diff
-           const hh = (0, Kx.bb)(rh),
-             bh = new xZ.c(kb, {
-               storedChunks: () => Uh.YM(),
+           const mm = (0, ta.ib)(jm),
+             xm = new JY.b(Ox, {
+               storedChunks: () => qm.rM(),
```

#### 893. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8465-L8466` → after: `L8555-L8556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8555-L8556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8555-L8556) · [Before (L8465-L8466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8465-L8466)

```diff
-                 (0, tv.e)(hh);
-                 const Bh = null !== (bh = null === hh || void 0 === hh ? void 0 : hh.Fy()) && void 0 !== bh ? bh : 0;
+                 (0, Ug.b)(mm);
+                 const Qm = null !== (xm = null === mm || void 0 === mm ? void 0 : mm.Ip()) && void 0 !== xm ? xm : 0;
```

#### 894. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8469` → after: `L8559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8559) · [Before (L8469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8469)

```diff
-                   null !== xh && (0, th.G)(xh)
+                   null !== am && (0, Vm.x)(am)
```

#### 895. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8472-L8473` → after: `L8562-L8563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8562-L8563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8562-L8563) · [Before (L8472-L8473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8472-L8473)

```diff
-               jsHeapBytes: xZ.h,
-               jsHeapFloorBytes: (0, xZ.f)((0, mV.b)())
+               jsHeapBytes: JY.k,
+               jsHeapFloorBytes: (0, JY.g)((0, hX.b)())
```

#### 896. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8475` → after: `L8565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8565) · [Before (L8475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8475)

```diff
-           Ob.setFootprint(bh), (0, Bv.j)({
+           nx.setFootprint(xm), (0, Jg.l)({
```

#### 897. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8478` → after: `L8568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8568) · [Before (L8478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8478)

```diff
-               return null !== (hh = null === (Bh = bh.last()) || void 0 === Bh ? void 0 : Bh.totalBytes) && void 0 !== hh ? hh : null
+               return null !== (mm = null === (Qm = xm.last()) || void 0 === Qm ? void 0 : Qm.totalBytes) && void 0 !== mm ? mm : null
```

#### 898. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8481` → after: `L8571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8571) · [Before (L8481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8481)

```diff
-           }), (0, wV.m)("wasm", Ob, Ut)
+           }), (0, UX.h)("wasm", nx, KV)
```

#### 899. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8484-L8486` → after: `L8574-L8576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8574-L8576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8574-L8576) · [Before (L8484-L8486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8484-L8486)

```diff
-         const [vb, Zb] = (0, oV.f)(), Rb = (0, Bv.e)();
-         UW = (0, TV.i)((hh => {
-           const bh = (0, TV.m)(hh, (0, TV.h)());
+         const [gx, Yx] = (0, oX.h)(), vx = (0, Jg.d)();
+         ce = (0, TX.h)((mm => {
+           const xm = (0, TX.m)(mm, (0, TX.g)());
```

#### 900. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8493-L8498` → after: `L8583-L8588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8583-L8588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8583-L8588) · [Before (L8493-L8498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8493-L8498)

```diff
-         }), Mh.setAmbientOcclusion(!0 !== Gh.e.getItem("disableAmbientOcclusion")), Mh.setPoseLod(!0 !== Gh.e.getItem(jh.gb)), Mh.setReleaseHiddenDayNight(function(hh, bh, Bh) {
-           return null !== Bh && void 0 !== Bh ? Bh : "ios" === hh || "rust_webgl1" === bh
-         }((0, fV.pageOperatingSystem)(), (0, fv.K)(), (0, NZ.f)())), Mh.setDebugLog(Vx.ab.Look, !0), Mh.setDebugLog(Vx.ab.CameraSet, !0), (0, kZ.startLookDebug)("wasm", {
-           look: () => Mh.takeDebugLog(Vx.ab.Look),
-           cameraSets: () => Mh.takeDebugLog(Vx.ab.CameraSet)
-         }), (0, MB.A)((() => Mh.takeDebugLog(Vx.ab.Break))), (0, nk.m)("remesh") && (Mh.setDebugLog(Vx.ab.Remesh, !0), LZ((() => Mh.takeDebugLog(Vx.ab.Remesh))));
+         }), Cm.setAmbientOcclusion(!0 !== rQ.f.getItem("disableAmbientOcclusion")), Cm.setPoseLod(!0 !== rQ.f.getItem(Ix.db)), Cm.setReleaseHiddenDayNight(function(mm, xm, Qm) {
+           return null !== Qm && void 0 !== Qm ? Qm : "ios" === mm || "rust_webgl1" === xm
+         }((0, sX.pageOperatingSystem)(), (0, Ng.F)(), (0, HY.d)())), Cm.setDebugLog(na.X.Look, !0), Cm.setDebugLog(na.X.CameraSet, !0), (0, ZY.startLookDebug)("wasm", {
+           look: () => Cm.takeDebugLog(na.X.Look),
+           cameraSets: () => Cm.takeDebugLog(na.X.CameraSet)
+         }), (0, HQ.B)((() => Cm.takeDebugLog(na.X.Break))), (0, SO.o)("remesh") && (Cm.setDebugLog(na.X.Remesh, !0), WY((() => Cm.takeDebugLog(na.X.Remesh))));
```

#### 901. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8501-L8503` → after: `L8591-L8593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8591-L8593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8591-L8593) · [Before (L8501-L8503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8501-L8503)

```diff
-             kh = hh => Gh.e.getItem(hh);
-           Vh.sync(kh, bh), (0, fB.T)();
-           const Oh = (0, Zh.m)("customBindingsChanged", (() => {
+             Om = mm => rQ.f.getItem(mm);
+           Xm.sync(Om, xm), (0, DQ.nb)();
+           const nm = (0, Ym.n)("customBindingsChanged", (() => {
```

#### 902. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8506` → after: `L8596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8596) · [Before (L8506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8506)

```diff
-           (0, qV.n)(bh);
+           (0, xO.h)(xm);
```

#### 903. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8508` → after: `L8598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8598) · [Before (L8508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8508)

```diff
-             Rh = (0, GB.r)((() => {
+             cm = (0, jQ.q)((() => {
```

#### 904. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8510` → after: `L8600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8600) · [Before (L8510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8510)

```diff
-               vh.size > 0 && (0, zV.r)() && !0 === (null === (hh = (0, hb.h)()) || void 0 === hh ? void 0 : hh.localPlayerAlive()) && Zh.i.OW("usedKeyboard")
+               gm.size > 0 && (0, QO.o)() && !0 === (null === (mm = (0, Hm.g)()) || void 0 === mm ? void 0 : mm.localPlayerAlive()) && Ym.k.LK("usedKeyboard")
```

#### 905. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8512` → after: `L8602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8602) · [Before (L8512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8512)

```diff
-             nh = Uk.d.heldSizer((() => (0, yB.p)(hh))),
+             Km = cn.d.heldSizer((() => (0, qQ.k)(mm))),
```

#### 906. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8516` → after: `L8606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8606) · [Before (L8516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8516)

```diff
-                 Vh.moves(hh) && (vh.add(hh), (0, zV.r)() ? Zh.i.OW("usedKeyboard") : FV.i && (0, Tb.i)(Tb.d.get("gameState")) && !(0, zV.u)() && Zh.i.OW(th.vb))
+                 Xm.moves(mm) && (gm.add(mm), (0, QO.o)() ? Ym.k.LK("usedKeyboard") : HX.k && (0, yx.k)(yx.e.get("gameState")) && !(0, QO.v)() && Ym.k.LK(Vm.fb))
```

#### 907. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8525` → after: `L8615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8615) · [Before (L8525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8525)

```diff
-                 OO.j.measure(hh.getBoundingClientRect()), (0, Ak.y)()
+                 Jn.l.measure(mm.getBoundingClientRect()), (0, Kn.y)()
```

#### 908. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8529` → after: `L8619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8619) · [Before (L8529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8529)

```diff
-                 const Bh = (0, yB.t)(hh, bh),
+                 const Qm = (0, qQ.o)(mm, xm),
```

#### 909. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8538` → after: `L8628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8628) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8628) · [Before (L8538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8538)

```diff
-                 OO.j.measure(hh.getBoundingClientRect())
+                 Jn.l.measure(mm.getBoundingClientRect())
```

#### 910. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8541-L8542` → after: `L8631-L8632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8631-L8632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8631-L8632) · [Before (L8541-L8542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8541-L8542)

```diff
-               touchUiShown: () => Tb.d.get("isTouchScreen"),
-               ctrlCombosAreGames: zV.r,
+               touchUiShown: () => yx.e.get("isTouchScreen"),
+               ctrlCombosAreGames: QO.o,
```

#### 911. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8550` → after: `L8640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8640) · [Before (L8550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8550)

```diff
-             Oh(), Rh(), (0, qV.n)(null), Wh(), oh()
+             nm(), cm(), (0, xO.h)(null), em(), ym()
```

#### 912. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8555` → after: `L8645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8645) · [Before (L8555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8555)

```diff
-           })), !so && (0, WO.e)(hh, Vh) && (0, WO.d)((() => {
+           })), !HK && (0, rn.e)(mm, Xm) && (0, rn.c)((() => {
```

#### 913. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8566-L8567` → after: `L8656-L8657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8656-L8657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8656-L8657) · [Before (L8566-L8567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8566-L8567)

```diff
-         JT = (0, zb.J)((() => {
-           "call" === (0, zb.l)() && Mh.crash(Fx.t, (0, zb.j)())
+         qe = (0, Ex.W)((() => {
+           "call" === (0, Ex.p)() && Cm.crash(Ca.s, (0, Ex.m)())
```

#### 914. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8569` → after: `L8659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8659) · [Before (L8569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8569)

```diff
-         const tb = (0, Fx.P)(Mh.rings.worker, (() => {
+         const bx = (0, Ca.S)(Cm.rings.worker, (() => {
```

#### 915. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8579` → after: `L8669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8669) · [Before (L8579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8579)

```diff
-             module: (0, zb.q)(),
+             module: (0, Ex.v)(),
```

#### 916. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8611-L8612` → after: `L8701-L8702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8701-L8702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8701-L8702) · [Before (L8611-L8612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8611-L8612)

```diff
-                   site: Fx.D,
-                   error: new Error(`a world-gen worker's load failed (${hh}): ${kh}`),
+                   site: Ca.H,
+                   error: new Error(`a world-gen worker's load failed (${mm}): ${Om}`),
```

#### 917. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8627-L8628` → after: `L8717-L8718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8717-L8718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8717-L8718) · [Before (L8627-L8628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8627-L8628)

```diff
-                     build: (0, fO.i)(),
-                     ageMs: (0, HV.H)()
+                     build: (0, fn.j)(),
+                     ageMs: (0, rX.L)()
```

#### 918. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8638` → after: `L8728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8728) · [Before (L8638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8638)

```diff
-               (0, ZV.reportWorkerStartTimeout)(Fx.D, hh, qn)
+               (0, AX.reportWorkerStartTimeout)(Ca.H, mm, mK)
```

#### 919. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8653` → after: `L8743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8743) · [Before (L8653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8653)

```diff
-                 hh.rings.worker.writeWorkerRecord(Bh, xh, Vh, 0, kh, Oh) || hh.crash(Fx.D, `a world-gen record of kind ${xh} did not fit the worker-in ring`)
+                 mm.rings.worker.writeWorkerRecord(Qm, am, Xm, 0, Om, nm) || mm.crash(Ca.H, `a world-gen record of kind ${am} did not fit the worker-in ring`)
```

#### 920. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8659` → after: `L8749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8749) · [Before (L8659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8659)

```diff
-             module: (0, zb.q)(),
+             module: (0, Ex.v)(),
```

#### 921. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8663` → after: `L8753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8753) · [Before (L8663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8663)

```diff
-               }, bh] = await Promise.all([Bh.e(59).then((() => Bh(56109))), Promise.resolve().then((() => Bh(87))).then((hh => {
+               }, xm] = await Promise.all([Qm.e(59).then((() => Qm(55965))), Promise.resolve().then((() => Qm(89))).then((mm => {
```

#### 922. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8671` → after: `L8761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8761) · [Before (L8671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8671)

```diff
-                 count: (0, ZB.e)(bh),
+                 count: (0, YQ.c)(xm),
```

#### 923. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8676-L8677` → after: `L8766-L8767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8766-L8767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8766-L8767) · [Before (L8676-L8677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8676-L8677)

```diff
-               (0, Ak.x)(), Hf(hh, (() => {
-                 hh.rings.worker.writeWorkerRecord(Bh, xh, Vh, kh, Oh, vh) || hh.crash(Fx.p, `a meshing record of kind ${xh} did not fit the worker-in ring`)
+               (0, Kn.v)(), sV(mm, (() => {
+                 mm.rings.worker.writeWorkerRecord(Qm, am, Xm, Om, nm, gm) || mm.crash(Ca.n, `a meshing record of kind ${am} did not fit the worker-in ring`)
```

#### 924. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8681` → after: `L8771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8771) · [Before (L8681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8681)

```diff
-               (0, ZV.reportWorkerLost)(Fx.p, hh, qn)
+               (0, AX.reportWorkerLost)(Ca.n, mm, mK)
```

#### 925. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8687` → after: `L8777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8777) · [Before (L8687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8687)

```diff
-               (0, ZV.reportWorkerStartTimeout)(Fx.p, hh, qn)
+               (0, AX.reportWorkerStartTimeout)(Ca.n, mm, mK)
```

#### 926. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8699` → after: `L8789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8789) · [Before (L8699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8699)

```diff
-                 hh.crash(Fx.p, void 0 === Bh ? bh : new Error(bh, {
+                 mm.crash(Ca.n, void 0 === Qm ? xm : new Error(xm, {
```

#### 927. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8704` → after: `L8794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8794) · [Before (L8704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8704)

```diff
-                 site: Fx.p,
+                 site: Ca.n,
```

#### 928. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8721` → after: `L8811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8811) · [Before (L8721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8721)

```diff
-               return null !== (bh = null === (Bh = ht()) || void 0 === Bh ? void 0 : Bh.modelUrl(hh)) && void 0 !== bh ? bh : null
+               return null !== (xm = null === (Qm = Vb()) || void 0 === Qm ? void 0 : Qm.modelUrl(mm)) && void 0 !== xm ? xm : null
```

#### 929. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8727` → after: `L8817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8817) · [Before (L8727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8727)

```diff
-               return null !== (xh = null === (Vh = bh()) || void 0 === Vh ? void 0 : Vh.drawnUrl(Bh)) && void 0 !== xh ? xh : hh.url(Bh)
+               return null !== (am = null === (Xm = xm()) || void 0 === Xm ? void 0 : Xm.drawnUrl(Qm)) && void 0 !== am ? am : mm.url(Qm)
```

#### 930. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8729` → after: `L8819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8819) · [Before (L8729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8729)

```diff
-             return (0, MO.n)((0, cO.n)(xh), Bh)
+             return (0, Vg.j)((0, ng.q)(am), Qm)
```

#### 931. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8732-L8733` → after: `L8822-L8823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8822-L8823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8822-L8823) · [Before (L8732-L8733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8732-L8733)

```diff
-           mb = new cO.f(Xb, (hh => {
-             console.warn(`${xn} image ${hh.key.kind}:${hh.key.index}:${hh.key.word} failed`, hh.error)
+           Px = new ng.i(Dx, (mm => {
+             console.warn(`${Jc} image ${mm.key.kind}:${mm.key.index}:${mm.key.word} failed`, mm.error)
```

#### 932. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8738` → after: `L8828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8828) · [Before (L8738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8738)

```diff
-           void 0 === bh ? console.warn(`${xn} ${hh}`) : Bt(hh, bh)
+           void 0 === xm ? console.warn(`${Jc} ${mm}`) : ub(mm, xm)
```

#### 933. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8740` → after: `L8830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8830) · [Before (L8740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8740)

```diff
-         const wb = new AO.i(fb, function(hh, bh) {
+         const tx = new bg.k(Vx, function(mm, xm) {
```

#### 934. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8763` → after: `L8853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8853) · [Before (L8763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8763)

```diff
-             vh = Bh.e(61).then((() => Bh(56115))).then((hh => {
+             gm = Qm.e(61).then((() => Qm(55972))).then((mm => {
```

#### 935. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8776-L8777` → after: `L8866-L8867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8866-L8867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8866-L8867) · [Before (L8776-L8777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8776-L8777)

```diff
-             return null !== (xh = null === Bh || void 0 === Bh ? void 0 : Bh.build(hh, bh)) && void 0 !== xh ? xh : (0, xv.t)(hh, "the model workers did not load")
-           })).then((hh => null !== kh && (0, xv.j)(hh) ? kh.then((() => hh)) : hh))
+             return null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.build(mm, xm)) && void 0 !== am ? am : (0, Ag.r)(mm, "the model workers did not load")
+           })).then((mm => null !== Om && (0, Ag.g)(mm) ? Om.then((() => mm)) : mm))
```

#### 936. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8795` → after: `L8885-L8888`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8885-L8888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8885-L8888) · [Before (L8795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8795)

```diff
-             console.warn(`${xn} the texture pack's model file ${hh} failed: the shipped one loads`, bh)
+             console.warn(`${Jc} the texture pack's model file ${mm} failed: the shipped one loads`, xm)
+           },
+           onHeld: mm => {
+             (0, AX.reportHeldModel)(mm, zm)
```

#### 937. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8798-L8799` → after: `L8891-L8892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8891-L8892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8891-L8892) · [Before (L8798-L8799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8798-L8799)

```diff
-         Zo = wb;
-         const lb = new GO.h(Mh);
+         kK = tx, tx.setPlaying(null !== Ky || null !== ey);
+         const Jx = new cg.e(Cm);
```

#### 938. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8808` → after: `L8901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8901) · [Before (L8808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8808)

```diff
-             site: Fx.A,
+             site: Ca.E,
```

#### 939. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8815` → after: `L8908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8908) · [Before (L8815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8815)

```diff
-           null !== hh && (hh || Mh.isStopped || console.warn(`${xn} the core refused the terrain textures: terrain draws untextured`), io(Mh))
+           null !== mm && (mm || Cm.isStopped || console.warn(`${Jc} the core refused the terrain textures: terrain draws untextured`), BK(Cm))
```

#### 940. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8818` → after: `L8911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8911) · [Before (L8818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8818)

```diff
-           console.warn(`${xn} ${hh}`, ...void 0 === bh ? [] : [bh])
+           console.warn(`${Jc} ${mm}`, ...void 0 === xm ? [] : [xm])
```

#### 941. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8832` → after: `L8925`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8925) · [Before (L8832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8832)

```diff
-             null !== Rh && Promise.all([Bh.e(300), Bh.e(64)]).then((() => Bh(56078))).then((Bh => {
+             null !== cm && Promise.all([Qm.e(302), Qm.e(64)]).then((() => Qm(55934))).then((Qm => {
```

#### 942. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8846` → after: `L8939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8939) · [Before (L8846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8846)

```diff
-                   (0, MO.m)(Vh), Oh.feed((() => async function(hh) {
+                   (0, Vg.h)(Xm), nm.feed((() => async function(mm) {
```

#### 943. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8849-L8850` → after: `L8942-L8943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8942-L8943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8942-L8943) · [Before (L8849-L8850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8849-L8850)

```diff
-                   }(Th.assets))), (0, UO.n)(Th.files()), kh.refresh().then((hh => {
-                     null !== hh && console.info(`${xn} texture pack models: ${hh.resent} of ${hh.delivered} files written again, ${hh.refetched} refetched`)
+                   }(Fm.assets))), (0, Fg.j)(Fm.files()), Om.refresh().then((mm => {
+                     null !== mm && console.info(`${Jc} texture pack models: ${mm.resent} of ${mm.delivered} files written again, ${mm.refetched} refetched`)
```

#### 944. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8859` → after: `L8952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8952) · [Before (L8859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8859)

```diff
-                     const xh = null === hh.gameSource && (0, RV.h)(hh.pack);
+                     const am = null === mm.gameSource && (0, ZX.e)(mm.pack);
```

#### 945. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8861` → after: `L8954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8954) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8954) · [Before (L8861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8861)

```diff
-                     const Vh = (0, vV.j)(bh.error),
+                     const Xm = (0, JX.i)(xm.error),
```

#### 946. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8863` → after: `L8956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8956) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8956) · [Before (L8863)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8863)

```diff
-                     Zh.i.OW(vV.c, {
+                     Ym.k.LK(JX.b, {
```

#### 947. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8871` → after: `L8964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8964) · [Before (L8871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8871)

```diff
-                       bh && hh && console.info(`${xn} the texture pack's animations are in (${Object.keys(hh).length} files)`)
+                       xm && mm && console.info(`${Jc} the texture pack's animations are in (${Object.keys(mm).length} files)`)
```

#### 948. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8879` → after: `L8972`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8972) · [Before (L8879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8879)

```diff
-                 maxTextureSize: () => Promise.resolve((0, Kx.Sb)(document.createElement("canvas")))
+                 maxTextureSize: () => Promise.resolve((0, ta.Zb)(document.createElement("canvas")))
```

#### 949. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8883` → after: `L8976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8976) · [Before (L8883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8883)

```diff
-               console.warn(`${xn} the texture pack's terrain didn't load: the built atlas stays`, hh)
+               console.warn(`${Jc} the texture pack's terrain didn't load: the built atlas stays`, mm)
```

#### 950. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8891-L8892` → after: `L8984-L8985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8984-L8985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8984-L8985) · [Before (L8891-L8892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8891-L8892)

```diff
-             (0, BB.c)().then((hh => {
-               Mh.setTextureLayers(hh) || Mh.isStopped || (console.warn(`${xn} the core refused the texture names: textured Boxes draw textureNotFound`), ib())
+             (0, QQ.e)().then((mm => {
+               Cm.setTextureLayers(mm) || Cm.isStopped || (console.warn(`${Jc} the core refused the texture names: textured Boxes draw textureNotFound`), ox())
```

#### 951. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8900` → after: `L8993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8993) · [Before (L8900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8900)

```diff
-                 console.warn(`${xn} the texture names didn't load, so textured Boxes draw textureNotFound`, bh), ib()
+                 console.warn(`${Jc} the texture names didn't load, so textured Boxes draw textureNotFound`, xm), ox()
```

#### 952. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8910-L8911` → after: `L9003-L9004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9003-L9004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9003-L9004) · [Before (L8910-L8911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8910-L8911)

```diff
-             const vh = (0, Kx.bb)(Bh);
-             if (null === vh) return hh.crash(kn, new Error(`this ${xh} build has no openRenderer`)), !1;
+             const gm = (0, ta.ib)(Qm);
+             if (null === gm) return mm.crash(Zc, new Error(`this ${am} build has no openRenderer`)), !1;
```

#### 953. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8913` → after: `L9006`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9006) · [Before (L8913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8913)

```diff
-             JW = vh, (0, KB.e)(vh);
+             jy = gm, (0, PQ.e)(gm), Wa(gm);
```

#### 954. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8916-L8917` → after: `L9009-L9010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9009-L9010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9009-L9010) · [Before (L8916-L8917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8916-L8917)

```diff
-               const Oh = null !== (Rh = null === (nh = Jn) || void 0 === nh ? void 0 : nh.pagePreviews()) && void 0 !== Rh ? Rh : null,
-                 Th = null !== (oh = null === (Wh = Jn) || void 0 === Wh ? void 0 : Wh.previewModule(Bh)) && void 0 !== oh ? oh : null;
+               const nm = null !== (cm = null === (Km = jc) || void 0 === Km ? void 0 : Km.pagePreviews()) && void 0 !== cm ? cm : null,
+                 Fm = null !== (ym = null === (em = jc) || void 0 === em ? void 0 : em.previewModule(Qm)) && void 0 !== ym ? ym : null;
```

#### 955. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8919-L8921` → after: `L9012-L9014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9012-L9014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9012-L9014) · [Before (L8919-L8921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8919-L8921)

```diff
-                 null === Oh || void 0 === Oh || Oh.endSession(!1), Zh = (0, yB.f)().sampleCount, await (0, Kx.g)(bh, vh, kh, EH, Zh, await Vh), WB.e.noteOpened();
-                 const hh = (0, Kx.x)(Bh);
-                 null === hh && console.warn(`${xn} this ${xh} build has no image registry: sky and model images won't show`), (0, eO.i)(hh)
+                 null === nm || void 0 === nm || nm.endSession(!1), Ym = (0, qQ.c)().sampleCount, await (0, ta.f)(xm, gm, Om, Fb, Ym, await Xm), yQ.c.noteOpened();
+                 const mm = (0, ta.w)(Qm);
+                 null === mm && console.warn(`${Jc} this ${am} build has no image registry: sky and model images won't show`), (0, vg.h)(mm)
```

#### 956. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8923-L8924` → after: `L9016-L9017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9016-L9017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9016-L9017) · [Before (L8923-L8924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8923-L8924)

```diff
-                 (0, fv.d)() && await (0, Wb.g)();
-                 const Bh = (0, fv.N)();
+                 (0, Ng.g)() && await (0, Kx.j)();
+                 const Qm = (0, Ng.I)();
```

#### 957. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8926-L8927` → after: `L9019-L9020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9019-L9020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9019-L9020) · [Before (L8926-L8927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8926-L8927)

```diff
-                   const bh = (0, lx.k)(vh),
-                     xh = `${Bh.why}${void 0===bh?"":` (${bh.message})`}`;
+                   const xm = (0, Za.m)(gm),
+                     am = `${Qm.why}${void 0===xm?"":` (${xm.message})`}`;
```

#### 958. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8930` → after: `L9023`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9023) · [Before (L8930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8930)

```diff
-                 Zh = await Oh.bindSession(Th, bh, (async hh => (0, Kx.G)(vh, kn, kh, hh, EH, await Vh)))
+                 Ym = await nm.bindSession(Fm, xm, (async mm => (0, ta.I)(gm, Zc, Om, mm, Fb, await Xm)))
```

#### 959. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8933` → after: `L9026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9026) · [Before (L8933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8933)

```diff
-               return (0, wx.k)(Eb) && !(0, fv.d)() && (0, ZV.noteGlOpenFailure)("webgl1" === xh ? "webgl" : "webgl2", (0, yB.f)().sampleCount > 1),
+               return (0, Aa.f)(mQ) && !(0, Ng.g)() && (0, AX.noteGlOpenFailure)("webgl1" === am ? "webgl" : "webgl2", (0, qQ.c)().sampleCount > 1),
```

#### 960. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8935-L8938` → after: `L9028-L9031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9028-L9031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9028-L9031) · [Before (L8935-L8938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8935-L8938)

```diff
-                   if (!lT || !(0, wx.o)(hh) || (0, fv.d)()) return !1;
-                   if (!(0, Ub.i)()) return Ub.r && (hh.message += rH), !1;
-                   (0, Ub.v)(), (0, wx.k)(hh) && (0, mx.i)();
-                   return (0, ZV.reportGlOpenReload)(hh.message), UH(), AH(`the renderer couldn't open (${hh.message})`), !0
+                   if (!Ie || !(0, Aa.g)(mm) || (0, Ng.g)()) return !1;
+                   if (!(0, zx.j)()) return zx.v && (mm.message += cb), !1;
+                   (0, zx.D)(), (0, Aa.f)(mm) && (0, Ja.i)();
+                   return (0, AX.reportGlOpenReload)(mm.message), Kb(), yb(`the renderer couldn't open (${mm.message})`), !0
```

#### 961. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8940-L8957` → after: `L9033-L9055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9033-L9055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9033-L9055) · [Before (L8940-L8957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8940-L8957)

```diff
-             }(function(hh, bh) {
-               const Bh = hh,
-                 {
-                   requestCapture: xh,
-                   takeCapture: Vh
-                 } = Bh;
-               if ("function" !== typeof xh || "function" !== typeof Vh) return;
-               const kh = {
-                 request() {
-                   xh.call(Bh, bh)
-                 },
-                 take() {
-                   var hh;
-                   return null !== (hh = Vh.call(Bh)) && void 0 !== hh ? hh : null
-                 }
-               };
- ... (2 more removed lines; see GitHub link above)
+             }
+             Fm = function(mm, xm, Qm) {
+                 return mm && !("webgl" === xm && "macos" === Qm)
+               }((0, sX.isBlink)(), am, (0, sX.pageOperatingSystem)()) && !1 !== (await Xm).underwaterTwins, Ma = Fm, za(),
+               function(mm, xm) {
+                 const Qm = mm,
+                   {
+                     requestCapture: am,
+                     takeCapture: Xm
+                   } = Qm;
+                 if ("function" !== typeof am || "function" !== typeof Xm) return;
+                 const Om = {
+                   request() {
+                     am.call(Qm, xm)
+                   },
+                   take() {
+ ... (7 more added lines; see GitHub link above)
```

#### 962. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8959` → after: `L9057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9057) · [Before (L8959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8959)

```diff
-             return pW.boundAtMs = null !== (Oh = (0, fv.R)()) && void 0 !== Oh ? Oh : Th, ao = Th, pW.indirectHangs = (0, fv.B)(), pW.restoresSkipped = (0, fv.Y)(), console.info(`${xn} ${xh} renderer bound at ${Math.round(Th)} ms`), !hh.isStopped
+             return My.boundAtMs = null !== (nm = (0, Ng.L)()) && void 0 !== nm ? nm : bm, zK = bm, My.indirectHangs = (0, Ng.z)(), My.restoresSkipped = (0, Ng.N)(), console.info(`${Jc} ${am} renderer bound at ${Math.round(bm)} ms`), !mm.isStopped
```

#### 963. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8963` → after: `L9061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9061) · [Before (L8963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8963)

```diff
-         null !== pb && (0, yv.k)((() => pb.Jm()));
+         null !== Tx && (0, cY.m)((() => Tx.pD()));
```

#### 964. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8965` → after: `L9063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9063) · [Before (L8965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8965)

```diff
-           console.warn(`${xn} WebGL2's ${mh} look did not load: a join asks again`, hh)
+           console.warn(`${Jc} WebGL2's ${tm} look did not load: a join asks again`, mm)
```

#### 965. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8968-L8969` → after: `L9066-L9067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9066-L9067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9066-L9067) · [Before (L8968-L8969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8968-L8969)

```diff
-           runMid: hh => pT || so ? Vx.bc.Refused : Mh.renderMid(hh),
-           midRefusal: hh => pT || so ? Lo : Mh.midRefusal(hh),
+           runMid: mm => ie || HK ? na.Wb.Refused : Cm.renderMid(mm),
+           midRefusal: mm => ie || HK ? MK : Cm.midRefusal(mm),
```

#### 966. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8974` → after: `L9072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9072) · [Before (L8974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8974)

```diff
-           (0, Gb.o)(Hh);
+           (0, ix.t)(bm);
```

#### 967. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8979` → after: `L9077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9077) · [Before (L8979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8979)

```diff
-               iW: Bh,
+               Fy: Qm,
```

#### 968. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8981` → after: `L9079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9079) · [Before (L8981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8981)

```diff
-                 (0, qV.w)(Vx.Kb.Resize, 0, hh / Bh, bh / Bh, (0, qV.j)(Bh))
+                 (0, xO.q)(na.Cb.Resize, 0, mm / Qm, xm / Qm, (0, xO.f)(Qm))
```

#### 969. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8984-L8985` → after: `L9082-L9083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9082-L9083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9082-L9083) · [Before (L8984-L8985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8984-L8985)

```diff
-                 const bh = (0, yB.p)(hh);
-                 null !== bh && (0, qV.w)(Vx.Kb.Resize, 0, bh.cssWidth, bh.cssHeight, (0, qV.j)(bh.renderScale))
+                 const xm = (0, qQ.k)(mm);
+                 null !== xm && (0, xO.q)(na.Cb.Resize, 0, xm.cssWidth, xm.cssHeight, (0, xO.f)(xm.renderScale))
```

#### 970. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8992` → after: `L9090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9090) · [Before (L8992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8992)

```diff
-           LW = hh, Bh.e(286).then((() => Bh(39579))).then((bh => {
+           ly = mm, Qm.e(288).then((() => Qm(39573))).then((xm => {
```

#### 971. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L8998` → after: `L9096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9096) · [Before (L8998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8998)

```diff
-             console.warn(`${xn} the developer tools didn't load: no captures this session`, hh)
+             console.warn(`${Jc} the developer tools didn't load: no captures this session`, mm)
```

#### 972. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9000` → after: `L9098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9098) · [Before (L9000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9000)

```diff
-           const bh = "webgpu" === Hh && null !== (db = null === Th || void 0 === Th || null === (Ib = Th.adapter) || void 0 === Ib ? void 0 : Ib.vendor) && void 0 !== db ? db : null;
+           const xm = "webgpu" === bm && null !== (rx = null === Fm || void 0 === Fm || null === (dx = Fm.adapter) || void 0 === dx ? void 0 : dx.vendor) && void 0 !== rx ? rx : null;
```

#### 973. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9005` → after: `L9103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9103) · [Before (L9005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9005)

```diff
-             fallbackReason: null !== (Jb = null === Th || void 0 === Th ? void 0 : Th.reason) && void 0 !== Jb ? Jb : null,
+             fallbackReason: null !== (sx = null === Fm || void 0 === Fm ? void 0 : Fm.reason) && void 0 !== sx ? sx : null,
```

#### 974. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9009` → after: `L9107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9107) · [Before (L9009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9009)

```diff
-             (0, Ak.J)(Hh, lh, bh)
+             (0, Kn.K)(bm, Am, xm)
```

#### 975. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9011` → after: `L9109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9109) · [Before (L9011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9011)

```diff
-             (0, Ak.K)("start", Eb), console.error(`${xn} the quality steps didn't start`, Eb)
+             (0, Kn.M)("start", mQ), console.error(`${Jc} the quality steps didn't start`, mQ)
```

#### 976. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9018-L9019` → after: `L9116-L9117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9116-L9117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9116-L9117) · [Before (L9018-L9019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9018-L9019)

```diff
-         ab && console.warn(`${xn} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
-         const gb = function(hh, bh, Bh) {
+         hx && console.warn(`${Jc} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
+         const Ux = function(mm, xm, Qm, am) {
```

#### 977. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9021` → after: `L9119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9119) · [Before (L9021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9021)

```diff
-           const Vh = null !== (xh = null === hh || void 0 === hh ? void 0 : hh.reason) && void 0 !== xh ? xh : "none";
+           const Om = null !== (Xm = null === mm || void 0 === mm ? void 0 : mm.reason) && void 0 !== Xm ? Xm : "none";
```

#### 978. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9035-L9036` → after: `L9145-L9150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9145-L9150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9145-L9150) · [Before (L9035-L9036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9035-L9036)

```diff
-         }(Th, (0, TB.m)(), (0, tB.c)());
-         if ((0, nk.m)("webgpuloss")) {
+         }(Fm, (0, FQ.k)(), (0, VQ.b)(), (() => ({
+           drawCheckToCome: "check" === (0, eQ.k)(),
+           webGpuDefaultOff: yx.e.isWebGpuDefaultOff(),
+           webGpuSettingOn: yx.e.get("clientEscMenuOptions").useWebGpu
+         })));
+         if ((0, SO.o)("webgpuloss")) {
```

#### 979. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9040-L9041` → after: `L9154-L9155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9154-L9155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9154-L9155) · [Before (L9040-L9041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9040-L9041)

```diff
-             reason: null !== (Fb = null === Th || void 0 === Th ? void 0 : Th.reason) && void 0 !== Fb ? Fb : null,
-             source: null !== (sb = null === Th || void 0 === Th ? void 0 : Th.source) && void 0 !== sb ? sb : null,
+             reason: null !== (Nx = null === Fm || void 0 === Fm ? void 0 : Fm.reason) && void 0 !== Nx ? Nx : null,
+             source: null !== (wx = null === Fm || void 0 === Fm ? void 0 : Fm.source) && void 0 !== wx ? wx : null,
```

#### 980. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9049-L9051` → after: `L9163-L9165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9163-L9165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9163-L9165) · [Before (L9049-L9051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9049-L9051)

```diff
-         const qb = "webgpu" === Hh || "webgl" === Hh && (ev.g || (0, jv.m)());
-         if (fo = (0, ob.f)(qb ? Mh : null, qb && null !== (Oh = null === (vh = Jn) || void 0 === vh ? void 0 : vh.pagePreviews().oH) && void 0 !== Oh ? Oh : null, gb, Bt, Th, qb ? Xo : null), pT) return null;
-         if (Ob.reserveAtJoin((0, qO.g)(null !== bb && void 0 !== bb ? bb : xV.l)), Mh.isStopped) return null;
+         const Bx = "webgpu" === bm || "webgl" === bm && (vY.e || (0, YY.q)());
+         if (fK = (0, cx.d)(Bx ? Cm : null, Bx && null !== (nm = null === (gm = jc) || void 0 === gm ? void 0 : gm.pagePreviews().mF) && void 0 !== nm ? nm : null, Ux, ub, Fm, Bx ? hK : null), ie) return null;
+         if (nx.reserveAtJoin((0, Xg.e)(null !== xx && void 0 !== xx ? xx : DX.i)), Cm.isStopped) return null;
```

#### 981. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9053` → after: `L9167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9167) · [Before (L9053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9053)

```diff
-             const hh = (0, qv.l)();
+             const mm = (0, XY.f)();
```

#### 982. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9066` → after: `L9180-L9188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9180-L9188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9180-L9188) · [Before (L9066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9066)

```diff
-                   return bh && !pT && !so && Dt() && ct() && hh.framePaces(performance.now())
+                   if (!xm || ie || HK || !XV() || !aV()) return !1;
+                   const Qm = performance.now(),
+                     am = mm.framePaces(Qm);
+                   if (null !== ae) try {
+                     ae.peeked(Qm, performance.now())
+                   } catch (mQ) {
+                     db(mQ)
+                   }
+                   return am
```

#### 983. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9069` → after: `L9191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9191) · [Before (L9069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9069)

```diff
-                 if (qo++, vT.animationFrame(Io, "paced", CT), Mh.writePendingInput(), (0, GB.g)(hh, lt), nt(!1, hh), null !== DW) try {
+                 if (my++, Ae.animationFrame(WK, "paced", Ee), Cm.writePendingInput(), (0, jQ.e)(mm, Ib), Sb(!1, mm), null !== ae) try {
```

#### 984. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9076` → after: `L9198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9198) · [Before (L9076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9076)

```diff
-               wt(Mh, CT, "budget", !0, "animationFrame") && (vT.animationFrame(Io, Mh.lastFrameKind, CT), (0, XB.k)(Mh.lastFrameKind) && ct() && (0, GB.g)(hh, lt), nt(CT && tT, hh), KT.frame(Mh.lastFrameKind, CT && ct(), hh), mT.frame(Mh.lastFrameKind, CT && ct()), (0, XB.d)(Mh.l … [truncated]
+               wb(Cm, Ee, "budget", !0, "animationFrame") && (Ae.animationFrame(WK, Cm.lastFrameKind, Ee), (0, uQ.i)(Cm.lastFrameKind) && aV() && (0, jQ.e)(mm, Ib), Sb(Ee && Ge, mm), Ue.frame(Cm.lastFrameKind, Ee && aV(), mm), Ne.frame(Cm.lastFrameKind, Ee && aV()), (0, uQ.e)(Cm.l … [truncated]
```

#### 985. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9078-L9080` → after: `L9200-L9224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9200-L9224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9200-L9224) · [Before (L9078-L9080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9078-L9080)

```diff
-           };
-         requestAnimationFrame(jb), Mh.warmBeforeJoin((0, XO.c)(null), mO.e.Home), 0 === NT && function(hh) {
-           if (hh.has("inputLog") && (0, kO.i)((hh => {
+           },
+           Rx = new wn({
+             state: () => Ee ? null : function(mm) {
+               var xm;
+               return {
+                 inGame: null !== Ky || null !== ey || null !== Gy || null !== vK || null !== Jy,
+                 leaving: PF || ay,
+                 warming: mm.joinWarming,
+                 replay: (0, Lm.n)(),
+                 previewsDraw: !0 === (null === (xm = jc) || void 0 === xm ? void 0 : xm.pagePreviews().Fy),
+                 renderPending: py ? mm.headerWord(ga.gb.RenderPending) : 0
+               }
+             }(Cm),
+             requestFrame: () => {
+               requestAnimationFrame(qx)
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 986. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9086` → after: `L9230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9230) · [Before (L9086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9086)

```diff
-               console.info(`${vO} input ${bh} ${Bh?"down":"up"} press ${xh} at ${performance.now().toFixed(1)}`)
+               console.info(`${An} input ${xm} ${Qm?"down":"up"} press ${am} at ${performance.now().toFixed(1)}`)
```

#### 987. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9102` → after: `L9247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9247) · [Before (L9102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9102)

```diff
-               }), mn) : Bh()
+               }), wc) : (Qm(), null === (am = JK) || void 0 === am || am.wake())
```

#### 988. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9110` → after: `L9255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9255) · [Before (L9110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9110)

```diff
-         (bh(qn), Gn(null !== hh), null !== hh ? (Yh = performance.now(), sh("ok"), ZT.reach("core_ready", performance.now())) : (Fh(), ZT.done()), Dn(hh), null === hh) ? null === (Bh = Jn) || void 0 === Bh || Bh.pagePreviews().endSession(null === (0, zb.l)()): Co("booted")
+         (xm(mK), nK(null !== mm), null !== mm ? (om = performance.now(), Im("ok"), Ze.reach("core_ready", performance.now())) : (wm(), Ze.done()), aK(mm), null === mm) ? null === (Qm = jc) || void 0 === Qm || Qm.pagePreviews().endSession(null === (0, Ex.p)()): EK("booted")
```

#### 989. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9128` → after: `L9273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9273) · [Before (L9128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9128)

```diff
-         console.warn(`${xn} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, hh)
+         console.warn(`${Jc} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, mm)
```

#### 990. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9146` → after: `L9291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9291) · [Before (L9146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9146)

```diff
-         if ((null === (xh = this.held) || void 0 === xh ? void 0 : xh.module) === hh && (0, Tx.Wc)(this.held.files, bh)) return !1;
+         if ((null === (am = this.held) || void 0 === am ? void 0 : am.module) === mm && (0, ba.Xc)(this.held.files, xm)) return !1;
```

#### 991. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9162` → after: `L9307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9307) · [Before (L9162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9162)

```diff
-                 ("error" === hh[bh] ? console.error : console.warn)(`Animation for the texture pack: ${hh[bh+1]}: ${hh[bh+2]}`)
+                 ("error" === mm[xm] ? console.error : console.warn)(`Animation for the texture pack: ${mm[xm+1]}: ${mm[xm+2]}`)
```

#### 992. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9169-L9170` → after: `L9314-L9315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9314-L9315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9314-L9315) · [Before (L9169-L9170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9169-L9170)

```diff
-           const xh = (null !== (Oh = this.deps.retryAfterMs) && void 0 !== Oh ? Oh : tx)[Bh];
-           return void 0 === xh || vh instanceof fx || (0, Hx.h)(hh) || setTimeout((() => {
+           const am = (null !== (nm = this.deps.retryAfterMs) && void 0 !== nm ? nm : Da)[Qm];
+           return void 0 === am || gm instanceof ua || (0, Va.j)(mm) || setTimeout((() => {
```

#### 993. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9177` → after: `L9322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9322) · [Before (L9177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9177)

```diff
-           return hh.Sy(bh)
+           return mm.kp(xm)
```

#### 994. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9187` → after: `L9332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9332) · [Before (L9187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9187)

```diff
-         if (this.held = null, (null === bh || void 0 === bh ? void 0 : bh.module) === hh && !(0, Hx.h)(hh)) try {
+         if (this.held = null, (null === xm || void 0 === xm ? void 0 : xm.module) === mm && !(0, Va.j)(mm)) try {
```

#### 995. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9192` → after: `L9337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9337) · [Before (L9192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9192)

```diff
-       compiler: Rx.e,
+       compiler: Ka.d,
```

#### 996. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9208` → after: `L9353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9353) · [Before (L9208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9208)

```diff
-           } = await Bh.e(160).then((() => Bh(56029)));
+           } = await Qm.e(161).then((() => Qm(55899)));
```

#### 997. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9232-L9233` → after: `L9377-L9378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9377-L9378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9377-L9378) · [Before (L9232-L9233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9232-L9233)

```diff
-       uo = null, Jt(), (0, XV.g)();
-       const Wh = (0, HV.hb)("wasm", nf);
+       Fy = null, qb(), (0, GX.e)();
+       const em = (0, rX.gb)("wasm", SV);
```

#### 998. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9241` → after: `L9386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9386) · [Before (L9241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9241)

```diff
-           kind: "Zh"
+           kind: "bQ"
```

#### 999. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9246` → after: `L9391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9391) · [Before (L9246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9246)

```diff
-         if (Hh = performance.now(), !Rh()) Rf(null !== (fh = null === (Xh = hh.target.session) || void 0 === Xh ? void 0 : Xh.gameNameWithVariation) && void 0 !== fh ? fh : null);
+         if (bm = performance.now(), !cm()) oV(null !== (Dm = null === (um = mm.target.session) || void 0 === um ? void 0 : um.gameNameWithVariation) && void 0 !== Dm ? Dm : null);
```

#### 1000. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9253` → after: `L9398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9398) · [Before (L9253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9253)

```diff
-             kind: "Zh"
+             kind: "bQ"
```

#### 1001. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9259` → after: `L9404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9404) · [Before (L9259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9259)

```diff
-           zh(), hh || dh || null !== ph && "ok" !== ph || (dh = !0, (0, th.rb)("wasm_boot_wait", performance.now(), `${Lh}:${bh()}:${(0,mh.f)()}`)), Sh++;
+           Bm(), mm || dm || null !== rm && "ok" !== rm || (dm = !0, (0, Vm.db)("wasm_boot_wait", performance.now(), `${Tm}:${xm()}:${(0,tm.f)()}`)), fm++;
```

#### 1002. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9264` → after: `L9409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9409) · [Before (L9264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9264)

```diff
-         }(cn, cb.j), null === Zh || void 0 === Zh || Zh.addEventListener("abort", Oh, {
+         }(QK, Bx.k), null === Ym || void 0 === Ym || Ym.addEventListener("abort", nm, {
```

#### 1003. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9276-L9278` → after: `L9421-L9423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9421-L9423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9421-L9423) · [Before (L9276-L9278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9276-L9278)

```diff
-             const xh = Math.max(hh, null !== (bh = Ch) && void 0 !== bh ? bh : hh);
-             (0, lh.f)("ready", Math.max(0, (null !== (Bh = ih) && void 0 !== Bh ? Bh : xh) - xh) / 1e3)
-           }(Vh), Rh() || (null !== ih && null !== Yh ? (0, th.rb)("wasm_core_ready", Yh) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), hh.target.session && un(hh.target.session.gameNameWithVariation)), await xh, !bh() && !Rh()) null === … [truncated]
+             const am = Math.max(mm, null !== (xm = Zm) && void 0 !== xm ? xm : mm);
+             (0, Am.e)("ready", Math.max(0, (null !== (Qm = km) && void 0 !== Qm ? Qm : am) - am) / 1e3)
+           }(Xm), cm() || (null !== km && null !== om ? (0, Vm.db)("wasm_core_ready", om) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), mm.target.session && FK(mm.target.session.gameNameWithVariation)), await am, !xm() && !cm()) null === … [truncated]
```

#### 1004. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9280` → after: `L9425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9425) · [Before (L9280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9280)

```diff
-           kind: "Zh"
+           kind: "bQ"
```

#### 1005. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9295` → after: `L9440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9440) · [Before (L9295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9295)

```diff
-             Wh = null !== (bh = null === (Bh = hh.session) || void 0 === Bh ? void 0 : Bh.gameNameWithVariation) && void 0 !== bh ? bh : null;
+             em = null !== (xm = null === (Qm = mm.session) || void 0 === Qm ? void 0 : Qm.gameNameWithVariation) && void 0 !== xm ? xm : null;
```

#### 1006. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9301` → after: `L9446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9446) · [Before (L9301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9301)

```diff
-             (0, kB.m)(oh, (0, kB.i)(Vh))
+             (0, OQ.l)(ym, (0, OQ.h)(Xm))
```

#### 1007. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9307` → after: `L9452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9452) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9452) · [Before (L9307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9307)

```diff
-             var Hh, fh, Xh, Kh, mh, wh, lh, Ch, ih;
+             var bm, Dm, um, Pm, tm, Jm, Am, Zm;
```

#### 1008. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9310-L9311` → after: `L9455-L9456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9455-L9456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9455-L9456) · [Before (L9310-L9311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9310-L9311)

```diff
-             const Bh = (0, XO.c)(null !== (Hh = null === (fh = hh.session) || void 0 === fh ? void 0 : fh.gameNameWithVariation) && void 0 !== Hh ? Hh : null);
-             let xh = rT(null !== (Xh = null === Oh || void 0 === Oh ? void 0 : Oh.answered()) && void 0 !== Xh ? Xh : null);
+             const Qm = (0, hn.d)(null !== (bm = null === (Dm = mm.session) || void 0 === Dm ? void 0 : Dm.gameNameWithVariation) && void 0 !== bm ? bm : null);
+             let am = cF(null !== (um = null === nm || void 0 === nm ? void 0 : nm.answered()) && void 0 !== um ? um : null);
```

#### 1009. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9314` → after: `L9459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9459) · [Before (L9314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9314)

```diff
-               if ((0, nk.m)("webgpuloss")) {
+               if ((0, SO.o)("webgpuloss")) {
```

#### 1010. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9321-L9324` → after: `L9466-L9469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9466-L9469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9466-L9469) · [Before (L9321-L9324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9321-L9324)

```diff
-             bh.setAmbient((Qh = CV.shaderPackPage.presetLabel(!0 === (null === (Kh = fo) || void 0 === Kh ? void 0 : Kh.runsInJoinedGame())), pV({
-               flagOn: (0, iV.j)(),
-               forced: (0, iV.m)(),
-               gpuOff: (0, YV.c)(),
+             xm.setAmbient((om = UK(), lX({
+               flagOn: (0, IX.g)(),
+               forced: (0, IX.i)(),
+               gpuOff: (0, EX.b)(),
```

#### 1011. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9327-L9330` → after: `L9472-L9475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9472-L9475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9472-L9475) · [Before (L9327-L9330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9327-L9330)

```diff
-               debug: (0, iV.h)(),
-               tier: (0, iV.q)(),
-               armB: (0, iV.d)()
-             })));
+               debug: (0, IX.e)(),
+               tier: (0, IX.k)(),
+               armB: (0, IX.b)()
+             }))), ja(UK());
```

#### 1012. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9333-L9334` → after: `L9478-L9479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9478-L9479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9478-L9479) · [Before (L9333-L9334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9333-L9334)

```diff
-             }] = await ET((0, hB.b)(Promise.all([(0, hb.j)(bh), AT(hh), null === vh || void 0 === vh ? void 0 : vh(), sT(), Ko()]), oh.signal), oh.signal);
-             (0, th.rb)("wasm_join_ready", performance.now());
+             }] = await FF((0, mQ.c)(Promise.all([(0, Hm.h)(xm), yF(mm), null === gm || void 0 === gm ? void 0 : gm(), mF(), NK()]), ym.signal), ym.signal);
+             (0, Vm.db)("wasm_join_ready", performance.now());
```

#### 1013. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9348` → after: `L9493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9493) · [Before (L9348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9348)

```diff
-               Wh = (0, hB.d)(oh.signal),
+               em = (0, mQ.e)(ym.signal),
```

#### 1014. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9365` → after: `L9510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9510) · [Before (L9365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9365)

```diff
-                   return void 0 === bh ? hh : UT(new Bb.d(hh.message, hh.stage, bh.code, null, hh.socketOpened), hh)
+                   return void 0 === xm ? mm : KF(new xx.d(mm.message, mm.stage, xm.code, null, mm.socketOpened), mm)
```

#### 1015. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9369` → after: `L9514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9514) · [Before (L9369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9369)

```diff
-             vH(Yh), (0, Bv.e)().join(), null === (mh = ho) || void 0 === mh || mh.newGame();
+             ZF(km), (0, Jg.d)().join(), null === (Pm = bK) || void 0 === Pm || Pm.newGame();
```

#### 1016. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9377-L9378` → after: `L9522-L9523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9522-L9523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9522-L9523) · [Before (L9377-L9378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9377-L9378)

```diff
-                 game: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.gameNameWithVariation) && void 0 !== Bh ? Bh : hh.roomName,
-                 lobby: String(null !== kh && void 0 !== kh ? kh : null),
+                 game: null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.gameNameWithVariation) && void 0 !== Qm ? Qm : mm.roomName,
+                 lobby: String(null !== Om && void 0 !== Om ? Om : null),
```

#### 1017. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9380` → after: `L9525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9525) · [Before (L9380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9380)

```diff
-                 postCookies: null !== (xh = hh.postCookies) && void 0 !== xh ? xh : null
+                 postCookies: null !== (am = mm.postCookies) && void 0 !== am ? am : null
```

#### 1018. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9388` → after: `L9533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9533) · [Before (L9388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9388)

```diff
-                 game: null !== (wh = null === (lh = hh.session) || void 0 === lh ? void 0 : lh.gameNameWithVariation) && void 0 !== wh ? wh : "",
+                 game: null !== (tm = null === (Jm = mm.session) || void 0 === Jm ? void 0 : Jm.gameNameWithVariation) && void 0 !== tm ? tm : "",
```

#### 1019. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9390` → after: `L9535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9535) · [Before (L9390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9390)

```diff
-                 rejoinedAt: Zh ? ph : null,
+                 rejoinedAt: Ym ? Tm : null,
```

#### 1020. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9447` → after: `L9592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9592) · [Before (L9447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9447)

```diff
-                           console.warn(`${xn} the held seat of a game left while it reconnected couldn't be released`, Vh)
+                           console.warn(`${Jc} the held seat of a game left while it reconnected couldn't be released`, Xm)
```

#### 1021. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9452` → after: `L9597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9597) · [Before (L9452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9452)

```diff
-                     dN: hh => {
+                     PU: mm => {
```

#### 1022. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9477-L9478` → after: `L9622-L9623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9622-L9623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9622-L9623) · [Before (L9477-L9478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9477-L9478)

```diff
-                         console.warn(`${xn} gave up reconnecting (${Bh.reason}, ${Bh.attempts} attempts)`, Bh.lastError), (0, ZV.reportReconnectGaveUp)(Bh, qn);
-                         const kh = null !== (xh = null === (Vh = kW) || void 0 === Vh ? void 0 : Vh.rejoin) && void 0 !== xh ? xh : null;
+                         console.warn(`${Jc} gave up reconnecting (${Qm.reason}, ${Qm.attempts} attempts)`, Qm.lastError), (0, AX.reportReconnectGaveUp)(Qm, mK);
+                         const Om = null !== (am = null === (Xm = ty) || void 0 === Xm ? void 0 : Xm.rejoin) && void 0 !== am ? am : null;
```

#### 1023. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9497-L9499` → after: `L9642-L9644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9642-L9644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9642-L9644) · [Before (L9497-L9499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9497-L9499)

```diff
-               }(Yh, hh.endpoint), performance.mark(Nv.f), null === (Ch = GW) || void 0 === Ch || Ch.joined(), null === (ih = yW) || void 0 === ih || ih.joined(), (0, th.rb)("wasm_joined", ph), ZT.reach("joined", ph), bh.warmBeforeJoin(new Uint32Array, mO.e.Joined), setTimeout((() … [truncated]
-                 Ao === Yh && (0, th.x)()
-               }), 0), eT(), console.info(`${xn} joined ${hh.roomName} as ${Yh.seat.sessionId} at ${Math.round(performance.now())} ms`);
+               }(km, mm.endpoint), performance.mark(mY.i), null === (Am = ne) || void 0 === Am || Am.joined(), null === (Zm = ge) || void 0 === Zm || Zm.joined(), (0, Vm.db)("wasm_joined", Tm), Ze.reach("joined", Tm), xm.warmBeforeJoin(new Uint32Array, Nn.e.Joined), setTimeout((() … [truncated]
+                 Ky === km && (0, Vm.r)()
+               }), 0), nF(), console.info(`${Jc} joined ${mm.roomName} as ${km.seat.sessionId} at ${Math.round(performance.now())} ms`);
```

#### 1024. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9521` → after: `L9666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9666) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9666) · [Before (L9521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9521)

```diff
-           kind: "Zh"
+           kind: "bQ"
```

#### 1025. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9527` → after: `L9672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9672) · [Before (L9527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9527)

```diff
-             console.warn(`${xn} the cached traffic code could not be dropped`, hh)
+             console.warn(`${Jc} the cached traffic code could not be dropped`, mm)
```

#### 1026. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9536` → after: `L9681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9681) · [Before (L9536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9536)

```diff
-         const hh = Jh instanceof Bb.d && Jh.code === xh.e.outdatedVersion.code,
+         const mm = Gm instanceof xx.d && Gm.code === am.c.outdatedVersion.code,
```

#### 1027. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9565-L9566` → after: `L9710-L9711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9710-L9711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9710-L9711) · [Before (L9565-L9566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9565-L9566)

```diff
-         return "boolean" === typeof xh ? xh : null === xh ? bh : void 0
-       }(hh, Tb.d.get("clientEscMenuOptions").enableLighting) : void 0
+         return "boolean" === typeof am ? am : null === am ? xm : void 0
+       }(mm, yx.e.get("clientEscMenuOptions").enableLighting) : void 0
```

#### 1028. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9582` → after: `L9727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9727) · [Before (L9582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9582)

```diff
-       return (0, kB.w)(bh), new Promise(((Bh, xh) => {
+       return (0, OQ.u)(xm), new Promise(((Qm, am) => {
```

#### 1029. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9584` → after: `L9729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9729) · [Before (L9584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9584)

```diff
-           xh((0, kB.i)(bh))
+           am((0, OQ.h)(xm))
```

#### 1030. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9607` → after: `L9752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9752) · [Before (L9607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9607)

```diff
-       }(), null === rn || rn.left) || (rn.left = !0, null === (kh = (0, hb.h)()) || void 0 === kh || kh.socketLeft(), (0, Th.p)({
+       }(), null === vK || vK.left) || (vK.left = !0, null === (Om = (0, Hm.g)()) || void 0 === Om || Om.socketLeft(), (0, Fm.r)({
```

#### 1031. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9610` → after: `L9755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9755) · [Before (L9610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9610)

```diff
-       Eo && (0, kB.m)(Eo, new DOMException("the join was left", "AbortError")), RH(null !== hh), null === (Bh = fo) || void 0 === Bh || Bh.leave();
+       ey && (0, OQ.l)(ey, new DOMException("the join was left", "AbortError")), oF(null !== mm), null === (Qm = fK) || void 0 === Qm || Qm.leave();
```

#### 1032. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9612` → after: `L9757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9757) · [Before (L9612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9612)

```diff
-       null !== hh && EO.b.setGame(hh.game), OH(null, null !== (xh = null === hh || void 0 === hh ? void 0 : hh.controller) && void 0 !== xh ? xh : null), (0, Bv.e)().leave(Vh), null === Oh || void 0 === Oh || Oh.leave(), null === hh && (xH = !0, VH()), ZH(0), (0, Eb.d)()
+       null !== mm && Dg.b.setGame(mm.game), AF(null, null !== (am = null === mm || void 0 === mm ? void 0 : mm.controller) && void 0 !== am ? am : null), (0, Jg.d)().leave(Xm), null === nm || void 0 === nm || nm.leave(), null === mm && (PF = !0, tF()), kF(0), (0, Rx.c)()
```

#### 1033. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9616` → after: `L9761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9761) · [Before (L9616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9616)

```diff
-       return null !== an && 0 !== (an.headerWord(kx.Z.LoadSteps) & kx.fb.PlayerBound) && Dt() && !KT.isShown()
+       return null !== zc && 0 !== (zc.headerWord(ga.gb.LoadSteps) & ga.ub.PlayerBound) && XV() && !Ue.isShown()
```

#### 1034. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9622` → after: `L9767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9767) · [Before (L9622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9622)

```diff
-       return (0, ex.m)(hh, bh - XW, bh - KW)
+       return (0, XX.n)(mm, xm - fy, xm - hy)
```

#### 1035. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9648` → after: `L9793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9793) · [Before (L9648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9648)

```diff
-           (0, Ak.p)()
+           (0, Kn.n)()
```

#### 1036. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9650` → after: `L9795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9795) · [Before (L9650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9650)

```diff
-           (0, Ak.K)("frame", hh), console.error(`${xn} the quality steps stopped`, hh)
+           (0, Kn.M)("frame", mm), console.error(`${Jc} the quality steps stopped`, mm)
```

#### 1037. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9653` → after: `L9798-L9799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9798-L9799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9798-L9799) · [Before (L9653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9653)

```diff
-       Ao = hh, Eo = bh, TT.joined(hh), null === Ao && null === Eo || (xH = !1), null === Ao && null === Eo && EO.b.setGame(void 0)
+       (Ky = mm, ey = xm, null === (Qm = kK) || void 0 === Qm || Qm.setPlaying(null !== Ky || null !== ey), null !== Ky || null !== ey) && (null === (Xm = JK) || void 0 === Xm || Xm.wake());
+       de.joined(mm), null === Ky && null === ey || (PF = !1), null === Ky && null === ey && Dg.b.setGame(void 0)
```

#### 1038. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9662` → after: `L9808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9808) · [Before (L9662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9662)

```diff
-       return null !== Yn && !pT && null !== bh && !bh.isStopped && (!!Yn(Bb.k, 0, (0, Bb.A)(hh)) && (Do = !0, 0 === hh || so || wt(bh, !1, "all"), !0))
+       return null !== Bc && !ie && null !== xm && !xm.isStopped && (!!Bc(xx.h, 0, (0, xx.B)(mm)) && (ay = !0, 0 === mm || HK || wb(xm, !1, "all"), !0))
```

#### 1039. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9667-L9668` → after: `L9813-L9814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9813-L9814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9813-L9814) · [Before (L9667-L9668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9667-L9668)

```diff
-       arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, HV.g)();
-       const Bh = null !== (hh = null === (bh = kW) || void 0 === bh ? void 0 : bh.overflow) && void 0 !== hh ? hh : null;
+       arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, rX.j)();
+       const Qm = null !== (mm = null === (xm = ty) || void 0 === xm ? void 0 : xm.overflow) && void 0 !== mm ? mm : null;
```

#### 1040. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9677` → after: `L9823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9823) · [Before (L9677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9677)

```diff
-       console.warn(`${xn} the event buffer refused records in ${bh} frames (categories ${hh})`), pT || (null !== kW ? WH(kW, hh, bh) : null !== Eo && function(hh, bh, Bh) {
+       console.warn(`${Jc} the event buffer refused records in ${xm} frames (categories ${mm})`), ie || (null !== ty ? rF(ty, mm, xm) : null !== ey && function(mm, xm, Qm) {
```

#### 1041. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9680-L9681` → after: `L9826-L9827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9826-L9827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9826-L9827) · [Before (L9680-L9681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9680-L9681)

```diff
-           return null === hh ? "drop" : hh.activated ? "keep" : 0 !== (bh & kx.Q.NetSession) ? "fail" : "drop"
-         }((null === (xh = fW) || void 0 === xh ? void 0 : xh.join) === hh ? fW : null, bh);
+           return null === mm ? "drop" : mm.activated ? "keep" : 0 !== (xm & ga.V.NetSession) ? "fail" : "drop"
+         }((null === (am = Gy) || void 0 === am ? void 0 : am.join) === mm ? Gy : null, xm);
```

#### 1042. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9685` → after: `L9831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9831) · [Before (L9685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9685)

```diff
-         } : "fail" === Vh && (0, kB.m)(hh, new Error("the join's net session was lost to an event overflow"))
+         } : "fail" === Xm && (0, OQ.l)(mm, new Error("the join's net session was lost to an event overflow"))
```

#### 1043. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9698` → after: `L9844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9844) · [Before (L9698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9698)

```diff
-         if (0 === (hh & kx.Q.NetSession)) return "none";
+         if (0 === (mm & ga.V.NetSession)) return "none";
```

#### 1044. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9725` → after: `L9871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9871) · [Before (L9725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9725)

```diff
-         "landingPage" === bh ? (null === Bh || void 0 === Bh || Bh.stopWorkers(), null === xh || void 0 === xh || xh.stopWorker(), null === Vh || void 0 === Vh || Vh.stopWorkers()) : ((0, Tb.i)(bh) || "inGame" === bh) && (null === Bh || void 0 === Bh || Bh.restartWorkers(), null  … [truncated]
+         "landingPage" === xm ? (null === Qm || void 0 === Qm || Qm.stopWorkers(), null === am || void 0 === am || am.stopWorker(), null === Xm || void 0 === Xm || Xm.stopWorkers()) : ((0, yx.k)(xm) || "inGame" === xm) && (null === Qm || void 0 === Qm || Qm.restartWorkers(), null  … [truncated]
```

#### 1045. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9730` → after: `L9876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9876) · [Before (L9730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9730)

```diff
-       }, Tb.d.get("gameState"))
+       }, yx.e.get("gameState"))
```

#### 1046. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9734` → after: `L9880-L9882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9880-L9882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9880-L9882) · [Before (L9734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9734)

```diff
-       CT = hh, iT && tH(iT, hh), VH()
+       var xm;
+       (Ee = mm, mm) && (null === (xm = JK) || void 0 === xm || xm.wake());
+       Be && GF(Be, mm), tF()
```

#### 1047. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9744` → after: `L9892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9892) · [Before (L9744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9744)

```diff
-         xh = null !== (bh = hh.joinOptions.lobbyName) && void 0 !== bh ? bh : null;
+         am = null !== (xm = mm.joinOptions.lobbyName) && void 0 !== xm ? xm : null;
```

#### 1048. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9751` → after: `L9899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9899) · [Before (L9751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9751)

```diff
-       return Bh.e(160).then((() => Bh(56029))).then((hh => {
+       return Qm.e(161).then((() => Qm(55899))).then((mm => {
```

#### 1049. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9757` → after: `L9905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9905) · [Before (L9757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9757)

```diff
-         console.warn(`${xn} the cached traffic code could not be dropped`, hh)
+         console.warn(`${Jc} the cached traffic code could not be dropped`, mm)
```

#### 1050. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9777-L9778` → after: `L9925-L9926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9925-L9926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9925-L9926) · [Before (L9777-L9778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9777-L9778)

```diff
-       const Wh = (0, uh.g)(bh, (0, wO.e)(hh));
-       if (console.info(`${xn} the game's connection closed with code ${bh} (${null!==(Oh=Wh.name)&&void 0!==Oh?Oh:"unrecognised"})`), bh === xh.e.gameOrPluginKick.code || vh || (0, ZV.reportDisconnect)(Wh, qn, {
+       const em = (0, Rm.d)(xm, (0, In.f)(mm));
+       if (console.info(`${Jc} the game's connection closed with code ${xm} (${null!==(nm=em.name)&&void 0!==nm?nm:"unrecognised"})`), xm === am.c.gameOrPluginKick.code || gm || (0, AX.reportDisconnect)(em, mK, {
```

#### 1051. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9784` → after: `L9932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9932) · [Before (L9784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9784)

```diff
-           Bh = new Error(`the game's connection closed with code ${bh}`),
+           Qm = new Error(`the game's connection closed with code ${xm}`),
```

#### 1052. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9796` → after: `L9944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9944) · [Before (L9796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9796)

```diff
-       const Th = Wh.canReconnect ? Rh : null,
+       const Fm = em.canReconnect ? cm : null,
```

#### 1053. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9815` → after: `L9963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9963) · [Before (L9815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9815)

```diff
-         const bh = hh.code === xh.e.roomOutOfMemory.code;
+         const xm = mm.code === am.c.roomOutOfMemory.code;
```

#### 1054. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9817` → after: `L9965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9965) · [Before (L9817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9817)

```diff
-         const Bh = new jB.d(ex.e, (() => {
+         const Qm = new iQ.e(XX.e, (() => {
```

#### 1055. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9838-L9840` → after: `L9986-L9988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R9986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L9986-L9988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9986-L9988) · [Before (L9838-L9840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9838-L9840)

```diff
-           console.error(`${xn} an unwanted-leave listener threw`, Rh)
-         } else Nb((0, Qb.h)(hh, null !== vh, Bh), Oh.signal).then((bh => {
-           bh && (null !== vh ? vh() : hh.requiresRefresh && (0, Wb.f)())
+           console.error(`${Jc} an unwanted-leave listener threw`, cm)
+         } else fx((0, kx.j)(mm, null !== gm, Qm), nm.signal).then((xm => {
+           xm && (null !== gm ? gm() : mm.requiresRefresh && (0, Kx.g)())
```

#### 1056. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9874` → after: `L10022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10022) · [Before (L9874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9874)

```diff
-           aux: Vx.wc.AdEnd,
+           aux: na.jc.AdEnd,
```

#### 1057. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9903` → after: `L10051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10051) · [Before (L9903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9903)

```diff
-       if (hh.readyState === WebSocket.CLOSING || hh.readyState === WebSocket.CLOSED) return console.warn(`${xn} a closing or closed socket can't be attached`), null;
+       if (mm.readyState === WebSocket.CLOSING || mm.readyState === WebSocket.CLOSED) return console.warn(`${Jc} a closing or closed socket can't be attached`), null;
```

#### 1058. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9905-L9907` → after: `L10053-L10055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10053-L10055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10053-L10055) · [Before (L9905-L9907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9905-L9907)

```diff
-       if (!Vh || Vh.isStopped) return console.warn(`${xn} no core is running to attach a socket to`), hh.close(), null;
-       if (null === (0, hb.h)()) return console.warn(`${xn} the game has not started to attach a socket to`), hh.close(), null;
-       if (Yo > Vx.J) return console.warn(`${xn} this core has attached all the sockets it can; reload to play on`), hh.close(), null;
+       if (!Xm || Xm.isStopped) return console.warn(`${Jc} no core is running to attach a socket to`), mm.close(), null;
+       if (null === (0, Hm.g)()) return console.warn(`${Jc} the game has not started to attach a socket to`), mm.close(), null;
+       if (pK > na.H) return console.warn(`${Jc} this core has attached all the sockets it can; reload to play on`), mm.close(), null;
```

#### 1059. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9911` → after: `L10059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10059) · [Before (L9911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9911)

```diff
-       if (!jH(Vh, "open", kh, xh ? Vx.tc.Resume : 0)) return hh.close(), null;
+       if (!Ob(Xm, "open", Om, am ? na.hc.Resume : 0)) return mm.close(), null;
```

#### 1060. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9916-L9917` → after: `L10064-L10065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10064-L10065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10064-L10065) · [Before (L9916-L9917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9916-L9917)

```diff
-         zZ: Vh.headerWord(kx.Z.PingSent)
-       }, Mb.c.reset()), fW = null === Eo ? null : {
+         cK: Xm.headerWord(ga.gb.PingSent)
+       }, Cx.d.reset()), Gy = null === ey ? null : {
```

#### 1061. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9947` → after: `L10095`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10095) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10095) · [Before (L9947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9947)

```diff
-             yo.lastMessageAt = performance.now(), yo.bytes += Zh.byteLength, vh.token = null !== (Bh = (0, BV.h)(Zh)) && void 0 !== Bh ? Bh : vh.token,
+             gy.lastMessageAt = performance.now(), gy.bytes += Ym.byteLength, gm.token = null !== (Qm = (0, VX.d)(Ym)) && void 0 !== Qm ? Qm : gm.token,
```

#### 1062. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9950` → after: `L10098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10098) · [Before (L9950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9950)

```diff
-                   hh.rings.net.writeFrame(bh, Bh) || hh.crash(Fx.r, `a socket frame of ${Bh.byteLength} bytes did not fit the net-in ring`)
+                   mm.rings.net.writeFrame(xm, Qm) || mm.crash(Ca.o, `a socket frame of ${Qm.byteLength} bytes did not fit the net-in ring`)
```

#### 1063. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9959` → after: `L10107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10107) · [Before (L9959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9959)

```diff
-           xh || (0, th.rb)("wasm_socket_open", performance.now());
+           am || (0, Vm.db)("wasm_socket_open", performance.now());
```

#### 1064. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9969` → after: `L10117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10117) · [Before (L9969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9969)

```diff
-       return hh.addEventListener("message", Zh), hh.addEventListener("open", Rh), hh.addEventListener("close", nh), rn = vh, null === (bh = (0, hb.h)()) || void 0 === bh || bh.socketAttached(kh), (0, Th.p)({
+       return mm.addEventListener("message", Ym), mm.addEventListener("open", cm), mm.addEventListener("close", Km), vK = gm, null === (xm = (0, Hm.g)()) || void 0 === xm || xm.socketAttached(Om), (0, Fm.r)({
```

#### 1065. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9993` → after: `L10141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10141) · [Before (L9993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9993)

```diff
-         token: `${xh.roomId}:${bh.token}`,
+         token: `${am.roomId}:${xm.token}`,
```

#### 1066. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L9995` → after: `L10143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10143) · [Before (L9995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L9995)

```diff
-       }), jH(hh, "close", bh.conn), null === (Bh = (0, hb.h)()) || void 0 === Bh || Bh.socketDetached(bh.conn), !0
+       }), Ob(mm, "close", xm.conn), null === (Qm = (0, Hm.g)()) || void 0 === Qm || Qm.socketDetached(xm.conn), !0
```

#### 1067. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10009-L10010` → after: `L10157-L10158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10157-L10158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10157-L10158) · [Before (L10009-L10010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10009-L10010)

```diff
-       if (!jH(hh, "close", bh.conn, Vx.P.Held)) return !0;
-       console.warn(`${xn} the game's connection ${Vh?"went silent":`dropped with code ${Bh}`}, holding it`);
+       if (!Ob(mm, "close", xm.conn, na.J.Held)) return !0;
+       console.warn(`${Jc} the game's connection ${Xm?"went silent":`dropped with code ${Qm}`}, holding it`);
```

#### 1068. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10016` → after: `L10164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10164) · [Before (L10016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10016)

```diff
-       return (0, ZV.reportDisconnect)((0, uh.g)(Bh), qn, nh, Vh ? "silent" : void 0), Oh.heldConn = bh.conn, Oh.dropCode = Bh, Oh.pendingHold = {
+       return (0, AX.reportDisconnect)((0, Rm.d)(Qm), mK, Km, Xm ? "silent" : void 0), nm.heldConn = xm.conn, nm.dropCode = Qm, nm.pendingHold = {
```

#### 1069. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10018` → after: `L10166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10166) · [Before (L10018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10018)

```diff
-         token: `${Oh.roomId}:${vh}`,
+         token: `${nm.roomId}:${gm}`,
```

#### 1070. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10027` → after: `L10175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10175) · [Before (L10027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10027)

```diff
-       return null === Bh || null === Vh || pT || hh.left || Vh.conn !== hh.conn || null === kh || "" === kh ? null : (0, xh.m)(bh) && Bh.resume.canHoldSeat() ? {
+       return null === Qm || null === Xm || ie || mm.left || Xm.conn !== mm.conn || null === Om || "" === Om ? null : (0, am.h)(xm) && Qm.resume.canHoldSeat() ? {
```

#### 1071. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10037` → after: `L10185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10185) · [Before (L10037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10037)

```diff
-       null === (Bh = (0, hb.h)()) || void 0 === Bh || Bh.closeGame(hh), (0, Iv.b)().close(hh), bh || (0, Th.p)({
+       null === (Qm = (0, Hm.g)()) || void 0 === Qm || Qm.closeGame(mm), (0, Lg.b)().close(mm), xm || (0, Fm.r)({
```

#### 1072. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10045-L10046` → after: `L10193-L10194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10193-L10194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10193-L10194) · [Before (L10045-L10046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10045-L10046)

```diff
-       const bh = (0, hb.h)();
-       pT || null === bh || bh.dN(hh) ? TW = null : performance.now() - jo.pause >= Kn && (jo.pause = performance.now(), console.warn(`${xn} the cmd ring had no room for SetPaused(${hh}): written before the next frame`))
+       const xm = (0, Hm.g)();
+       ie || null === xm || xm.PU(mm) ? ry = null : performance.now() - Xy.pause >= Nc && (Xy.pause = performance.now(), console.warn(`${Jc} the cmd ring had no room for SetPaused(${mm}): written before the next frame`))
```

#### 1073. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10059` → after: `L10207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10207) · [Before (L10059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10059)

```diff
-       hh.heldConn = 0, hh.pendingHold = null, OW === hh && (OW = null), hh.route.onDropEnded("left" === bh ? "left" : "lost"), "left" === bh ? hh.resume.leave() : hh.resume.dispose(), 0 === WW || (null === (Bh = rn) || void 0 === Bh ? void 0 : Bh.conn) !== WW || "left" === bh &&  … [truncated]
+       mm.heldConn = 0, mm.pendingHold = null, Jy === mm && (Jy = null), mm.route.onDropEnded("left" === xm ? "left" : "lost"), "left" === xm ? mm.resume.leave() : mm.resume.dispose(), 0 === Ty || (null === (Qm = vK) || void 0 === Qm ? void 0 : Qm.conn) !== Ty || "left" === xm &&  … [truncated]
```

#### 1074. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10088` → after: `L10236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10236) · [Before (L10088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10088)

```diff
-       (null === Bh || void 0 === Bh ? void 0 : Bh.conn) === hh && (Bh.left = !0, null === (bh = (0, hb.h)()) || void 0 === bh || bh.socketLeft(), (0, Th.p)({
+       (null === Qm || void 0 === Qm ? void 0 : Qm.conn) === mm && (Qm.left = !0, null === (xm = (0, Hm.g)()) || void 0 === xm || xm.socketLeft(), (0, Fm.r)({
```

#### 1075. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10092` → after: `L10240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10240) · [Before (L10092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10092)

```diff
-       }), Bb.h) : dH())
+       }), xx.e) : WF())
```

#### 1076. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10102` → after: `L10250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10250) · [Before (L10102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10102)

```diff
-         Vh = "open" === bh ? kh.writeOpen(Bh, xh) : kh.writeClose(Bh, xh), Vh || hh.crash(Fx.r, `a socket ${bh} did not fit the net-in ring`)
+         Xm = "open" === xm ? Om.writeOpen(Qm, am) : Om.writeClose(Qm, am), Xm || mm.crash(Ca.o, `a socket ${xm} did not fit the net-in ring`)
```

#### 1077. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10126` → after: `L10274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10274) · [Before (L10126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10126)

```diff
-       return (0, Kx.y)(hh) && (0, Kx.A)(hh)
+       return (0, ta.y)(mm) && (0, ta.C)(mm)
```

#### 1078. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10130-L10133` → after: `L10278-L10281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10278-L10281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10278-L10281) · [Before (L10130-L10133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10130-L10133)

```diff
-       const Bh = (0, Kx.A)(hh),
-         xh = Bh ? (0, Kx.Rb)() : "",
-         Vh = (0, Kx.ub)(xh),
-         kh = (0, Kx.wb)(xh),
+       const Qm = (0, ta.C)(mm),
+         am = Qm ? (0, ta.Wb)() : "",
+         Xm = (0, ta.zb)(am),
+         Om = (0, ta.Db)(am),
```

#### 1079. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10135` → after: `L10283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10283) · [Before (L10135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10135)

```diff
-         vh = `No WebGPU or WebGL2, and WebGL1 lacks ${hh.missing.join(", ")}`;
+         gm = `No WebGPU or WebGL2, and WebGL1 lacks ${mm.missing.join(", ")}`;
```

#### 1080. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10138` → after: `L10286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10286) · [Before (L10138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10138)

```diff
-         detail: "" === xh ? vh : `${vh}; ${xh}`,
+         detail: "" === am ? gm : `${gm}; ${am}`,
```

#### 1081. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10158` → after: `L10306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10306) · [Before (L10158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10158)

```diff
-         console.warn(`${xn} stopping before the reload threw`, hh)
+         console.warn(`${Jc} stopping before the reload threw`, mm)
```

#### 1082. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10163` → after: `L10311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10311) · [Before (L10163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10163)

```diff
-       console.warn(`${xn} ${hh}: reloading once more onto the wasm client`), (0, fv.r)(), Xt()
+       console.warn(`${Jc} ${mm}: reloading once more onto the wasm client`), (0, Ng.u)(), hb()
```

#### 1083. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10167` → after: `L10315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10315) · [Before (L10167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10167)

```diff
-       return lT && "address" !== Ub.m.reason
+       return Ie && "address" !== zx.o.reason
```

#### 1084. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10180` → after: `L10328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10328) · [Before (L10180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10180)

```diff
-       return null !== (hh = null === (bh = gn) || void 0 === bh || null === (Bh = bh.textures) || void 0 === Bh ? void 0 : Bh.files()) && void 0 !== hh ? hh : null
+       return null !== (mm = null === (xm = Cc) || void 0 === xm || null === (Qm = xm.textures) || void 0 === Qm ? void 0 : Qm.files()) && void 0 !== mm ? mm : null
```

#### 1085. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10185` → after: `L10333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10333) · [Before (L10185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10185)

```diff
-         null !== bh && Promise.all([Promise.all([Bh.e(300), Bh.e(64)]).then((() => Bh(56093))), (0, fv.Z)()]).then((hh => {
+         null !== xm && Promise.all([Promise.all([Qm.e(302), Qm.e(64)]).then((() => Qm(55947))), (0, Ng.Q)()]).then((mm => {
```

#### 1086. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10190-L10191` → after: `L10338-L10339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10338-L10339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10338-L10339) · [Before (L10190-L10191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10190-L10191)

```diff
-           Bh(bh, MO.i, Vh, (hh => {
-             MO.i.setPageFiles(hh)
+           Qm(xm, Vg.e, Xm, (mm => {
+             Vg.e.setPageFiles(mm)
```

#### 1087. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10194` → after: `L10342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10342) · [Before (L10194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10194)

```diff
-           console.warn(`${xn} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, bh), hh()
+           console.warn(`${Jc} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, xm), mm()
```

#### 1088. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10200` → after: `L10348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10348) · [Before (L10200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10200)

```diff
-       console.warn(`${xn} ${hh}`, bh)
+       console.warn(`${Jc} ${mm}`, xm)
```

#### 1089. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10205` → after: `L10353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10353) · [Before (L10205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10205)

```diff
-         load: hh => Promise.all([Bh.e(300), Bh.e(79)]).then((() => Bh(56095))).then((bh => {
+         load: mm => Promise.all([Qm.e(302), Qm.e(79)]).then((() => Qm(55951))).then((xm => {
```

#### 1090. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10211` → after: `L10359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10359) · [Before (L10211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10211)

```diff
-         store: Gh.c,
+         store: rQ.e,
```

#### 1091. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10252` → after: `L10400`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10400) · [Before (L10252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10252)

```diff
-       }((hh => (0, sb.i)(hh) ? xt().request() : xt().forJoin()), hZ.b, Bt),
+       }((mm => (0, Nx.g)(mm) ? Pb().request() : Pb().forJoin()), uY.d, ub),
```

#### 1092. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10288` → after: `L10436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10436) · [Before (L10288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10288)

```diff
-           frameNowMs: () => so ? Qo : performance.now(),
+           frameNowMs: () => HK ? lK : performance.now(),
```

#### 1093. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10291` → after: `L10439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10439) · [Before (L10291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10291)

```diff
-             return null !== (hh = null === (bh = fo) || void 0 === bh ? void 0 : bh.reachInJoinedGame()) && void 0 !== hh ? hh : null
+             return null !== (mm = null === (xm = fK) || void 0 === xm ? void 0 : xm.reachInJoinedGame()) && void 0 !== mm ? mm : null
```

#### 1094. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10295` → after: `L10443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10443) · [Before (L10295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10295)

```diff
-             return null !== (hh = null === (bh = fo) || void 0 === bh ? void 0 : bh.implInJoinedGame()) && void 0 !== hh ? hh : null
+             return null !== (mm = null === (xm = fK) || void 0 === xm ? void 0 : xm.implInJoinedGame()) && void 0 !== mm ? mm : null
```

#### 1095. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10299` → after: `L10447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10447) · [Before (L10299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10299)

```diff
-             return null !== (hh = null === (bh = an) || void 0 === bh ? void 0 : bh.shaderPackSpotFrames()) && void 0 !== hh ? hh : null
+             return null !== (mm = null === (xm = zc) || void 0 === xm ? void 0 : xm.shaderPackSpotFrames()) && void 0 !== mm ? mm : null
```

#### 1096. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10307` → after: `L10455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10455) · [Before (L10307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10307)

```diff
-             return null !== (hh = null === (bh = ho) || void 0 === bh ? void 0 : bh.takeFailedMeshJobs()) && void 0 !== hh ? hh : 0
+             return null !== (mm = null === (xm = bK) || void 0 === xm ? void 0 : xm.takeFailedMeshJobs()) && void 0 !== mm ? mm : 0
```

#### 1097. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10317-L10318` → after: `L10465-L10469`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10465-L10469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10465-L10469) · [Before (L10317-L10318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10317-L10318)

```diff
-           mainStalled: (hh, bh, Bh, xh) => {
-             (0, ZV.reportMainStall)(hh, bh, Bh, xh, qn)
+           mainStalled: (mm, xm, Qm, am, Xm) => {
+             (0, AX.reportMainStall)(mm, xm, Qm, am, mK, Xm)
+           },
+           firstDrawn: mm => {
+             ke.firstDrawn(mm)
```

#### 1098. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10320` → after: `L10471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10471) · [Before (L10320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10320)

```diff
-           gM: hh => {
+           xW: mm => {
```

#### 1099. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10322` → after: `L10473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10473) · [Before (L10322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10322)

```diff
-             return null !== (bh = null === (Bh = JW) || void 0 === Bh || null === (xh = Bh.gM) || void 0 === xh ? void 0 : xh.call(Bh, hh)) && void 0 !== bh ? bh : -1
+             return null !== (xm = null === (Qm = jy) || void 0 === Qm || null === (am = Qm.xW) || void 0 === am ? void 0 : am.call(Qm, mm)) && void 0 !== xm ? xm : -1
```

#### 1100. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10326` → after: `L10477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10477) · [Before (L10326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10326)

```diff
-         console.error(`${xn} the frame telemetry didn't start`, kh)
+         console.error(`${Jc} the frame telemetry didn't start`, Om)
```

#### 1101. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10333-L10334` → after: `L10484-L10485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10484-L10485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10484-L10485) · [Before (L10333-L10334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10333-L10334)

```diff
-         const kh = QW && null !== (Bh = null === (xh = an) || void 0 === xh || null === (Vh = xh.lastHeader) || void 0 === Vh ? void 0 : Vh.renderPending) && void 0 !== Bh ? Bh : 0;
-         hh && QW && null !== an && (0, Ak.k)() && (0, Ak.s)(an.headerWord(kx.Z.GpuTimed), an.headerWord(kx.Z.GpuFrameUs)), (0, Ak.l)(bh, hh, Wt() && !(null !== Sv), kh)
+         const Om = py && null !== (Qm = null === (am = zc) || void 0 === am || null === (Xm = am.lastHeader) || void 0 === Xm ? void 0 : Xm.renderPending) && void 0 !== Qm ? Qm : 0;
+         mm && py && null !== zc && (0, Kn.i)() && (0, Kn.p)(zc.headerWord(ga.gb.GpuTimed), zc.headerWord(ga.gb.GpuFrameUs)), (0, Kn.l)(xm, mm, rb() && !(null !== Rg), Om)
```

#### 1102. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10336` → after: `L10487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10487) · [Before (L10336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10336)

```diff
-         (0, Ak.K)("frame", kh), console.error(`${xn} the quality steps stopped`, kh)
+         (0, Kn.M)("frame", Om), console.error(`${Jc} the quality steps stopped`, Om)
```

#### 1103. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10341` → after: `L10492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10492) · [Before (L10341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10341)

```diff
-       const bh = (0, hb.h)();
+       const xm = (0, Hm.g)();
```

#### 1104. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10355` → after: `L10506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10506) · [Before (L10355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10355)

```diff
-       console.error(`${xn} the frame telemetry threw: it stops`, hh)
+       console.error(`${Jc} the frame telemetry threw: it stops`, mm)
```

#### 1105. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10361` → after: `L10512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10512) · [Before (L10361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10361)

```diff
-         if (zo++, hh.kv === Vx.$c.ERROR && null !== Eo) {
+         if (xy++, mm.DK === na.Rc.ERROR && null !== ey) {
```

#### 1106. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10368` → after: `L10519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10519) · [Before (L10368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10368)

```diff
-         } else if (hh.kv === kx.Mc.ResumeComplete) {
+         } else if (mm.DK === ga.Wc.ResumeComplete) {
```

#### 1107. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10374` → after: `L10525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10525) · [Before (L10374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10374)

```diff
-       hh.phase === Vx.T.Left ? co = hh.conn : hh.phase === Vx.T.Activated && (null === (bh = fW) || void 0 === bh ? void 0 : bh.conn) === hh.conn ? fW.activated = !0 : hh.phase === Vx.T.Resumed ? function(hh) {
+       mm.phase === na.N.Left ? Qy = mm.conn : mm.phase === na.N.Activated && (null === (xm = Gy) || void 0 === xm ? void 0 : xm.conn) === mm.conn ? Gy.activated = !0 : mm.phase === na.N.Resumed ? function(mm) {
```

#### 1108. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10379` → after: `L10530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10530) · [Before (L10379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10379)

```diff
-         console.info(`${xn} the game resumed on conn ${hh}, waiting for its InitialInfo`);
+         console.info(`${Jc} the game resumed on conn ${mm}, waiting for its InitialInfo`);
```

#### 1109. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10384` → after: `L10535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10535) · [Before (L10384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10384)

```diff
-         }), Mb.c.apply({
+         }), Cx.d.apply({
```

#### 1110. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10388` → after: `L10539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10539) · [Before (L10388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10388)

```diff
-       }(hh.conn) : hh.phase === Vx.T.Held ? function(hh) {
+       }(mm.conn) : mm.phase === na.N.Held ? function(mm) {
```

#### 1111. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10391-L10392` → after: `L10542-L10543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10542-L10543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10542-L10543) · [Before (L10391-L10392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10391-L10392)

```diff
-           xh = null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.pendingHold) && void 0 !== bh ? bh : null;
-         if (null !== Bh && null !== xh && xh.conn === hh) return Bh.pendingHold = null, Bh.heldConn = hh, WW = 0, console.warn(`${xn} the core holds the game, reconnecting`), Bh.route.onDropped(xh.silent), void Bh.resume.onDropped(xh.token);
+           am = null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.pendingHold) && void 0 !== xm ? xm : null;
+         if (null !== Qm && null !== am && am.conn === mm) return Qm.pendingHold = null, Qm.heldConn = mm, Ty = 0, console.warn(`${Jc} the core holds the game, reconnecting`), Qm.route.onDropped(am.silent), void Qm.resume.onDropped(am.token);
```

#### 1112. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10396` → after: `L10547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10547) · [Before (L10396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10396)

```diff
-           null === bh || bh.isStopped || (console.info(`${xn} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), jH(bh, "close", hh))
+           null === xm || xm.isStopped || (console.info(`${Jc} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), Ob(xm, "close", mm))
```

#### 1113. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10398` → after: `L10549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10549) · [Before (L10398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10398)

```diff
-       }(hh.conn) : hh.phase === Vx.T.Closed && (null === (Bh = OW) || void 0 === Bh || null === (xh = Bh.pendingHold) || void 0 === xh ? void 0 : xh.conn) === hh.conn && (OW.heldConn === hh.conn ? function(hh) {
+       }(mm.conn) : mm.phase === na.N.Closed && (null === (Qm = Jy) || void 0 === Qm || null === (am = Qm.pendingHold) || void 0 === am ? void 0 : am.conn) === mm.conn && (Jy.heldConn === mm.conn ? function(mm) {
```

#### 1114. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10401` → after: `L10552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10552) · [Before (L10401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10401)

```diff
-         sH(hh, "refused"), console.info(`${xn} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
+         mb(mm, "refused"), console.info(`${Jc} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
```

#### 1115. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10404-L10407` → after: `L10555-L10558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10555-L10558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10555-L10558) · [Before (L10404-L10407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10404-L10407)

```diff
-       }(OW) : OW.pendingHold = null), hh.phase !== Vx.T.Held && hh.phase !== Vx.T.Left && hh.phase !== Vx.T.Closed || (RW.add(hh.conn), hh.conn === ZW && (ZW = 0));
-       const vh = Object.keys(Vx.T).find((bh => Vx.T[bh] === hh.phase)),
-         Zh = 0 === hh.code ? "" : ` (code ${hh.code})`;
-       console.info(`${xn} conn ${hh.conn}: ${null!==vh&&void 0!==vh?vh:hh.phase}${Zh}, ${zo} raw messages so far`), (null === (Vh = Ao) || void 0 === Vh ? void 0 : Vh.conn) !== hh.conn || hh.phase !== Vx.T.Left && hh.phase !== Vx.T.Closed || vH(null), bW !== hh.conn || hh.phase ! … [truncated]
+       }(Jy) : Jy.pendingHold = null), mm.phase !== na.N.Held && mm.phase !== na.N.Left && mm.phase !== na.N.Closed || (ky.add(mm.conn), mm.conn === Zy && (Zy = 0));
+       const gm = Object.keys(na.N).find((xm => na.N[xm] === mm.phase)),
+         Ym = 0 === mm.code ? "" : ` (code ${mm.code})`;
+       console.info(`${Jc} conn ${mm.conn}: ${null!==gm&&void 0!==gm?gm:mm.phase}${Ym}, ${xy} raw messages so far`), (null === (Xm = Ky) || void 0 === Xm ? void 0 : Xm.conn) !== mm.conn || mm.phase !== na.N.Left && mm.phase !== na.N.Closed || ZF(null), Vy !== mm.conn || mm.phase ! … [truncated]
```

#### 1116. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10411` → after: `L10562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10562) · [Before (L10411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10411)

```diff
-         (0, Ox.m)(Rh, `${xn} a connection listener threw`)
+         (0, Ya.o)(cm, `${Jc} a connection listener threw`)
```

#### 1117. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10417-L10422` → after: `L10568-L10573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10568-L10573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10568-L10573) · [Before (L10417-L10422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10417-L10422)

```diff
-       if ((0, fv.d)()) return;
-       (0, tv.e)(JW);
-       const vh = bh === Vx.id.WEBGPU,
-         Zh = xh === Vx.id.PIPELINE_FAILED ? "pipeline_failed" : "lost",
-         Rh = xh === Vx.id.RESTORE_LOST,
-         nh = (0, lx.k)(JW),
+       if ((0, Ng.g)()) return;
+       (0, Ug.b)(jy);
+       const gm = xm === na.dd.WEBGPU,
+         Ym = am === na.dd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
+         cm = am === na.dd.RESTORE_LOST,
+         Km = (0, Za.m)(jy),
```

#### 1118. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10424` → after: `L10575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10575) · [Before (L10424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10424)

```diff
-           let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, TB.n)((0, oB.e)()),
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, FQ.l)((0, KQ.h)()),
```

#### 1119. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10426` → after: `L10577`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10577) · [Before (L10426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10426)

```diff
-           return !("hidden" !== bh || void 0 === hh || !(0, mB.t)(hh)) && (0, lB.e)(CB, Bh, iB)
+           return !("hidden" !== xm || void 0 === mm || !(0, tQ.v)(mm)) && (0, AQ.f)(ZQ, Qm, kQ)
```

#### 1120. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10428` → after: `L10579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10579) · [Before (L10428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10428)

```diff
-         Th = vh && (0, TB.o)(pW.adapter, Bh, "lost" === Zh, Rh && !oh);
+         Fm = gm && (0, FQ.n)(My.adapter, Qm, "lost" === Ym, cm && !ym);
```

#### 1121. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10430` → after: `L10581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10581) · [Before (L10430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10430)

```diff
-       const Hh = vh && !oh ? (0, Kx.yb)(Zh, Vh, nh) : null;
+       const bm = gm && !ym ? (0, ta.Hb)(Ym, Xm, Km) : null;
```

#### 1122. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10433-L10434` → after: `L10584-L10585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10584-L10585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10584-L10585) · [Before (L10433-L10434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10433-L10434)

```diff
-         const bh = void 0 === nh ? "" : ` (${nh.message})`;
-         return void hh.crash(ZV.RENDER_RELOAD_SITE, new Error(`${(0,ZV.renderReloadMessage)("webgpu",Zh,Bh)} and ${Hh}${bh}`))
+         const xm = void 0 === Km ? "" : ` (${Km.message})`;
+         return void mm.crash(AX.RENDER_RELOAD_SITE, new Error(`${(0,AX.renderReloadMessage)("webgpu",Ym,Qm)} and ${bm}${xm}`))
```

#### 1123. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10437-L10438` → after: `L10588-L10589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10588-L10589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10588-L10589) · [Before (L10437-L10438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10437-L10438)

```diff
-       if ("lost" === Zh && (0, fv.A)(), !vh) {
-         if (mT.gaveUp(), !(0, Ub.i)()) {
+       if ("lost" === Ym && (0, Ng.y)(), !gm) {
+         if (Ne.gaveUp(), !(0, zx.j)()) {
```

#### 1124. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10440-L10441` → after: `L10591-L10592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10591-L10592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10591-L10592) · [Before (L10440-L10441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10440-L10441)

```diff
-           const bh = void 0 === nh ? "" : ` (${nh.message})`;
-           return void hh.crash(ZV.RENDER_RELOAD_SITE, new ZV.GraphicsLostError(`${(0,ZV.renderReloadMessage)(th,Zh,Bh)} and ${Ub.c}${bh}`))
+           const xm = void 0 === Km ? "" : ` (${Km.message})`;
+           return void mm.crash(AX.RENDER_RELOAD_SITE, new AX.GraphicsLostError(`${(0,AX.renderReloadMessage)(Vm,Ym,Qm)} and ${zx.e}${xm}`))
```

#### 1125. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10443-L10444` → after: `L10594-L10597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10594-L10597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10594-L10597) · [Before (L10443-L10444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10443-L10444)

```diff
-         console.warn(`${xn} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
-       }(0, ZV.reportRenderReload)(th, Bh, qn, {
+         console.warn(`${Jc} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
+       }
+       const Dm = oQ.e.fallback;
+       (0, AX.reportRenderReload)(Vm, Qm, mK, {
```

#### 1126. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10452` → after: `L10605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10605) · [Before (L10452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10452)

```diff
-         hiddenRestores: YB.b.restored,
+         hiddenRestores: oQ.e.restored,
```

#### 1127. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10454-L10455` → after: `L10607-L10608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10607-L10608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10607-L10608) · [Before (L10454-L10455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10454-L10455)

```diff
-         hiddenRestoreFallback: xh === Vx.id.LOST ? YB.b.fallback : null
-       }), (0, fv.r)();
+         hiddenRestoreFallback: am === na.dd.LOST || "unshown" === Dm || "no_ground" === Dm ? Dm : null
+       }), (0, Ng.u)();
```

#### 1128. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10459` → after: `L10612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10612) · [Before (L10459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10459)

```diff
-       (0, Wh.f)() ? (0, xB.g)().then(fh): fh()
+       (0, em.g)() ? (0, aQ.e)().then(um): um()
```

#### 1129. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10463-L10464` → after: `L10616-L10617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10616-L10617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10616-L10617) · [Before (L10463-L10464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10463-L10464)

```diff
-       (0, fv.r)(), wT.forget(), null === Ao && null === Eo || (0, JV.g)(), queueMicrotask((() => {
-         UH(), (0, Wh.f)() && KT.hold(!0), Xt()
+       (0, Ng.u)(), we.forget(), null === Ky && null === ey || (0, WX.d)(), queueMicrotask((() => {
+         Kb(), (0, em.g)() && Ue.hold(!0), hb()
```

#### 1130. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10470` → after: `L10623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10623) · [Before (L10470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10470)

```diff
-         (0, xB.i)().then(Wb.f)
+         (0, aQ.h)().then(Kx.g)
```

#### 1131. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10472` → after: `L10625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10625) · [Before (L10472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10472)

```diff
-       (0, ZV.flushCrashReports)(Wb.b).then(hh, hh)
+       (0, AX.flushCrashReports)(Kx.d).then(mm, mm)
```

#### 1132. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10493` → after: `L10646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10646) · [Before (L10493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10493)

```diff
-         vh && "all" !== xh && !document.hidden && hf("backlog", `a shown tab's net-in is ${hh.rings.net.cursor} bytes behind: one frame reads it all`);
+         gm && "all" !== am && !document.hidden && VV("backlog", `a shown tab's net-in is ${mm.rings.net.cursor} bytes behind: one frame reads it all`);
```

#### 1133. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10503` → after: `L10656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10656) · [Before (L10503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10503)

```diff
-           co = null, Do = !1, (0, GB.C)(), null === (vh = Oo) || void 0 === vh || vh.beforeFrame(), RO(Qo, hh), (0, GB.y)(Qo, it), Fo = !0;
+           Qy = null, ay = !1, (0, jQ.C)(), null === (gm = AK) || void 0 === gm || gm.beforeFrame(), kn(lK, mm), (0, jQ.v)(lK, Bb), RK = !0;
```

#### 1134. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10506` → after: `L10659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10659) · [Before (L10506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10506)

```diff
-           null !== zn && null !== YB.b.beforeFrame(zn, Qo, "game", fh) && (null === (Kh = IW) || void 0 === Kh || Kh(hh));
+           null !== xK && null !== oQ.e.beforeFrame(xK, lK, "game", Dm) && (null === (Pm = Wy) || void 0 === Pm || Pm(mm));
```

#### 1135. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10509` → after: `L10662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10662) · [Before (L10509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10509)

```diff
-           So = Wh ? Jo : Io;
+           qK = em ? jK : WK;
```

#### 1136. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10525-L10526` → after: `L10678-L10679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10678-L10679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10678-L10679) · [Before (L10525-L10526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10525-L10526)

```diff
-           qW.observe(null !== (Rh = null === (nh = hh.lastHeader) || void 0 === nh ? void 0 : nh.chunksCancelled) && void 0 !== Rh ? Rh : 0);
-           const Ch = (0, XB.d)(lh);
+           me.observe(null !== (cm = null === (Km = mm.lastHeader) || void 0 === Km ? void 0 : Km.chunksCancelled) && void 0 !== cm ? cm : 0);
+           const Zm = (0, uQ.e)(Am);
```

#### 1137. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10530-L10531` → after: `L10683-L10693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10683-L10693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10683-L10693) · [Before (L10530-L10531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10530-L10531)

```diff
-           Ch && ((0, yb.e)(), (0, oB.b)(Qo), ao = Qo, vT.frame(Qo), XT.end());
-           !Oh && (0, Ak.k)() && (0, Ak.t)(performance.now() - Hh, Wh);
+           if (Zm) {
+             if ((0, Wx.d)(), (0, KQ.d)(lK), zK = lK, oQ.e.restoring) {
+               const xm = oQ.e.gameDrew(lK, function(mm) {
+                 var xm, Qm, am;
+                 if (null === Ky || re !== Ky) return "joining";
+                 return (0, oQ.h)(Rb(), null !== (xm = null === (Qm = mm.lastHeader) || void 0 === Qm ? void 0 : Qm.renderPending) && void 0 !== xm ? xm : 0, !0 === (null === (am = Rc) || void 0 === am ? void 0 : am.isRestoring))
+               }(mm));
+               null !== xm && (0, AX.reportHiddenRestoreDrew)(oQ.e.restored, xm)
+             }
+             Ae.frame(lK), he.end()
+           }!nm && (0, Kn.i)() && (0, Kn.r)(performance.now() - bm, em);
```

#### 1138. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10542` → after: `L10704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10704) · [Before (L10542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10542)

```diff
-           null !== co && (null === ih || void 0 === ih ? void 0 : ih.conn) === co && Gt(ih, Bb.n);
+           null !== Qy && (null === km || void 0 === km ? void 0 : km.conn) === Qy && gV(km, xx.k);
```

#### 1139. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10544` → after: `L10706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10706) · [Before (L10544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10544)

```diff
-             const bh = TT.frame(WT, hh.headerWord(kx.Z.LoadSteps));
+             const xm = de.frame(re, mm.headerWord(ga.gb.LoadSteps));
```

#### 1140. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10547` → after: `L10709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10709) · [Before (L10547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10547)

```diff
-               Ao === bh && WT !== bh && (0, th.C)()
+               Ky === xm && re !== xm && (0, Vm.u)()
```

#### 1141. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10551-L10552` → after: `L10713-L10714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10713-L10714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10713-L10714) · [Before (L10551-L10552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10551-L10552)

```diff
-             const bh = 0 !== (hh.headerWord(kx.Z.LoadSteps) & kx.fb.JoinPreload);
-             bh !== hW && (hW = bh, (0, ZV.setCrashAdPreload)(bh), (0, HV.Z)())
+             const xm = 0 !== (mm.headerWord(ga.gb.LoadSteps) & ga.ub.JoinPreload);
+             xm !== by && (by = xm, (0, AX.setCrashAdPreload)(xm), (0, rX.Y)())
```

#### 1142. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10556-L10557` → after: `L10718-L10719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10718-L10719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10718-L10719) · [Before (L10556-L10557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10556-L10557)

```diff
-             const Zh = hh.headerWord(kx.Z.LoadSteps);
-             null === VT || WT === Ao && !VT.frame(Qo, 0 !== (Zh & kx.jb.TerrainDrawn)) || (VT = null);
+             const Ym = mm.headerWord(ga.gb.LoadSteps);
+             null === Pe || re === Ky && !Pe.frame(lK, 0 !== (Ym & ga.wb.TerrainDrawn)) || (Pe = null);
```

#### 1143. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10560` → after: `L10722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10722) · [Before (L10560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10560)

```diff
-             if (0 === (Zh & kx.fb.PlayerBound)) return;
+             if (0 === (Ym & ga.ub.PlayerBound)) return;
```

#### 1144. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10565-L10569` → after: `L10727-L10731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10727-L10731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10727-L10731) · [Before (L10565-L10569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10565-L10569)

```diff
-             const oh = null !== (xh = null === Rh || void 0 === Rh ? void 0 : Rh.firstView) && void 0 !== xh ? xh : Vx.ob.NotYet;
-             if (QW && oh === Vx.ob.NotYet) return void(0, sV.n)();
-             const Wh = !0 === (null === (Vh = (0, hb.h)()) || void 0 === Vh ? void 0 : Vh.isSessionLive);
-             if (AW && (0, fv.F)()) {
-               const hh = Wh && !document.hidden && 0 !== (Zh & kx.fb.ProgramsAlone);
+             const ym = null !== (am = null === cm || void 0 === cm ? void 0 : cm.firstView) && void 0 !== am ? am : na.eb.NotYet;
+             if (py && ym === na.eb.NotYet) return void(0, mO.k)();
+             const em = !0 === (null === (Xm = (0, Hm.g)()) || void 0 === Xm ? void 0 : Xm.isSessionLive);
+             if (Ke && (0, Ng.A)()) {
+               const mm = em && !document.hidden && 0 !== (Ym & ga.ub.ProgramsAlone);
```

#### 1145. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10574` → after: `L10736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10736) · [Before (L10574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10574)

```diff
-             WT = Ao, XT.shown(), (0, Bv.e)().view(), QW && null !== kW && (0, XO.g)(kW.game, null !== (Th = hh.firstViewTerrainCodes()) && void 0 !== Th ? Th : []);
+             re = Ky, mm.noteFirstView(), he.shown(), (0, Jg.d)().view(), py && null !== ty && (0, hn.h)(ty.game, null !== (Fm = mm.firstViewTerrainCodes()) && void 0 !== Fm ? Fm : []);
```

#### 1146. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10579-L10580` → after: `L10741-L10742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10741-L10742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10741-L10742) · [Before (L10579-L10580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10579-L10580)

```diff
-                   (0, sV.j)((() => {
-                     Ao === Hh && (0, th.y)(hh)
+                   (0, mO.i)((() => {
+                     Ky === bm && (0, Vm.s)(mm)
```

#### 1147. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10592-L10593` → after: `L10754-L10755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10754-L10755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10754-L10755) · [Before (L10592-L10593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10592-L10593)

```diff
-               }(), cB(Hh, Kf), AW) return void((0, fv.F)() && (0, th.T)(hT.ms));
-             AW = !0, (0, ZV.countGlOpenBack)(), ZT.done(), vT.shown(), performance.mark(Nv.e), null === (Oh = GW) || void 0 === Oh || Oh.view(), (0, nk.m)("render") && Promise.all([Bh.e(106), Bh.e(67)]).then((() => Bh(8104))).then((hh => {
+               }(), lQ(bm, UV), Ke) return void((0, Ng.A)() && (0, Vm.H)(be.ms));
+             Ke = !0, (0, AX.countGlOpenBack)(), Ze.done(), Ae.shown(), performance.mark(mY.e), null === (nm = ne) || void 0 === nm || nm.view(), (0, SO.o)("render") && Promise.all([Qm.e(107), Qm.e(67)]).then((() => Qm(8245))).then((mm => {
```

#### 1148. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10603` → after: `L10765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10765) · [Before (L10603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10603)

```diff
-             null !== Kh && (0, th.rb)("wasm_view_links", fh, (0, Xh.Qc)(Kh));
+             null !== Pm && (0, Vm.db)("wasm_view_links", Dm, (0, um.Ec)(Pm));
```

#### 1149. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10606-L10607` → after: `L10768-L10769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10768-L10769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10768-L10769) · [Before (L10606-L10607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10606-L10607)

```diff
-               lh = QW ? hh.readFirstViewWait(mh, null !== wh && void 0 !== wh ? wh : 0) : null;
-             null !== lh && (0, th.nb)(lh);
+               Am = py ? mm.readFirstViewWait(tm, null !== Jm && void 0 !== Jm ? Jm : 0) : null;
+             null !== Am && (0, Vm.bb)(Am);
```

#### 1150. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10610-L10611` → after: `L10772-L10773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10772-L10773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10772-L10773) · [Before (L10610-L10611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10610-L10611)

```diff
-             if (QW && oh !== Vx.ob.Drawn) {
-               const bh = oh === Vx.ob.HeldBackstop ? "held_draws" : "long",
+             if (py && ym !== na.eb.Drawn) {
+               const xm = ym === na.eb.HeldBackstop ? "held_draws" : "long",
```

#### 1151. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10615` → after: `L10777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10777) · [Before (L10615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10615)

```diff
-               if (console.warn(`${xn} playable at ${fh} ms on the first view's ${bh} backstop, ${Bh}: it wasn't drawn whole in time`), Ch = {
+               if (console.warn(`${Jc} playable at ${Dm} ms on the first view's ${xm} backstop, ${Qm}: it wasn't drawn whole in time`), Zm = {
```

#### 1152. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10618` → after: `L10780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10780) · [Before (L10618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10618)

```diff
-                 }, (0, th.rb)("wasm_view_backstop", fh, `${bh}:${Bh}`), "held_draws" === bh && (kT = function(hh, bh) {
+                 }, (0, Vm.db)("wasm_view_backstop", Dm, `${xm}:${Qm}`), "held_draws" === xm && (te = function(mm, xm) {
```

#### 1153. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10620` → after: `L10782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10782) · [Before (L10620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10620)

```diff
-                   return (0, th.jb)({
+                   return (0, Vm._)({
```

#### 1154. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10626-L10627` → after: `L10788-L10789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10788-L10789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10788-L10789) · [Before (L10626-L10627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10626-L10627)

```diff
-                 const bh = null !== (ih = null === (Yh = kW) || void 0 === Yh ? void 0 : Yh.game) && void 0 !== ih ? ih : "";
-                 VT = new SV.b((() => {
+                 const xm = null !== (km = null === (om = ty) || void 0 === om ? void 0 : om.game) && void 0 !== km ? km : "";
+                 Pe = new jX.c((() => {
```

#### 1155. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10641` → after: `L10803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10803) · [Before (L10641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10641)

```diff
-                         zZ: Wh
+                         cK: em
```

#### 1156. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10647` → after: `L10809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10809) · [Before (L10647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10647)

```diff
-                       worldgen: null !== (xh = null === (Vh = An) || void 0 === Vh ? void 0 : Vh.state) && void 0 !== xh ? xh : "idle",
+                       worldgen: null !== (am = null === (Xm = KK) || void 0 === Xm ? void 0 : Xm.state) && void 0 !== am ? am : "idle",
```

#### 1157. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10649` → after: `L10811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10811) · [Before (L10649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10649)

```diff
-                       pingSentId: hh.headerWord(kx.Z.PingSent),
+                       pingSentId: mm.headerWord(ga.gb.PingSent),
```

#### 1158. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10651` → after: `L10813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10813) · [Before (L10651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10651)

```diff
-                       pingAnswered: null !== (kh = null === (Oh = DW) || void 0 === Oh ? void 0 : Oh.lastAnsweredPing()) && void 0 !== kh ? kh : null,
+                       pingAnswered: null !== (Om = null === (nm = ae) || void 0 === nm ? void 0 : nm.lastAnsweredPing()) && void 0 !== Om ? Om : null,
```

#### 1159. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10657` → after: `L10819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10819) · [Before (L10657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10657)

```diff
-                   }(hh), qn), (0, rb.q)("noTerrain")
+                   }(mm), mK), (0, qx.m)("noTerrain")
```

#### 1160. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10660` → after: `L10822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10822) · [Before (L10660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10660)

```diff
-             } else console.info(`${xn} playable at ${fh} ms${QW?"":" (no renderer)"}`);
+             } else console.info(`${Jc} playable at ${Dm} ms${py?"":" (no renderer)"}`);
```

#### 1161. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10674-L10677` → after: `L10836-L10839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10836-L10839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10836-L10839) · [Before (L10674-L10677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10674-L10677)

```diff
-               console.error(`${xn} item sprites didn't load, so item particles show the missing texture`, hh)
-             })), DO.d.warm()
-           }(hh), Ch && null !== Ao && 0 !== (hh.headerWord(kx.Z.LoadSteps) & kx.jb.MeshLanded) && (HT = Ao), (0, jO.l)(null !== Ao && HT === Ao && WT !== Ao), (0, jO.n)(null !== Ao), (0, jO.q)(null !== Ao && WT === Ao));
-           (0, Fx.M)(hh, {
+               console.error(`${Jc} item sprites didn't load, so item particles show the missing texture`, mm)
+             })), gg.b.warm()
+           }(mm), Zm && null !== Ky && 0 !== (mm.headerWord(ga.gb.LoadSteps) & ga.wb.MeshLanded) && (se = Ky), (0, Yg.m)(null !== Ky && se === Ky && re !== Ky), (0, Yg.n)(null !== Ky), (0, Yg.o)(null !== Ky && re === Ky));
+           (0, Ca.O)(mm, {
```

#### 1162. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10684` → after: `L10846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10846) · [Before (L10684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10684)

```diff
-               (0, kO.e)(bh)
+               (0, tn.b)(xm)
```

#### 1163. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10686-L10687` → after: `L10848-L10849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10848-L10849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10848-L10849) · [Before (L10686-L10687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10686-L10687)

```diff
-               if ((0, Ox.g)(Yh)) {
-                 hh.crashOn(Fx.j, Yh);
+               if ((0, Ya.k)(om)) {
+                 mm.crashOn(Ca.i, om);
```

#### 1164. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10690` → after: `L10852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10852) · [Before (L10690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10690)

```diff
-               console.error(`${vO} an input action listener threw`, Yh)
+               console.error(`${An} an input action listener threw`, om)
```

#### 1165. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10702` → after: `L10864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10864) · [Before (L10702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10702)

```diff
-       console.error(`${xn} a frame-start listener threw`, hh)
+       console.error(`${Jc} a frame-start listener threw`, mm)
```

#### 1166. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10711` → after: `L10873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10873) · [Before (L10711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10711)

```diff
-       console.error(`${xn} a before-frame listener threw`, hh)
+       console.error(`${Jc} a before-frame listener threw`, mm)
```

#### 1167. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10727-L10728` → after: `L10889-L10890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10889-L10890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10889-L10890) · [Before (L10727-L10728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10727-L10728)

```diff
-         bound: 0 !== (vh & kx.fb.PlayerBound),
-         preload: 0 !== (vh & kx.fb.JoinPreload),
+         bound: 0 !== (gm & ga.ub.PlayerBound),
+         preload: 0 !== (gm & ga.ub.JoinPreload),
```

#### 1168. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10730` → after: `L10892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10892) · [Before (L10730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10730)

```diff
-         renderPending: null !== (bh = null === (Bh = xh.lastHeader) || void 0 === Bh ? void 0 : Bh.renderPending) && void 0 !== bh ? bh : 0,
+         renderPending: null !== (xm = null === (Qm = am.lastHeader) || void 0 === Qm ? void 0 : Qm.renderPending) && void 0 !== xm ? xm : 0,
```

#### 1169. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10732` → after: `L10894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10894) · [Before (L10732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10732)

```diff
-         canvasEmpty: null !== cW && (0, aV.i)(cW.element, cW.canvas)
+         canvasEmpty: null !== Qe && (0, qX.f)(Qe.element, Qe.canvas)
```

#### 1170. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10734` → after: `L10896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10896) · [Before (L10734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10734)

```diff
-       Zh.bound && null === Zh.wait && console.warn(`${xn} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ZV.reportFirstViewUnshown)(oT, Vh, Zh, Oh, qn), "hidden" !== hh && "pagehide" !== hh || (0, ZV.flushCrashReports)(Wb.b)
+       Ym.bound && null === Ym.wait && console.warn(`${Jc} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, AX.reportFirstViewUnshown)(Te, Xm, Ym, nm, mK), "hidden" !== mm && "pagehide" !== mm || (0, AX.flushCrashReports)(Kx.d)
```

#### 1171. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10746` → after: `L10908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10908) · [Before (L10746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10746)

```diff
-       return (0, zx.b)(performance.now()) ? "ad" : "hidden"
+       return (0, mX.e)(performance.now()) ? "ad" : "hidden"
```

#### 1172. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10751` → after: `L10913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10913) · [Before (L10751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10751)

```diff
-       return !0 === (null === (hh = an) || void 0 === hh ? void 0 : hh.isStopped) || pT || (0, fv.d)()
+       return !0 === (null === (mm = zc) || void 0 === mm ? void 0 : mm.isStopped) || ie || (0, Ng.g)()
```

#### 1173. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10756` → after: `L10918`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10918) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10918)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10918) · [Before (L10756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10756)

```diff
-       return null !== (hh = null !== (bh = null === (Bh = kW) || void 0 === Bh ? void 0 : Bh.game) && void 0 !== bh ? bh : uo) && void 0 !== hh ? hh : ""
+       return null !== (mm = null !== (xm = null === (Qm = ty) || void 0 === Qm ? void 0 : Qm.game) && void 0 !== xm ? xm : Fy) && void 0 !== mm ? mm : ""
```

#### 1174. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10760` → after: `L10922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10922) · [Before (L10760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10760)

```diff
-       RT || (RT = !0, ZT.start(performance.now(), document.hidden, cn && null !== an ? "core_ready" : "boot") && (nT = !0, document.addEventListener("visibilitychange", Nt), window.addEventListener("pagehide", gt), lT && (Zh.i.subscribe("leftPlayPage", (() => {
+       oe || (oe = !0, Ze.start(performance.now(), document.hidden, QK && null !== zc ? "core_ready" : "boot") && (Se = !0, document.addEventListener("visibilitychange", Lb), window.addEventListener("pagehide", Cb), Ie && (Ym.k.subscribe("leftPlayPage", (() => {
```

#### 1175. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L10762` → after: `L10924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R10924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L10924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10924) · [Before (L10762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L10762)

```diff
-       })), Zh.i.subscribe("joinFailed", (() => {
+       })), Ym.k.subscribe("joinFailed", (() => {
```
