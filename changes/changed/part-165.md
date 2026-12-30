# Changed — Bundle Modifications Report (Part 165 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `165 / 182` (**380** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 164](part-164.md) · [Part 166 →](part-166.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (1457 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226)

#### 92. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L680` → after: `L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L681) · [Before (L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L680)

```diff
-         (null === (hh = xh) || void 0 === hh ? void 0 : hh.buffer) === Bh && xh.byteOffset === bh || (xh = (0, Xh.f)(Bh, bh, Kh.s.BYTES, 8, "the audio view"), this.audioView = xh), xh && this.audio.applyListener(xh)
+         (null === (mm = am) || void 0 === mm ? void 0 : mm.buffer) === Qm && am.byteOffset === xm || (am = (0, um.h)(Qm, xm, Pm.y.BYTES, 8, "the audio view"), this.audioView = am), am && this.audio.applyListener(am)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L683` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L684) · [Before (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L683)

```diff
-         return this.indexById.get("number" === typeof hh ? hh : +hh)
+         return this.indexById.get("number" === typeof mm ? mm : +mm)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L686` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L687) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L686)

```diff
-         return hh !== Kh.dd && hh === Kh.r.localId(this.apiView, 0)
+         return mm !== Pm.gd && mm === Pm.u.localId(this.apiView, 0)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L690` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L691) · [Before (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L690)

```diff
-         return this.readPosition("number" === typeof hh ? hh : +hh, bh) ? bh : null
+         return this.readPosition("number" === typeof mm ? mm : +mm, xm) ? xm : null
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L695` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L696) · [Before (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L695)

```diff
-           for (let hh = 0; hh < 3; hh++) bh[hh] = Kh.r.localPos(Bh, 0, hh);
+           for (let mm = 0; mm < 3; mm++) xm[mm] = Pm.u.localPos(Qm, 0, mm);
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L705` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L706) · [Before (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L705)

```diff
-         for (let kh = 0; kh < 3; kh++) bh[kh] = this.render[Vh + kh] + Kh.r.origin(Bh, 0, kh);
+         for (let Om = 0; Om < 3; Om++) xm[Om] = this.render[Xm + Om] + Pm.u.origin(Qm, 0, Om);
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L716` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L717) · [Before (L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L716)

```diff
-         return 0 === Bh ? null : 0 !== (Bh & Kh.le.Alive)
+         return 0 === Qm ? null : 0 !== (Qm & Pm.re.Alive)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L720` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L721) · [Before (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L720)

```diff
-         return void 0 === bh ? this.isLocal("number" === typeof hh ? hh : +hh) ? "Player" : null : Lh(this.kinds[bh])
+         return void 0 === xm ? this.isLocal("number" === typeof mm ? mm : +mm) ? "Player" : null : Tm(this.kinds[xm])
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L723` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L724) · [Before (L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L723)

```diff
-         if (bh >= 1048576) throw new Xh.c(`entity ${hh} spawned at index ${bh}`);
+         if (xm >= 1048576) throw new um.d(`entity ${mm} spawned at index ${xm}`);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L728` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L729) · [Before (L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L728)

```diff
-         return this.indexById.get(hh) === bh && (this.indexById.delete(hh), Bh = !0), bh < this.serverIds.length && this.serverIds[bh] === hh && (this.serverIds[bh] = Kh.dd, this.kinds[bh] = 0, this.idStr[bh] = null), Bh
+         return this.indexById.get(mm) === xm && (this.indexById.delete(mm), Qm = !0), xm < this.serverIds.length && this.serverIds[xm] === mm && (this.serverIds[xm] = Pm.gd, this.kinds[xm] = 0, this.idStr[xm] = null), Qm
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L735` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L736) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L735)

```diff
-         const xh = new Int32Array(Bh).fill(Kh.dd);
+         const am = new Int32Array(Qm).fill(Pm.gd);
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L747` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R748) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L748) · [Before (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L747)

```diff
-         this.buffer = hh, this.viewPtr < 0 && (this.viewPtr = this.core.G9()), this.view = new DataView(hh, this.viewPtr, Kh.r.BYTES), this.rereadDirectory()
+         this.buffer = mm, this.viewPtr < 0 && (this.viewPtr = this.core.Mq()), this.view = new DataView(mm, this.viewPtr, Pm.u.BYTES), this.rereadDirectory()
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L752` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L753) · [Before (L752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L752)

```diff
-       return hh >>> Kh.c === Kh.o.Item
+       return mm >>> Pm.c === Pm.q.Item
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L757` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L758) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L757)

```diff
-       const xh = hh & Kh.f;
+       const am = mm & Pm.e;
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L759-L763` → after: `L760-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R760) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L760-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L760-L764) · [Before (L759-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L759-L763)

```diff
-         case Kh.o.Lifeform:
-           return null !== (bh = Wh.h[xh]) && void 0 !== bh ? bh : null;
-         case Kh.o.Throwable:
-           return null !== (Bh = th[xh]) && void 0 !== Bh ? Bh : null;
-         case Kh.o.Mesh:
+         case Pm.q.Lifeform:
+           return null !== (xm = em.f[am]) && void 0 !== xm ? xm : null;
+         case Pm.q.Throwable:
+           return null !== (Qm = Vm[am]) && void 0 !== Qm ? Qm : null;
+         case Pm.q.Mesh:
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L765` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L766) · [Before (L765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L765)

```diff
-         case Kh.o.Audio:
+         case Pm.q.Audio:
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L767` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L768) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L767)

```diff
-         case Kh.o.Item:
+         case Pm.q.Item:
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L776` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L777) · [Before (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L776)

```diff
-       if (Bh < fh.Nd.HEAD_BYTES) return null;
+       if (Qm < Dm.Sd.HEAD_BYTES) return null;
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L780-L781` → after: `L781-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L781-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L781-L782) · [Before (L780-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L780-L781)

```diff
-         Oh = fh.Nd.HEAD_BYTES + (0, fh.Ce)(Vh);
-       if (xh !== fh.Nd.UPDATE && xh !== fh.Nd.REMOVE || Vh > Bh || Oh + kh > Bh) return null;
+         nm = Dm.Sd.HEAD_BYTES + (0, Dm.He)(Xm);
+       if (am !== Dm.Sd.UPDATE && am !== Dm.Sd.REMOVE || Xm > Qm || nm + Om > Qm) return null;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L788` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L789) · [Before (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L788)

```diff
-         name: vh(fh.Nd.HEAD_BYTES, Vh),
+         name: gm(Dm.Sd.HEAD_BYTES, Xm),
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L794-L805` → after: `L795-L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L795-L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L795-L806) · [Before (L794-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L794-L805)

```diff
-       return new Xh.c(`event ${hh} at ${bh} of ${Bh} bytes`)
-     }
-     var Jh = Bh(43086),
-       Sh = Bh(734),
-       ah = Bh(44466);
-     var Nh = Bh(14167),
-       gh = Bh(42950),
-       Fh = Bh(2662),
-       sh = Bh(13467),
-       qh = Bh(44801),
-       zh = Bh(2598),
-       ch = Bh(42866);
+       return new um.d(`event ${mm} at ${xm} of ${Qm} bytes`)
+     }
+     var Gm = Qm(43041),
+       fm = Qm(715),
+       hm = Qm(44467);
+     var Um = Qm(14132),
+       Nm = Qm(42900),
+       wm = Qm(2711),
+       Im = Qm(13502),
+       Em = Qm(44748),
+       Bm = Qm(2651),
+       pm = Qm(42797);
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L842` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L843) · [Before (L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L842)

```diff
-     var Hb = Bh(43127);
+     var bx = Qm(43091);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L847` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L848) · [Before (L847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L847)

```diff
-       return Math.abs(bh - Vh) < 1e-9 ? bh : Vh
+       return Math.abs(xm - Xm) < 1e-9 ? xm : Xm
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L851` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R852) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L852) · [Before (L851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L851)

```diff
-         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.fC = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
+         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.xJ = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L896` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L897) · [Before (L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L896)

```diff
-           this.phase = "hold", this.fC = 0, xh = Math.max(0, hh - Vh), Bh = !0
+           this.phase = "hold", this.xJ = 0, am = Math.max(0, mm - Xm), Qm = !0
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L900-L901` → after: `L901-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L901-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L901-L902) · [Before (L900-L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L900-L901)

```diff
-           this.fC += xh;
-           const hh = Math.min(this.fC - this.holdMs, this.sinceTurnMs - bb);
+           this.xJ += am;
+           const mm = Math.min(this.xJ - this.holdMs, this.sinceTurnMs - Qx);
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L909-L910` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L910-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L910-L911) · [Before (L909-L910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L909-L910)

```diff
-       YF: 0,
-       SF: 0
+       jU: 0,
+       mN: 0
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L946` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L947) · [Before (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L946)

```diff
-       return "string" === typeof hh ? hh : wb(hh, 3) ? pb(hh) : void 0
+       return "string" === typeof mm ? mm : Jx(mm, 3) ? rx(mm) : void 0
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L972` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L973) · [Before (L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L972)

```diff
-       if (void 0 !== hh) return "string" === typeof hh ? Cb.includes(hh) ? hh : void 0 : wb(hh, 4) ? [Qb(hh[0], 0, 1, 0), Qb(hh[1], ob, Wb, 0), Qb(hh[2], 0, 1, 1), Qb(hh[3], ob, Wb, 1)] : "linear"
+       if (void 0 !== mm) return "string" === typeof mm ? Zx.includes(mm) ? mm : void 0 : Jx(mm, 4) ? [Sx(mm[0], 0, 1, 0), Sx(mm[1], yx, ex, 0), Sx(mm[2], 0, 1, 1), Sx(mm[3], yx, ex, 1)] : "linear"
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L992` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L993) · [Before (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L992)

```diff
-         holdMs: Qb(null !== (bh = hh.holdMs) && void 0 !== bh ? bh : 0, 0, Bh, 0),
+         holdMs: Sx(null !== (xm = mm.holdMs) && void 0 !== xm ? xm : 0, 0, Qm, 0),
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1029-L1030` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1030-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1030-L1031) · [Before (L1029-L1030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1029-L1030)

```diff
-     var jb = Bh(43130),
-       eb = Bh(4644);
+     var Mx = Qm(43094),
+       ix = Qm(4830);
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1038` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1039) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1039) · [Before (L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1038)

```diff
-       return null !== (Bh = hh.fov) && void 0 !== Bh ? Bh : bh.getDefaultFov()
+       return null !== (Qm = mm.fov) && void 0 !== Qm ? Qm : xm.getDefaultFov()
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1053` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1054) · [Before (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1053)

```diff
-         this.settings = hh, this.IW = bh, this.targets = Bh, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.gJ = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
+         this.settings = mm, this.Jy = xm, this.targets = Qm, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.uG = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1057-L1060` → after: `L1058-L1061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1058-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1058-L1061) · [Before (L1057-L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1057-L1060)

```diff
-           heading: (0, ch.r)((0, zh.e)(null !== (Vh = hh.viewHeading) && void 0 !== Vh ? Vh : 0)),
-           pitch: (0, ch.i)((0, zh.e)(null !== (kh = hh.viewElevation) && void 0 !== kh ? kh : 45))
-         }, this.closestDistance = null !== (Oh = hh.closestDistance) && void 0 !== Oh ? Oh : Math.min(6, null !== (vh = hh.furthestDistance) && void 0 !== vh ? vh : 1 / 0), this.furthestDistance = null !== (Zh = hh.furthestDistance) && void 0 !== Zh ? Zh : Math.max(64, this.close … [truncated]
-         const Rh = (0, ch.f)(this.base.heading, this.base.pitch, this.forward),
+           heading: (0, pm.r)((0, Bm.g)(null !== (Xm = mm.viewHeading) && void 0 !== Xm ? Xm : 0)),
+           pitch: (0, pm.l)((0, Bm.g)(null !== (Om = mm.viewElevation) && void 0 !== Om ? Om : 45))
+         }, this.closestDistance = null !== (nm = mm.closestDistance) && void 0 !== nm ? nm : Math.min(6, null !== (gm = mm.furthestDistance) && void 0 !== gm ? gm : 1 / 0), this.furthestDistance = null !== (Ym = mm.furthestDistance) && void 0 !== Ym ? Ym : Math.max(64, this.close … [truncated]
+         const cm = (0, pm.i)(this.base.heading, this.base.pitch, this.forward),
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1067-L1070` → after: `L1068-L1071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1068-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1068-L1071) · [Before (L1067-L1070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1067-L1070)

```diff
-         this.placeGoal(null !== (xh = this.settings.fov) && void 0 !== xh ? xh : this.IW.getBaseFov()), this.goal[4] = (0, ch.v)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
-         const kh = null !== (Vh = this.settings.smoothMs) && void 0 !== Vh ? Vh : 400;
-         !this.started || kh < 1 ? (Gb(this.goal, this.smoothed), this.gJ.fill(0), this.started = !0) : Pb(this.smoothed, this.gJ, this.goal, kh, hh), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, ch.i)(this.smoothed[5]), bh.apply(this.angles, Bh);
-         const Oh = (0, ch.f)(Bh.heading, Bh.pitch, this.forward);
+         this.placeGoal(null !== (am = this.settings.fov) && void 0 !== am ? am : this.Jy.getBaseFov()), this.goal[4] = (0, pm.z)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
+         const Om = null !== (Xm = this.settings.smoothMs) && void 0 !== Xm ? Xm : 400;
+         !this.started || Om < 1 ? (Wx(this.goal, this.smoothed), this.uG.fill(0), this.started = !0) : qx(this.smoothed, this.uG, this.goal, Om, mm), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, pm.l)(this.smoothed[5]), xm.apply(this.angles, Qm);
+         const nm = (0, pm.i)(Qm.heading, Qm.pitch, this.forward);
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1072` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1073) · [Before (L1072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1072)

```diff
-         Bh.fov = yb(this.settings, this.IW)
+         Qm.fov = jx(this.settings, this.Jy)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1075` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1076) · [Before (L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1075)

```diff
-         hh instanceof rb && (Gb(hh.goal, this.goal), Gb(hh.smoothed, this.smoothed), Gb(hh.gJ, this.gJ), this.framedTargets = hh.framedTargets, this.started = hh.started)
+         mm instanceof zx && (Wx(mm.goal, this.goal), Wx(mm.smoothed, this.smoothed), Wx(mm.uG, this.uG), this.framedTargets = mm.framedTargets, this.started = mm.started)
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1078` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1079) · [Before (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1078)

```diff
-         this.gJ.fill(0), this.started = !1
+         this.uG.fill(0), this.started = !1
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1089` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1090) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1090) · [Before (L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1089)

```diff
-           const hh = this.targets.aimPoint(this.IW.localPlayerId);
+           const mm = this.targets.aimPoint(this.Jy.localPlayerId);
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1105-L1108` → after: `L1106-L1109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1106-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1106-L1109) · [Before (L1105-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1105-L1108)

```diff
-         const kh = Math.tan((0, zh.e)(hh) / 2),
-           Oh = Math.atan(kh * (!0 === this.settings.letterbox ? eb.h : 1)),
-           vh = Math.atan(kh * this.IW.getAspectRatio()),
-           Zh = (Vh + (null !== (bh = this.settings.padding) && void 0 !== bh ? bh : 2)) / Math.sin(Math.min(Oh, vh));
+         const Om = Math.tan((0, Bm.g)(mm) / 2),
+           nm = Math.atan(Om * (!0 === this.settings.letterbox ? ix.f : 1)),
+           gm = Math.atan(Om * this.Jy.getAspectRatio()),
+           Ym = (Xm + (null !== (xm = this.settings.padding) && void 0 !== xm ? xm : 2)) / Math.sin(Math.min(nm, gm));
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1120` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1121) · [Before (L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1120)

```diff
-         this.limits = hh, this.yawOffset = 0, this.pitchOffset = 0, this.mD = 0, this.pointedAt = null
+         this.limits = mm, this.yawOffset = 0, this.pitchOffset = 0, this.zN = 0, this.pointedAt = null
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1123` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1124) · [Before (L1123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1123)

```diff
-         this.limits && (this.yawOffset = hh.yawOffset, this.pitchOffset = hh.pitchOffset, this.mD = hh.mD)
+         this.limits && (this.yawOffset = mm.yawOffset, this.pitchOffset = mm.pitchOffset, this.zN = mm.zN)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1128-L1130` → after: `L1129-L1131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1129-L1131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1129-L1131) · [Before (L1128-L1130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1128-L1130)

```diff
-         const xh = Number.isFinite(bh.YF) ? bh.YF : 0,
-           Vh = Number.isFinite(bh.SF) ? bh.SF : 0;
-         if (bh.pointedAt) this.mD = 0, this.pointedAt = {
+         const am = Number.isFinite(xm.jU) ? xm.jU : 0,
+           Xm = Number.isFinite(xm.mN) ? xm.mN : 0;
+         if (xm.pointedAt) this.zN = 0, this.pointedAt = {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1134` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1135) · [Before (L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1134)

```diff
-         else if (0 !== xh || 0 !== Vh) this.mD = 0, this.yawOffset += xh, this.pitchOffset += Vh;
+         else if (0 !== am || 0 !== Xm) this.zN = 0, this.yawOffset += am, this.pitchOffset += Xm;
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1136-L1137` → after: `L1137-L1138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1137-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1137-L1138) · [Before (L1136-L1137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1136-L1137)

```diff
-           const bh = Math.max(0, this.mD + hh - 200) - Math.max(0, this.mD - 200);
-           if (this.mD += hh, void 0 !== Bh.returnMs && bh > 0) {
+           const xm = Math.max(0, this.zN + mm - 200) - Math.max(0, this.zN - 200);
+           if (this.zN += mm, void 0 !== Qm.returnMs && xm > 0) {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1145` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1146) · [Before (L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1145)

```diff
-         if (hh.maxYaw >= 180) this.yawOffset = (0, ch.u)(0, this.yawOffset);
+         if (mm.maxYaw >= 180) this.yawOffset = (0, pm.v)(0, this.yawOffset);
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1147` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1148) · [Before (L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1147)

```diff
-           const bh = (0, zh.e)(hh.maxYaw);
+           const xm = (0, Bm.g)(mm.maxYaw);
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1150` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1151) · [Before (L1150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1150)

```diff
-         const bh = (0, zh.e)(hh.maxPitch);
+         const xm = (0, Bm.g)(mm.maxPitch);
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1154-L1155` → after: `L1155-L1156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1155-L1156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1155-L1156) · [Before (L1154-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1154-L1155)

```diff
-         this.pointedAt && this.limits && (this.yawOffset = (0, ch.u)(hh.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - hh.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
-         const Bh = (0, ch.i)(hh.pitch + this.pitchOffset);
+         this.pointedAt && this.limits && (this.yawOffset = (0, pm.v)(mm.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - mm.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
+         const Qm = (0, pm.l)(mm.pitch + this.pitchOffset);
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1159` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1160) · [Before (L1159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1159)

```diff
-         bh.heading = (0, ch.r)(hh.heading - this.yawOffset), bh.pitch = (0, ch.i)(hh.pitch - this.pitchOffset)
+         xm.heading = (0, pm.r)(mm.heading - this.yawOffset), xm.pitch = (0, pm.l)(mm.pitch - this.pitchOffset)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1187` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1188) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1188) · [Before (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1187)

```diff
-       for (let Oh = 0; Oh < 3; Oh++) kh[Oh] = Vh ? hh[Oh] * xh : Bh[Oh] - bh[Oh];
+       for (let nm = 0; nm < 3; nm++) Om[nm] = Xm ? mm[nm] * am : Qm[nm] - xm[nm];
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1210-L1213` → after: `L1211-L1214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1211-L1214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1211-L1214) · [Before (L1210-L1213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1210-L1213)

```diff
-       const vh = kh ? hh : 2 * bh - Bh,
-         Zh = Oh ? Bh : 2 * bh - hh,
-         Rh = kh ? xh : Vh,
-         nh = Oh ? Vh : xh,
+       const gm = Om ? mm : 2 * xm - Qm,
+         Ym = nm ? Qm : 2 * xm - mm,
+         cm = Om ? am : Xm,
+         Km = nm ? Xm : am,
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1232` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1233) · [Before (L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1232)

```diff
-       return Math.abs(hh.pitch) >= ch.c
+       return Math.abs(mm.pitch) >= pm.b
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1262` → after: `L1263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1263) · [Before (L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1262)

```diff
-         !Oh && kh > 0 && ("tangent" === Rh && this.liveTangent(hh, vh), "tangent" === nh && this.liveTangent(hh, Zh)), "none" === Rh ? (0, ch.j)(Zh, vh) : "none" === nh && (0, ch.j)(vh, Zh);
+         !nm && Om > 0 && ("tangent" === cm && this.liveTangent(mm, gm), "tangent" === Km && this.liveTangent(mm, Ym)), "none" === cm ? (0, pm.m)(Ym, gm) : "none" === Km && (0, pm.m)(gm, Ym);
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1265-L1267` → after: `L1266-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1266-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1266-L1268) · [Before (L1265-L1267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1265-L1267)

```diff
-           Th = (0, ch.v)(vh.heading, Zh.heading),
-           Hh = kB(hh, oh ? (0, ch.v)(vh.heading, this.beforeAngles.heading) : 0, vh.heading, Th, Wh ? (0, ch.v)(Th, this.afterAngles.heading) : 0, oh, Wh);
-         Bh.heading = (0, ch.r)(Hh), Bh.pitch = (0, ch.i)(kB(hh, this.beforeAngles.pitch, vh.pitch, Zh.pitch, this.afterAngles.pitch, oh, Wh))
+           Fm = (0, pm.z)(gm.heading, Ym.heading),
+           bm = nQ(mm, ym ? (0, pm.z)(gm.heading, this.beforeAngles.heading) : 0, gm.heading, Fm, em ? (0, pm.z)(Fm, this.afterAngles.heading) : 0, ym, em);
+         Qm.heading = (0, pm.r)(bm), Qm.pitch = (0, pm.l)(nQ(mm, this.beforeAngles.pitch, gm.pitch, Ym.pitch, this.afterAngles.pitch, ym, em))
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1285` → after: `L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1286) · [Before (L1285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1285)

```diff
-         return kh ? ((0, ch.j)(kh, xh), "tangent") : "none"
+         return Om ? ((0, pm.m)(Om, am), "tangent") : "none"
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1301` → after: `L1302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1302) · [Before (L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1301)

```diff
-         const kh = null !== (xh = this.restDirectionTo(Bh, Bh + 1, hh, bh)) && void 0 !== xh ? xh : this.restDirectionTo(Bh, Bh - 1, hh, bh);
+         const Om = null !== (am = this.restDirectionTo(Qm, Qm + 1, mm, xm)) && void 0 !== am ? am : this.restDirectionTo(Qm, Qm - 1, mm, xm);
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1322` → after: `L1323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1323) · [Before (L1322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1322)

```diff
-       }(hh.lookDirection, bh.lookDirection) : (xh = hh.lookAt, Vh = bh.lookAt, "object" !== typeof xh || "object" !== typeof Vh ? xh === Vh : hB(xh, Vh) < Ab);
+       }(mm.lookDirection, xm.lookDirection) : (am = mm.lookAt, Xm = xm.lookAt, "object" !== typeof am || "object" !== typeof Xm ? am === Xm : xQ(am, Xm) < Cx);
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1349` → after: `L1350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1350) · [Before (L1349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1349)

```diff
-             easing: (0, Hb.v)(null !== (bh = hh.easing) && void 0 !== bh ? bh : "linear")
+             easing: (0, bx.m)(null !== (xm = mm.easing) && void 0 !== xm ? xm : "linear")
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1363-L1366` → after: `L1364-L1367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1364-L1367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1364-L1367) · [Before (L1363-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1363-L1366)

```diff
-             const Oh = null !== hh && void 0 !== hh ? hh : xB(null !== Bh && void 0 !== Bh ? Bh : bh, bh),
-               vh = null !== Bh && void 0 !== Bh ? Bh : xB(null !== hh && void 0 !== hh ? hh : bh, bh),
-               Zh = hh ? xh : Vh,
-               Rh = Bh ? Vh : xh,
+             const nm = null !== mm && void 0 !== mm ? mm : XQ(null !== Qm && void 0 !== Qm ? Qm : xm, xm),
+               gm = null !== Qm && void 0 !== Qm ? Qm : XQ(null !== mm && void 0 !== mm ? mm : xm, xm),
+               Ym = mm ? am : Xm,
+               cm = Qm ? Xm : am,
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1403` → after: `L1404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1404) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1404) · [Before (L1403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1403)

```diff
-         return Bh.index = xh, Bh.toIndex = Vh, Bh.segmentMs = kh, Bh.u = kh > 0 ? (0, Hb.r)((hh - bh[xh].timeMs) / kh, bh[xh].easing) : 1, Bh.curved = this.smooth && kh > 0, Bh.beforeIndex = this.prevNodes[xh], Bh.afterIndex = this.nextNodes[Vh], Bh.beforeMs = this.prevGaps[xh],  … [truncated]
+         return Qm.index = am, Qm.toIndex = Xm, Qm.segmentMs = Om, Qm.u = Om > 0 ? (0, bx.l)((mm - xm[am].timeMs) / Om, xm[am].easing) : 1, Qm.curved = this.smooth && Om > 0, Qm.beforeIndex = this.prevNodes[am], Qm.afterIndex = this.nextNodes[Xm], Qm.beforeMs = this.prevGaps[am],  … [truncated]
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1417` → after: `L1418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1418) · [Before (L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1417)

```diff
-         return null !== (Bh = this.nodes[hh].keyframe.fov) && void 0 !== Bh ? Bh : bh
+         return null !== (Qm = this.nodes[mm].keyframe.fov) && void 0 !== Qm ? Qm : xm
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1422` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1423) · [Before (L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1422)

```diff
-         return xh >= 0 && xh <= Bh ? xh : this.loopMs <= 0 || Bh < 2 ? -1 : xh < 0 ? Bh - 1 : 1
+         return am >= 0 && am <= Qm ? am : this.loopMs <= 0 || Qm < 2 ? -1 : am < 0 ? Qm - 1 : 1
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1430` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1431) · [Before (L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1430)

```diff
-         const xh = 0 === hh ? Bh : hh;
+         const am = 0 === mm ? Qm : mm;
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1440` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1441) · [Before (L1440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1440)

```diff
-         this.IW = hh, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = bh => hh.getEntityPosition(bh), this.readAimP … [truncated]
+         this.Jy = mm, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = xm => mm.getEntityPosition(xm), this.readAimP … [truncated]
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1443` → after: `L1444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1444) · [Before (L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1443)

```diff
-         return "string" !== typeof hh ? wb(hh, 3) ? hh : null : this.resolve(hh, this.readAimPoint, this.lastAimPoints)
+         return "string" !== typeof mm ? Jx(mm, 3) ? mm : null : this.resolve(mm, this.readAimPoint, this.lastAimPoints)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1446-L1447` → after: `L1447-L1448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1447-L1448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1447-L1448) · [Before (L1446-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1446-L1447)

```diff
-         const bh = "string" === typeof hh ? this.IW.getEntityAimPoint(hh) : hh;
-         return bh && wb(bh, 3) ? bh : null
+         const xm = "string" === typeof mm ? this.Jy.getEntityAimPoint(mm) : mm;
+         return xm && Jx(xm, 3) ? xm : null
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1453-L1454` → after: `L1454-L1455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1454-L1455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1454-L1455) · [Before (L1453-L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1453-L1454)

```diff
-         const bh = nB(this.lastHeadings, hh, this.IW.getEntityHeading(hh));
-         return void 0 !== bh ? bh : hh === this.IW.localPlayerId ? 0 : this.heading(this.IW.localPlayerId)
+         const xm = KQ(this.lastHeadings, mm, this.Jy.getEntityHeading(mm));
+         return void 0 !== xm ? xm : mm === this.Jy.localPlayerId ? 0 : this.heading(this.Jy.localPlayerId)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1458` → after: `L1459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1459) · [Before (L1458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1458)

```diff
-         return null !== (bh = nB(this.lastPitches, hh, this.IW.getEntityPitch(hh))) && void 0 !== bh ? bh : 0
+         return null !== (xm = KQ(this.lastPitches, mm, this.Jy.getEntityPitch(mm))) && void 0 !== xm ? xm : 0
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1462` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1463) · [Before (L1462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1462)

```diff
-         return null !== (bh = nB(this.lastLookHeadings, hh, this.IW.getEntityLookHeading(hh))) && void 0 !== bh ? bh : this.heading(hh)
+         return null !== (xm = KQ(this.lastLookHeadings, mm, this.Jy.getEntityLookHeading(mm))) && void 0 !== xm ? xm : this.heading(mm)
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1467` → after: `L1468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1468) · [Before (L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1467)

```diff
-         return xh && wb(xh, 3) ? (Vh || (Vh = [0, 0, 0], Bh.set(hh, Vh)), Vh[0] = xh[0], Vh[1] = xh[1], Vh[2] = xh[2], Vh) : Vh || (hh === this.IW.localPlayerId ? null : this.resolve(this.IW.localPlayerId, bh, Bh))
+         return am && Jx(am, 3) ? (Xm || (Xm = [0, 0, 0], Qm.set(mm, Xm)), Xm[0] = am[0], Xm[1] = am[1], Xm[2] = am[2], Xm) : Xm || (mm === this.Jy.localPlayerId ? null : this.resolve(this.Jy.localPlayerId, xm, Qm))
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1483` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1484) · [Before (L1483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1483)

```diff
-           vh = Oh < 0 || kh <= Oh ? kh : kh + (Oh - kh) * Math.exp(-xh / 150);
+           gm = nm < 0 || Om <= nm ? Om : Om + (nm - Om) * Math.exp(-am / 150);
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1489` → after: `L1490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1490) · [Before (L1489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1489)

```diff
-       Cbh(hh) {
+       Dmm(mm) {
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1514` → after: `L1515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1515) · [Before (L1514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1514)

```diff
-       Number.isFinite(hh.heading) && Number.isFinite(hh.pitch) || (0, ch.j)(bh, hh)
+       Number.isFinite(mm.heading) && Number.isFinite(mm.pitch) || (0, pm.m)(xm, mm)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1524` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1525) · [Before (L1524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1524)

```diff
-         this.settings = hh, this.IW = bh, this.targets = Bh, this.base = void 0, this.base = tB(xh)
+         this.settings = mm, this.Jy = xm, this.targets = Qm, this.base = void 0, this.base = VQ(am)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1529` → after: `L1530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1530) · [Before (L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1529)

```diff
-         Kb(Vh.position, Bh.position), XB(Vh.position, Vh.lookDirection, null !== (xh = Vh.lookAt) && void 0 !== xh ? xh : this.IW.localPlayerId, this.targets, this.base), bh.apply(this.base, Bh), Bh.fov = yb(Vh, this.IW)
+         Px(Xm.position, Qm.position), uQ(Xm.position, Xm.lookDirection, null !== (am = Xm.lookAt) && void 0 !== am ? am : this.Jy.localPlayerId, this.targets, this.base), xm.apply(this.base, Qm), Qm.fov = jx(Xm, this.Jy)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1532` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1533) · [Before (L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1532)

```diff
-         hh instanceof KB && (0, ch.j)(hh.base, this.base)
+         mm instanceof PQ && (0, pm.m)(mm.base, this.base)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1540` → after: `L1541`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1541) · [Before (L1540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1540)

```diff
-         this.settings = hh, this.IW = bh, this.targets = Bh, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.gJ = [0, 0, 0], this.started = !1, this.pull = new HB, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
+         this.settings = mm, this.Jy = xm, this.targets = Qm, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.uG = [0, 0, 0], this.started = !1, this.pull = new bQ, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1548` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1549) · [Before (L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1548)

```diff
-           vh = null !== (Vh = Oh.target) && void 0 !== Vh ? Vh : this.IW.localPlayerId,
+           gm = null !== (Xm = nm.target) && void 0 !== Xm ? Xm : this.Jy.localPlayerId,
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1555-L1557` → after: `L1556-L1558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1556-L1558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1556-L1558) · [Before (L1555-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1555-L1557)

```diff
-         Zh && (oh = this.foundFeet && hB(this.lastFeet, Zh) > 32 + .1 * hh, Kb(Zh, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Wh = Rh ? this.targets.aimPoint(vh) : null) && void 0 !== Wh ? Wh : Zh, vh), nh || this.drag.orbit(this.goal, null !== (Th = this.targe … [truncated]
-         const Hh = null !== (kh = Oh.smoothMs) && void 0 !== kh ? kh : 0;
-         !this.started || Hh < 1 || oh ? (Kb(this.goal, this.smoothed), this.gJ.fill(0), this.started = !0) : Pb(this.smoothed, this.gJ, this.goal, Hh, hh), oh && this.pull.reset(), Kb(this.smoothed, Bh.position);
+         Ym && (ym = this.foundFeet && xQ(this.lastFeet, Ym) > 32 + .1 * mm, Px(Ym, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (em = cm ? this.targets.aimPoint(gm) : null) && void 0 !== em ? em : Ym, gm), Km || this.drag.orbit(this.goal, null !== (Fm = this.targe … [truncated]
+         const bm = null !== (Om = nm.smoothMs) && void 0 !== Om ? Om : 0;
+         !this.started || bm < 1 || ym ? (Px(this.goal, this.smoothed), this.uG.fill(0), this.started = !0) : qx(this.smoothed, this.uG, this.goal, bm, mm), ym && this.pull.reset(), Px(this.smoothed, Qm.position);
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1569` → after: `L1570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1570) · [Before (L1569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1569)

```diff
-             Vh = (0, ch.r)(this.eyeHeading + (0, ch.u)(this.eyeHeading, bh) * xh),
+             Xm = (0, pm.r)(this.eyeHeading + (0, pm.v)(this.eyeHeading, xm) * am),
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1571-L1572` → after: `L1572-L1573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1572-L1573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1572-L1573) · [Before (L1571-L1572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1571-L1572)

```diff
-             Oh = vh !== this.IW.localPlayerId && Number.isFinite(Vh) && Number.isFinite(kh) && !oh;
-           this.eyeHeading = Oh ? Vh : (0, ch.r)(bh), this.eyePitch = Oh ? kh : Bh, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
+             nm = gm !== this.Jy.localPlayerId && Number.isFinite(Xm) && Number.isFinite(Om) && !ym;
+           this.eyeHeading = nm ? Xm : (0, pm.r)(xm), this.eyePitch = nm ? Om : Qm, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1575` → after: `L1576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1576) · [Before (L1575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1575)

```diff
-           this.eyeHeading = NaN, this.eyePitch = NaN, XB(fh, Oh.lookDirection, null !== (Xh = Oh.lookAt) && void 0 !== Xh ? Xh : vh, this.targets, this.base)
+           this.eyeHeading = NaN, this.eyePitch = NaN, uQ(Dm, nm.lookDirection, null !== (um = nm.lookAt) && void 0 !== um ? um : gm, this.targets, this.base)
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1577` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1578) · [Before (L1577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1577)

```diff
-         bh.apply(nh && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Bh), Bh.fov = yb(Oh, this.IW)
+         xm.apply(Km && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Qm), Qm.fov = jx(nm, this.Jy)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1580` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1581) · [Before (L1580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1580)

```diff
-         hh instanceof mB && yh(hh.settings.target, this.settings.target) && ((0, ch.j)(hh.base, this.base), Kb(hh.goal, this.goal), Kb(hh.lastFeet, this.lastFeet), this.foundFeet = hh.foundFeet, Kb(hh.smoothed, this.smoothed), Kb(hh.gJ, this.gJ), this.started = hh.started, this.e … [truncated]
+         mm instanceof tQ && jm(mm.settings.target, this.settings.target) && ((0, pm.m)(mm.base, this.base), Px(mm.goal, this.goal), Px(mm.lastFeet, this.lastFeet), this.foundFeet = mm.foundFeet, Px(mm.smoothed, this.smoothed), Px(mm.uG, this.uG), this.started = mm.started, this.e … [truncated]
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1583` → after: `L1584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1584) · [Before (L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1583)

```diff
-         fB(this.base, hh), this.gJ.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
+         DQ(this.base, mm), this.uG.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1595` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1596) · [Before (L1595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1595)

```diff
-         }(this.IW, xh, Oh, kh), kh, Oh, bh);
+         }(this.Jy, am, nm, Om), Om, nm, xm);
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1616` → after: `L1617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1617) · [Before (L1616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1616)

```diff
-         this.settings = hh, this.IW = bh, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = hh.keyframes.length > 0 ? new RB(hh.keyframes, null === (Vh = hh.smooth) || void 0 === Vh || Vh, null !== (kh = hh.loop) && void 0  … [truncated]
+         this.settings = mm, this.Jy = xm, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = mm.keyframes.length > 0 ? new cQ(mm.keyframes, null === (Xm = mm.smooth) || void 0 === Xm || Xm, null !== (Om = mm.loop) && void 0  … [truncated]
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1625` → after: `L1626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1626) · [Before (L1625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1625)

```diff
-         const xh = yb(this.settings, this.IW);
+         const am = jx(this.settings, this.Jy);
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1644` → after: `L1645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1645) · [Before (L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1644)

```diff
-         this.settings = hh, this.IW = bh, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
+         this.settings = mm, this.Jy = xm, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1657` → after: `L1658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1658) · [Before (L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1657)

```diff
-         }), this.look = new Ub(hh.playerLook), this.targets = null !== (xh = null === Bh || void 0 === Bh ? void 0 : Bh.targets) && void 0 !== xh ? xh : new oB(bh);
+         }), this.look = new Lx(mm.playerLook), this.targets = null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.targets) && void 0 !== am ? am : new yQ(xm);
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1678` → after: `L1679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1679) · [Before (L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1678)

```diff
-         return this.look.update(hh, bh), this.mode.update(hh, this.look, this.pose, bh), lb(this.pose) ? mb(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
+         return this.look.update(mm, xm), this.mode.update(mm, this.look, this.pose, xm), Ax(this.pose) ? tx(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1687` → after: `L1688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1688) · [Before (L1687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1687)

```diff
-         this.IW = hh, this.settings = {
+         this.Jy = mm, this.settings = {
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1723` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1724) · [Before (L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1723)

```diff
-             playerFacing: (Vh = hh.playerFacing, ib.includes(Vh) ? Vh : void 0),
+             playerFacing: (Xm = mm.playerFacing, kx.includes(Xm) ? Xm : void 0),
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1734` → after: `L1735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1735) · [Before (L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1734)

```diff
-                 ...hh, ...xh, target: "string" === typeof hh.target ? hh.target : void 0, anchor: (Oh = hh.anchor, Yb.includes(Oh) ? Oh : void 0), lookAt: db(hh.lookAt), offset: (kh = hh.offset, Array.isArray(kh) ? [Qb(kh[0], -Ah, Ah, 0), Qb(kh[1], -Ah, Ah, 0), Qb(kh[2], -Ah, Ah, … [truncated]
+                 ...mm, ...am, target: "string" === typeof mm.target ? mm.target : void 0, anchor: (nm = mm.anchor, ox.includes(nm) ? nm : void 0), lookAt: dx(mm.lookAt), offset: (Om = mm.offset, Array.isArray(Om) ? [Sx(Om[0], -Cm, Cm, 0), Sx(Om[1], -Cm, Cm, 0), Sx(Om[2], -Cm, Cm, … [truncated]
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1752` → after: `L1753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1753) · [Before (L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1752)

```diff
-           shot: "default" === bh.mode ? null : new CB(bh, this.IW, null)
+           shot: "default" === xm.mode ? null : new ZQ(xm, this.Jy, null)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1763` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1764) · [Before (L1763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1763)

```diff
-           Oh = mb(this.hasOutput ? this.output : this.IW.getDefaultPose(), {
+           nm = tx(this.hasOutput ? this.output : this.Jy.getDefaultPose(), {
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1769-L1770` → after: `L1770-L1771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1770-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1770-L1771) · [Before (L1769-L1770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1769-L1770)

```diff
-         if (this.shot = "default" === hh.mode ? null : new CB(hh, this.IW, bh ? null : this.shot), Vh) return;
-         const vh = bh || !this.shot && !this.hasOutput ? 0 : null !== (Bh = hh.blendInMs) && void 0 !== Bh ? Bh : 0;
+         if (this.shot = "default" === mm.mode ? null : new ZQ(mm, this.Jy, xm ? null : this.shot), Xm) return;
+         const gm = xm || !this.shot && !this.hasOutput ? 0 : null !== (Qm = mm.blendInMs) && void 0 !== Qm ? Qm : 0;
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1772` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1773) · [Before (L1772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1772)

```diff
-         const Zh = (0, Hb.v)(null !== (xh = hh.blendEasing) && void 0 !== xh ? xh : "easeInOut");
+         const Ym = (0, bx.m)(null !== (am = mm.blendEasing) && void 0 !== am ? am : "easeInOut");
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1795` → after: `L1796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1796) · [Before (L1795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1795)

```diff
-         const Bh = Number.isFinite(hh) && hh > 0 ? hh : 0;
+         const Qm = Number.isFinite(mm) && mm > 0 ? mm : 0;
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1809` → after: `L1810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1810) · [Before (L1809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1809)

```diff
-         const Vh = this.shot ? this.shot.update(Bh, bh) : this.IW.getDefaultPose();
+         const Xm = this.shot ? this.shot.update(Qm, xm) : this.Jy.getDefaultPose();
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1815` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1816) · [Before (L1815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1815)

```diff
-         if (kh.headingDelta = Number.isFinite(kh.headingDelta) ? (0, ch.v)(kh.headingDelta, Vh.heading - kh.from.heading) : (0, ch.u)(kh.from.heading, Vh.heading), function(hh, bh, Bh, xh, Vh) {
+         if (Om.headingDelta = Number.isFinite(Om.headingDelta) ? (0, pm.z)(Om.headingDelta, Xm.heading - Om.from.heading) : (0, pm.v)(Om.from.heading, Xm.heading), function(mm, xm, Qm, am, Xm) {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1818` → after: `L1819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1819) · [Before (L1818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1818)

```diff
-           }(kh.from, Vh, kh.headingDelta, (0, Hb.r)(Oh, kh.easing), this.mixed), Oh >= 1) {
+           }(Om.from, Xm, Om.headingDelta, (0, bx.l)(nm, Om.easing), this.mixed), nm >= 1) {
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1831-L1832` → after: `L1832-L1833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1832-L1833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1832-L1833) · [Before (L1831-L1832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1831-L1832)

```diff
-         lb(hh) ? mb(hh, bh) : this.hasOutput || mb(this.IW.getDefaultPose(), bh), bh.pitch = (0, ch.i)(bh.pitch);
-         const Bh = this.IW.getDefaultFov(),
+         Ax(mm) ? tx(mm, xm) : this.hasOutput || tx(this.Jy.getDefaultPose(), xm), xm.pitch = (0, pm.l)(xm.pitch);
+         const Qm = this.Jy.getDefaultFov(),
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1839-L1841` → after: `L1840-L1842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1840-L1842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1840-L1842) · [Before (L1839-L1841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1839-L1841)

```diff
-     var QB = Bh(44417),
-       LB = Bh(4843),
-       pB = Bh(429);
+     var SQ = Qm(44412),
+       TQ = Qm(5038),
+       rQ = Qm(454);
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1845` → after: `L1846`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1846) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1846) · [Before (L1845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1845)

```diff
-         case pB.q.next:
+         case rQ.t.next:
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1847` → after: `L1848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1848) · [Before (L1847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1847)

```diff
-         case pB.q.previous:
+         case rQ.t.previous:
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1849` → after: `L1850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1850) · [Before (L1849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1849)

```diff
-         case pB.q.view:
+         case rQ.t.view:
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1861` → after: `L1862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1862) · [Before (L1861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1861)

```diff
-         return null !== (hh = null === (bh = this.predicted) || void 0 === bh ? void 0 : bh.settings) && void 0 !== hh ? hh : null
+         return null !== (mm = null === (xm = this.predicted) || void 0 === xm ? void 0 : xm.settings) && void 0 !== mm ? mm : null
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1866` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1867) · [Before (L1866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1866)

```diff
-         const Bh = "number" === typeof bh && Number.isInteger(bh) && bh >= 0 ? bh : void 0,
+         const Qm = "number" === typeof xm && Number.isInteger(xm) && xm >= 0 ? xm : void 0,
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1868` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1869) · [Before (L1868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1868)

```diff
-         if (this.serverSeq = Bh, void 0 === Bh || void 0 !== xh && Bh < xh) return this.sent = null !== Bh && void 0 !== Bh ? Bh : 0, this.drop(), !0;
+         if (this.serverSeq = Qm, void 0 === Qm || void 0 !== am && Qm < am) return this.sent = null !== Qm && void 0 !== Qm ? Qm : 0, this.drop(), !0;
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1885` → after: `L1886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1886) · [Before (L1885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1885)

```diff
-             const Oh = (0, pB.Kc)(kh, Bh.target, Vh);
+             const nm = (0, rQ.Pc)(Om, Qm.target, Xm);
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1889` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1890) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1890) · [Before (L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1889)

```diff
-             const [Zh, Rh, nh] = vh, oh = kh.includes(Bh.target) ? xh(Bh.target) : null, Wh = null !== oh && Math.hypot(oh[0] - Zh, oh[1] - Rh, oh[2] - nh) <= pB.u;
+             const [Ym, cm, Km] = gm, ym = Om.includes(Qm.target) ? am(Qm.target) : null, em = null !== ym && Math.hypot(ym[0] - Ym, ym[1] - cm, ym[2] - Km) <= rQ.w;
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1893` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1894) · [Before (L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1893)

```diff
-               blendInMs: Wh ? pB.x : 0
+               blendInMs: em ? rQ.z : 0
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1895` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1896) · [Before (L1895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1895)

```diff
-           }(hh, bh, null !== (Vh = null === (kh = this.predicted) || void 0 === kh ? void 0 : kh.settings) && void 0 !== Vh ? Vh : Bh, xh);
+           }(mm, xm, null !== (Xm = null === (Om = this.predicted) || void 0 === Om ? void 0 : Om.settings) && void 0 !== Xm ? Xm : Qm, am);
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1921` → after: `L1922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1922) · [Before (L1921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1921)

```diff
-       return (0 | bh) === bh ? bh : null
+       return (0 | xm) === xm ? xm : null
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1930` → after: `L1931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1931) · [Before (L1930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1930)

```diff
-         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Lx = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
+         }, this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.Tm = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], this.entityHeading = 0, this.entityPitch = null, this.entityLookHeading = null, this.localI … [truncated]
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1933-L1935` → after: `L1934-L1936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1934-L1936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1934-L1936) · [Before (L1933-L1935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1933-L1935)

```diff
-         this.defaultPoseRead = !1, this.Lx = null;
-         const hh = this.api.queries.directorView() >= Kh.ob.BYTES ? this.api.scratchData(Kh.ob.BYTES, "the director's view") : null;
-         null !== hh && (this.defaultFov = (0, zh.r)(Kh.ob.fov(hh, 0)), this.baseFov = (0, zh.r)(Kh.ob.baseFov(hh, 0)), this.aspect = Kh.ob.aspect(hh, 0), this.bodyHeading = Kh.ob.bodyHeading(hh, 0))
+         this.defaultPoseRead = !1, this.Tm = null;
+         const mm = this.api.queries.directorView() >= Pm.Eb.BYTES ? this.api.scratchData(Pm.Eb.BYTES, "the director's view") : null;
+         null !== mm && (this.defaultFov = (0, Bm.u)(Pm.Eb.fov(mm, 0)), this.baseFov = (0, Bm.u)(Pm.Eb.baseFov(mm, 0)), this.aspect = Pm.Eb.aspect(mm, 0), this.bodyHeading = Pm.Eb.bodyHeading(mm, 0))
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1944` → after: `L1945`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1945) · [Before (L1944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1944)

```diff
-         const hh = Kh.r.localId(this.api.apiView, 0);
+         const mm = Pm.u.localId(this.api.apiView, 0);
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1956-L1957` → after: `L1957-L1958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1957-L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1957-L1958) · [Before (L1956-L1957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1956-L1957)

```diff
-         const Bh = Kh.r.localId(this.api.apiView, 0);
-         return bh === Bh && Bh !== Kh.dd ? this.viewHeading : this.readEntity(hh) ? this.entityHeading : null
+         const Qm = Pm.u.localId(this.api.apiView, 0);
+         return xm === Qm && Qm !== Pm.gd ? this.viewHeading : this.readEntity(mm) ? this.entityHeading : null
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1967` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1968) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1968) · [Before (L1967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1967)

```diff
-         return xh < Bh - 1e-6 ? xh : null
+         return am < Qm - 1e-6 ? am : null
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1974` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1975) · [Before (L1974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1974)

```diff
-         const bh = this.api.queries.directorDefaultPose() >= Kh.db.BYTES ? this.api.scratchData(Kh.db.BYTES, "the director's default pose") : null;
+         const xm = this.api.queries.directorDefaultPose() >= Pm.tb.BYTES ? this.api.scratchData(Pm.tb.BYTES, "the director's default pose") : null;
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1976-L1977` → after: `L1977-L1978`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1977-L1978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1977-L1978) · [Before (L1976-L1977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1976-L1977)

```diff
-         for (let Bh = 0; Bh < 3; Bh++) hh.position[Bh] = Kh.db.eye(bh, 0, Bh);
-         return hh.heading = Kh.db.heading(bh, 0), hh.pitch = Kh.db.pitch(bh, 0), hh
+         for (let Qm = 0; Qm < 3; Qm++) mm.position[Qm] = Pm.tb.eye(xm, 0, Qm);
+         return mm.heading = Pm.tb.heading(xm, 0), mm.pitch = Pm.tb.pitch(xm, 0), mm
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1991-L1993` → after: `L1992-L1994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1992) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1992-L1994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1992-L1994) · [Before (L1991-L1993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1991-L1993)

```diff
-         if (bh === this.Lx) return this.entityLive;
-         this.Lx = bh;
-         const Bh = this.api.queries.directorEntity(bh) >= Kh.hb.BYTES ? this.api.scratchData(Kh.hb.BYTES, "the director's entity") : null;
+         if (xm === this.Tm) return this.entityLive;
+         this.Tm = xm;
+         const Qm = this.api.queries.directorEntity(xm) >= Pm.xb.BYTES ? this.api.scratchData(Pm.xb.BYTES, "the director's entity") : null;
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1995-L1997` → after: `L1996-L1998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1996-L1998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1996-L1998) · [Before (L1995-L1997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1995-L1997)

```diff
-         for (let kh = 0; kh < 3; kh++) this.entityFeet[kh] = Kh.hb.feet(Bh, 0, kh), this.entityAim[kh] = this.entityFeet[kh];
-         this.entityAim[1] += Kh.hb.eyeHeight(Bh, 0), this.entityHeading = Kh.hb.heading(Bh, 0);
-         const xh = Kh.hb.pitch(Bh, 0);
+         for (let Om = 0; Om < 3; Om++) this.entityFeet[Om] = Pm.xb.feet(Qm, 0, Om), this.entityAim[Om] = this.entityFeet[Om];
+         this.entityAim[1] += Pm.xb.eyeHeight(Qm, 0), this.entityHeading = Pm.xb.heading(Qm, 0);
+         const am = Pm.xb.pitch(Qm, 0);
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1999` → after: `L2000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2000) · [Before (L1999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1999)

```diff
-         const Vh = Kh.hb.lookHeading(Bh, 0);
+         const Xm = Pm.xb.lookHeading(Qm, 0);
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2016-L2018` → after: `L2017-L2019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2017-L2019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2017-L2019) · [Before (L2016-L2018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2016-L2018)

```diff
-         this.options = hh, this.IW = void 0, this.director = void 0, this.latest = aB, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           YF: 0,
-           SF: 0
+         this.options = mm, this.Jy = void 0, this.director = void 0, this.latest = hQ, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           jU: 0,
+           mN: 0
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2027` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2028) · [Before (L2027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2027)

```diff
-         }, this.lastAnswer = Kh.cb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.hN = new Int32Array(3 * Kh.Ud), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Kh.Ud), this.switchPrediction = void 0, this.IW = new SB(hh.api … [truncated]
+         }, this.lastAnswer = Pm.rb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.wG = new Int32Array(3 * Pm.Vd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Pm.Vd), this.switchPrediction = void 0, this.Jy = new fQ(mm.api … [truncated]
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2032` → after: `L2033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2033) · [Before (L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2032)

```diff
-           bh = (0, QB.e)(hh)
+           xm = (0, SQ.d)(mm)
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2037` → after: `L2038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2038) · [Before (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2037)

```diff
-         const Bh = this.switchPrediction.click(hh, bh, this.latest, (hh => this.IW.getEntityPosition(hh)));
+         const Qm = this.switchPrediction.click(mm, xm, this.latest, (mm => this.Jy.getEntityPosition(mm)));
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2043` → after: `L2044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2044) · [Before (L2043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2043)

```diff
-         const Zh = this.answeredPose && 0 === (xh & Kh.lb.Held);
+         const Ym = this.answeredPose && 0 === (am & Pm.Bb.Held);
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2049` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2050) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2050) · [Before (L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2049)

```diff
-           Rh = !this.threw && this.answeredPose && !Zh ? this.sendLastPose() : Kh.cb.None, this.threw = !0
+           cm = !this.threw && this.answeredPose && !Ym ? this.sendLastPose() : Pm.rb.None, this.threw = !0
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2051` → after: `L2052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2052) · [Before (L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2051)

```diff
-         return this.answeredPose = Rh !== Kh.cb.None, this.holding = this.answeredPose && !Zh, null === (Oh = (vh = this.options).showFacing) || void 0 === Oh || Oh.call(vh, this.holding ? this.facing : null), Rh
+         return this.answeredPose = cm !== Pm.rb.None, this.holding = this.answeredPose && !Ym, null === (nm = (gm = this.options).showFacing) || void 0 === nm || nm.call(gm, this.holding ? this.facing : null), cm
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2059` → after: `L2060`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2060) · [Before (L2059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2059)

```diff
-           IW: Oh
+           Jy: nm
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2062` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2063) · [Before (L2062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2062)

```diff
-         if (0 !== (xh & Kh.lb.Held) || Oh.setViewHeading((0, ch.r)(Oh.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
+         if (0 !== (am & Pm.Bb.Held) || nm.setViewHeading((0, pm.r)(nm.bodyHeading)), this.switchPrediction.expire() && (this.pending = this.latest), void 0 !== this.pending) {
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2066` → after: `L2067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2067) · [Before (L2066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2066)

```diff
-         this.readLook((0, LB.e)(bh), (0, LB.e)(Bh), xh, (0, LB.e)(Vh), (0, LB.e)(kh));
+         this.readLook((0, TQ.c)(xm), (0, TQ.c)(Qm), am, (0, TQ.c)(Xm), (0, TQ.c)(Om));
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2068` → after: `L2069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2069) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2069) · [Before (L2068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2068)

```diff
-         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !vh) return Kh.cb.None;
+         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !gm) return Pm.rb.None;
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2070` → after: `L2071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2071) · [Before (L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2070)

```diff
-         return Kb(vh.position, Zh.position), Zh.heading = (0, ch.r)(vh.heading), Zh.pitch = (0, ch.i)(vh.pitch), Zh.fovRadians = (0, zh.e)(vh.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return Px(gm.position, Ym.position), Ym.heading = (0, pm.r)(gm.heading), Ym.pitch = (0, pm.l)(gm.pitch), Ym.fovRadians = (0, Bm.g)(gm.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2073` → after: `L2074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2074) · [Before (L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2073)

```diff
-         if ("default" === this.director.getSettings().mode) return Kh.cb.Pose;
+         if ("default" === this.director.getSettings().mode) return Pm.rb.Pose;
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2076` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2077) · [Before (L2076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2076)

```diff
-             return Kh.cb.FaceCamera;
+             return Pm.rb.FaceCamera;
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2078` → after: `L2079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2079) · [Before (L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2078)

```diff
-             return Kh.cb.FaceCursor;
+             return Pm.rb.FaceCursor;
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2080` → after: `L2081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2081) · [Before (L2080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2080)

```diff
-             return Kh.cb.FaceMovement
+             return Pm.rb.FaceMovement
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2090` → after: `L2091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2091) · [Before (L2090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2090)

```diff
-         return 0 === this.options.api.queries.directorPose(hh[0], hh[1], hh[2], bh, Bh, xh) ? Kh.cb.None : this.lastAnswer
+         return 0 === this.options.api.queries.directorPose(mm[0], mm[1], mm[2], xm, Qm, am) ? Pm.rb.None : this.lastAnswer
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2104` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2105) · [Before (L2104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2104)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new YB(this.IW), this.pending = null !== (hh = this.switchPrediction.shown()) && void 0 !== hh ? hh : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new oQ(this.Jy), this.pending = null !== (mm = this.switchPrediction.shown()) && void 0 !== mm ? mm : this.latest, this.shownSettings = null, this.facing = "movement", this.mouseT … [truncated]
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2112` → after: `L2113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2113) · [Before (L2112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2112)

```diff
-           const Bh = "default" === hh.mode ? "movement" : null !== (bh = hh.playerFacing) && void 0 !== bh ? bh : "movement";
+           const Qm = "default" === mm.mode ? "movement" : null !== (xm = mm.playerFacing) && void 0 !== xm ? xm : "movement";
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2125-L2127` → after: `L2126-L2128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2126-L2128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2126-L2128) · [Before (L2125-L2127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2125-L2127)

```diff
-         (0, jb.j)(kh);
-         const Oh = 0 !== (Bh & Kh.lb.LookPointed);
-         if (null === this.mouseTurns && !Oh) return kh.YF = 0, kh.SF = 0, void(kh.pointedAt = void 0);
+         (0, Mx.h)(Om);
+         const nm = 0 !== (Qm & Pm.Bb.LookPointed);
+         if (null === this.mouseTurns && !nm) return Om.jU = 0, Om.mN = 0, void(Om.pointedAt = void 0);
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2131` → after: `L2132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2132) · [Before (L2131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2131)

```diff
-           IW: Zh
+           Jy: Ym
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2134` → after: `L2135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2135) · [Before (L2134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2134)

```diff
-           return kh.YF = 0, kh.SF = 0, kh.pointedAt = void 0, void 0 !== xh ? Vh ? (kh.pointedAt = xh, hh) : (0, ch.r)(xh.heading) : Vh ? (kh.YF = bh, kh.SF = Bh, hh) : (0, ch.r)(hh + bh)
+           return Om.jU = 0, Om.mN = 0, Om.pointedAt = void 0, void 0 !== am ? Xm ? (Om.pointedAt = am, mm) : (0, pm.r)(am.heading) : Xm ? (Om.jU = xm, Om.mN = Qm, mm) : (0, pm.r)(mm + xm)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2139` → after: `L2140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2140) · [Before (L2139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2139)

```diff
-           Bh = Math.min(hh.length, Kh.Ud);
+           Qm = Math.min(mm.length, Pm.Vd);
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2141` → after: `L2142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2142) · [Before (L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2141)

```diff
-           for (let Bh = 0; Bh < 3; Bh++) bh[3 * xh + Bh] = Math.floor(hh[xh][Bh] / Kh.w);
+           for (let Qm = 0; Qm < 3; Qm++) xm[3 * am + Qm] = Math.floor(mm[am][Qm] / Pm.I);
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2146` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2147) · [Before (L2146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2146)

```diff
-           hN: bh,
+           wG: xm,
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2155` → after: `L2156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2156) · [Before (L2155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2155)

```diff
-         null !== hh && (0, Kh.Zf)(hh, 0, this.hN, this.centresLen) && (this.centresUnsent = !1)
+         null !== mm && (0, Pm.bg)(mm, 0, this.wG, this.centresLen) && (this.centresUnsent = !1)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2159` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2160) · [Before (L2159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2159)

```diff
-         return null !== (hh = null === (bh = (Bh = this.options).screen) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : NB
+         return null !== (mm = null === (xm = (Qm = this.options).screen) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : UQ
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2163` → after: `L2164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2164) · [Before (L2163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2163)

```diff
-         return (null !== (hh = this.options.isPageHidden) && void 0 !== hh ? hh : gB)()
+         return (null !== (mm = this.options.isPageHidden) && void 0 !== mm ? mm : NQ)()
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2167` → after: `L2168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2168) · [Before (L2167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2167)

```diff
-         return null !== (hh = null === (bh = (Bh = this.options).now) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : performance.now()
+         return null !== (mm = null === (xm = (Qm = this.options).now) || void 0 === xm ? void 0 : xm.call(Qm)) && void 0 !== mm ? mm : performance.now()
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2170-L2174` → after: `L2171-L2175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2171-L2175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2171-L2175) · [Before (L2170-L2174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2170-L2174)

```diff
-     var sB = Bh(889);
-     var qB = Bh(42353);
-     const zB = Kh.w * Kh.w * Kh.w,
-       cB = Math.log2(Kh.w),
-       DB = Kh.w - 1,
+     var IQ = Qm(898);
+     var EQ = Qm(42281);
+     const BQ = Pm.I * Pm.I * Pm.I,
+       pQ = Math.log2(Pm.I),
+       lQ = Pm.I - 1,
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2176` → after: `L2177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2177) · [Before (L2176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2176)

```diff
-       eB = Kh.I.BYTES / 4,
+       iQ = Pm.Y.BYTES / 4,
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2180` → after: `L2181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2181) · [Before (L2180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2180)

```diff
-       return hh * Kh.w * Kh.w + bh * Kh.w + Bh
+       return mm * Pm.I * Pm.I + xm * Pm.I + Qm
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2200` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2201) · [Before (L2200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2200)

```diff
-         this.table = hh, this.slot = bh, this.generation = Bh, this.epoch = xh, this.WH = new PB(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = GB, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = mm, this.slot = xm, this.generation = Qm, this.epoch = am, this.xF = new qQ(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = WQ, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2202` → after: `L2203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2203) · [Before (L2202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2202)

```diff
-       get Qbh() {
+       get Jmm() {
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2205` → after: `L2206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2206) · [Before (L2205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2205)

```diff
-       get ibh() {
+       get Pmm() {
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2207` → after: `L2208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2208) · [Before (L2207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2207)

```diff
-           bh = this.layers ??= new Uint16Array(Kh.w);
+           xm = this.layers ??= new Uint16Array(Pm.I);
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2264-L2265` → after: `L2265-L2266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2265-L2266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2265-L2266) · [Before (L2264-L2265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2264-L2265)

```diff
-       const Bh = hh[bh * Kh.w];
-       for (let xh = 0; xh < Kh.w; xh++) {
+       const Qm = mm[xm * Pm.I];
+       for (let am = 0; am < Pm.I; am++) {
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2267` → after: `L2268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2268) · [Before (L2267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2267)

```diff
-         for (let bh = 0; bh < Kh.w; bh++)
+         for (let xm = 0; xm < Pm.I; xm++)
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2282-L2284` → after: `L2283-L2285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2283-L2285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2283-L2285) · [Before (L2282-L2284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2282-L2284)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, kh === Kh.J.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
-         if (kh !== Kh.J.Stored && kh !== Kh.J.Unloaded) throw new Xh.c(`ChunkSlot flags ${kh}`);
-         const Oh = (0, qB.c)(hh, bh, Bh);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Om === Pm.$.ResetAll) return this.chunks.clear(), this.epoch++, "reset";
+         if (Om !== Pm.$.Stored && Om !== Pm.$.Unloaded) throw new um.d(`ChunkSlot flags ${Om}`);
+         const nm = (0, EQ.b)(mm, xm, Qm);
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2286` → after: `L2287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2287) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2287) · [Before (L2286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2286)

```diff
-         if (kh === Kh.J.Unloaded) return this.chunks.delete(Oh), null;
+         if (Om === Pm.$.Unloaded) return this.chunks.delete(nm), null;
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2296-L2297` → after: `L2297-L2298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2297-L2298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2297-L2298) · [Before (L2296-L2297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2296-L2297)

```diff
-           bh = Kh.r.chunkSlotsPtr(hh, 0),
-           Bh = Kh.r.chunkSlotsLen(hh, 0);
+           xm = Pm.u.chunkSlotsPtr(mm, 0),
+           Qm = Pm.u.chunkSlotsLen(mm, 0);
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2302-L2303` → after: `L2303-L2304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2303-L2304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2303-L2304) · [Before (L2302-L2303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2302-L2303)

```diff
-           bh = Kh.r.walkThroughPtr(hh, 0),
-           Bh = Kh.r.walkThroughLen(hh, 0);
+           xm = Pm.u.walkThroughPtr(mm, 0),
+           Qm = Pm.u.walkThroughLen(mm, 0);
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2316` → after: `L2317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2317) · [Before (L2316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2316)

```diff
-         hh !== this.slotsBuffer && (this.slotsBuffer = hh, this.slots = null !== (bh = (0, Xh.q)(Uint32Array, hh, this.slotsPtr, this.slotsLen * eB, "the chunk directory")) && void 0 !== bh ? bh : MB);
+         mm !== this.slotsBuffer && (this.slotsBuffer = mm, this.slots = null !== (xm = (0, um.p)(Uint32Array, mm, this.slotsPtr, this.slotsLen * iQ, "the chunk directory")) && void 0 !== xm ? xm : RQ);
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2322` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2323) · [Before (L2322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2322)

```diff
-           return null !== (Bh = (0, Xh.q)(Uint16Array, hh, bh, zB, "a chunk's voxels")) && void 0 !== Bh ? Bh : GB
+           return null !== (Qm = (0, um.p)(Uint16Array, mm, xm, BQ, "a chunk's voxels")) && void 0 !== Qm ? Qm : WQ
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2324` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2325) · [Before (L2324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2324)

```diff
-           if (!(xh instanceof Xh.c)) throw xh;
+           if (!(am instanceof um.d)) throw am;
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2330` → after: `L2331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2331) · [Before (L2330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2330)

```diff
-         return null !== (xh = this.chunks.get((0, qB.c)(hh, bh, Bh))) && void 0 !== xh ? xh : null
+         return null !== (am = this.chunks.get((0, EQ.b)(mm, xm, Qm))) && void 0 !== am ? am : null
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2343` → after: `L2344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2344) · [Before (L2343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2343)

```diff
-         return null !== (xh = vh.written(Zh)) && void 0 !== xh ? xh : vh.voxelData()[Zh]
+         return null !== (am = gm.written(Ym)) && void 0 !== am ? am : gm.voxelData()[Ym]
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2352` → after: `L2353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2353) · [Before (L2352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2352)

```diff
-         return null !== (xh = null === (Vh = this.chunks.get((0, qB.c)(hh, bh, Bh))) || void 0 === Vh ? void 0 : Vh.Qbh) && void 0 !== xh ? xh : null
+         return null !== (am = null === (Xm = this.chunks.get((0, EQ.b)(mm, xm, Qm))) || void 0 === Xm ? void 0 : Xm.Jmm) && void 0 !== am ? am : null
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2355` → after: `L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2356) · [Before (L2355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2355)

```diff
-         const Zh = Kh.w;
+         const Ym = Pm.I;
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2364` → after: `L2365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2365) · [Before (L2364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2364)

```diff
-               const th = this.chunks.get((0, qB.c)(Vh, nh, xh));
+               const Vm = this.chunks.get((0, EQ.b)(Xm, Km, am));
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2369` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2370) · [Before (L2369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2369)

```diff
-                 mh = th.ibh,
+                 tm = Vm.Pmm,
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2391` → after: `L2392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2392) · [Before (L2391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2391)

```diff
-           const oh = sB.l.KW,
+           const ym = IQ.g.vy,
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2408-L2409` → after: `L2409-L2410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2409-L2410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2409-L2410) · [Before (L2408-L2409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2408-L2409)

```diff
-                   Yh = wh.ibh,
-                   Qh = wh.WH,
+                   om = Jm.Pmm,
+                   Sm = Jm.xF,
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2430` → after: `L2431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2431) · [Before (L2430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2430)

```diff
-           return null !== (xh = this.chunks.get((0, qB.c)(hh, bh, Bh))) && void 0 !== xh ? xh : null
+           return null !== (am = this.chunks.get((0, EQ.b)(mm, xm, Qm))) && void 0 !== am ? am : null
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2449` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2450) · [Before (L2449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2449)

```diff
-         hh !== this.walkBuffer && (this.walkBuffer = hh, this.walk = null !== (bh = (0, Xh.q)(Uint32Array, hh, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== bh ? bh : MB);
+         mm !== this.walkBuffer && (this.walkBuffer = mm, this.walk = null !== (xm = (0, um.p)(Uint32Array, mm, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== xm ? xm : RQ);
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2454` → after: `L2455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2455) · [Before (L2454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2454)

```diff
-         const xh = (0, qB.c)(hh >> cB, bh >> cB, Bh >> cB);
+         const am = (0, EQ.b)(mm >> pQ, xm >> pQ, Qm >> pQ);
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2458-L2463` → after: `L2459-L2464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2459-L2464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2459-L2464) · [Before (L2458-L2463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2458-L2463)

```diff
-     var hx = Bh(45776),
-       bx = Bh(54787),
-       Bx = Bh(10287),
-       xx = Bh(10379);
-     const Vx = (0, xx.r)("Placed Water", 1),
-       kx = (Bx.l.Water.id, Bx.l.Ice.id, Bx.l["River Water"].id, Bx.l[Vx].id, new Set(xx.s.filter((hh => {
+     var xa = Qm(45687),
+       Qa = Qm(54634),
+       aa = Qm(10442),
+       Xa = Qm(10535);
+     const Oa = (0, Xa.t)("Placed Water", 1),
+       na = (aa.k.Water.id, aa.k.Ice.id, aa.k["River Water"].id, aa.k[Oa].id, new Set(Xa.v.filter((mm => {
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2473-L2474` → after: `L2474-L2475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2474-L2475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2474-L2475) · [Before (L2473-L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2473-L2474)

```diff
-         return [bh, ...(0, xx.o)(bh, Bh), (0, xx.k)(bh)]
-       })).map((hh => Bx.l[hh].id))), [
+         return [xm, ...(0, Xa.p)(xm, Qm), (0, Xa.l)(xm)]
+       })).map((mm => aa.k[mm].id))), [
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2481` → after: `L2482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2482) · [Before (L2481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2481)

```diff
-     var Ox = Bh(54794);
+     var ga = Qm(54640);
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2483` → after: `L2484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2484) · [Before (L2483)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2483)

```diff
-         CR: .25,
+         WY: .25,
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2509-L2510` → after: `L2510-L2511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2510-L2511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2510-L2511) · [Before (L2509-L2510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2509-L2510)

```diff
-         [Jh.e.WOOD]: {},
-         [Jh.e.OBSIDIAN]: {
+         [Gm.g.WOOD]: {},
+         [Gm.g.OBSIDIAN]: {
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2516` → after: `L2517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2517) · [Before (L2516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2516)

```diff
-         [Jh.e.SPEED]: {
+         [Gm.g.SPEED]: {
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2542` → after: `L2543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2543) · [Before (L2542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2542)

```diff
-         CR: 2.5,
+         WY: 2.5,
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2573` → after: `L2574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2574) · [Before (L2573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2573)

```diff
-         CR: 3,
+         WY: 3,
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2612-L2615` → after: `L2613-L2616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2613-L2616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2613-L2616) · [Before (L2612-L2615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2612-L2615)

```diff
-       [Jh.g.KART]: {},
-       [Jh.g.OFF_ROADER]: Wx,
-       [Jh.g.CAR]: {
-         CR: 2.75,
+       [Gm.h.KART]: {},
+       [Gm.h.OFF_ROADER]: ea,
+       [Gm.h.CAR]: {
+         WY: 2.75,
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2640-L2645` → after: `L2641-L2646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2641-L2646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2641-L2646) · [Before (L2640-L2645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2640-L2645)

```diff
-       [Jh.g.GOLD_MINING_DRILL]: Tx("Gold Mining Drill", 5),
-       [Jh.g.IRON_MINING_DRILL]: Tx("Iron Mining Drill", 4),
-       [Jh.g.DIAMOND_MINING_DRILL]: Tx("Diamond Mining Drill", 6),
-       [Jh.g.MOONSTONE_MINING_DRILL]: Tx("Moonstone Mining Drill", 7),
-       [Jh.g.ARMORED_CAR]: {
-         CR: 4.5,
+       [Gm.h.GOLD_MINING_DRILL]: Fa("Gold Mining Drill", 5),
+       [Gm.h.IRON_MINING_DRILL]: Fa("Iron Mining Drill", 4),
+       [Gm.h.DIAMOND_MINING_DRILL]: Fa("Diamond Mining Drill", 6),
+       [Gm.h.MOONSTONE_MINING_DRILL]: Fa("Moonstone Mining Drill", 7),
+       [Gm.h.ARMORED_CAR]: {
+         WY: 4.5,
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2757` → after: `L2758`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2758) · [Before (L2757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2757)

```diff
-           icon: `${hh} Balloon`,
+           icon: `${mm} Balloon`,
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2763` → after: `L2764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2764) · [Before (L2763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2763)

```diff
-       [Jh.t.ROTATION_1]: {
+       [Gm.q.ROTATION_1]: {
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2766` → after: `L2767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2767) · [Before (L2766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2766)

```diff
-       [Jh.t.ROTATION_2]: {
+       [Gm.q.ROTATION_2]: {
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2769` → after: `L2770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2770) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2770) · [Before (L2769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2769)

```diff
-       [Jh.t.ROTATION_3]: {
+       [Gm.q.ROTATION_3]: {
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2772` → after: `L2773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2773) · [Before (L2772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2772)

```diff
-       [Jh.t.ROTATION_4]: {
+       [Gm.q.ROTATION_4]: {
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2782` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2783) · [Before (L2782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2782)

```diff
-           ...Ox.b,
+           ...ga.c,
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2849` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2850) · [Before (L2849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2849)

```diff
-           Vh[Oh] = vh === Bh ? xh : bh(vh)
+           Xm[nm] = gm === Qm ? am : xm(gm)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2859` → after: `L2860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2860) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2860) · [Before (L2859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2859)

```diff
-       return (0, Oh._b)(hh) ? null : (0, Oh.N)(Bx.p, (bh => {
+       return (0, nm.Zb)(mm) ? null : (0, nm.H)(aa.m, (xm => {
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2861` → after: `L2862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2862) · [Before (L2861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2861)

```diff
-         return null !== (Bh = hh[(0, Bx.i)(bh)]) && void 0 !== Bh ? Bh : 1
+         return null !== (Qm = mm[(0, aa.j)(xm)]) && void 0 !== Qm ? Qm : 1
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2866-L2867` → after: `L2867-L2868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2867-L2868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2867-L2868) · [Before (L2866-L2867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2866-L2867)

```diff
-       return (0, Oh._b)(hh) ? null : (0, Oh.N)(Bx.p, (bh => {
-         const Bh = hh[(0, Bx.i)(bh)];
+       return (0, nm.Zb)(mm) ? null : (0, nm.H)(aa.m, (xm => {
+         const Qm = mm[(0, aa.j)(xm)];
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2872-L2876` → after: `L2873-L2877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2873-L2877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2873-L2877) · [Before (L2872-L2876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2872-L2876)

```diff
-       [Jh.r.DEFAULT]: new ix(Ox.b, {}),
-       [Jh.r.BOAT]: new ix(vx, Zx),
-       [Jh.r.GLIDER]: new ix(fx, Xx),
-       [Jh.r.BALLOON]: new ix(Kx, mx),
-       [Jh.r.SLEEPING]: new ix({
+       [Gm.p.DEFAULT]: new ka(ga.c, {}),
+       [Gm.p.BOAT]: new ka(Ya, va),
+       [Gm.p.GLIDER]: new ka(Da, ua),
+       [Gm.p.BALLOON]: new ka(Pa, ta),
+       [Gm.p.SLEEPING]: new ka({
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2888-L2889` → after: `L2889-L2890`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2889-L2890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2889-L2890) · [Before (L2888-L2889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2888-L2889)

```diff
-       [Jh.r.RIDING_MOB]: new ix({
-         CR: 1,
+       [Gm.p.RIDING_MOB]: new ka({
+         WY: 1,
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2904-L2906` → after: `L2905-L2907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2905-L2907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2905-L2907) · [Before (L2904-L2906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2904-L2906)

```diff
-       [Jh.r.CAR]: new ix(nx, Hx),
-       [Jh.r.HOVERCRAFT]: new ix({
-         CR: .5,
+       [Gm.p.CAR]: new ka(Ka, ba),
+       [Gm.p.HOVERCRAFT]: new ka({
+         WY: .5,
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2929-L2931` → after: `L2930-L2932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2930-L2932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2930-L2932) · [Before (L2929-L2931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2929-L2931)

```diff
-     const px = (0, Bx.o)("Water"),
-       dx = (0, Bx.o)("Lava"),
-       Ix = ((0, Bx.o)("Air"), (0, Bx.o)("River Water"), (0, Bx.o)(Vx), {
+     const ra = (0, aa.l)("Water"),
+       da = (0, aa.l)("Lava"),
+       sa = ((0, aa.l)("Air"), (0, aa.l)("River Water"), (0, aa.l)(Oa), {
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2933-L2934` → after: `L2934-L2935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2934-L2935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2934-L2935) · [Before (L2933-L2934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2933-L2934)

```diff
-           type: Jh.r.CAR,
-           tier: Jh.g.KART
+           type: Gm.p.CAR,
+           tier: Gm.h.KART
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2952` → after: `L2953`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2953) · [Before (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2952)

```diff
-         meshItemName: `INTERNAL_MESH_${hh}`,
+         meshItemName: `INTERNAL_MESH_${mm}`,
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2954` → after: `L2955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2955) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2955) · [Before (L2954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2954)

```diff
-           type: Jh.r.CAR,
+           type: Gm.p.CAR,
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2973` → after: `L2974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2974) · [Before (L2973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2973)

```diff
-     const ax = (Nx = Jh.r.CAR, gx = Jh.g.OFF_ROADER, Lx[Nx].getAllSettingsForTier(gx));
+     const ha = (Ua = Gm.p.CAR, Na = Gm.h.OFF_ROADER, Ta[Ua].getAllSettingsForTier(Na));
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2979-L2980` → after: `L2980-L2981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2980-L2981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2980-L2981) · [Before (L2979-L2980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2979-L2980)

```diff
-           type: Jh.r.BOAT,
-           tier: Jh.e.WOOD
+           type: Gm.p.BOAT,
+           tier: Gm.g.WOOD
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2989-L2990` → after: `L2990-L2991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2990-L2991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2990-L2991) · [Before (L2989-L2990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2989-L2990)

```diff
-           type: Jh.r.BOAT,
-           tier: Jh.e.OBSIDIAN
+           type: Gm.p.BOAT,
+           tier: Gm.g.OBSIDIAN
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2999-L3000` → after: `L3000-L3001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3000-L3001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3000-L3001) · [Before (L2999-L3000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2999-L3000)

```diff
-           type: Jh.r.BOAT,
-           tier: Jh.e.SPEED
+           type: Gm.p.BOAT,
+           tier: Gm.g.SPEED
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3009` → after: `L3010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3010) · [Before (L3009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3009)

```diff
-           type: Jh.r.HOVERCRAFT,
+           type: Gm.p.HOVERCRAFT,
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3083-L3084` → after: `L3084-L3085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3084-L3085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3084-L3085) · [Before (L3083-L3084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3083-L3084)

```diff
-           type: Jh.r.CAR,
-           tier: Jh.g.OFF_ROADER
+           type: Gm.p.CAR,
+           tier: Gm.h.OFF_ROADER
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3101-L3102` → after: `L3102-L3103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3102-L3103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3102-L3103) · [Before (L3101-L3102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3101-L3102)

```diff
-           type: Jh.r.CAR,
-           tier: Jh.g.GOLD_MINING_DRILL
+           type: Gm.p.CAR,
+           tier: Gm.h.GOLD_MINING_DRILL
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3109-L3110` → after: `L3110-L3111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3110-L3111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3110-L3111) · [Before (L3109-L3110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3109-L3110)

```diff
-           type: Jh.r.CAR,
-           tier: Jh.g.IRON_MINING_DRILL
+           type: Gm.p.CAR,
+           tier: Gm.h.IRON_MINING_DRILL
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3117-L3118` → after: `L3118-L3119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3118-L3119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3118-L3119) · [Before (L3117-L3118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3117-L3118)

```diff
-           type: Jh.r.CAR,
-           tier: Jh.g.DIAMOND_MINING_DRILL
+           type: Gm.p.CAR,
+           tier: Gm.h.DIAMOND_MINING_DRILL
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3125-L3126` → after: `L3126-L3127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3126-L3127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3126-L3127) · [Before (L3125-L3126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3125-L3126)

```diff
-           type: Jh.r.CAR,
-           tier: Jh.g.MOONSTONE_MINING_DRILL
+           type: Gm.p.CAR,
+           tier: Gm.h.MOONSTONE_MINING_DRILL
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3132-L3133` → after: `L3133-L3134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3133-L3134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3133-L3134) · [Before (L3132-L3133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3132-L3133)

```diff
-           type: Jh.r.CAR,
-           tier: Jh.g.ARMORED_CAR
+           type: Gm.p.CAR,
+           tier: Gm.h.ARMORED_CAR
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3149-L3150` → after: `L3150-L3151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3150-L3151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3150-L3151) · [Before (L3149-L3150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3149-L3150)

```diff
-           type: Jh.r.CAR,
-           tier: Jh.g.CAR
+           type: Gm.p.CAR,
+           tier: Gm.h.CAR
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3156-L3161` → after: `L3157-L3162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3157-L3162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3157-L3162) · [Before (L3156-L3161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3156-L3161)

```diff
-       "City Mini": Sx("City Mini", Jh.g.CAR),
-       "Muscle Car": Sx("Muscle Car", Jh.g.CAR),
-       "Police Car": Sx("Police Car", Jh.g.CAR),
-       "F1 Racer": Sx("F1 Racer", Jh.g.KART),
-       Truck: Sx("Truck", Jh.g.ARMORED_CAR),
-       "Monster Truck": Sx("Monster Truck", Jh.g.OFF_ROADER),
+       "City Mini": fa("City Mini", Gm.h.CAR),
+       "Muscle Car": fa("Muscle Car", Gm.h.CAR),
+       "Police Car": fa("Police Car", Gm.h.CAR),
+       "F1 Racer": fa("F1 Racer", Gm.h.KART),
+       Truck: fa("Truck", Gm.h.ARMORED_CAR),
+       "Monster Truck": fa("Monster Truck", Gm.h.OFF_ROADER),
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3163-L3165` → after: `L3164-L3166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3164-L3166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3164-L3166) · [Before (L3163-L3165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3163-L3165)

```diff
-         ...Sx("Amphibious Buggy", Jh.g.OFF_ROADER, {
-           CR: .5,
-           jumpMultiplier: .5 * ax.jumpMultiplier / ax.CR,
+         ...fa("Amphibious Buggy", Gm.h.OFF_ROADER, {
+           WY: .5,
+           jumpMultiplier: .5 * ha.jumpMultiplier / ha.WY,
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3180` → after: `L3181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3181) · [Before (L3180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3180)

```diff
-       Motorcycle: Sx("Motorcycle", Jh.g.KART)
+       Motorcycle: fa("Motorcycle", Gm.h.KART)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3194` → after: `L3195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3195) · [Before (L3194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3194)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3201` → after: `L3202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3202) · [Before (L3201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3201)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3208` → after: `L3209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3209) · [Before (L3208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3208)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3215` → after: `L3216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3216) · [Before (L3215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3215)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3222` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3223) · [Before (L3222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3222)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3229` → after: `L3230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3230) · [Before (L3229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3229)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3236` → after: `L3237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3237) · [Before (L3236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3236)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3243` → after: `L3244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3244) · [Before (L3243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3243)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3250` → after: `L3251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3251) · [Before (L3250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3250)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3257` → after: `L3258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3258) · [Before (L3257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3257)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3264` → after: `L3265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3265) · [Before (L3264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3264)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3271` → after: `L3272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3272) · [Before (L3271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3271)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3278` → after: `L3279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3279) · [Before (L3278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3278)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3285` → after: `L3286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3286) · [Before (L3285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3285)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3292` → after: `L3293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3293) · [Before (L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3292)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3299` → after: `L3300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3300) · [Before (L3299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3299)

```diff
-             type: Jh.r.BALLOON,
+             type: Gm.p.BALLOON,
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3315` → after: `L3316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3316) · [Before (L3315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3315)

```diff
-             type: Jh.r.GLIDER,
+             type: Gm.p.GLIDER,
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3322` → after: `L3323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3323) · [Before (L3322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3322)

```diff
-             type: Jh.r.GLIDER,
+             type: Gm.p.GLIDER,
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3329` → after: `L3330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3330) · [Before (L3329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3329)

```diff
-             type: Jh.r.GLIDER,
+             type: Gm.p.GLIDER,
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3336` → after: `L3337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3337) · [Before (L3336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3336)

```diff
-             type: Jh.r.GLIDER,
+             type: Gm.p.GLIDER,
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3345` → after: `L3346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3346) · [Before (L3345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3345)

```diff
-       return hh === Jh.r.DEFAULT || function(hh) {
+       return mm === Gm.p.DEFAULT || function(mm) {
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3349-L3353` → after: `L3350-L3354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3350-L3354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3350-L3354) · [Before (L3349-L3353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3349-L3353)

```diff
-     var Gx = Bh(19),
-       yx = Bh(45785),
-       Px = Bh(42851),
-       rx = Bh(39681),
-       Ux = Bh(45790);
+     var Wa = Qm(16),
+       ja = Qm(45696),
+       qa = Qm(42787),
+       za = Qm(39661),
+       La = Qm(45703);
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3363` → after: `L3364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3364) · [Before (L3363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3363)

```diff
-       Mx = Ux.g / Ux.l * 1e3 + 200;
+       Ra = La.f / La.m * 1e3 + 200;
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3370` → after: `L3371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3371) · [Before (L3370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3370)

```diff
-         null !== Bh && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(hh)}: 100 are already waiting to be sent`) : (this.held.push({
+         null !== Qm && (0 !== this.held.length || this.isSuspended() || !this.canSend() ? this.held.length >= 100 ? console.warn(`Dropping game message ${JSON.stringify(mm)}: 100 are already waiting to be sent`) : (this.held.push({
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3379` → after: `L3380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3380) · [Before (L3379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3379)

```diff
-         return this.sentAt.length < Ux.g || this.clock.now() - this.sentAt[0] >= Mx
+         return this.sentAt.length < La.f || this.clock.now() - this.sentAt[0] >= Ra
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3382` → after: `L3383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3383) · [Before (L3382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3382)

```diff
-         this.sentAt.push(this.clock.now()), this.sentAt.length > Ux.g && this.sentAt.shift(), this.send(hh)
+         this.sentAt.push(this.clock.now()), this.sentAt.length > La.f && this.sentAt.shift(), this.send(mm)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3390` → after: `L3391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3391) · [Before (L3390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3390)

```diff
-           return bh.ov
+           return xm.dY
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3392` → after: `L3393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3393) · [Before (L3392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3392)

```diff
-         this.held.length = 0, console.warn(`Dropping ${hh.length} game messages, the oldest held over ${Ux.j} ms: ${JSON.stringify(hh)}`)
+         this.held.length = 0, console.warn(`Dropping ${mm.length} game messages, the oldest held over ${La.j} ms: ${JSON.stringify(mm)}`)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3406` → after: `L3407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3407) · [Before (L3406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3406)

```diff
-     var ux = Bh(4932),
+     var mX = Qm(5154),
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3416` → after: `L3417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3417) · [Before (L3416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3416)

```diff
-         return console.warn(`Invalid groundArrowPath colour "${hh}":`, bh), [...bV]
+         return console.warn(`Invalid groundArrowPath colour "${mm}":`, xm), [...QX]
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3419-L3420` → after: `L3420-L3421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3420-L3421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3420-L3421) · [Before (L3419-L3420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3419-L3420)

```diff
-     var xV = Bh(8465),
-       VV = Bh(913);
+     var XX = Qm(8598),
+       OX = Qm(922);
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L3473` → after: `L3474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R3474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L3474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3474) · [Before (L3473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L3473)

```diff
-     var nV = Bh(39509);
+     var KX = Qm(39485);
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4004-L4007` → after: `L4005-L4008`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4005-L4008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4005-L4008) · [Before (L4004-L4007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4004-L4007)

```diff
-     var KV = Bh(14134),
-       mV = Bh(39501),
-       wV = Bh(2275),
-       lV = Bh(42871);
+     var PX = Qm(14109),
+       tX = Qm(39477),
+       JX = Qm(2338),
+       AX = Qm(42804);
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4047` → after: `L4048`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4048) · [Before (L4047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4047)

```diff
-         let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : VV.h;
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OX.d;
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4090` → after: `L4091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4091) · [Before (L4090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4090)

```diff
-     var NV = Bh(44612);
+     var UX = Qm(44571);
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4112` → after: `L4113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4113) · [Before (L4112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4112)

```diff
-       return 1 === Bh ? bh : bh + Math.floor(xh() * Bh)
+       return 1 === Qm ? xm : xm + Math.floor(am() * Qm)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4145` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4146) · [Before (L4145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4145)

```diff
-       DV = sB.l.DH * sB.l.playerEyeToHeightRatio,
+       lX = IQ.g.rF * IQ.g.playerEyeToHeightRatio,
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4184-L4185` → after: `L4185-L4186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4185-L4186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4185-L4186) · [Before (L4184-L4185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4184-L4185)

```diff
-             const Rh = 0 !== (Vh & Kh.de.Loop);
-             (0, wV.m)("audio") && TV[xh].startsWith("water") && (0, wV.h)("audio", `water: play ${TV[xh]} volume ${Oh.toFixed(2)}${Rh?" loop":""}${Vh&Kh.de.TwoD?"":" spatial (not the local player's)"}`), Vh & Kh.de.TwoD ? this.start(xh, !1, Oh, kh, vh, Rh, sV(xh)) : this.startSpa … [truncated]
+             const cm = 0 !== (Xm & Pm.je.Loop);
+             (0, JX.o)("audio") && FX[am].startsWith("water") && (0, JX.j)("audio", `water: play ${FX[am]} volume ${nm.toFixed(2)}${cm?" loop":""}${Xm&Pm.je.TwoD?"":" spatial (not the local player's)"}`), Xm & Pm.je.TwoD ? this.start(am, !1, nm, Om, gm, cm, IX(am)) : this.startSpa … [truncated]
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4201` → after: `L4202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4202) · [Before (L4201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4201)

```diff
-             void 0 !== Vh && this.fade(Vh, bh, Bh, 0 !== (xh & Kh.be.StopAfter))
+             void 0 !== Xm && this.fade(Xm, xm, Qm, 0 !== (am & Pm.fe.StopAfter))
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4222` → after: `L4223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4223) · [Before (L4222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4222)

```diff
-           if (mV.c.has(oV[HV[hh]])) continue;
+           if (tX.d.has(yX[bX[mm]])) continue;
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4242` → after: `L4243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4243) · [Before (L4242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4242)

```diff
-               of bh) this.howls.delete(hh), "loaded" === Bh.state() ? (0, KV.g)(Bh) : Bh.unload()
+               of xm) this.howls.delete(mm), "loaded" === Qm.state() ? (0, PX.i)(Qm) : Qm.unload()
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4248` → after: `L4249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4249) · [Before (L4248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4248)

```diff
-           return (0, Kh.ne)(hh, bh, Bh, xh, this.handlers)
+           return (0, Pm.ve)(mm, xm, Qm, am, this.handlers)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4254` → after: `L4255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4255) · [Before (L4254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4254)

```diff
-         const bh = 0 !== Kh.s.underwater(hh, 0);
+         const xm = 0 !== Pm.y.underwater(mm, 0);
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4256` → after: `L4257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4257) · [Before (L4256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4256)

```diff
-         const Bh = 0 !== Kh.s.waterNear(hh, 0);
+         const Qm = 0 !== Pm.y.waterNear(mm, 0);
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4266` → after: `L4267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4267) · [Before (L4266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4266)

```diff
-         for (let Oh = 0; Oh < 3; Oh++) xh[2 - Oh] = Kh.s.listener(hh, 0, Oh), xh[5 - Oh] = Kh.s.forward(hh, 0, Oh), xh[8 - Oh] = Kh.s.up(hh, 0, Oh);
+         for (let nm = 0; nm < 3; nm++) am[2 - nm] = Pm.y.listener(mm, 0, nm), am[5 - nm] = Pm.y.forward(mm, 0, nm), am[8 - nm] = Pm.y.up(mm, 0, nm);
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4282` → after: `L4283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4283) · [Before (L4282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4282)

```diff
-           Rh = vh[1] > 1 ? vh : null;
+           cm = gm[1] > 1 ? gm : null;
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4329` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4330) · [Before (L4329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4329)

```diff
-             const vh = this.level > 0 ? Bh / this.level : Bh > 0 && null !== (kh = null === (Oh = this.live.get(bh)) || void 0 === Oh ? void 0 : Oh.rel) && void 0 !== kh ? kh : 0;
+             const gm = this.level > 0 ? Qm / this.level : Qm > 0 && null !== (Om = null === (nm = this.live.get(xm)) || void 0 === nm ? void 0 : nm.rel) && void 0 !== Om ? Om : 0;
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4335` → after: `L4336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4336) · [Before (L4335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4335)

```diff
-               return hh > 0 && hh < 1 / 0 ? hh : 1
+               return mm > 0 && mm < 1 / 0 ? mm : 1
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4340` → after: `L4341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4341) · [Before (L4340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4340)

```diff
-             return (null !== (hh = null === (Bh = this.live.get(bh)) || void 0 === Bh ? void 0 : Bh.rel) && void 0 !== hh ? hh : 0) * this.level
+             return (null !== (mm = null === (Qm = this.live.get(xm)) || void 0 === Qm ? void 0 : Qm.rel) && void 0 !== mm ? mm : 0) * this.level
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4344` → after: `L4345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4345) · [Before (L4344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4344)

```diff
-             return null !== (hh = null === (Bh = this.live.get(bh)) || void 0 === Bh ? void 0 : Bh.rel) && void 0 !== hh ? hh : 0
+             return null !== (mm = null === (Qm = this.live.get(xm)) || void 0 === Qm ? void 0 : Qm.rel) && void 0 !== mm ? mm : 0
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4393` → after: `L4394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4394) · [Before (L4393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4393)

```diff
-         }, Hh.id), oh.pos(vh, Oh, kh, Hh.id), !Vh && this.posed && (0, lV.i)() && (0, lV.f)(oV[HV[hh]], TV[hh], kh - this.pose[2], vh - this.pose[0]), Hh
+         }, bm.id), ym.pos(gm, nm, Om, bm.id), !Xm && this.posed && (0, AX.d)() && (0, AX.c)(yX[bX[mm]], FX[mm], Om - this.pose[2], gm - this.pose[0]), bm
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4413-L4415` → after: `L4414-L4416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4414-L4416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4414-L4416) · [Before (L4413-L4415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4413-L4415)

```diff
-         const Rh = Zh.play(KV.c),
-           nh = vh * this.master;
-         return (0, KV.f)(Zh, nh, Rh), this.live.set(Rh, {
+         const cm = gm * this.master,
+           Km = (0, PX.e)(Ym, cm);
+         return this.live.set(Km, {
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4517` → after: `L4518`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4518)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4518) · [Before (L4517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4517)

```diff
-     var MV = Bh(44404);
+     var RX = Qm(44397);
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4524` → after: `L4525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4525) · [Before (L4524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4524)

```diff
-         this.key = hh, this.model = bh, this.host = xh, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Iq = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
+         this.key = mm, this.model = xm, this.host = am, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.dN = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = vo … [truncated]
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4530` → after: `L4531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4531) · [Before (L4530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4530)

```diff
-         !this.UH && hh >= 0 && hh < this.capacity && hh < Kh.qc.Max && this.mN(hh, hh + 1)
+         !this.UF && mm >= 0 && mm < this.capacity && mm < Pm.wc.Max && this.iG(mm, mm + 1)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4533-L4534` → after: `L4534-L4535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4534-L4535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4534-L4535) · [Before (L4533-L4534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4533-L4534)

```diff
-         if (this.UH) return;
-         (hh = Math.min(Math.max(Math.floor(hh), 0), this.capacity, Kh.qc.Max)) > this.count && this.mN(this.count, hh), this.count = hh;
+         if (this.UF) return;
+         (mm = Math.min(Math.max(Math.floor(mm), 0), this.capacity, Pm.wc.Max)) > this.count && this.iG(this.count, mm), this.count = mm;
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4539` → after: `L4540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4540) · [Before (L4539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4539)

```diff
-         } = this, Vh = this.Iq !== hh, kh = Bh[0] !== bh[0] || Bh[1] !== bh[1] || Bh[2] !== bh[2];
+         } = this, Xm = this.dN !== mm, Om = Qm[0] !== xm[0] || Qm[1] !== xm[1] || Qm[2] !== xm[2];
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4550-L4552` → after: `L4551-L4553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4551-L4553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4551-L4553) · [Before (L4550-L4552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4550-L4552)

```diff
-             bh = hh * hx.d,
-             Bh = nh * Kh.qc.Bytes,
-             Vh = 0 !== Zh[bh + hx.e] ? Kh.qc.Hidden : 0;
+             xm = mm * xa.e,
+             Qm = Km * Pm.wc.Bytes,
+             Xm = 0 !== Ym[xm + xa.i] ? Pm.wc.Hidden : 0;
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4555` → after: `L4556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4556) · [Before (L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4555)

```diff
-         if ((0, Kh.Se)(Oh, 0, this.key, hh, bh, vh, this.tailOf(vh))) {
+         if ((0, Pm._e)(nm, 0, this.key, mm, xm, gm, this.tailOf(gm))) {
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4557` → after: `L4558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4558) · [Before (L4557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4557)

```diff
-           xh.length = 0, this.Iq = hh, Bh[0] = bh[0], Bh[1] = bh[1], Bh[2] = bh[2]
+           am.length = 0, this.dN = mm, Qm[0] = xm[0], Qm[1] = xm[1], Qm[2] = xm[2]
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4561` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4562) · [Before (L4561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4561)

```diff
-         (hh = Math.ceil(hh)) <= this.capacity || this.UH || (this.records = EV(this.records, new Float32Array(hh * hx.d)), this.isDirty = EV(this.isDirty, new Uint8Array(hh)), this.tail = new Uint8Array(hh * Kh.qc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
+         (mm = Math.ceil(mm)) <= this.capacity || this.UF || (this.records = HX(this.records, new Float32Array(mm * xa.e)), this.isDirty = HX(this.isDirty, new Uint8Array(mm)), this.tail = new Uint8Array(mm * Pm.wc.Bytes), this.tailView = new DataView(this.tail.buffer), this.capac … [truncated]
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4564` → after: `L4565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4565) · [Before (L4564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4564)

```diff
-         this.UH || (this.UH = !0, this.host.UH(this, this.made ? this.key : null))
+         this.UF || (this.UF = !0, this.host.UF(this, this.made ? this.key : null))
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4573` → after: `L4574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4574) · [Before (L4573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4573)

```diff
-           this.made = (0, Kh.Ue)(hh, 0, this.key, bh, Bh, xh)
+           this.made = (0, Pm.bf)(mm, 0, this.key, xm, Qm, am)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4578` → after: `L4579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4579) · [Before (L4578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4578)

```diff
-         const bh = hh * Kh.qc.Bytes;
+         const xm = mm * Pm.wc.Bytes;
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4589` → after: `L4590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4590) · [Before (L4589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4589)

```diff
-     var hk = Bh(45798);
+     var xO = Qm(45712);
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4610` → after: `L4611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4611) · [Before (L4610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4610)

```diff
-           lifeform: Wh.h.indexOf(hh)
+           lifeform: em.f.indexOf(mm)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4635` → after: `L4636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4636) · [Before (L4635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4635)

```diff
-         this.key = hh, this.source = bh, this.scale = Bh, this.host = xh, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Bk, this.perch = null, this.opacity = 1, this.owed = 1, this.UH = !1, this.sync()
+         this.key = mm, this.source = xm, this.scale = Qm, this.host = am, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = aO, this.perch = null, this.opacity = 1, this.owed = 1, this.UF = !1, this.sync()
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4638` → after: `L4639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4639) · [Before (L4638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4638)

```diff
-         this.UH || (this.feet[0] = hh[0], this.feet[1] = hh[1], this.feet[2] = hh[2], this.yaw = bh, this.owed |= 2, this.sync())
+         this.UF || (this.feet[0] = mm[0], this.feet[1] = mm[1], this.feet[2] = mm[2], this.yaw = xm, this.owed |= 2, this.sync())
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4641` → after: `L4642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4642) · [Before (L4641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4641)

```diff
-         this.UH || hh === this.visible || (this.visible = hh, this.owed |= 4, this.sync())
+         this.UF || mm === this.visible || (this.visible = mm, this.owed |= 4, this.sync())
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4644` → after: `L4645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4645) · [Before (L4644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4644)

```diff
-         this.UH || hh === this.clip || (this.clip = hh, this.clipBytes = null === hh ? Bk : bk.encode(hh), this.owed |= 16, this.sync())
+         this.UF || mm === this.clip || (this.clip = mm, this.clipBytes = null === mm ? aO : QO.encode(mm), this.owed |= 16, this.sync())
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4647` → after: `L4648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4648) · [Before (L4647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4647)

```diff
-         this.UH || (this.perch = hh, this.owed |= 32, this.sync())
+         this.UF || (this.perch = mm, this.owed |= 32, this.sync())
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4650` → after: `L4651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4651) · [Before (L4650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4650)

```diff
-         !this.UH && hh !== this.opacity && Number.isFinite(hh) && (this.opacity = hh, this.owed |= 64, this.sync())
+         !this.UF && mm !== this.opacity && Number.isFinite(mm) && (this.opacity = mm, this.owed |= 64, this.sync())
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4653` → after: `L4654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4654) · [Before (L4653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4653)

```diff
-         this.UH || (this.UH = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.UF || (this.UF = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4657` → after: `L4658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4658) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4658) · [Before (L4657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4657)

```diff
-         return this.write(hh) ? (this.host.settled(this, this.UH), !0) : (this.host.owes(this), !1)
+         return this.write(mm) ? (this.host.settled(this, this.UF), !0) : (this.host.owes(this), !1)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4662` → after: `L4663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4663) · [Before (L4662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4662)

```diff
-           if (!("lifeform" in this.source ? (0, Kh.bf)(hh, 0, this.key, this.source.lifeform, this.scale) : (0, Kh.De)(hh, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, Pm.lf)(mm, 0, this.key, this.source.lifeform, this.scale) : (0, Pm.Ge)(mm, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4668` → after: `L4669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4669) · [Before (L4668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4668)

```diff
-         } = this, xh = (2 & bh ? Kh.Vc.Pose : 0) | (4 & bh ? Kh.Vc.Visible : 0) | (16 & bh ? Kh.Vc.Clip : 0) | (32 & bh ? Kh.Vc.Perch : 0) | (64 & bh ? Kh.Vc.Opacity : 0);
+         } = this, am = (2 & xm ? Pm.Yc.Pose : 0) | (4 & xm ? Pm.Yc.Visible : 0) | (16 & xm ? Pm.Yc.Clip : 0) | (32 & xm ? Pm.Yc.Perch : 0) | (64 & xm ? Pm.Yc.Opacity : 0);
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4671` → after: `L4672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4672) · [Before (L4671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4671)

```diff
-           if (!(0, Kh.Ze)(hh, 0, this.key, xh, this.visible ? 1 : 0, Bh ? 1 : 0, this.feet, this.yaw, Bh ? this.host.serverId(Bh.Lx) : 0, null !== (Vh = null === Bh || void 0 === Bh ? void 0 : Bh.offset) && void 0 !== Vh ? Vh : xk, null !== (kh = null === Bh || void 0 === Bh ? vo … [truncated]
+           if (!(0, Pm.hf)(mm, 0, this.key, am, this.visible ? 1 : 0, Qm ? 1 : 0, this.feet, this.yaw, Qm ? this.host.serverId(Qm.Tm) : 0, null !== (Xm = null === Qm || void 0 === Qm ? void 0 : Qm.offset) && void 0 !== Xm ? Xm : XO, null !== (Om = null === Qm || void 0 === Qm ? vo … [truncated]
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4675` → after: `L4676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4676) · [Before (L4675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4675)

```diff
-           if (!(0, Kh.We)(hh, 0, this.key)) return !1;
+           if (!(0, Pm.ff)(mm, 0, this.key)) return !1;
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4681` → after: `L4682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4682) · [Before (L4681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4681)

```diff
-     var Ok = Bh(44788);
+     var gO = Qm(44736);
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4684` → after: `L4685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4685) · [Before (L4684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4684)

```diff
-       return (0, Ok.c)(), (0, Kh.bg)(hh, bh, Bh, xh)
+       return (0, gO.e)(), (0, Pm.cg)(mm, xm, Qm, am)
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4686-L4687` → after: `L4687-L4688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4687-L4688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4687-L4688) · [Before (L4686-L4687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4686-L4687)

```diff
-     var Zk = Bh(44393),
-       Rk = Bh(44799);
+     var vO = Qm(44387),
+       cO = Qm(44746);
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4700` → after: `L4701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4701) · [Before (L4700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4700)

```diff
-     const wk = bx.e;
+     const tO = Qa.h;
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4704` → after: `L4705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4705) · [Before (L4704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4704)

```diff
-         Bh = bh && bx.e[bh.mainMultiblock];
+         Qm = xm && Qa.h[xm.mainMultiblock];
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4714` → after: `L4715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4715) · [Before (L4714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4714)

```diff
-       if (null === hh || void 0 === hh) return Kh.dd;
+       if (null === mm || void 0 === mm) return Pm.gd;
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4716` → after: `L4717`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4717) · [Before (L4716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4716)

```diff
-       return Number.isInteger(bh) && bh >= -2147483648 && bh <= 2147483647 && String(bh) === String(hh) ? bh : Kh.dd
+       return Number.isInteger(xm) && xm >= -2147483648 && xm <= 2147483647 && String(xm) === String(mm) ? xm : Pm.gd
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4720` → after: `L4721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4721) · [Before (L4720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4720)

```diff
-       return (0, Kh.ig)(hh, 0, bh, null !== Bh && void 0 !== Bh ? Bh : Number.NaN)
+       return (0, Pm.kg)(mm, 0, xm, null !== Qm && void 0 !== Qm ? Qm : Number.NaN)
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4724` → after: `L4725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4725) · [Before (L4724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4724)

```diff
-         this.deps = hh, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new Vk((() => thi … [truncated]
+         this.deps = mm, this.api = void 0, this.live = void 0, this.chunks = void 0, this.items = void 0, this.tables = void 0, this.meshKeys = 0, this.liveMeshes = new Set, this.poolKeys = 0, this.livePools = new Set, this.pendingTurn = void 0, this.mobModels = new OO((() => thi … [truncated]
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4728` → after: `L4729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4729) · [Before (L4728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4728)

```diff
-           null !== bh && vk(bh, 0, Zk.c.GameCodeMessage, (0, QB.i)((0, Zk.x)(hh)))
+           null !== xm && YO(xm, 0, vO.e.GameCodeMessage, (0, SQ.h)((0, vO.C)(mm)))
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4731` → after: `L4732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4732) · [Before (L4731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4731)

```diff
-           UH: (hh, bh) => {
+           UF: (mm, xm) => {
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4740` → after: `L4741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4741) · [Before (L4740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4740)

```diff
-         if (!this.isLocal(hh)) throw new Error(`Attempted to ${bh} for a player that is not the local player`)
+         if (!this.isLocal(mm)) throw new Error(`Attempted to ${xm} for a player that is not the local player`)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4743-L4744` → after: `L4744-L4745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4744) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4744-L4745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4744-L4745) · [Before (L4743-L4744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4743-L4744)

```diff
-         const bh = this.api.mC(hh);
-         if (!bh) throw new Error(`Entity ${hh} has no replicated position`);
+         const xm = this.api.gJ(mm);
+         if (!xm) throw new Error(`Entity ${mm} has no replicated position`);
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4762` → after: `L4763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4763) · [Before (L4762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4762)

```diff
-         this.assertLocal(hh, "open shop"), Zh.i.OW("showShopFromServer", {
+         this.assertLocal(mm, "open shop"), Ym.k.LK("showShopFromServer", {
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4764` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4765) · [Before (L4764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4764)

```diff
-           Wh: Bh
+           mX: Qm
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4773` → after: `L4774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4774) · [Before (L4773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4773)

```diff
-         Zh.i.OW("chat", {
+         Ym.k.LK("chat", {
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4782` → after: `L4783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4783) · [Before (L4782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4782)

```diff
-         return bh === Kh.dd ? void 0 : (0, MV.h)(this.api, bh)
+         return xm === Pm.gd ? void 0 : (0, RX.i)(this.api, xm)
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4786` → after: `L4787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4787) · [Before (L4786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4786)

```diff
-         return Bh !== Kh.dd && (0, MV.f)(this.api, Bh, bh)
+         return Qm !== Pm.gd && (0, RX.e)(this.api, Qm, xm)
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4795` → after: `L4796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4796) · [Before (L4795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4795)

```diff
-         if (!this.chunks.dataCleared(hh, bh, Bh)) return (0, MV.c)(this.api, hh, bh, Bh)
+         if (!this.chunks.dataCleared(mm, xm, Qm)) return (0, RX.d)(this.api, mm, xm, Qm)
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4802-L4803` → after: `L4803-L4804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4803-L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4803-L4804) · [Before (L4802-L4803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4802-L4803)

```diff
-         if (!Object.hasOwn(Kh.ld, Bh)) throw new Error(`Unknown other-entity setting ${Bh}`);
-         const Vh = Kh.ld[Bh],
+         if (!Object.hasOwn(Pm.qd, Qm)) throw new Error(`Unknown other-entity setting ${Qm}`);
+         const Xm = Pm.qd[Qm],
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4805-L4807` → after: `L4806-L4808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4806-L4808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4806-L4808) · [Before (L4805-L4807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4805-L4807)

```diff
-         if (kh === Kh.dd || !this.deps.beforeWrite()) return;
-         const Oh = (0, QB.i)(xh);
-         if (Oh.length > 16384) throw new Error(`The other-entity setting ${Bh}'s value is over 16384 bytes`);
+         if (Om === Pm.gd || !this.deps.beforeWrite()) return;
+         const nm = (0, SQ.h)(am);
+         if (nm.length > 16384) throw new Error(`The other-entity setting ${Qm}'s value is over 16384 bytes`);
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4820` → after: `L4821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4821) · [Before (L4820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4820)

```diff
-         if (1 === Kh.hb.headingIsDrawn(bh, 0)) return Kh.hb.heading(bh, 0);
+         if (1 === Pm.xb.headingIsDrawn(xm, 0)) return Pm.xb.heading(xm, 0);
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4822` → after: `L4823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4823) · [Before (L4822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4822)

```diff
-         return this.isLocal(hh) && 0 === (Kh.r.playerFlags(Bh, 0) & Kh.Ld.FreeCam) ? Kh.r.heading(Bh, 0) : null
+         return this.isLocal(mm) && 0 === (Pm.u.playerFlags(Qm, 0) & Pm.Nd.FreeCam) ? Pm.u.heading(Qm, 0) : null
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4826-L4827` → after: `L4827-L4828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4827-L4828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4827-L4828) · [Before (L4826-L4827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4826-L4827)

```diff
-           Bh = bh ? Kh.hb.eyeHeight(bh, 0) : 0;
-         return Bh > 0 ? Bh : null
+           Qm = xm ? Pm.xb.eyeHeight(xm, 0) : 0;
+         return Qm > 0 ? Qm : null
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4831` → after: `L4832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4832) · [Before (L4831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4831)

```diff
-         return bh ? Kh.hb.opacity(bh, 0) : 1
+         return xm ? Pm.xb.opacity(xm, 0) : 1
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4835` → after: `L4836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4836) · [Before (L4835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4835)

```diff
-         return null !== Bh && 0 !== (Kh.hb.armourWorn(Bh, 0) & 1 << Wh.d.indexOf(bh))
+         return null !== Qm && 0 !== (Pm.xb.armourWorn(Qm, 0) & 1 << em.b.indexOf(xm))
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4839` → after: `L4840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4840) · [Before (L4839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4839)

```diff
-         return bh === Kh.dd || this.api.queries.directorEntity(bh) < Kh.hb.BYTES ? null : this.api.scratchData(Kh.hb.BYTES, "the drawn DirectorEntity")
+         return xm === Pm.gd || this.api.queries.directorEntity(xm) < Pm.xb.BYTES ? null : this.api.scratchData(Pm.xb.BYTES, "the drawn DirectorEntity")
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4843` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4844) · [Before (L4843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4843)

```diff
-         return bh !== Kh.dd && 1 === this.api.queries.entityDrawn(bh)
+         return xm !== Pm.gd && 1 === this.api.queries.entityDrawn(xm)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4846` → after: `L4847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4847) · [Before (L4846)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4846)

```diff
-         return Rk.f.ids()
+         return cO.e.ids()
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4850` → after: `L4851`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4851)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4851) · [Before (L4850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4850)

```diff
-         return null !== (bh = (0, Rk.h)(hh)) && void 0 !== bh ? bh : null
+         return null !== (xm = (0, cO.h)(mm)) && void 0 !== xm ? xm : null
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4853-L4856` → after: `L4854-L4857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4854-L4857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4854-L4857) · [Before (L4853-L4856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4853-L4856)

```diff
-         const hh = Kh.r.playerFlags(this.api.apiView, 0);
-         return 0 === (hh & Kh.Ld.Replay) && this.api.readDrawnPosition(this.api.localId, Tk) ? {
-           onGround: 0 !== (hh & Kh.Ld.OnGround),
-           jumpHeld: 0 !== (hh & Kh.Ld.JumpHeld)
+         const mm = Pm.u.playerFlags(this.api.apiView, 0);
+         return 0 === (mm & Pm.Nd.Replay) && this.api.readDrawnPosition(this.api.localId, eO) ? {
+           onGround: 0 !== (mm & Pm.Nd.OnGround),
+           jumpHeld: 0 !== (mm & Pm.Nd.JumpHeld)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4860` → after: `L4861`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4861) · [Before (L4860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4860)

```diff
-         return !ex(hh = this.deps.localPhysicsType()) && hh !== Jh.r.SLEEPING;
+         return !ia(mm = this.deps.localPhysicsType()) && mm !== Gm.p.SLEEPING;
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4878` → after: `L4879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4879) · [Before (L4878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4878)

```diff
-         const Bh = (0, Px.c)(Gx.d.get("crosshairGameView"), Gx.d.get("crosshairShownOverride"));
+         const Qm = (0, qa.e)(Wa.e.get("crosshairGameView"), Wa.e.get("crosshairShownOverride"));
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4883-L4885` → after: `L4884-L4886`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4884-L4886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4884-L4886) · [Before (L4883-L4885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4883-L4885)

```diff
-           Oh = 0 === (Kh.r.playerFlags(this.api.apiView, 0) & Kh.Ld.ZoomFirstPerson),
-           vh = null !== (bh = this.tables.getClientOption("gunshotOrigin")) && void 0 !== bh ? bh : null;
-         return (0, Px.g)({
+           nm = 0 === (Pm.u.playerFlags(this.api.apiView, 0) & Pm.Nd.ZoomFirstPerson),
+           gm = null !== (xm = this.tables.getClientOption("gunshotOrigin")) && void 0 !== xm ? xm : null;
+         return (0, qa.j)({
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4888` → after: `L4889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4889) · [Before (L4888)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4888)

```diff
-         }, Oh, (0, rx.d)(), vh)
+         }, nm, (0, za.b)(), gm)
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4891` → after: `L4892`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4892) · [Before (L4891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4891)

```diff
-         Gx.d.set({
+         Wa.e.set({
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4908` → after: `L4909`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4909) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4909) · [Before (L4908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4908)

```diff
-         if (this.isLocal(hh)) return 0 !== (Kh.r.playerFlags(this.api.apiView, 0) & Kh.Ld.Crouching);
+         if (this.isLocal(mm)) return 0 !== (Pm.u.playerFlags(this.api.apiView, 0) & Pm.Nd.Crouching);
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4910` → after: `L4911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4911) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4911) · [Before (L4910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4910)

```diff
-         return bh !== Kh.dd && 1 === this.api.queries.entityCrouching(bh)
+         return xm !== Pm.gd && 1 === this.api.queries.entityCrouching(xm)
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4916` → after: `L4917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4917) · [Before (L4916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4916)

```diff
-         return 0 !== (Kh.r.playerFlags(this.api.apiView, 0) & Kh.Ld.AttemptingBreak)
+         return 0 !== (Pm.u.playerFlags(this.api.apiView, 0) & Pm.Nd.AttemptingBreak)
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4919` → after: `L4920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4920) · [Before (L4919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4919)

```diff
-         return this.live.hG()
+         return this.live.XE()
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4923` → after: `L4924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4924) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4924) · [Before (L4923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4923)

```diff
-         for (let bh = 0; bh < 3; bh++) tk.origin[bh] = Kh.r.Lbh(hh, 0, bh), tk.direction[bh] = Kh.r.actionDir(hh, 0, bh);
+         for (let xm = 0; xm < 3; xm++) bO.origin[xm] = Pm.u.Amm(mm, 0, xm), bO.direction[xm] = Pm.u.actionDir(mm, 0, xm);
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4939-L4940` → after: `L4940-L4941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4940-L4941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4940-L4941) · [Before (L4939-L4940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4939-L4940)

```diff
-       pbh(hh, bh, Bh, xh, Vh) {
-         return 1 === this.api.queries.terrainBlocked(xh, hh, bh, Bh, Ck(null !== Vh && void 0 !== Vh ? Vh : null))
+       Zmm(mm, xm, Qm, am, Xm) {
+         return 1 === this.api.queries.terrainBlocked(am, mm, xm, Qm, AO(null !== Xm && void 0 !== Xm ? Xm : null))
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4958` → after: `L4959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4959) · [Before (L4958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4958)

```diff
-         return this.chunks.iZ(hh, bh, Bh)
+         return this.chunks.qY(mm, xm, Qm)
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4964` → after: `L4965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4965) · [Before (L4964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4964)

```diff
-         return 1 === xh ? Oh : Oh.rate(xh)
+         return 1 === am ? nm : nm.rate(am)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4973` → after: `L4974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4974) · [Before (L4973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4973)

```diff
-             (0, VV.h)((() => {
+             (0, OX.d)((() => {
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4984` → after: `L4985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4985) · [Before (L4984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4984)

```diff
-         (0, nV.e)(hh)
+         (0, KX.f)(mm)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4990-L4992` → after: `L4991-L4993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4991-L4993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4991-L4993) · [Before (L4990-L4992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4990-L4992)

```diff
-         const vh = null === Bh || void 0 === Bh ? void 0 : Bh.AB,
-           Zh = null !== (Vh = null === Bh || void 0 === Bh ? void 0 : Bh.maxHearDist) && void 0 !== Vh ? Vh : 15,
-           Rh = null !== (kh = null === Bh || void 0 === Bh ? void 0 : Bh.refDistance) && void 0 !== kh ? kh : 3;
+         const gm = null === Qm || void 0 === Qm ? void 0 : Qm.OX,
+           Ym = null !== (Xm = null === Qm || void 0 === Qm ? void 0 : Qm.maxHearDist) && void 0 !== Xm ? Xm : 15,
+           cm = null !== (Om = null === Qm || void 0 === Qm ? void 0 : Qm.refDistance) && void 0 !== Om ? Om : 3;
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5008-L5009` → after: `L5009-L5010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5009-L5010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5009-L5010) · [Before (L5008-L5009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5008-L5009)

```diff
-           if (0 === Kh.r.viewProj(hh, 0, 3) && 0 === Kh.r.viewProj(hh, 0, 7) && 0 === Kh.r.viewProj(hh, 0, 11)) return null;
-           for (let bh = 0; bh < 3; bh++) Wk[bh] = Kh.r.eye(hh, 0, bh)
+           if (0 === Pm.u.viewProj(mm, 0, 3) && 0 === Pm.u.viewProj(mm, 0, 7) && 0 === Pm.u.viewProj(mm, 0, 11)) return null;
+           for (let xm = 0; xm < 3; xm++) yO[xm] = Pm.u.eye(mm, 0, xm)
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5011` → after: `L5012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5012) · [Before (L5011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5011)

```diff
-         return Number.isFinite(Wk[0] + Wk[1] + Wk[2]) ? Wk : null
+         return Number.isFinite(yO[0] + yO[1] + yO[2]) ? yO : null
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5014` → after: `L5015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5015) · [Before (L5014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5014)

```diff
-         if (!Number.isInteger(xh) || xh < 0 || xh > 65535) throw new Error(`Invalid block id ${xh}`);
+         if (!Number.isInteger(am) || am < 0 || am > 65535) throw new Error(`Invalid block id ${am}`);
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5020` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5021) · [Before (L5020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5020)

```diff
-         if (1 === this.api.queries.rW(Vh, kh, Oh, xh)) {
+         if (1 === this.api.queries.zy(Xm, Om, nm, am)) {
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5029` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5030) · [Before (L5029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5029)

```diff
-         return (0, yx.f)(Gx.d.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, hh)
+         return (0, ja.f)(Wa.e.get("clientEscMenuOptions").ownCosmeticsInFirstPerson, mm)
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5052` → after: `L5053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5053) · [Before (L5052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5052)

```diff
-                 look: Kh.Vb.FlatOnTop,
+                 look: Pm.dc.FlatOnTop,
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5055` → after: `L5056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5056) · [Before (L5055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5055)

```diff
-                 look: Kh.Vb.FlatOpaque,
+                 look: Pm.dc.FlatOpaque,
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5058` → after: `L5059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5059) · [Before (L5058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5058)

```diff
-                 look: Kh.Vb.Flat,
+                 look: Pm.dc.Flat,
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5063` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5064) · [Before (L5063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5063)

```diff
-                 look: Kh.Vb.Chevrons, colour: [...BV(hh.colour), hh.alpha]
+                 look: Pm.dc.Chevrons, colour: [...aX(mm.colour), mm.alpha]
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5067` → after: `L5068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5068) · [Before (L5067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5067)

```diff
-                 look: Kh.Vb.FurnaceFire, colour: [1, 1, 1, 1]
+                 look: Pm.dc.FurnaceFire, colour: [1, 1, 1, 1]
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5079` → after: `L5080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5080) · [Before (L5079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5079)

```diff
-             const bh = null !== (vh = hh.uvs) && void 0 !== vh ? vh : [];
+             const xm = null !== (gm = mm.uvs) && void 0 !== gm ? gm : [];
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5082` → after: `L5083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5083) · [Before (L5082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5082)

```diff
-               Oh.setFloat32(4 * (3 * Bh + hh), null !== (Zh = bh[hh]) && void 0 !== Zh ? Zh : 0, !0)
+               nm.setFloat32(4 * (3 * Qm + mm), null !== (Ym = xm[mm]) && void 0 !== Ym ? Ym : 0, !0)
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5087-L5088` → after: `L5088-L5089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5088) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5088-L5089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5088-L5089) · [Before (L5087-L5088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5087-L5088)

```diff
-         }(hh, (0, hx.i)(bh));
-         return (0, Kh.Ke)(Vh, 0, xh, kh, Oh, Bh, vh, hh.indices.length, Zh) && this.liveMeshes.add(xh), xh
+         }(mm, (0, xa.o)(xm));
+         return (0, Pm.Se)(Xm, 0, am, Om, nm, Qm, gm, mm.indices.length, Ym) && this.liveMeshes.add(am), am
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5095-L5097` → after: `L5096-L5098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5096-L5098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5096-L5098) · [Before (L5095-L5097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5095-L5097)

```diff
-         bh.anchor && (Vh |= Kh.Yb.Anchor, fk[0] = bh.anchor[0], fk[1] = bh.anchor[1], fk[2] = bh.anchor[2]), void 0 !== bh.visible && (Vh |= Kh.Yb.Visible), bh.uvOffset && (Vh |= Kh.Yb.UvOffset, Xk[0] = bh.uvOffset[0], Xk[1] = bh.uvOffset[1]);
-         const kh = null !== (Bh = bh.visibility) && void 0 !== Bh ? Bh : 1;
-         void 0 !== bh.visibility && (Vh |= Kh.Yb.Visibility), bh.scale && (Vh |= Kh.Yb.Scale, Kk[0] = bh.scale[0], Kk[1] = bh.scale[1], Kk[2] = bh.scale[2]), 0 !== Vh && (0, Kh.Pe)(xh, 0, hh, Vh, bh.visible ? 1 : 0, fk, Xk, kh, Kk)
+         xm.anchor && (Xm |= Pm.gc.Anchor, VO[0] = xm.anchor[0], VO[1] = xm.anchor[1], VO[2] = xm.anchor[2]), void 0 !== xm.visible && (Xm |= Pm.gc.Visible), xm.uvOffset && (Xm |= Pm.gc.UvOffset, DO[0] = xm.uvOffset[0], DO[1] = xm.uvOffset[1]);
+         const Om = null !== (Qm = xm.visibility) && void 0 !== Qm ? Qm : 1;
+         void 0 !== xm.visibility && (Xm |= Pm.gc.Visibility), xm.scale && (Xm |= Pm.gc.Scale, uO[0] = xm.scale[0], uO[1] = xm.scale[1], uO[2] = xm.scale[2]), 0 !== Xm && (0, Pm.Ve)(am, 0, mm, Xm, xm.visible ? 1 : 0, VO, DO, Om, uO)
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5101` → after: `L5102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5102) · [Before (L5101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5101)

```diff
-         bh && !(0, Kh.Me)(bh, 0, hh) || this.liveMeshes.delete(hh)
+         xm && !(0, Pm.Te)(xm, 0, mm) || this.liveMeshes.delete(mm)
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5156` → after: `L5157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5157) · [Before (L5156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5156)

```diff
-         const bh = `${hh.colour} ${hh.alpha}`;
+         const xm = `${mm.colour} ${mm.alpha}`;
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5192` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5193) · [Before (L5192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5192)

```diff
-         const Bh = 4 * Math.max(0, Math.min(bh, hx.g));
+         const Qm = 4 * Math.max(0, Math.min(xm, xa.k));
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5203` → after: `L5204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5204) · [Before (L5203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5203)

```diff
-         for (; Bh < hh.length && (0, Kh.Te)(bh, 0, hh[Bh]);) Bh++;
+         for (; Qm < mm.length && (0, Pm.af)(xm, 0, mm[Qm]);) Qm++;
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5207` → after: `L5208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5208) · [Before (L5207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5207)

```diff
-           (xh ? (0, Kh.mg)(bh, 0, xh.width, xh.alpha, 1, xh.endAtSolidFace ? 1 : 0) : (0, Kh.mg)(bh, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
+           (am ? (0, Pm.lg)(xm, 0, am.width, am.alpha, 1, am.endAtSolidFace ? 1 : 0) : (0, Pm.lg)(xm, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5210` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5211) · [Before (L5210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5210)

```diff
-         void 0 !== Vh && (0, Kh.gg)(bh, 0, null !== Vh && void 0 !== Vh ? Vh : 0, null === Vh ? 1 : 0) && (this.pendingFar = void 0);
+         void 0 !== Xm && (0, Pm.hg)(xm, 0, null !== Xm && void 0 !== Xm ? Xm : 0, null === Xm ? 1 : 0) && (this.pendingFar = void 0);
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5212` → after: `L5213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5213) · [Before (L5212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5212)

```diff
-         void 0 !== kh && (0, Kh.ve)(bh, 0, kh.direction, kh.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Kh.qg)(bh, 0, this.pendingLava) && (this.lavaOwed = !1)
+         void 0 !== Om && (0, Pm.ze)(xm, 0, Om.direction, Om.ms) && (this.pendingTurn = void 0), this.lavaOwed && (0, Pm.pg)(xm, 0, this.pendingLava) && (this.lavaOwed = !1)
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5217` → after: `L5218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5218) · [Before (L5217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5217)

```diff
-         Bh && xh !== Kh.dd && (0, Kh.yg)(Bh, 0, xh, bh)
+         Qm && am !== Pm.gd && (0, Pm.wg)(Qm, 0, am, xm)
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5222` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5223) · [Before (L5222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5222)

```diff
-         Bh && xh !== Kh.dd && ik(Bh, xh, bh)
+         Qm && am !== Pm.gd && ZO(Qm, am, xm)
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5238` → after: `L5239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5239) · [Before (L5238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5238)

```diff
-         return bh !== Kh.dd && 1 === this.api.queries.entityInteractable(bh)
+         return xm !== Pm.gd && 1 === this.api.queries.entityInteractable(xm)
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5251` → after: `L5252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5252) · [Before (L5251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5251)

```diff
-           return null !== hh && void 0 !== hh ? hh : null
+           return null !== mm && void 0 !== mm ? mm : null
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5258` → after: `L5259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5259) · [Before (L5258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5258)

```diff
-         return Hk[0] = Kh.r.eye(hh, 0, 0), Hk[1] = Kh.r.eye(hh, 0, 1), Hk[2] = Kh.r.eye(hh, 0, 2), Hk
+         return FO[0] = Pm.u.eye(mm, 0, 0), FO[1] = Pm.u.eye(mm, 0, 1), FO[2] = Pm.u.eye(mm, 0, 2), FO
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5261` → after: `L5262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5262) · [Before (L5261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5261)

```diff
-         return Kh.r.cameraFar(this.api.apiView, 0)
+         return Pm.u.cameraFar(this.api.apiView, 0)
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5274` → after: `L5275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5275) · [Before (L5274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5274)

```diff
-         this.pendingTurn = bh && !(0, Kh.ve)(bh, 0, hh.direction, hh.ms) ? hh : void 0
+         this.pendingTurn = xm && !(0, Pm.ze)(xm, 0, mm.direction, mm.ms) ? mm : void 0
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5279` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5280) · [Before (L5279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5279)

```diff
-         bh && Bh !== Kh.dd && (0, Kh.xe)(bh, 0, Bh)
+         xm && Qm !== Pm.gd && (0, Pm.Ce)(xm, 0, Qm)
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5284-L5286` → after: `L5285-L5287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5285-L5287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5285-L5287) · [Before (L5284-L5286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5284-L5286)

```diff
-         return null !== Bh && vk(Bh, 0, Zk.c.Chat, (0, QB.i)((0, Zk.k)({
-           kv: hh,
-           Ov: bh
+         return null !== Qm && YO(Qm, 0, vO.e.Chat, (0, SQ.h)((0, vO.m)({
+           DK: mm,
+           uK: xm
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L5298` → after: `L5299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R5299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L5299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5299) · [Before (L5298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L5298)

```diff
-           vh = Vh.iZ(hh, bh, Bh),
+           gm = Xm.qY(mm, xm, Qm),
```
