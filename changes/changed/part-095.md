# Changed — Bundle Modifications Report (Part 095 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `95 / 182` (**326** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 094](part-094.md) · [Part 096 →](part-096.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 21. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L372-L375` → after: `L1036-L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1036-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1036-L1041) · [Before (L372-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L372-L375)

```diff
-     function mb(hh) {
-       for (const [bh, Bh] of Object.entries(xh.G))
-         if (Bh === hh) return bh;
-       return `Unknown${hh}`
+     function Pm() {
+       (0, Km.e)(gm.t.Qte, Dm ? gm.t.Qte : 0), Dm ? Xm.k.LK("qteStateUpdated", Dm.getState()) : Xm.k.LK("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L377-L388` → after: `L1043-L1100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1043-L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1043-L1100) · [Before (L377-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L377-L388)

```diff
- 
-     function wb(hh) {
-       return {
-         status: hh[xh.Z.Status],
-         lastError: hh[xh.Z.LastError],
-         lastErrorDetail: hh[xh.Z.LastErrorDetail],
-         errorCount: hh[xh.Z.ErrorCount],
-         frameIndex: hh[xh.Z.FrameIndex],
-         tickIndex: hh[xh.Z.TickIndex],
-         renderPending: hh[xh.Z.RenderPending],
-         firstView: hh[xh.Z.FirstView],
-         chunksCancelled: hh[xh.Z.ChunksCancelled]
+     class tm {
+       constructor(mm, xm) {
+         this.resultPromise = mm, this.tearDownQTE = xm
+       }
+       static create(mm, xm, Qm) {
+         const am = Promise.race([mm, xm]);
+         return new tm(am, Qm)
+       }
+       async getResult() {
+         return await this.resultPromise
+       }
+     }
+     class Jm {
+       static queueQTE(mm, xm, Qm) {
+         let am, Xm;
+         const Om = new Promise((mm => {
+ ... (42 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L392` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1104) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L392)

```diff
-   8387: (hh, bh, Bh) => {
+   8591: (mm, xm, Qm) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L394-L396` → after: `L1106-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1106-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1106-L1110) · [Before (L394-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L394-L396)

```diff
-       d: () => Oh,
-       h: () => kh,
-       k: () => Vh
+       c: () => Xm,
+       g: () => am,
+       i: () => Om,
+       l: () => Ym,
+       p: () => nm
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L398` → after: `L1112-L1251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1112-L1251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1112-L1251) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L398)

```diff
-     var xh = Bh(8389);
+     const am = ["sine", "triangle", "square", "sawtooth"],
+       Xm = 55,
+       Om = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (124 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L401` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1254) · [Before (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L401)

```diff
-       return "none" !== hh
+       return "string" !== typeof mm ? mm : Object.hasOwn(Om, mm) ? Om[mm] : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L404-L413` → after: `L1257-L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1257-L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1257-L1258) · [Before (L404-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L404-L413)

```diff
-     function kh(hh, bh) {
-       if (!hh) return "none";
-       switch (bh) {
-         case xh.rb.Drawn:
-           return "drawn";
-         case xh.rb.Paced:
-           return "paced";
-         default:
-           return "skipped"
-       }
+     function gm(mm, xm, Qm) {
+       return Math.min(Qm, Math.max(xm, mm))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L417` → after: `L1262-L1283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1262-L1283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/122.js#L1262-L1283) · [Before (L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/122.js#L417)

```diff
-       return "drawn" === hh
+       const xm = gm(mm.durationMs, 10, 500),
+         Qm = gm(mm.attackMs, 0, xm),
+         {
+           intonation: Xm
+         } = mm;
+       return {
+         waveform: am.includes(mm.waveform) ? mm.waveform : "sine",
+         pitchHz: gm(mm.pitchHz, 20, 4e3),
+         glideSemitones: gm(mm.glideSemitones, -24, 24),
+         durationMs: xm,
+         attackMs: Qm,
+         releaseMs: gm(mm.releaseMs, 0, xm - Qm),
+         lowpassHz: null === mm.lowpassHz ? null : gm(mm.lowpassHz, 20, 2e4),
+         volume: gm(mm.volume, 0, 2),
+         intonation: {
+           variationSemitones: gm(Xm.variationSemitones, 0, 6),
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/123.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/123.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L4)

```diff
-   8393: (hh, bh, Bh) => {
+   8528: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L6)

```diff
-       $: () => nb,
+       $: () => am.N,
+       $b: () => Em,
+       $c: () => am.jc,
+       $d: () => Bm,
+       Ab: () => Km,
+       Ac: () => am.Sb,
+       Ad: () => am.Kc,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L8-L13` → after: `L14-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L14-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L14-L20) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L8-L13)

```diff
-       Cb: () => jh,
-       Cc: () => qh,
-       D: () => Xh,
-       Eb: () => Gh,
-       Ec: () => zh,
-       F: () => Sh,
+       C: () => am.v,
+       Cb: () => am.kb,
+       Ce: () => Um,
+       Dc: () => am.Vb,
+       De: () => Ym,
+       Ed: () => am.Nc,
+       Fb: () => Wm,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L15` → after: `L22-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L22-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L22-L27) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L15)

```diff
-       Hc: () => kb,
+       Gb: () => ax,
+       H: () => sm,
+       Hc: () => am.Yb,
+       Hd: () => Qx,
+       He: () => Im,
+       I: () => nm,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L17` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L29) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L17)

```diff
-       Ic: () => Vh,
+       Ie: () => Jx,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L19-L23` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L31-L34) · [Before (L19-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L19-L23)

```diff
-       K: () => sh,
-       Kb: () => eh,
-       Lb: () => Ph,
-       M: () => Ob,
-       Mc: () => Rb,
+       Lb: () => am.nb,
+       Lc: () => am.fc,
+       Ld: () => am.Tc,
+       Le: () => bm,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L26-L33` → after: `L39-L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L39-L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L39-L53) · [Before (L26-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L26-L33)

```diff
-       Q: () => Fh,
-       R: () => gh,
-       Rb: () => Bb,
-       Ub: () => uh,
-       V: () => Oh,
-       W: () => vh,
-       Wb: () => rh,
-       Y: () => xh,
+       Oc: () => Px,
+       Od: () => Om,
+       Pb: () => am.rb,
+       Pd: () => um,
+       R: () => am.I,
+       Rc: () => bx,
+       Sb: () => Fx,
+       Sd: () => yx,
+       U: () => cm,
+       Vc: () => Yx,
+       Wb: () => am.yb,
+       Wd: () => pm,
+       X: () => am.L,
+       Xb: () => Xm.e,
+       Yd: () => Mm,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L35-L36` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L55-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L55-L59) · [Before (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L35-L36)

```diff
-       Zb: () => Mh,
-       _: () => ah,
+       Zc: () => am.gc,
+       _b: () => Sm,
+       _c: () => am.ic,
+       ab: () => Cm,
+       ae: () => jm,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L38-L40` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L61-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L61-L64) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L38-L40)

```diff
-       cb: () => Wh,
-       d: () => Yh,
-       eb: () => Th,
+       c: () => am.b,
+       cb: () => am.Z,
+       dd: () => mx,
+       eb: () => am.$,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L42` → after: `L66-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L66-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L66-L394) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L42)

```diff
-       fb: () => oh,
+       ed: () => am.oc,
+       ee: () => im,
+       f: () => am.e,
+       gc: () => am.Bb,
+       gd: () => am.rc,
+       h: () => am.h,
+       hc: () => fm,
+       hd: () => am.vc,
+       he: () => zm,
+       ib: () => am.bb,
+       jc: () => Zm,
+       k: () => am.i,
+       ke: () => qm,
+       lb: () => ym,
+       lc: () => cx,
+       ld: () => am.Cc,
+ ... (313 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L44-L65` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR396) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L396) · [Before (L44-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L44-L65)

```diff
-       ic: () => dh,
-       jb: () => nh,
-       k: () => lh,
-       l: () => Ch,
-       lb: () => Zh,
-       mc: () => Dh,
-       n: () => mh,
-       nc: () => ch,
-       o: () => wh,
-       pb: () => Nh,
-       pc: () => Ah,
-       q: () => th,
-       t: () => Jh,
-       tb: () => Rh,
-       tc: () => xb,
-       v: () => Ih,
- ... (6 more removed lines; see GitHub link above)
+       i: () => Xm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L67-L742` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L398-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L398-L401) · [Before (L67-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L67-L742)

```diff
-     const xh = 42,
-       Vh = 33.333333333333336,
-       kh = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (660 more removed lines; see GitHub link above)
+     var am = Qm(8528);
+ 
+     function Xm(mm) {
+       return "none" !== mm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L746-L769` → after: `L405-L412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L405-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L405-L412) · [Before (L746-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L746-L769)

```diff
-       return "transferControlToOffscreen" in bh ? "webgl" === hh ? bh.getContext("webgl2") : bh.getContext("webgl") : bh.getContext("webgl2")
-     }
-   },
-   39674: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Rh,
-       h: () => Wh,
-       j: () => oh
-     });
-     var xh = Bh(933),
-       Vh = Bh(6377),
-       kh = Bh(87),
-       Oh = Bh(768),
-       vh = Bh(1020);
-     const Zh = new Set;
- 
- ... (8 more removed lines; see GitHub link above)
+       if (!mm) return "none";
+       switch (xm) {
+         case am.ib.Drawn:
+           return "drawn";
+         case am.ib.Paced:
+           return "paced";
+         default:
+           return "skipped"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L771-L802` → after: `L414-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L414-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/123.js#L414-L417) · [Before (L771-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/123.js#L771-L802)

```diff
-       const Bh = (0, xh.t)();
-       return null !== Bh && hh.has(Bh) ? hh => (0, xh.s)((0, Oh.e)(hh).vendor, Bh) : "compat" === (0, Vh.f)() ? function(hh) {
-         if (null !== hh && Vh.b.has(hh)) return;
-         return bh => {
-           const {
-             vendor: Bh,
-             architecture: vh
-           } = (0, Oh.e)(bh);
-           return null !== hh ? function(hh, bh) {
-             return (0, xh.s)(hh, bh) || (0, xh.m)(hh, "") === bh
-           }(Bh, hh) : !nh.has((0, kh.normaliseGpuVendor)(Bh)) && !Vh.b.has((0, xh.m)(Bh, vh))
-         }
-       }(Bh) : void 0
-     }
-     const nh = new Set(["arm", "powervr"]);
- 
- ... (16 more removed lines; see GitHub link above)
+     }
+ 
+     function nm(mm) {
+       return "drawn" === mm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/124.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/124.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851)

#### 1. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L4)

```diff
-   8393: (hh, bh, Bh) => {
+   8532: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L8)

```diff
-       Cb: () => jh,
+       Bb: () => Um,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L10-L12` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L10) · [Before (L10-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L10-L12)

```diff
-       D: () => Xh,
-       Eb: () => Gh,
-       Ec: () => zh,
+       Db: () => cm,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L14-L20` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L12-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L12-L17) · [Before (L14-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L14-L20)

```diff
-       G: () => vb,
-       Hc: () => kb,
-       Ib: () => yh,
-       Ic: () => Vh,
-       J: () => Hh,
-       K: () => sh,
-       Kb: () => eh,
+       Fc: () => xx,
+       Hb: () => Tm,
+       I: () => Yx,
+       Jc: () => Qx,
+       Kc: () => Em,
+       L: () => bm,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L25-L26` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L20-L23) · [Before (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L25-L26)

```diff
-       Ob: () => Vb,
-       Q: () => Fh,
+       Nb: () => Mm,
+       Nc: () => Bm,
+       P: () => gx,
+       Qb: () => Wm,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L28-L29` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L25-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L25-L27) · [Before (L28-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L28-L29)

```diff
-       Rb: () => Bb,
-       Ub: () => uh,
+       Rc: () => nx,
+       Sb: () => jm,
+       Tc: () => Xm,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L31-L33` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L29-L31) · [Before (L31-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L31-L33)

```diff
-       W: () => vh,
-       Wb: () => rh,
-       Y: () => xh,
+       Vb: () => im,
+       Wc: () => cx,
+       Yb: () => qm,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L35-L36` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L33-L35) · [Before (L35-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L35-L36)

```diff
-       Zb: () => Mh,
-       _: () => ah,
+       ac: () => Ox,
+       b: () => om,
+       bb: () => gm,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L38-L39` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L37) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L38-L39)

```diff
-       cb: () => Wh,
-       d: () => Yh,
+       e: () => km,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L41-L43` → after: `L39-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L39-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L39-L43) · [Before (L41-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L41-L43)

```diff
-       ec: () => ph,
-       fb: () => oh,
-       g: () => ih,
+       fc: () => mx,
+       gb: () => Om,
+       gc: () => zm,
+       h: () => Am,
+       i: () => Zm,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L45-L48` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L45-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L45-L48) · [Before (L45-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L45-L48)

```diff
-       jb: () => nh,
-       k: () => lh,
-       l: () => Ch,
-       lb: () => Zh,
+       jc: () => Lm,
+       kb: () => hm,
+       m: () => tm,
+       mb: () => Kx,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L53-L55` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L54-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L54-L57) · [Before (L53-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L53-L55)

```diff
-       pb: () => Nh,
-       pc: () => Ah,
-       q: () => th,
+       oc: () => lm,
+       rb: () => Fm,
+       rc: () => pm,
+       s: () => Gm,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L57-L58` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L59) · [Before (L57-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L57-L58)

```diff
-       tb: () => Rh,
-       tc: () => xb,
+       ub: () => ym,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L60-L63` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L61-L63) · [Before (L60-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L60-L63)

```diff
-       vb: () => Lh,
-       wc: () => Eh,
-       xc: () => hb,
-       y: () => Zb,
+       vc: () => Cm,
+       wb: () => Km,
+       x: () => Pm,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L65)

```diff
-       yc: () => bb
+       zc: () => Xx
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L693` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L693) · [Before (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L693)

```diff
-   44396: (hh, bh, Bh) => {
+   39642: (mm, xm, Qm) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L695-L696` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L695) · [Before (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L695-L696)

```diff
-       e: () => th,
-       f: () => mh,
+       c: () => cm,
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L698` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L697) · [Before (L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L698)

```diff
-       k: () => fh
+       j: () => nm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L700-L706` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L699-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L699-L701) · [Before (L700-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L700-L706)

```diff
-     var xh = Bh(23),
-       Vh = Bh(44404),
-       kh = Bh(42390),
-       Oh = Bh(44411),
-       vh = Bh(44393),
-       Zh = Bh(44414),
-       Rh = Bh(44431);
+     var am = Qm(89),
+       Xm = Qm(785),
+       Om = Qm(6702);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L708-L711` → after: `L703-L722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R703) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L703-L722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L703-L722) · [Before (L708-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L708-L711)

```diff
-     function nh(hh) {
-       var bh, Bh;
-       const xh = (0, kh.h)();
-       return xh ? null === (bh = (0, Vh.c)(xh.api, hh[0], hh[1], hh[2])) || void 0 === bh || null === (Bh = bh.persisted) || void 0 === Bh ? void 0 : Bh.shared : void 0
+     function nm(mm, xm, Qm) {
+       if ("webgpu" === mm) return Qm ? ((0, am.seedGpuVendor)(Qm), {
+         vendor: Qm,
+         renderer: ""
+       }) : null;
+       try {
+         const Qm = ym(mm, xm);
+         "webgl" === mm && Qm && (0, Xm.C)(Qm);
+         const nm = null === Qm || void 0 === Qm ? void 0 : Qm.getExtension("WEBGL_debug_renderer_info");
+         if (Qm && nm) {
+           const mm = String(Qm.getParameter(nm.UNMASKED_VENDOR_WEBGL)),
+             xm = String(Qm.getParameter(nm.UNMASKED_RENDERER_WEBGL));
+           return (0, am.seedGpuVendor)(mm), (0, Xm.F)(mm, xm), (0, Om.m)(xm), {
+             vendor: mm,
+             renderer: xm
+           }
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L715` → after: `L728-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R728) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L728-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L728-L738) · [Before (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L715)

```diff
-       return `${hh[0]},${hh[1]},${hh[2]}`
+       const xm = [];
+       try {
+         const Qm = ym("webgl", mm);
+         if (Qm) {
+           const mm = Qm.getExtension("WEBGL_debug_renderer_info"),
+             am = [Qm.VENDOR, Qm.RENDERER, ...mm ? [mm.UNMASKED_VENDOR_WEBGL, mm.UNMASKED_RENDERER_WEBGL] : []];
+           xm.push(...am.map((mm => String(Qm.getParameter(mm)))))
+         }
+       } catch {}
+       const Qm = xm.join(" ");
+       Ym = gm && /PowerVR|Imagination/.test(Qm) && Qm.includes("ANGLE"), Ym && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L725-L743` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L745-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L745-L746) · [Before (L725-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L725-L743)

```diff
-     function fh(hh) {
-       const bh = null !== Th && Th.key === oh(hh.pos) ? Th.type : null;
-       if (null === bh) return hh;
-       let Bh = null;
-       if ("Iron" === bh) {
-         const {
-           cachedPasskey: bh,
-           ...xh
-         } = Xh(hh.pos);
-         Bh = {
-           fZ: null !== bh && void 0 !== bh ? bh : [0, 0, 0, 0],
-           ...xh
-         }
-       }
-       return {
-         ...hh,
- ... (3 more removed lines; see GitHub link above)
+     function ym(mm, xm) {
+       return "transferControlToOffscreen" in xm ? "webgl" === mm ? xm.getContext("webgl2") : xm.getContext("webgl") : xm.getContext("webgl2")
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L852` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L749) · [Before (L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L852)

```diff
-   44438: (hh, bh, Bh) => {
+   39655: (mm, xm, Qm) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L858-L866` → after: `L755-L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L755-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L755-L759) · [Before (L858-L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L858-L866)

```diff
-     var xh = Bh(44382),
-       Vh = Bh(8378),
-       kh = Bh(42390);
- 
-     function Oh() {
-       var hh;
-       const bh = null === (hh = (0, kh.h)()) || void 0 === hh ? void 0 : hh.api.localId;
-       return void 0 === bh || bh === xh.dd ? null : String(bh)
-     }
+     var am = Qm(941),
+       Xm = Qm(6586),
+       Om = Qm(89),
+       nm = Qm(779),
+       gm = Qm(1036);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L871-L879` → after: `L763-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L763-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L763-L769) · [Before (L871-L879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L871-L879)

```diff
-       const hh = (0, kh.h)();
-       if (null === hh) return;
-       let bh = null;
-       for (const xh of vh) try {
-         xh.follow(hh)
-       } catch (Bh) {
-         bh ??= {
-           error: Bh
-         }
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ym;
+       if (gm.e) return;
+       const xm = (0, Om.pageOperatingSystem)();
+       if ("android" !== xm && "windows" !== xm) return;
+       if ("windows" === xm) {
+         if ((0, gm.c)("webgl_default")) return;
+         return mm => "qualcomm" === (0, Om.normaliseGpuVendor)((0, nm.b)(mm).vendor)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L881-L894` → after: `L771-L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L771-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L771-L781) · [Before (L881-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L881-L894)

```diff
-       if (null !== bh) throw bh.error
-     }
- 
-     function nh(hh) {
-       let bh = null,
-         Bh = null,
-         xh = !1;
-       const Oh = {
-         follow(Vh) {
-           if (xh || Vh === bh) return;
-           const kh = Bh;
-           if (bh = Vh, Bh = null, null === kh || void 0 === kh || kh(), xh) return;
-           const Oh = hh(Vh);
-           xh ? Oh() : Bh = Oh
+       const Qm = (0, am.u)();
+       return null !== Qm && mm.has(Qm) ? mm => (0, am.q)((0, nm.b)(mm).vendor, Qm) : "compat" === (0, Xm.h)() ? function(mm) {
+         if (null !== mm && Xm.e.has(mm)) return;
+         return xm => {
+           const {
+             vendor: Qm,
+             architecture: gm
+           } = (0, nm.b)(xm);
+           return null !== mm ? function(mm, xm) {
+             return (0, am.q)(mm, xm) || (0, am.j)(mm, "") === xm
+           }(Qm, mm) : !Km.has((0, Om.normaliseGpuVendor)(Qm)) && !Xm.e.has((0, am.j)(Qm, gm))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L896-L950` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L783) · [Before (L896-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L896-L950)

```diff
-       };
-       vh.add(Oh), Zh ??= (0, Vh.p)(Rh);
-       const nh = () => {
-           var hh;
-           (xh = !0, vh.delete(Oh), 0 === vh.size) && (null === (hh = Zh) || void 0 === hh || hh(), Zh = null);
-           const Vh = Bh;
-           bh = null, Bh = null, null === Vh || void 0 === Vh || Vh()
-         },
-         oh = (0, kh.h)();
-       if (null !== oh) try {
-         Oh.follow(oh)
-       } catch (Wh) {
-         throw nh(), Wh
-       }
-       return nh
-     }
- ... (39 more removed lines; see GitHub link above)
+       }(Qm) : void 0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L952-L1184` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L785) · [Before (L952-L1184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L952-L1184)

```diff
- 
-     function Zh(hh) {
-       return {
-         watch: bh => (0, Vh.f)((Bh => Bh.itemBridgeSources.events[hh].watch(bh)))
-       }
-     }
-     const Rh = {
-       states: {
-         inventory: vh("inventory"),
-         hotbar: vh("hotbar"),
-         crafting: vh("crafting"),
-         heldItemAim: vh("heldItemAim")
-       },
-       events: {
-         hotbarSlotRequested: Zh("hotbarSlotRequested"),
-         hotbarScrolled: Zh("hotbarScrolled"),
- ... (217 more removed lines; see GitHub link above)
+     const Km = new Set(["arm", "powervr"]);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1187-L1193` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L788) · [Before (L1187-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L1187-L1193)

```diff
-       const Bh = hh.queries.entityName(bh);
-       if (Bh === Vh.Hc) return;
-       const Oh = hh.memoryData(hh.scratch(), 4 + Bh, 4, "entity_name's answer");
-       if (!Oh) return;
-       const vh = Oh.getUint32(0, !0),
-         Zh = kh.decode(new Uint8Array(Oh.buffer, Oh.byteOffset + 4, Bh));
-       return (0, xh.c)(Zh, !1, vh === Vh.Vd ? null : vh)
+       return "override" === mm ? () => !0 : xm()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1195-L1302` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L790) · [Before (L1195-L1302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L1195-L1302)

```diff
- 
-     function Zh(hh, bh, Bh) {
-       const xh = Oh.encode(Bh);
-       if (xh.length > Vh.ub) return !1;
-       const kh = hh.memoryView(Uint8Array, hh.scratch(), xh.length, "has_effect's name");
-       return !!kh && (kh.set(xh), 1 === hh.queries.hasEffect(bh, xh.length))
-     }
- 
-     function Rh(hh, bh, Bh, xh) {
-       const Oh = hh.queries.blockData(bh, Bh, xh);
-       if (Oh === Vh.Hc) return;
-       const vh = hh.memoryView(Uint8Array, hh.scratch(), Oh, "block_data's answer");
-       return vh ? JSON.parse(kh.decode(vh)) : void 0
-     }
-   },
-   42340: (hh, bh, Bh) => {
- ... (92 more removed lines; see GitHub link above)
+     async function em() {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1304-L1305` → after: `L792-L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L792-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L792-L799) · [Before (L1304-L1305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L1304-L1305)

```diff
-         const Bh = await Wh(hh);
-         await Bh.loadClientGame(bh)
+         const mm = cm(),
+           xm = navigator.gpu;
+         if (void 0 === mm || void 0 === xm) return !1;
+         const Qm = await (0, nm.p)(xm, {
+           seed: !1,
+           compatibility: mm
+         });
+         return "string" !== typeof Qm && Qm.compatibility && !(0, nm.i)(Qm.adapter)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L1307` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/124.js#L801) · [Before (L1307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/124.js#L1307)

```diff
-         throw new xh(Bh)
+         return console.error("WebGPU compatibility-mode adapter request failed.", mm), !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L4-L374` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L4) · [Before (L4-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L4-L374)

```diff
-   42588: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => nh,
-       e: () => vh,
-       f: () => Rh,
-       g: () => Zh,
-       k: () => mh
-     });
-     var xh = Bh(423),
-       Vh = Bh(2382),
-       kh = Bh(8393);
-     class Oh {
-       constructor(hh, bh) {
-         this.width = hh, this.capacity = bh, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(hh * bh)
-       }
-       push(hh) {
- ... (355 more removed lines; see GitHub link above)
+   8532: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L378` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L8) · [Before (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L378)

```diff
-       Cb: () => jh,
+       Bb: () => Um,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L380-L382` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L10) · [Before (L380-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L380-L382)

```diff
-       D: () => Xh,
-       Eb: () => Gh,
-       Ec: () => zh,
+       Db: () => cm,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L384-L390` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L12-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L12-L17) · [Before (L384-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L384-L390)

```diff
-       G: () => vb,
-       Hc: () => kb,
-       Ib: () => yh,
-       Ic: () => Vh,
-       J: () => Hh,
-       K: () => sh,
-       Kb: () => eh,
+       Fc: () => xx,
+       Hb: () => Tm,
+       I: () => Yx,
+       Jc: () => Qx,
+       Kc: () => Em,
+       L: () => bm,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L395-L396` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L20-L23) · [Before (L395-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L395-L396)

```diff
-       Ob: () => Vb,
-       Q: () => Fh,
+       Nb: () => Mm,
+       Nc: () => Bm,
+       P: () => gx,
+       Qb: () => Wm,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L398-L399` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L25-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L25-L27) · [Before (L398-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L398-L399)

```diff
-       Rb: () => Bb,
-       Ub: () => uh,
+       Rc: () => nx,
+       Sb: () => jm,
+       Tc: () => Xm,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L401-L403` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L29-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L29-L31) · [Before (L401-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L401-L403)

```diff
-       W: () => vh,
-       Wb: () => rh,
-       Y: () => xh,
+       Vb: () => im,
+       Wc: () => cx,
+       Yb: () => qm,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L405-L406` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L33-L35) · [Before (L405-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L405-L406)

```diff
-       Zb: () => Mh,
-       _: () => ah,
+       ac: () => Ox,
+       b: () => om,
+       bb: () => gm,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L408-L409` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L37) · [Before (L408-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L408-L409)

```diff
-       cb: () => Wh,
-       d: () => Yh,
+       e: () => km,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L411-L413` → after: `L39-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L39-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L39-L43) · [Before (L411-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L411-L413)

```diff
-       ec: () => ph,
-       fb: () => oh,
-       g: () => ih,
+       fc: () => mx,
+       gb: () => Om,
+       gc: () => zm,
+       h: () => Am,
+       i: () => Zm,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L415-L418` → after: `L45-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L45-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L45-L48) · [Before (L415-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L415-L418)

```diff
-       jb: () => nh,
-       k: () => lh,
-       l: () => Ch,
-       lb: () => Zh,
+       jc: () => Lm,
+       kb: () => hm,
+       m: () => tm,
+       mb: () => Kx,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L423-L425` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L54-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L54-L57) · [Before (L423-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L423-L425)

```diff
-       pb: () => Nh,
-       pc: () => Ah,
-       q: () => th,
+       oc: () => lm,
+       rb: () => Fm,
+       rc: () => pm,
+       s: () => Gm,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L427-L428` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L59) · [Before (L427-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L427-L428)

```diff
-       tb: () => Rh,
-       tc: () => xb,
+       ub: () => ym,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L430-L433` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L61-L63) · [Before (L430-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L430-L433)

```diff
-       vb: () => Lh,
-       wc: () => Eh,
-       xc: () => hb,
-       y: () => Zb,
+       vc: () => Cm,
+       wb: () => Km,
+       x: () => Pm,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L435` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/125.js#L65) · [Before (L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/125.js#L435)

```diff
-       yc: () => bb
+       zc: () => Xx
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/126.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/126.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/126.js#L4)

```diff
-   44536: (hh, bh, Bh) => {
+   42492: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L6-L135` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L6) · [Before (L6-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/126.js#L6-L135)

```diff
-       d: () => kh,
-       e: () => Oh
-     });
-     var xh = Bh(23);
-     let Vh = !1;
- 
-     function kh() {
-       return Vh
-     }
- 
-     function Oh(hh) {
-       Vh !== hh && (Vh = hh, xh.i.OW("replayViewer|videoExportChanged"))
-     }
-   },
-   44582: (hh, bh, Bh) => {
-     Bh.d(bh, {
- ... (114 more removed lines; see GitHub link above)
+       e: () => Km,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L142-L144` → after: `L12-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L12-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L12-L200) · [Before (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/126.js#L142-L144)

```diff
-     var xh = Bh(6360);
-     let Vh = null,
-       kh = null;
+     var am = Qm(451),
+       Xm = Qm(2411),
+       Om = Qm(8532);
+     class nm {
+       constructor(mm, xm) {
+         this.width = mm, this.capacity = xm, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(mm * xm)
+       }
+       push(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const Qm = this.data,
+           am = this.next * this.width;
+         for (let Xm = 0; Xm < this.width; Xm++) Qm[am + Xm] = mm[xm + Xm];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (173 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L147-L149` → after: `L203-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L203-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L203-L354) · [Before (L147-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/126.js#L147-L149)

```diff
-       return Vh = hh, kh = null, Zh(bh), () => {
-         Vh === hh && (Vh = null, kh = null)
-       }
+       return `camera set by ${nm.get(mm[xm+1])}: heading ${`${gm(mm[xm+2])} -> ${gm(mm[xm+4])}`} deg, pitch ${`${gm(mm[xm+3])} -> ${gm(mm[xm+5])}`} deg, at ${mm[xm].toFixed(1)} ms`
+     }
+     var cm = Qm(42492),
+       Km = Qm(1203);
+     const ym = 2;
+ 
+     function em(mm) {
+       return Number.isFinite(mm) ? String(Math.round(10 * mm) / 10) : String(mm)
+     }
+ 
+     function Fm(mm) {
+       return Number.isFinite(mm) ? mm.toFixed(1) : String(mm)
+     }
+     class bm {
+       constructor() {
+         this.frames = 0, this.looked = 0, this.idle = 0, this.iN = 0, this.pastLimit = 0, this.lockSkips = 0, this.oF = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned  … [truncated]
+ ... (136 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L160-L161` → after: `L359-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L359-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L359-L370) · [Before (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/126.js#L160-L161)

```diff
-       null !== (bh = Vh) && void 0 !== bh && bh(hh) && (kh = {
-         ...hh
+       null === (mm = Dm) || void 0 === mm || mm.endTake()
+     }
+     async function tm(mm) {
+       var xm;
+       null === (xm = Dm) || void 0 === xm || xm.takeRecords();
+       const {
+         clientHintsRead: am,
+         debugDeviceLines: Xm
+       } = await Qm.e(38).then((() => Qm(14139)));
+       await am, cm.m.save({
+         ...mm,
+         device: Xm()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L191` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR374) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L374) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/126.js#L191)

```diff
-   8399: (hh, bh, Bh) => {
+   8532: (mm, xm, Qm) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L194-L195` → after: `L408-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L408-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L408-L435) · [Before (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/126.js#L194-L195)

```diff
-       f: () => kh,
-       i: () => vh
+       eb: () => am,
+       fc: () => mx,
+       gb: () => Om,
+       gc: () => zm,
+       h: () => Am,
+       i: () => Zm,
+       ic: () => Rm,
+       jc: () => Lm,
+       kb: () => hm,
+       m: () => tm,
+       mb: () => Kx,
+       mc: () => rm,
+       n: () => Jm,
+       nb: () => em,
+       nc: () => dm,
+       o: () => Vm,
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L197-L293` → after: `L437-L1061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR437) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L437-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/126.js#L437-L1061) · [Before (L197-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/126.js#L197-L293)

```diff
-     var xh = Bh(4835),
-       Vh = Bh(8408);
- 
-     function kh(hh) {
-       let {
-         action: bh,
-         flags: Bh
-       } = hh;
-       return "mid-fire" === bh && 0 !== (Bh & xh.b.AltLeftClick)
-     }
-     const Oh = new Set;
- 
-     function vh(hh) {
-       return Oh.add(hh), () => {
-         Oh.delete(hh)
-       }
- ... (81 more removed lines; see GitHub link above)
+     const am = 42,
+       Xm = 33.333333333333336,
+       Om = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (609 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 1. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L42` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L4) · [Before (L4-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L4-L42)

```diff
-   39837: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Rh,
-       g: () => Zh,
-       h: () => vh
-     });
-     var xh = Bh(119);
-     const Vh = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let kh = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       Oh = Vh;
-     new Map, new Map, new Map;
- 
-     function vh(hh) {
-       var bh;
-       return null !== (bh = (0, xh.c)(kh, hh)) && void 0 !== bh ? bh : null
-     }
- ... (23 more removed lines; see GitHub link above)
+   44517: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L54-L87` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L9-L10) · [Before (L54-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L54-L87)

```diff
-     let xh = null;
-     const Vh = {
-         crosshairAccuracy: [],
-         turnDamageIndicators: [],
-         turnSoundCues: []
-       },
-       kh = {
-         crosshairAccuracy: hh => {
-           const bh = Vh.crosshairAccuracy.at(-1);
-           bh ? bh.hook(hh) : xh = hh
-         },
-         turnDamageIndicators: hh => {
-           var bh;
-           null === (bh = Vh.turnDamageIndicators.at(-1)) || void 0 === bh || bh.hook(hh)
-         },
-         turnSoundCues: hh => {
- ... (18 more removed lines; see GitHub link above)
+     var am = Qm(23);
+     let Xm = !1;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L115-L133` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L17) · [Before (L115-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L115-L133)

```diff
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vh();
-       return (0, Vh.e)(new Blob([hh], {
-         type: Oh
-       }), bh), bh
-     }
-   },
-   39681: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => kh,
-       g: () => Vh
-     });
-     var xh = Bh(19);
- 
-     function Vh(hh, bh) {
-       return hh && !bh
-     }
- ... (3 more removed lines; see GitHub link above)
+       Xm !== mm && (Xm = mm, am.k.LK("replayViewer|videoExportChanged"))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L136` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L20) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L136)

```diff
-   13467: (hh, bh, Bh) => {
+   44544: (mm, xm, Qm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L138-L143` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L22) · [Before (L138-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L138-L143)

```diff
-       e: () => vh,
-       h: () => nh,
-       k: () => Oh,
-       m: () => Zh,
-       o: () => Rh,
-       s: () => oh
+       e: () => Xm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L145-L155` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L24) · [Before (L145-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L145-L155)

```diff
-     var xh = Bh(23),
-       Vh = Bh(2678);
- 
-     function kh() {
-       var hh, bh;
-       return null !== (hh = null === (bh = Vh.c.get("_spectatorHud")) || void 0 === bh ? void 0 : bh.watchingId) && void 0 !== hh ? hh : null
-     }
- 
-     function Oh() {
-       return null !== kh()
-     }
+     let am = null;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L158-L196` → after: `L27-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L27-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L27-L34) · [Before (L158-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L158-L196)

```diff
-       var hh;
-       return null !== (null !== (hh = Vh.c.get("_spectatorHud")) && void 0 !== hh ? hh : null)
-     }
- 
-     function Zh(hh) {
-       return function() {
-         Oh() || hh(...arguments)
-       }
-     }
- 
-     function Rh(hh) {
-       const bh = Zh(hh),
-         Bh = [(0, xh.m)("yourAttackHit", bh), (0, xh.m)("damagedByOtherPlayer", bh), (0, xh.m)("localGunHitmarker", hh)];
-       return () => {
-         for (const hh of Bh) hh()
-       }
- ... (23 more removed lines; see GitHub link above)
+       return am ??= Qm.e(78).then((() => Qm(55979))).then((mm => {
+         let {
+           TEXTURE_NAMES: xm
+         } = mm;
+         return xm
+       }), (mm => {
+         throw am = null, mm
+       })), am
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L203` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L37) · [Before (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L203)

```diff
-   13577: (hh, bh, Bh) => {
+   10917: (mm, xm, Qm) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L211-L218` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L40-L41) · [Before (L211-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L211-L218)

```diff
-       g: () => sh,
-       j: () => Xh,
-       m: () => Nh,
-       o: () => Fh,
-       p: () => Yh,
-       t: () => Kh,
-       u: () => mh,
-       y: () => Hh
+       f: () => Om,
+       j: () => Xm
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L220-L312` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L43) · [Before (L220-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L220-L312)

```diff
-     var xh = Bh(23),
-       Vh = Bh(13586),
-       kh = Bh(13590),
-       Oh = Bh(2275);
-     const vh = 40;
-     let Zh = !1,
-       Rh = null,
-       nh = null,
-       oh = 0;
- 
-     function Wh() {
-       let hh = 0;
-       return bh => {
-         hh >= vh || (hh++, (0, Oh.h)("frame", `${bh} at ${(0,kh.b)(performance.now())} ms${hh===vh?" (last of these lines)":""}`))
-       }
-     }
- ... (77 more removed lines; see GitHub link above)
+     let am = "/";
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L327-L358` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L50) · [Before (L327-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L327-L358)

```diff
-       var hh;
-       const bh = ph;
-       if (null === bh) return;
-       ph = null, null !== bh.timer && clearTimeout(bh.timer);
-       const {
-         longestMs: Bh,
-         frames: xh
-       } = ih;
-       ih.watching = !1;
-       const Vh = performance.now(),
-         Zh = null !== (hh = bh.closedMs) && void 0 !== hh ? hh : Vh,
-         Rh = `to ${Math.round(Vh-Zh)} ms after its close ${Math.round(Zh-bh.openedMs)} ms in`,
-         nh = 0 === xh ? "no drawn frames counted" : `longest frame ${(0,kh.b)(Bh)} ms of ${xh}`;
-       dh++, (0, Oh.h)("frame", `${bh.text}; ${nh} ${Rh}${dh===vh?" (last of these lines)":""}`)
-     }
- 
- ... (16 more removed lines; see GitHub link above)
+       return am
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L360-L366` → after: `L52-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L52-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L52-L74) · [Before (L360-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L360-L366)

```diff
- 
-     function sh(hh) {
-       Nh("open", hh);
-       const bh = ph;
-       null !== bh && null === bh.closedMs && (bh.closedMs = performance.now(), bh.timer = setTimeout((() => {
-         bh.tailOver = !0, bh.timer = setTimeout(gh, Ch)
-       }), lh))
+     let nm = !1;
+     async function gm(mm, xm) {
+       if (!nm) {
+         nm = !0;
+         try {
+           const [{
+             reloadBloxd: am
+           }, {
+             NotificationProvider: Xm
+           }] = await Promise.all([Promise.resolve().then((() => Qm(2403))), Promise.resolve().then((() => Qm(1805)))]);
+           if (!mm || !0 === await Xm.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               tone: "destructive",
+               cancelText: "Cancel",
+ ... (7 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L369` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L77) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L369)

```diff
-   42930: (hh, bh, Bh) => {
+   42596: (mm, xm, Qm) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L371-L372` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L79) · [Before (L371-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L371-L372)

```diff
-       d: () => Rh,
-       f: () => th,
+       e: () => em,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L376-L382` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L82) · [Before (L376-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L376-L382)

```diff
-       l: () => lh,
-       o: () => fh,
-       q: () => Hh,
-       t: () => Kh,
-       u: () => Yh,
-       v: () => ih,
-       w: () => Qh
+       m: () => ym
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L384-L452` → after: `L84-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L84-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L84-L94) · [Before (L384-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L384-L452)

```diff
-     var xh = Bh(1857),
-       Vh = Bh(42937),
-       kh = Bh(23);
-     const Oh = "clientGameCraftableMarksChanged",
-       vh = "clientGameCraftableLocksChanged",
-       Zh = "clientGameCraftableOrderChanged",
-       Rh = "selectCraftable";
-     let nh = new Set,
-       oh = new Map,
-       Wh = new Map;
- 
-     function Th() {
-       return nh
-     }
- 
-     function Hh(hh) {
- ... (53 more removed lines; see GitHub link above)
+     var am = Qm(135),
+       Xm = Qm(1108),
+       Om = Qm(1197),
+       nm = Qm(32);
+     const gm = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       Ym = "playSessionGameNameWithVariation",
+       cm = "wasMatchmakePlayer";
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L455` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L97-L98) · [Before (L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L455)

```diff
-       Hh([]), fh(new Map), Kh([])
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i;
+       (0, Om.i)(mm, gm)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L459` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L102) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L459)

```diff
-       return (0, xh.c)(Oh, Th)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nm.i).setItem(cm, !0)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L466-L467` → after: `L110-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L110-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L110-L130) · [Before (L466-L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L466-L467)

```diff
-     function Qh() {
-       return (0, xh.c)(Zh, Xh)
+     function Fm(mm) {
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
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L470` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L133) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L470)

```diff
-   42866: (hh, bh, Bh) => {
+   44594: (mm, xm, Qm) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L473-L474` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L137-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L137-L138) · [Before (L473-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L473-L474)

```diff
-       e: () => Vh,
-       f: () => Wh,
+       g: () => Km,
+       h: () => nm,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L476-L481` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L140) · [Before (L476-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L476-L481)

```diff
-       j: () => vh,
-       n: () => Hh,
-       o: () => th,
-       r: () => Rh,
-       u: () => Zh,
-       v: () => nh
+       m: () => ym
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L483-L486` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L142-L144) · [Before (L483-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L483-L486)

```diff
-     const xh = Math.PI / 2 - .001,
-       Vh = .0066 * Math.PI / 180,
-       kh = 2 * Math.PI,
-       Oh = 1e-9;
+     var am = Qm(6571);
+     let Xm = null,
+       Om = null;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L489-L557` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L147-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L147-L148) · [Before (L489-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L489-L557)

```diff
-       bh.heading = hh.heading, bh.pitch = hh.pitch
-     }
- 
-     function Zh(hh, bh) {
-       const Bh = bh - hh;
-       return Bh - kh * Math.floor((Bh + Math.PI) / kh)
-     }
- 
-     function Rh(hh) {
-       if (!Number.isFinite(hh)) return hh;
-       const bh = hh - kh * Math.floor(hh / kh);
-       return bh < kh ? bh : 0
-     }
- 
-     function nh(hh, bh) {
-       return hh + Zh(hh, bh)
- ... (53 more removed lines; see GitHub link above)
+       return Xm = mm, Om = null, Ym(xm), () => {
+         Xm === mm && (Xm = null, Om = null)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L626-L659` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L152-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L152-L154) · [Before (L626-L659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L626-L659)

```diff
-     function Rh(hh, bh, Bh) {
-       const xh = 1 - Bh;
-       return 3 * (xh * xh) * hh + 6 * xh * Bh * (bh - hh) + 3 * (Bh * Bh) * (1 - bh)
-     }
- 
-     function nh(hh, bh) {
-       const Bh = vh(hh);
-       if (0 === Bh || 1 === Bh) return Bh;
-       const xh = vh(bh[0]),
-         Vh = bh[1],
-         kh = vh(bh[2]),
-         Oh = bh[3];
-       if (xh === Vh && kh === Oh) return Bh;
-       let nh = Bh,
-         oh = !1;
-       for (let Wh = 0; Wh < 8; Wh++) {
- ... (18 more removed lines; see GitHub link above)
+     function gm() {
+       return null === Om ? null : {
+         ...Om
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L665-L676` → after: `L159-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L159-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L159-L162) · [Before (L665-L676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L665-L676)

```diff
-       switch (hh) {
-         case "linear":
-           return xh;
-         case "easeIn":
-           return Vh;
-         case "easeOut":
-           return kh;
-         case "easeInOut":
-           return Oh;
-         default:
-           return hh
-       }
+       var xm;
+       null !== (xm = Xm) && void 0 !== xm && xm(mm) && (Om = {
+         ...mm
+       })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L678-L688` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L164) · [Before (L678-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L678-L688)

```diff
-   },
-   42740: (hh, bh, Bh) => {
-     const xh = JSON.parse('{"classicGame":{"loseItemsIfLogOutTip":"You will lose your items if you log out when less than 80hp and hit by a player within the last 8 seconds.","protectLandWithProtectorsTip":"Protect your land and chests with protectors - craft them from diamonds", … [truncated]
-     (0, Bh(1467).c)(xh)
-   },
-   13586: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => kh,
-       g: () => Vh
-     });
-     let xh = null;
+     const cm = 1;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L691` → after: `L167-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L167-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L167-L174) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L691)

```diff
-       xh = performance.now()
+       return function(mm, xm) {
+         return null === mm ? xm : null === xm ? mm : Math.min(mm, xm)
+       }("undefined" === typeof location ? null : function(mm) {
+         const xm = new URLSearchParams(mm).get("renderDistanceMax");
+         if (null === xm || !/^\d{1,2}$/.test(xm)) return null;
+         const Qm = Number(xm);
+         return Qm >= 1 && Qm <= 64 ? Qm : null
+       }(location.search), (0, am.l)() ? cm : null)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L700-L717` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L178-L180) · [Before (L700-L717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L700-L717)

```diff
-       return hh.size === bh.size && [...hh].every((hh => bh.has(hh)))
-     }
-     Bh.d(bh, {
-       d: () => xh
-     })
-   },
-   42871: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => kh,
-       f: () => vh,
-       i: () => Oh
-     });
-     const xh = 4;
-     let Vh = null;
- 
-     function kh(hh) {
- ... (2 more removed lines; see GitHub link above)
+       return null === xm ? mm : {
+         horizontal: Math.min(mm.horizontal, xm),
+         vertical: mm.vertical
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L753` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L185-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L185-L188) · [Before (L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L753)

```diff
-       return null !== hh && null !== bh && hh > bh
+       return null === xm ? mm : ym(null !== mm && void 0 !== mm ? mm : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, xm)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L756` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L191) · [Before (L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L756)

```diff
-   8399: (hh, bh, Bh) => {
+   8541: (mm, xm, Qm) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L758-L760` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L193-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L193-L195) · [Before (L758-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L758-L760)

```diff
-       e: () => Zh,
-       f: () => kh,
-       i: () => vh
+       b: () => Ym,
+       d: () => Om,
+       f: () => gm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L762-L763` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L197-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L197-L198) · [Before (L762-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L762-L763)

```diff
-     var xh = Bh(4835),
-       Vh = Bh(8408);
+     var am = Qm(5031),
+       Xm = Qm(8546);
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L770` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L205) · [Before (L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L770)

```diff
-       return "mid-fire" === bh && 0 !== (Bh & xh.b.AltLeftClick)
+       return "mid-fire" === xm && 0 !== (Qm & am.c.AltLeftClick)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L781` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L216) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L781)

```diff
-       const bh = Vh.b[255 & hh];
+       const xm = Xm.e[255 & mm];
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L786` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L221) · [Before (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L786)

```diff
-           down: 0 !== (Bh & xh.b.Down),
+           down: 0 !== (Qm & am.c.Down),
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L793` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L228) · [Before (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L793)

```diff
-   42815: (hh, bh, Bh) => {
+   44618: (mm, xm, Qm) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L796-L799` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L231) · [Before (L796-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L796-L799)

```diff
-       f: () => Wh,
-       i: () => th,
-       j: () => wh,
-       m: () => oh
+       f: () => Om
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L801-L808` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L233) · [Before (L801-L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L801-L808)

```diff
-     var xh = Bh(19),
-       Vh = Bh(4835),
-       kh = Bh(4843),
-       Oh = Bh(4848),
-       vh = Bh(5002),
-       Zh = Bh(23);
-     let Rh = !1;
-     const nh = [0, 0];
+     let am = null;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L811-L817` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L236-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L236-L239) · [Before (L811-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L811-L817)

```diff
-       if (Rh = 0 !== hh || 0 !== bh, (0, Oh.d)() && Rh) return !1;
-       const Bh = (0, kh.w)(Vh.j.Joystick, 0, hh, bh, 0);
-       return Bh && (nh[0] = hh, nh[1] = bh), Bh
-     }
- 
-     function Wh() {
-       return Rh
+       am = {
+         conn: mm,
+         reason: xm
+       }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L830` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L243-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L243-L245) · [Before (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L830)

```diff
-       return hh.classList.contains("TouchKeyHit") && fh() ? null : hh.firstElementChild
+       var xm;
+       const Qm = (null === (xm = am) || void 0 === xm ? void 0 : xm.conn) === mm ? am.reason : null;
+       return am = null, Qm
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L833-L840` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L260-L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L260-L261) · [Before (L833-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L833-L840)

```diff
-     function th(hh) {
-       return hh.classList.contains("TouchKeyHit") && !hh.classList.contains("CanvasZone") ? {
-         whole: !fh(),
-         keyBox: null
-       } : {
-         whole: !1,
-         keyBox: Xh(Hh(hh))
-       }
+     function gm() {
+       return Xm
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L844` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L265) · [Before (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L844)

```diff
-       return document.documentElement.classList.contains(vh.o)
+       return Om
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L848-L856` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L269-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L269-L270) · [Before (L848-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L848-L856)

```diff
-       return !(hh instanceof HTMLElement) || hh.offsetWidth <= 0 || hh.offsetHeight <= 0 ? null : {
-         width: hh.offsetWidth,
-         height: hh.offsetHeight
-       }
-     }
- 
-     function Kh(hh, bh) {
-       const Bh = hh => Math.min(65535, Math.round(4 * hh));
-       return (Bh(hh) | Bh(bh) << 16) >>> 0
+       Xm = mm, Om++, (0, am.e)();
+       for (const xm of nm) xm()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L860-L864` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L274) · [Before (L860-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L860-L864)

```diff
-       return {
-         x: hh.left + hh.width / 2,
-         y: hh.top + hh.height / 2,
-         radius: Math.min(hh.width, hh.height) / 2
-       }
+       nm.add(mm)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L932` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L277) · [Before (L932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L932)

```diff
-   39766: (hh, bh, Bh) => {
+   44723: (mm, xm, Qm) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L934-L938` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L279-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L279-L280) · [Before (L934-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L934-L938)

```diff
-       d: () => Wh,
-       g: () => Oh,
-       k: () => oh,
-       m: () => Rh,
-       n: () => Zh
+       b: () => Om,
+       d: () => Xm
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L940-L1073` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L282-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L282-L284) · [Before (L940-L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L940-L1073)

```diff
-     var xh = Bh(133);
-     const Vh = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       kh = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
- ... (118 more removed lines; see GitHub link above)
+     let am = {
+       fire: () => {},
+       close: () => {}
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1077-L1138` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L288) · [Before (L1077-L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L1077-L1138)

```diff
-       return Vh.includes(hh)
-     }
- 
-     function Rh(hh) {
-       var bh;
-       return !0 === (null === hh || void 0 === hh || null === (bh = hh.customAttributes) || void 0 === bh ? void 0 : bh.cannotEnchant)
-     }
- 
-     function nh(hh) {
-       const bh = Math.sin(hh / 80),
-         Bh = hh => {
-           if (hh <= 0) return 0;
-           if (hh > 1) return 1;
-           let bh = 0;
-           const Bh = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let xh = 0; xh < Bh.length; xh++) {
- ... (46 more removed lines; see GitHub link above)
+       am = mm
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L1141-L1149` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L291-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/127.js#L291-L292) · [Before (L1141-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/127.js#L1141-L1149)

```diff
-     function Wh(hh, bh) {
-       const {
-         min: Bh,
-         max: Vh
-       } = vh[hh][bh], kh = xh.e.sampleUniformIntDistribution(Bh, Vh, "includeMax");
-       return {
-         ...nh(kh),
-         level: kh
-       }
+     function Om() {
+       return am
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (127 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L4)

```diff
-   10226: (hh, bh, Bh) => {
+   39816: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L6)

```diff
-       b: () => Wh
+       e: () => cm,
+       i: () => Ym,
+       l: () => gm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L8-L16` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L10-L14) · [Before (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L8-L16)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1467),
-       kh = Bh(1937),
-       Oh = Bh(1806),
-       vh = Bh(1924),
-       Zh = Bh(8547),
-       Rh = Bh(1388),
-       nh = Bh(7804),
-       oh = Bh(1364);
+     var am = Qm(123);
+     const Xm = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let Om = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       nm = Xm;
+     new Map, new Map, new Map;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L19-L118` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L17-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L17-L18) · [Before (L19-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L19-L118)

```diff
-       let {
-         close: bh,
-         mode: Bh
-       } = hh;
-       const {
-         t: Wh,
-         selectedLanguage: Th
-       } = (0, Vh.D)(), {
-         userContext: Hh
-       } = (0, Rh.e)(), [th, fh] = (0, xh.useState)(null), [Xh, Kh] = (0, xh.useState)(0), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(!1), [ih, Yh] = (0, xh.useState)(null), Qh = "ok" === (null === th || void 0 === th ? void 0 : th.outcome) ? th.agreement.versi … [truncated]
-         wh(Qh)
-       }), [Qh]), Ih = () => {
-         Kh((hh => hh + 1))
-       }, Jh = "refused" === (null === ih || void 0 === ih ? void 0 : ih.kind) ? "ok" === (null === th || void 0 === th ? void 0 : th.outcome) && (th.agreement.version === ih.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : ih && "creatorMonetise:a … [truncated]
-       (0, xh.useEffect)((() => {
-         let hh = !0;
- ... (84 more removed lines; see GitHub link above)
+       var xm;
+       return null !== (xm = (0, am.b)(Om, mm)) && void 0 !== xm ? xm : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L130-L135` → after: `L21-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L21-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L21-L33) · [Before (L130-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L130-L135)

```diff
-     function Oh(hh, bh, Bh) {
-       return "deletionPending" === Bh.reason ? hh("creatorMonetise:heldDeletionPending") : null === Bh.until ? hh("creatorMonetise:heldBanned") : hh("creatorMonetise:heldBannedUntil", {
-         date: (0, xh.g)(bh, "creatorMonetise:heldBannedUntil", Bh.until, {
-           dateStyle: "medium"
-         })
-       })
+     function Ym(mm) {
+       var xm;
+       return null !== (xm = (0, am.b)(nm, mm)) && void 0 !== xm ? xm : null
+     }
+ 
+     function cm(mm, xm) {
+       const Qm = mm[xm];
+       return void 0 === Qm || null === ("pet" === xm ? gm(Qm) : Ym(Qm)) ? null : Qm
+     }
+   },
+   42787: (mm, xm, Qm) => {
+     function am(mm, xm, Qm, am) {
+       return !(Qm && !mm.aimable) && (!xm || mm.gun && "head" !== am)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L139-L154` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L37-L41) · [Before (L139-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L139-L154)

```diff
-       let {
-         status: bh
-       } = hh;
-       const {
-         t: Bh,
-         selectedLanguage: vh
-       } = (0, xh.D)();
-       return null === bh.revokedAt && null !== bh.hold ? (0, kh.jsx)("div", {
-         className: "StudioPageMessage",
-         children: Oh(Bh, vh.code, bh.hold)
-       }) : (null === bh.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", bh.dbId), (0, kh.jsx)("div", {
-         className: "StudioPageMessage",
-         children: (0, kh.jsx)(Vh.b, {
-           translationKey: "creatorMonetise:revokedLine"
-         })
-       }))
+       return Math.max(.1 * mm, 1)
+     }
+ 
+     function Om(mm, xm) {
+       return !mm && xm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L157` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L49) · [Before (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L157)

```diff
-   10484: (hh, bh, Bh) => {
+   42792: (mm, xm, Qm) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L159` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L51-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L51-L52) · [Before (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L159)

```diff
-       e: () => Zh
+       d: () => gm,
+       g: () => nm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L161-L196` → after: `L54-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L54-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L54-L91) · [Before (L161-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L161-L196)

```diff
-     var xh = Bh(52),
-       Vh = Bh(10266),
-       kh = Bh(1835),
-       Oh = Bh(2819),
-       vh = Bh(1364);
-     const Zh = (0, xh.memo)((function(hh) {
-       var bh;
-       let {
-         name: Bh,
-         assets: Zh
-       } = hh;
-       const Rh = (0, Vh.j)(Bh),
-         nh = Rh ? null : null !== (bh = null === Zh || void 0 === Zh ? void 0 : Zh.getItemIconUrl(Bh)) && void 0 !== bh ? bh : null,
-         oh = (0, Vh.g)(Bh),
-         [Wh, Th] = (0, xh.useState)(null),
-         Hh = null !== nh && nh !== Wh ? nh : null,
- ... (20 more removed lines; see GitHub link above)
+     let am = null;
+     const Xm = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       Om = {
+         crosshairAccuracy: mm => {
+           const xm = Xm.crosshairAccuracy.at(-1);
+           xm ? xm.hook(mm) : am = mm
+         },
+         turnDamageIndicators: mm => {
+           var xm;
+           null === (xm = Xm.turnDamageIndicators.at(-1)) || void 0 === xm || xm.hook(mm)
+         },
+         turnSoundCues: mm => {
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L198` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L93) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L198)

```diff
-   10464: (hh, bh, Bh) => {
+   39705: (mm, xm, Qm) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L201` → after: `L96-L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L96-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L96-L99) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L201)

```diff
-       g: () => Oh
+       f: () => nm,
+       j: () => Ym,
+       n: () => cm,
+       p: () => gm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L203-L204` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L101-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L101-L104) · [Before (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L203-L204)

```diff
-     var xh = Bh(4803),
-       Vh = Bh(1364);
+     var am = Qm(89),
+       Xm = Qm(2411);
+     const Om = ".bloxdreplay",
+       nm = "application/octet-stream";
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L206-L210` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L106-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L106-L111) · [Before (L206-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L206-L210)

```diff
-     function kh(hh) {
-       let {
-         kind: bh
-       } = hh;
-       return "product" === bh ? (0, Vh.jsx)(xh.n, {}) : (0, Vh.jsx)(xh.f, {})
+     function gm() {
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Om}`
+     }
+ 
+     function Ym() {
+       return !(0, am.isMobileApp)()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L214-L223` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L115-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L115-L118) · [Before (L214-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L214-L223)

```diff
-       let {
-         kind: bh,
-         price: Bh
-       } = hh;
-       return (0, Vh.jsxs)("span", {
-         className: "CreatorProductPrice",
-         children: [(0, Vh.jsx)(kh, {
-           kind: bh
-         }), Bh.toLocaleString()]
-       })
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gm();
+       return (0, Xm.e)(new Blob([mm], {
+         type: nm
+       }), xm), xm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L226` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L121) · [Before (L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L226)

```diff
-   10460: (hh, bh, Bh) => {
+   39661: (mm, xm, Qm) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L228` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L123-L124) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L228)

```diff
-       e: () => yh
+       b: () => Om,
+       f: () => Xm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L230-L249` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L126) · [Before (L230-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L230-L249)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
-       Oh = Bh(10251),
-       vh = Bh(1467),
-       Zh = Bh(1835),
-       Rh = Bh(1546),
-       nh = Bh(1924),
-       oh = Bh(1388),
-       Wh = Bh(133),
-       Th = Bh(1950),
-       Hh = Bh(1937),
-       th = Bh(1806),
-       fh = Bh(3853),
-       Xh = Bh(8547),
-       Kh = Bh(10051),
- ... (4 more removed lines; see GitHub link above)
+     var am = Qm(16);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L252-L255` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L129) · [Before (L252-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L252-L255)

```diff
-       const Bh = Math.floor((Date.now() - bh) / Wh.g);
-       return Bh < 1 ? hh("creatorMonetise:memberJoinedToday") : hh(1 === Bh ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
-         count: Bh
-       })
+       return mm && !xm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L294-L340` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L132-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L132-L133) · [Before (L294-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L294-L340)

```diff
-     function Qh(hh) {
-       let {
-         close: bh,
-         membershipName: Bh,
-         isOwn: xh,
-         firstLoad: Vh,
-         load: Oh
-       } = hh;
-       const {
-         t: Zh
-       } = (0, vh.D)(), [Rh, oh] = (0, kh.useState)(0), Wh = (0, Kh.d)((() => 0 === Rh ? Vh : Oh()), [Rh], !0, "Failed to load a membership's members"), Th = "loaded" === Wh.status && Wh.data.length > 0 ? Wh.data : null;
-       return (0, Ch.jsxs)(th.h, {
-         close: bh,
-         className: "CreatorMembersPopup",
-         title: "creatorMonetise:membersTitle",
-         textOpts: {
- ... (31 more removed lines; see GitHub link above)
+     function Om() {
+       return Xm(am.e.get("isTouchScreen"), am.e.get("clientEscMenuOptions").touchActionButtons)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L343` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L148) · [Before (L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L343)

```diff
-     function Lh(hh) {
+     function Om() {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L345-L413` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L150) · [Before (L345-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L345-L413)

```diff
-       let {
-         product: xh,
-         label: Vh,
-         isOwn: Oh
-       } = hh;
-       const {
-         userContext: vh
-       } = (0, oh.e)(), [Zh, Rh] = (0, kh.useState)(null), {
-         schematicId: nh,
-         sku: Wh
-       } = xh, Hh = (0, kh.useCallback)((() => (0, wh.r)(vh, nh, Wh)), [vh, nh, Wh]), th = (0, kh.useCallback)((() => {
-         Rh(null)
-       }), []);
-       return (0, Ch.jsxs)(Ch.Fragment, {
-         children: [(0, Ch.jsx)("button", {
-           type: "button",
- ... (53 more removed lines; see GitHub link above)
+       return null !== (mm = null === (xm = Xm.d.get("_spectatorHud")) || void 0 === xm ? void 0 : xm.watchingId) && void 0 !== mm ? mm : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L416-L439` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L153-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L153-L154) · [Before (L416-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L416-L439)

```diff
-     function gh(hh) {
-       let {
-         product: bh,
-         draft: Bh,
-         write: xh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, vh.D)(), {
-         userContext: kh
-       } = (0, oh.e)(), {
-         busy: Oh,
-         asking: Rh,
-         act: Wh
-       } = xh;
-       return (0, Ch.jsxs)(nh._, {
- ... (8 more removed lines; see GitHub link above)
+     function nm() {
+       return null !== Om()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L442-L475` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L157) · [Before (L442-L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L442-L475)

```diff
-     function Fh(hh) {
-       let {
-         product: bh,
-         write: Bh,
-         onEdit: xh
-       } = hh;
-       const {
-         t: kh
-       } = (0, vh.D)(), Rh = (0, ah.l)(), oh = "rejected" === bh.status ? bh.draft : null;
-       return (0, Ch.jsxs)("div", {
-         className: Vh()("CreatorProductRowOwner", {
-           CreatorProductRowOwnerRejected: null !== oh
-         }),
-         children: [(0, Oh.e)(bh) && (0, Ch.jsx)(Nh, {
-           product: bh,
-           write: Bh
- ... (18 more removed lines; see GitHub link above)
+     function gm() {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L477-L498` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L159) · [Before (L477-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L477-L498)

```diff
-       let {
-         listing: Bh,
-         sku: xh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, vh.D)();
-       return (0, Ch.jsxs)("div", {
-         className: "CreatorProductRowText",
-         children: [(0, Ch.jsx)("div", {
-           className: "CreatorProductRowName",
-           children: null !== (bh = null === Bh || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : xh
-         }), null !== Bh && "" !== Bh.description && (0, Ch.jsx)("div", {
-           className: "CreatorProductRowDescription",
-           children: Bh.description
-         }), (0, Ch.jsx)("div", {
- ... (6 more removed lines; see GitHub link above)
+       return null !== (null !== (mm = Xm.d.get("_spectatorHud")) && void 0 !== mm ? mm : null)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L502-L529` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L163-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L163-L164) · [Before (L502-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L502-L529)

```diff
-       let {
-         field: bh,
-         kind: Bh,
-         draft: xh,
-         assets: Vh
-       } = hh;
-       const {
-         t: kh
-       } = (0, vh.D)();
-       switch (bh) {
-         case "name":
-           return (0, Ch.jsx)(Ch.Fragment, {
-             children: xh.name
-           });
-         case "description":
-           return (0, Ch.jsx)(Ch.Fragment, {
- ... (12 more removed lines; see GitHub link above)
+       return function() {
+         nm() || mm(...arguments)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L534-L606` → after: `L169-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L169-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L169-L173) · [Before (L534-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L534-L606)

```diff
-       let {
-         kind: bh,
-         live: Bh,
-         draft: xh,
-         assets: Vh
-       } = hh;
-       const {
-         t: Oh
-       } = (0, vh.D)();
-       return (0, Ch.jsx)("dl", {
-         className: "CreatorProductDevChange",
-         children: (0, sh.g)(Bh, xh).map((hh => (0, Ch.jsxs)(kh.Fragment, {
-           children: [(0, Ch.jsx)("dt", {
-             children: Oh(`creatorMonetise:devNew_${hh}`)
-           }), (0, Ch.jsx)("dd", {
-             children: (0, Ch.jsx)(zh, {
- ... (57 more removed lines; see GitHub link above)
+       const xm = Ym(mm),
+         Qm = [(0, am.n)("yourAttackHit", xm), (0, am.n)("damagedByOtherPlayer", xm), (0, am.n)("localGunHitmarker", mm)];
+       return () => {
+         for (const mm of Qm) mm()
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L609-L610` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L176-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L176-L179) · [Before (L609-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L609-L610)

```diff
-     function jh(hh, bh, Bh, xh) {
-       return !bh || xh || Bh && !hh.disabledByDeveloper ? Bh && (0, sh.e)(hh, !1) ? "owner" : null : "developer"
+     function Km(mm, xm) {
+       if (null === mm || void 0 === mm) return !1;
+       const Qm = Om();
+       return null === Qm ? xm(mm) : `${mm}` === `${Qm}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L614-L637` → after: `L183-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L183-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L183-L192) · [Before (L614-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L614-L637)

```diff
-       let {
-         product: bh,
-         seller: Bh,
-         write: xh
-       } = hh;
-       const {
-         userContext: Vh
-       } = (0, oh.e)(), {
-         busy: kh,
-         asking: Oh,
-         act: vh,
-         ask: Zh
-       } = xh;
-       return null === Bh ? null : (0, Ch.jsx)(ph.d, {
-         product: bh,
-         disabled: kh || Oh,
- ... (8 more removed lines; see GitHub link above)
+       let xm = Om();
+       return Xm.d.subscribe("_spectatorHud", (() => {
+         const Qm = Om();
+         Qm !== xm && (xm = Qm, mm(Qm))
+       }))
+     }
+   },
+   13624: (mm, xm, Qm) => {
+     function am(mm, xm) {
+       return 0 === mm.length ? 0 : mm[Math.min(mm.length - 1, Math.floor(xm * mm.length))]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L641-L755` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L196-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L196-L201) · [Before (L641-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L641-L755)

```diff
-       let {
-         product: bh,
-         count: Bh,
-         isOwn: xh
-       } = hh;
-       const {
-         t: Vh
-       } = (0, vh.D)();
-       if (null === bh.live) return null;
-       if ("product" === bh.kind) return (0, Ch.jsx)(Ih.f, {
-         schematicId: bh.schematicId,
-         sku: bh.sku,
-         name: bh.live.name,
-         count: Bh,
-         isOwn: xh
-       });
- ... (99 more removed lines; see GitHub link above)
+       return mm.toFixed(1)
+     }
+     Qm.d(xm, {
+       e: () => Xm,
+       g: () => am
+     })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L757` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L203) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L757)

```diff
-   10477: (hh, bh, Bh) => {
+   13611: (mm, xm, Qm) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L759-L760` → after: `L205-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L205-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L205-L219) · [Before (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L759-L760)

```diff
-       d: () => Wh,
-       e: () => Th
+       A: () => om,
+       D: () => Pm,
+       E: () => tm,
+       F: () => bm,
+       I: () => Nm,
+       J: () => sm,
+       K: () => Fm,
+       c: () => Um,
+       e: () => Dm,
+       i: () => Vm,
+       k: () => Jm,
+       o: () => Bm,
+       r: () => um,
+       v: () => wm,
+       z: () => Em
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L762-L769` → after: `L221-L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L221-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L221-L229) · [Before (L762-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L762-L769)

```diff
-     var xh = Bh(1467),
-       Vh = Bh(1806),
-       kh = Bh(1924),
-       Oh = Bh(1388),
-       vh = Bh(10479),
-       Zh = Bh(10453),
-       Rh = Bh(10183),
-       nh = Bh(1364);
+     var am = Qm(23),
+       Xm = Qm(13619),
+       Om = Qm(13624),
+       nm = Qm(2338);
+     const gm = 40;
+     let Ym = !1,
+       cm = null,
+       Km = null,
+       ym = 0;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L771-L788` → after: `L231-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L231-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L231-L235) · [Before (L771-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L771-L788)

```diff
-     function oh(hh) {
-       let {
-         product: bh,
-         disabled: Bh,
-         act: Vh
-       } = hh;
-       const {
-         t: Zh
-       } = (0, xh.D)(), {
-         userContext: oh
-       } = (0, Oh.e)(), Wh = (0, Rh.l)();
-       return (0, nh.jsx)(kh.c, {
-         disabled: Bh || Wh,
-         onClick: Wh ? void 0 : () => {
-           Vh((0, vh.u)(oh, bh, !0))
-         },
- ... (2 more removed lines; see GitHub link above)
+     function em() {
+       let mm = 0;
+       return xm => {
+         mm >= gm || (mm++, (0, nm.j)("frame", `${xm} at ${(0,Om.e)(performance.now())} ms${mm===gm?" (last of these lines)":""}`))
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L791-L823` → after: `L238-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L238-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L238-L256) · [Before (L791-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L791-L823)

```diff
-     function Wh(hh) {
-       let {
-         product: bh,
-         disabled: Bh,
-         asDeveloper: Vh,
-         askStop: Rh,
-         act: Wh
-       } = hh;
-       const {
-         t: Th
-       } = (0, xh.D)(), {
-         userContext: Hh
-       } = (0, Oh.e)();
-       return (0, Zh.o)(bh, Vh) ? (0, nh.jsxs)("div", {
-         className: "CreatorProductSaleActions",
-         children: ["approved" === bh.status && (0, nh.jsx)(kh.U, {
- ... (17 more removed lines; see GitHub link above)
+     function Fm() {
+       if (ym = 0, Ym) return;
+       Ym = !0, document.hidden && (cm = performance.now()), document.addEventListener("visibilitychange", (() => {
+         document.hidden ? (cm = performance.now(), Km = null) : Km = performance.now()
+       }));
+       const mm = em();
+       am.k.subscribe("cameraZoomSet", (xm => {
+         0 === ym && xm > 0 ? mm(`zoom left first person (to ${xm.toFixed(1)})`) : ym > 0 && 0 === xm && mm("zoom back to first person"), ym = xm
+       }));
+       const xm = em(),
+         Qm = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L826-L859` → after: `L259-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L259-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L259-L275) · [Before (L826-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L826-L859)

```diff
-     function Th(hh) {
-       let {
-         product: bh,
-         saving: Bh,
-         answer: xh,
-         act: kh,
-         onKeep: Zh
-       } = hh;
-       const {
-         userContext: Rh
-       } = (0, Oh.e)(), {
-         confirmText: oh,
-         cancelText: Wh,
-         ...Th
-       } = (0, vh.m)(bh, !1);
-       return (0, nh.jsx)(Vh.h, {
- ... (18 more removed lines; see GitHub link above)
+     function bm(mm, xm, Qm) {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `${mm} prewarm ${xm} after ${Math.round(Qm)} ms, at ${(0,Om.e)(performance.now())} ms`)
+     }
+ 
+     function Vm(mm, xm) {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `chat effect prewarm scope ${mm}, worn in the room: [${xm.join(", ")}], at ${(0,Om.e)(performance.now())} ms`)
+     }
+ 
+     function Dm(mm, xm, Qm) {
+       if ((0, nm.o)("frame")) {
+         const am = "menu" === Qm ? "for the menu's tiles" : "for a player present";
+         (0, nm.j)("frame", `chat effect prewarm drew ${mm} ${am} after ${Math.round(xm)} ms, at ${(0,Om.e)(performance.now())} ms`)
+       }
+     }
+ 
+     function um(mm, xm, Qm) {
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L861-L934` → after: `L277-L295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L277-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L277-L295) · [Before (L861-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L861-L934)

```diff
-   },
-   10488: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => dh,
-       f: () => ph
-     });
-     Bh(10190);
-     var xh = Bh(52),
-       Vh = Bh(1950),
-       kh = Bh(1467),
-       Oh = Bh(1326),
-       vh = Bh.n(Oh),
-       Zh = Bh(10251),
-       Rh = Bh(1835),
-       nh = Bh(1937),
-       oh = Bh(1806),
- ... (58 more removed lines; see GitHub link above)
+ 
+     function Pm(mm, xm, Qm) {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `join wait prewarm ${mm} ${xm} after ${Math.round(Qm)} ms, at ${(0,Om.e)(performance.now())} ms`)
+     }
+ 
+     function tm() {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `join wait prewarm off (joinWarm=off), at ${(0,Om.e)(performance.now())} ms`)
+     }
+ 
+     function Jm() {
+       (0, nm.o)("frame") && (0, nm.j)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,Om.e)(performance.now())} ms`)
+     }
+     const Am = 1e3,
+       Zm = 5e3,
+       km = {
+         watching: !1,
+ ... (3 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L938-L1022` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L299) · [Before (L938-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L938-L1022)

```diff
-       let {
-         name: Bh,
-         isOwn: Vh,
-         getPage: Oh,
-         close: vh
-       } = hh;
-       const {
-         t: Wh
-       } = (0, kh.D)(), {
-         isUserContextUpdating: Th
-       } = (0, th.e)(), [Xh, Kh] = (0, xh.useState)(0), [mh, wh] = (0, fh.g)((async () => await Oh(null)), [Oh, Xh], !Th, "Failed to load a creator's sales"), [ih, Yh] = (0, xh.useState)(!1), [Qh, Lh] = (0, xh.useState)(!1), ph = "loaded" === mh.status ? mh.data : null, dh = null  … [truncated]
-       return (0, lh.jsx)(oh.h, {
-         close: vh,
-         className: "CreatorSkuSalesPopup",
-         title: "creatorMonetise:salesOfTitle",
-         textOpts: {
- ... (69 more removed lines; see GitHub link above)
+       km.watching && (km.frames++, km.longestMs = Math.max(km.longestMs, mm), null !== (xm = rm) && void 0 !== xm && xm.tailOver && Im())
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1026-L1041` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L307) · [Before (L1026-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1026-L1041)

```diff
-       let {
-         schematicId: bh,
-         sku: Bh,
-         name: Vh,
-         isOwn: kh,
-         close: Oh
-       } = hh;
-       const {
-         userContext: vh
-       } = (0, th.e)(), Zh = (0, xh.useCallback)((hh => (0, Kh.z)(vh, bh, Bh, hh)), [vh, bh, Bh]);
-       return (0, lh.jsx)(ih, {
-         name: Vh,
-         isOwn: kh,
-         getPage: Zh,
-         close: Oh
-       })
+       Sm = mm
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1045-L1075` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L311) · [Before (L1045-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1045-L1075)

```diff
-       let {
-         schematicId: bh,
-         name: Bh,
-         onSold: Vh,
-         close: kh
-       } = hh;
-       const {
-         userContext: Oh
-       } = (0, th.e)(), vh = (0, xh.useCallback)((async hh => {
-         const Bh = await (0, Kh.i)(Oh, bh, hh);
-         return null === hh && (Vh(Bh.sold), (0, Xh.b)(Oh, bh, Bh.sold)), {
-           sales: Bh.sales.map((hh => {
-             var bh;
-             return {
-               ...hh,
-               title: null !== (bh = hh.productName) && void 0 !== bh ? bh : hh.sku
- ... (15 more removed lines; see GitHub link above)
+       return mm.join(",")
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1078-L1103` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L316-L317) · [Before (L1078-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1078-L1103)

```diff
-     function Lh(hh) {
-       let {
-         count: bh,
-         analyticsId: Bh,
-         renderPopup: Oh
-       } = hh;
-       const {
-         t: vh
-       } = (0, kh.D)(), [Zh, Rh] = (0, xh.useState)(!1);
-       return (0, lh.jsxs)(lh.Fragment, {
-         children: [null !== bh && (0, lh.jsx)("button", {
-           type: "button",
-           className: "CreatorProductRowCount StudioMonetiseLink",
-           ...(0, Vh.getAnalyticsClickAttributes)({
-             id: Bh
-           }),
- ... (10 more removed lines; see GitHub link above)
+     function Um() {
+       return hm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1107-L1112` → after: `L321-L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L321-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L321-L339) · [Before (L1107-L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1107-L1112)

```diff
-       let {
-         schematicId: bh,
-         sku: Bh,
-         name: xh,
-         count: Vh,
-         isOwn: kh
+       fm = mm
+     }
+ 
+     function wm(mm, xm) {
+       Tm = {
+         atMs: performance.now(),
+         by: mm,
+         slots: Gm(xm)
+       }
+     }
+ 
+     function Im() {
+       var mm;
+       const xm = rm;
+       if (null === xm) return;
+       rm = null, null !== xm.timer && clearTimeout(xm.timer);
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1114-L1124` → after: `L341-L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L341-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L341-L364) · [Before (L1114-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1114-L1124)

```diff
-       return (0, lh.jsx)(Lh, {
-         count: Vh,
-         analyticsId: "studio_monetise.product_sales",
-         renderPopup: hh => (0, lh.jsx)(Yh, {
-           schematicId: bh,
-           sku: Bh,
-           name: xh,
-           isOwn: kh,
-           close: hh
-         })
-       })
+       km.watching = !1;
+       const Xm = performance.now(),
+         Ym = null !== (mm = xm.closedMs) && void 0 !== mm ? mm : Xm,
+         cm = `to ${Math.round(Xm-Ym)} ms after its close ${Math.round(Ym-xm.openedMs)} ms in`,
+         Km = 0 === am ? "no drawn frames counted" : `longest frame ${(0,Om.e)(Qm)} ms of ${am}`;
+       dm++, (0, nm.j)("frame", `${xm.text}; ${Km} ${cm}${dm===gm?" (last of these lines)":""}`)
+     }
+ 
+     function Em(mm, xm, Qm) {
+       var am;
+       if (hm = !0, null === (am = fm) || void 0 === am || am(null === Tm ? null : performance.now() - Tm.atMs), null !== rm && null === rm.closedMs) return;
+       if (Im(), !(0, nm.o)("frame") || dm >= gm) return;
+       const Ym = performance.now(),
+         ym = (0, Xm.b)(),
+         em = [`emote wheel opened (${mm}) at ${(0,Om.e)(Ym)} ms`];
+       null === Tm ? em.push("never drawn before", null === ym ? "no render loss" : "a render loss before") : em.push(`last drawn ${Math.round(Ym-Tm.atMs)} ms before (${Tm.by})`, Tm.slots === Gm(xm) ? "slots same" : "slots changed", null !== ym && ym >= Tm.atMs ? "a render loss si … [truncated]
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1128-L1145` → after: `L368-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L368-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L368-L372) · [Before (L1128-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1128-L1145)

```diff
-       let {
-         schematicId: bh,
-         name: Bh,
-         count: Vh
-       } = hh;
-       const [kh, Oh] = (0, xh.useState)(Vh);
-       return (0, xh.useEffect)((() => {
-         Oh(Vh)
-       }), [Vh]), (0, lh.jsx)(Lh, {
-         count: kh,
-         analyticsId: "studio_monetise.game_sales",
-         renderPopup: hh => (0, lh.jsx)(Qh, {
-           schematicId: bh,
-           name: Bh,
-           onSold: Oh,
-           close: hh
- ... (2 more removed lines; see GitHub link above)
+       hm = !1, wm("open", mm);
+       const xm = rm;
+       null !== xm && null === xm.closedMs && (xm.closedMs = performance.now(), xm.timer = setTimeout((() => {
+         xm.tailOver = !0, xm.timer = setTimeout(Im, Zm)
+       }), Am))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1148` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L375) · [Before (L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1148)

```diff
-   10501: (hh, bh, Bh) => {
+   42878: (mm, xm, Qm) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1152` → after: `L385-L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L385-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L385-L388) · [Before (L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1152)

```diff
-       j: () => Wh
+       l: () => Jm,
+       p: () => tm,
+       s: () => Zm,
+       w: () => Am
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1154-L1160` → after: `L390-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L390-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L390-L399) · [Before (L1154-L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1154-L1160)

```diff
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(1467),
-       Oh = Bh(10453),
-       vh = Bh(10464),
-       Zh = Bh(10232),
-       Rh = Bh(1364);
+     var am = Qm(1858),
+       Xm = Qm(42883),
+       Om = Qm(23);
+     const nm = "clientGameCraftableMarksChanged",
+       gm = "clientGameCraftableLocksChanged",
+       Ym = "clientGameCraftableOrderChanged",
+       cm = "selectCraftable";
+     let Km = new Set,
+       ym = new Map,
+       em = new Map;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1162-L1176` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L401-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L401-L402) · [Before (L1162-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1162-L1176)

```diff
-     function nh(hh) {
-       let {
-         product: bh,
-         inReviewQueue: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, kh.D)();
-       return (0, Rh.jsx)("span", {
-         className: "CreatorProductBadges",
-         children: (0, Oh.h)(bh, Bh).map((hh => (0, Rh.jsx)("span", {
-           className: Vh()("CreatorProductBadge", `CreatorProductBadge_${hh}`),
-           children: xh(`creatorMonetise:badge_${hh}`)
-         }, hh)))
-       })
+     function Fm() {
+       return Km
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1180-L1191` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L406-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L406-L407) · [Before (L1180-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1180-L1191)

```diff
-       let {
-         product: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, kh.D)();
-       return null === bh.rejectionReason ? null : (0, Rh.jsx)("div", {
-         className: "CreatorProductRejection",
-         children: "" === bh.rejectionReason ? Bh("creatorMonetise:rejectedNoReason") : Bh("creatorMonetise:rejectedBecause", {
-           reason: bh.rejectionReason
-         })
-       })
+       const xm = new Set(mm);
+       (0, Xm.e)(xm, Km) || (Km = xm, Om.k.LK(nm, Km))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1194-L1225` → after: `L410-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR410) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L410-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L410-L411) · [Before (L1194-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1194-L1225)

```diff
-     function Wh(hh) {
-       let {
-         product: bh,
-         action: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, kh.D)(), Vh = function(hh) {
-         return "approved" === hh.status ? null !== hh.draft ? null : (0, Oh.k)(hh) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, Oh.w)(hh) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === hh.status ? "creatorMonetis … [truncated]
-       }(bh), Wh = (0, Oh.w)(bh);
-       return (0, Rh.jsxs)("div", {
-         className: "CreatorProductStatusLine",
-         children: [(0, Rh.jsx)(nh, {
-           product: bh,
-           inReviewQueue: !1
-         }), null !== Vh && (0, Rh.jsxs)("span", {
- ... (16 more removed lines; see GitHub link above)
+     function Vm() {
+       return ym
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1240-L1255` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L415) · [Before (L1240-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1240-L1255)

```diff
-       let {
-         translationKey: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, xh.D)(), Zh = (0, kh.l)(), [Rh, nh] = (0, Vh.c)(Bh, bh, "email");
-       return (0, Oh.jsxs)(Oh.Fragment, {
-         children: [Rh, Zh && (0, Oh.jsx)("span", {
-           className: "StudioMonetiseLink StudioMonetiseLinkOff",
-           children: vh
-         }), !Zh && (0, Oh.jsx)("a", {
-           className: "StudioMonetiseLink",
-           href: `mailto:${vh}`,
-           children: vh
-         }), nh]
-       })
+       0 === mm.size && 0 === ym.size || (ym = new Map(mm), Om.k.LK(gm, ym))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1270-L1272` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L418) · [Before (L1270-L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1270-L1272)

```diff
-     function Rh(hh) {
-       const bh = [];
-       for (let Bh = 0; Bh < hh.length; Bh += Vh.i) bh.push(hh.slice(Bh, Bh + Vh.i));
+     function um() {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1284-L1352` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L423) · [Before (L1284-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1284-L1352)

```diff
-       const {
-         userContext: bh
-       } = (0, kh.e)(), [Bh, Vh] = (0, xh.useState)(new Map), [oh, Wh] = (0, xh.useState)(new Map), Th = hh.map((hh => {
-         let {
-           schematicId: bh
-         } = hh;
-         return bh
-       })).join(",");
-       return (0, xh.useEffect)((() => {
-         if ("" === Th) return;
-         const hh = Th.split(",");
-         let Bh = !1;
-         for (const vh of function(hh, bh) {
-             var Bh;
-             const xh = Date.now(),
-               Vh = null !== (Bh = nh.get(hh)) && void 0 !== Bh ? Bh : new Map;
- ... (53 more removed lines; see GitHub link above)
+       mm.length === em.size && mm.every(((mm, xm) => em.get(mm) === xm)) || (em = new Map(mm.map(((mm, xm) => [mm, xm]))), Om.k.LK(Ym, em))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1354-L1387` → after: `L425-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L425-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L425-L439) · [Before (L1354-L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1354-L1387)

```diff
-   },
-   10479: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => th,
-       f: () => Wh,
-       j: () => nh,
-       k: () => Hh,
-       l: () => Zh,
-       m: () => Th,
-       o: () => Rh,
-       r: () => oh,
-       u: () => vh
-     });
-     var xh = Bh(1804),
-       Vh = Bh(10256),
-       kh = Bh(10240);
- ... (18 more removed lines; see GitHub link above)
+ 
+     function tm(mm, xm, Qm, am) {
+       if (! function(mm, xm, Qm) {
+           return mm.size > 0 || xm.size > 0 || Qm.size > 0
+         }(xm, Qm, am)) return mm;
+       const Xm = mm => {
+         const am = Qm.get(mm.name);
+         var Xm;
+         return am ? null !== (Xm = am.stepsAway) && void 0 !== Xm ? Xm : 1 : xm.has(mm.name) ? -1 : 0
+       };
+       return [...mm].sort(((mm, xm) => Xm(mm) - Xm(xm) || ((mm, xm) => {
+         const Qm = am.get(mm.name),
+           Xm = am.get(xm.name);
+         return void 0 === Qm || void 0 === Xm ? (void 0 === Qm ? 1 : 0) - (void 0 === Xm ? 1 : 0) : Number(xm.haveIngredients) - Number(mm.haveIngredients) || Qm - Xm
+       })(mm, xm)))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1389-L1457` → after: `L441-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L441-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L441-L449) · [Before (L1389-L1457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1389-L1457)

```diff
-     async function vh(hh, bh, Bh) {
-       return await Oh("turn on or off", bh, (() => (0, kh.D)(hh, {
-         schematicId: bh.schematicId,
-         sku: bh.sku,
-         enabled: Bh,
-         expectedVersion: bh.version
-       })))
-     }
-     async function Zh(hh, bh) {
-       return await Oh("delete", bh, (() => (0, kh.c)(hh, {
-         schematicId: bh.schematicId,
-         sku: bh.sku,
-         expectedVersion: bh.version,
-         submittedAt: bh.submittedAt,
-         reviewedAt: bh.reviewedAt
-       })))
- ... (53 more removed lines; see GitHub link above)
+ 
+     function Jm(mm, xm, Qm) {
+       const am = [...xm.keys()].sort(((mm, Qm) => xm.get(mm) - xm.get(Qm)));
+       return mm.forEach(((Xm, Om) => {
+         const nm = Qm(Xm);
+         xm.has(nm) || (am.splice(0 === Om ? 0 : am.indexOf(Qm(mm[Om - 1])) + 1, 0, nm), xm.set(nm, -1))
+       })), am.forEach(((mm, Qm) => {
+         xm.set(mm, Qm)
+       })), [...mm].sort(((mm, am) => xm.get(Qm(mm)) - xm.get(Qm(am))))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1461-L1473` → after: `L453-L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L453-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L453-L461) · [Before (L1461-L1473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1461-L1473)

```diff
-       var Bh, xh;
-       return {
-         title: "creatorMonetise:stopTitle",
-         subtitle: `creatorMonetise:${bh?"stopLineDev":"stopLine"}_${hh.kind}`,
-         textOpts: {
-           title: {
-             name: null !== (Bh = null === (xh = hh.live) || void 0 === xh ? void 0 : xh.name) && void 0 !== Bh ? Bh : hh.sku
-           }
-         },
-         confirmText: "creatorMonetise:stop",
-         cancelText: "creatorMonetise:keepSelling",
-         tone: "destructive"
-       }
+       const Qm = {
+         variation: mm,
+         itemName: xm
+       };
+       Om.k.LK(cm, Qm)
+     }
+ 
+     function Zm() {
+       bm([]), Dm(new Map), Pm([])
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1475-L1476` → after: `L463-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L463-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L463-L465) · [Before (L1475-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1475-L1476)

```diff
-     async function Hh(hh) {
-       return !0 === await xh.NotificationProvider.showPromptPopup(Th(hh, !0)).getResult()
+ 
+     function km() {
+       return (0, am.d)(nm, Fm)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1479-L1482` → after: `L468-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR468) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L468-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L468-L473) · [Before (L1479-L1482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1479-L1482)

```diff
-     function th(hh) {
-       xh.NotificationProvider.showAlertPopup({
-         title: hh
-       })
+     function om() {
+       return (0, am.d)(gm, Vm)
+     }
+ 
+     function Sm() {
+       return (0, am.d)(Ym, um)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1485` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L476) · [Before (L1485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1485)

```diff
-   10256: (hh, bh, Bh) => {
+   42797: (mm, xm, Qm) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1487-L1488` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L478-L479) · [Before (L1487-L1488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1487-L1488)

```diff
-       A: () => nh,
-       e: () => Wh,
+       b: () => am,
+       f: () => Xm,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1490-L1491` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L481) · [Before (L1490-L1491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1490-L1491)

```diff
-       j: () => fh,
-       k: () => th,
+       l: () => ym,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1493-L1494` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L483-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L483-L485) · [Before (L1493-L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1493-L1494)

```diff
-       q: () => Th,
-       s: () => wh,
+       n: () => bm,
+       o: () => Vm,
+       r: () => cm,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1498-L1515` → after: `L489-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L489-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L489-L492) · [Before (L1498-L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1498-L1515)

```diff
-     var xh = Bh(10251),
-       Vh = Bh(10266),
-       kh = Bh(10262),
-       Oh = Bh(10453);
-     const vh = {
-         nameMax: xh.A,
-         descriptionMax: xh.o,
-         productMin: xh.C.product.min.toLocaleString(),
-         productMax: xh.C.product.max.toLocaleString(),
-         membershipMin: xh.C.membership.min,
-         membershipMax: xh.C.membership.max,
-         skusMax: xh.x,
-         pendingMax: xh.r
-       },
-       Zh = {
-         product: "Gold Coin",
- ... (2 more removed lines; see GitHub link above)
+     const am = Math.PI / 2 - .001,
+       Xm = .0066 * Math.PI / 180,
+       Om = 2 * Math.PI,
+       nm = 1e-9;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1518-L1534` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L495) · [Before (L1518-L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1518-L1534)

```diff
-       var Bh;
-       return null !== (Bh = (0, kh.m)(bh)) && void 0 !== Bh ? Bh : Zh[hh]
-     }
- 
-     function nh(hh) {
-       return {
-         sku: "",
-         name: "",
-         description: "",
-         icon: Zh[hh],
-         price: String(xh.C[hh].min)
-       }
-     }
- 
-     function oh(hh) {
-       var bh;
- ... (1 more removed lines; see GitHub link above)
+       xm.heading = mm.heading, xm.pitch = mm.pitch
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1537-L1548` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L498-L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L498-L500) · [Before (L1537-L1548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1537-L1548)

```diff
-     function Wh(hh) {
-       const bh = oh(hh);
-       return null === bh ? {
-         ...nh(hh.kind),
-         sku: hh.sku
-       } : {
-         sku: hh.sku,
-         name: bh.name,
-         description: bh.description,
-         icon: bh.icon,
-         price: String(bh.price)
-       }
+     function Ym(mm, xm) {
+       const Qm = xm - mm;
+       return Qm - Om * Math.floor((Qm + Math.PI) / Om)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1552` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L504-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L504-L506) · [Before (L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1552)

```diff
-       return hh.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, xh.E).replace(/_+$/, "")
+       if (!Number.isFinite(mm)) return mm;
+       const xm = mm - Om * Math.floor(mm / Om);
+       return xm < Om ? xm : 0
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1555-L1557` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L509-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L509-L510) · [Before (L1555-L1557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1555-L1557)

```diff
-     function Hh(hh) {
-       const bh = hh.replace(/\s/g, "");
-       return /^\d+$|^\d{1,3}([,.']\d{3})+$/.test(bh) ? Number(bh.replace(/[,.']/g, "")) : NaN
+     function Km(mm, xm) {
+       return mm + Ym(mm, xm)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1561-L1566` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L514) · [Before (L1561-L1566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1561-L1566)

```diff
-       return {
-         name: hh.name.trim(),
-         description: hh.description.trim(),
-         icon: hh.icon,
-         price: Hh(hh.price)
-       }
+       return Math.max(-am, Math.min(am, mm))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1570-L1578` → after: `L518-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L518-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L518-L519) · [Before (L1570-L1578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1570-L1578)

```diff
-       const kh = {};
-       null !== Bh && ((0, xh.M)(bh.sku) ? Bh.some((hh => hh.sku === bh.sku)) && (kh.sku = "creatorMonetise:skuTaken") : kh.sku = "" === bh.sku ? "creatorMonetise:skuMissing" : "creatorMonetise:skuFormat");
-       const Oh = bh.name.trim();
-       "" === Oh ? kh.name = "creatorMonetise:nameMissing" : Oh.length > xh.A && (kh.name = "creatorMonetise:nameTooLong"), bh.description.trim().length > xh.o && (kh.description = "creatorMonetise:descriptionTooLong");
-       const {
-         min: vh,
-         max: Zh
-       } = xh.C[hh], Rh = Hh(bh.price);
-       return Rh >= vh && Rh <= Zh || (kh.price = `creatorMonetise:priceRange_${hh}`), (0, Vh.n)(bh.icon) || (kh.icon = "creatorMonetise:iconMissing"), kh
+       const am = Math.cos(xm);
+       return Qm[0] = am * Math.sin(mm), Qm[1] = -Math.sin(xm), Qm[2] = am * Math.cos(mm), Qm
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1581-L1583` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L522-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L522-L524) · [Before (L1581-L1583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1581-L1583)

```diff
-     function Xh(hh, bh) {
-       const Bh = oh(hh);
-       return null !== Bh && 0 === (0, Oh.g)(Bh, bh).length
+     function Fm(mm, xm, Qm, am) {
+       const Xm = Math.sqrt(mm * mm + Qm * Qm);
+       return Xm < nm && Math.abs(xm) < nm || (Xm >= nm && (am.heading = Math.atan2(mm, Qm)), am.pitch = ym(Math.atan2(-xm, Xm) + 0)), am
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1587-L1601` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L528) · [Before (L1587-L1601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1587-L1601)

```diff
-       return null !== hh && Xh(hh, th(bh))
-     }
- 
-     function mh(hh) {
-       switch (hh.outcome) {
-         case "conflict":
-           return "creatorMonetise:saveConflict";
-         case "limit":
-           return `creatorMonetise:limit_${hh.limit}`;
-         case "notAllowed":
-           return "creatorMonetise:saveNotAllowed";
-         case "failed":
-           return "creatorMonetise:saveFailed"
-       }
-       return console.warn("Unknown creator product write outcome", hh), "creatorMonetise:saveFailed"
+       return Fm(mm[0], mm[1], mm[2], xm)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1604-L1629` → after: `L531-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L531-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L531-L532) · [Before (L1604-L1629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1604-L1629)

```diff
-     function wh(hh, bh) {
-       if ("invalid" === hh.outcome) switch (hh.problem) {
-         case "name":
-         case "description":
-         case "price":
-         case "icon":
-         case "sku":
-           return {
-             field: hh.problem, key: `creatorMonetise:invalid_${hh.problem}`
-           };
-         case "membershipPrice":
-           return {
-             field: "price", key: "creatorMonetise:membershipPriceLocked"
-           };
-         case "kindChange":
-           return {
- ... (10 more removed lines; see GitHub link above)
+     function Vm(mm, xm, Qm) {
+       return Fm(xm[0] - mm[0], xm[1] - mm[1], xm[2] - mm[2], Qm)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1632` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L535) · [Before (L1632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1632)

```diff
-   10245: (hh, bh, Bh) => {
+   43094: (mm, xm, Qm) => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1634-L1635` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR537) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L537-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L537-L540) · [Before (L1634-L1635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1634-L1635)

```diff
-       c: () => kh,
-       f: () => Vh
+       e: () => em,
+       f: () => cm,
+       g: () => ym,
+       h: () => Km
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1637` → after: `L542-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L542-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L542-L547) · [Before (L1637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1637)

```diff
-     var xh = Bh(10251);
+     var am = Qm(42797);
+     const Xm = -10 * Math.PI / 180,
+       Om = 80 * Math.PI / 180,
+       nm = 10 * Math.PI / 180;
+     let gm = 0,
+       Ym = 0;
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1639-L1640` → after: `L549-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L549-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L549-L551) · [Before (L1639-L1640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1639-L1640)

```diff
-     function Vh(hh, bh) {
-       return hh.some((hh => hh.sku === bh.sku)) ? hh.map((hh => hh.sku === bh.sku ? bh : hh)) : [...hh, bh]
+     function cm(mm, xm, Qm) {
+       const Xm = Qm * am.f;
+       gm += mm * Xm, Ym += xm * Xm
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1644` → after: `L555-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L555-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L555-L604) · [Before (L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1644)

```diff
-       return hh.reduce(((hh, bh) => hh + bh.products.filter(xh.m).length), 0)
+       mm.dragHeading = gm, mm.dragPitch = Ym, gm = 0, Ym = 0
+     }
+ 
+     function ym() {
+       gm = 0, Ym = 0
+     }
+     class em {
+       constructor() {
+         this.yaw = 0, this.pitch = 0, this.framePitch = 0
+       }
+       update(mm) {
+         var xm, Qm;
+         const Xm = null !== (xm = mm.dragHeading) && void 0 !== xm ? xm : 0,
+           Om = null !== (Qm = mm.dragPitch) && void 0 !== Qm ? Qm : 0;
+         if (this.framePitch = 0, !Number.isFinite(Xm) || !Number.isFinite(Om) || 0 === Xm && 0 === Om) return;
+         this.yaw = (0, am.v)(0, this.yaw + Xm);
+ ... (34 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1647` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L607) · [Before (L1647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1647)

```diff
-   10262: (hh, bh, Bh) => {
+   43091: (mm, xm, Qm) => {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1649-L1651` → after: `L609-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L609-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L609-L611) · [Before (L1649-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1649-L1651)

```diff
-       c: () => nh,
-       f: () => th,
-       i: () => vh,
+       d: () => nm,
+       e: () => Xm,
+       h: () => Om,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1653` → after: `L613-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L613-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L613-L615) · [Before (L1653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1653)

```diff
-       m: () => Xh
+       l: () => Km,
+       m: () => ym,
+       q: () => Ym
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1655-L1658` → after: `L617-L620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L617-L620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L617-L620) · [Before (L1655-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1655-L1658)

```diff
-     var xh = Bh(10266),
-       Vh = Bh(10274),
-       kh = Bh(10125);
-     const Oh = 120;
+     const am = [0, 0, 1, 1],
+       Xm = [.42, 0, 1, 1],
+       Om = [0, 0, .58, 1],
+       nm = [.42, 0, .58, 1];
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1661` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L623) · [Before (L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1661)

```diff
-       return hh.replace(/-/g, " ")
+       return Math.min(1, Math.max(0, mm))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1664-L1665` → after: `L626-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L626-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L626-L629) · [Before (L1664-L1665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1664-L1665)

```diff
-     function Zh(hh) {
-       return vh(hh.toLowerCase()).replace(/\s+/g, " ").trim()
+     function Ym(mm, xm, Qm) {
+       const am = 1 - Qm,
+         Xm = Qm * Qm;
+       return 3 * (am * am) * Qm * mm + 3 * am * Xm * xm + Xm * Qm
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1668-L1678` → after: `L632-L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L632-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L632-L634) · [Before (L1668-L1678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1668-L1678)

```diff
-     function Rh(hh, bh) {
-       const Bh = [
-         [],
-         [],
-         []
-       ];
-       for (const xh of hh) {
-         const hh = vh(xh.toLowerCase()),
-           Vh = hh.indexOf(bh); - 1 !== Vh && Bh[hh === bh ? 0 : 0 === Vh || " " === hh[Vh - 1] ? 1 : 2].push(xh)
-       }
-       return Bh
+     function cm(mm, xm, Qm) {
+       const am = 1 - Qm;
+       return 3 * (am * am) * mm + 6 * am * Qm * (xm - mm) + 3 * (Qm * Qm) * (1 - xm)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1682-L1686` → after: `L638-L651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L638-L651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L638-L651) · [Before (L1682-L1686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1682-L1686)

```diff
-       if ("" === bh) {
-         const bh = "items" === hh ? (0, xh.c)() : Vh.g;
-         return {
-           shown: "items" === hh ? bh.slice(0, Oh) : bh,
-           total: bh.length
+       const Qm = gm(mm);
+       if (0 === Qm || 1 === Qm) return Qm;
+       const am = gm(xm[0]),
+         Xm = xm[1],
+         Om = gm(xm[2]),
+         nm = xm[3];
+       if (am === Xm && Om === nm) return Qm;
+       let Km = Qm,
+         ym = !1;
+       for (let em = 0; em < 8; em++) {
+         const mm = Ym(am, Om, Km) - Qm;
+         if (Math.abs(mm) < 1e-6) {
+           ym = !0;
+           break
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1689-L1699` → after: `L657-L665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L657-L665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L657-L665) · [Before (L1689-L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1689-L1699)

```diff
-       const Bh = Rh((0, xh.c)(), bh),
-         kh = Rh(Vh.g, bh),
-         vh = [];
-       let Zh = Oh;
-       for (let xh = 0; xh < Bh.length; xh++) {
-         const hh = Bh[xh].slice(0, Zh);
-         Zh -= hh.length, vh.push(...kh[xh], ...hh)
-       }
-       return {
-         shown: vh,
-         total: Bh.flat().length + kh.flat().length
+       if (!ym) {
+         let mm = 0,
+           xm = 1;
+         Km = Qm;
+         for (let Xm = 0; Xm < 12; Xm++) {
+           const Xm = Ym(am, Om, Km);
+           if (Math.abs(Xm - Qm) < 1e-6) break;
+           Qm > Xm ? mm = Km : xm = Km, Km = (mm + xm) / 2
+         }
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1704-L1712` → after: `L671-L681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L671-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L671-L681) · [Before (L1704-L1712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1704-L1712)

```diff
-       return Zh(hh).split(" ").map((hh => hh.replace(/[^\p{L}\p{N}]/gu, ""))).filter(Boolean)
-     }
-     const Wh = new Set(["award", "backpack", "bed", "bee", "bell", "bells", "bolt", "boot", "bug", "candy-cane", "clover", "coins", "cookie", "crown", "cube", "cubes", "deer", "dice", "fire", "flag", "gem", "gift", "gingerbread-man", "globe", "hammer", "hat-santa", "hat-winter",  … [truncated]
- 
-     function Th(hh) {
-       const bh = new Map;
-       for (const Bh of hh) {
-         const hh = oh(Bh).join(" ");
-         bh.has(hh) || bh.set(hh, Bh)
+       switch (mm) {
+         case "linear":
+           return am;
+         case "easeIn":
+           return Xm;
+         case "easeOut":
+           return Om;
+         case "easeInOut":
+           return nm;
+         default:
+           return mm
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1719-L1722` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L697) · [Before (L1719-L1722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1719-L1722)

```diff
-       return Hh ??= {
-         items: Th((0, xh.c)()),
-         symbols: Th(Vh.g.filter((hh => Wh.has(hh))))
-       }, Hh
+       am = performance.now()
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1726-L1734` → after: `L706-L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L706-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L706-L728) · [Before (L1726-L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1726-L1734)

```diff
-       for (let Bh = hh.length; Bh > 0; Bh--)
-         for (let xh = hh.length - Bh; xh >= 0; xh--) {
-           const Vh = hh.slice(xh, xh + Bh),
-             Oh = Vh[Bh - 1];
-           for (const hh of new Set([(0, kh.g)(Oh), Oh])) {
-             const Bh = bh.get([...Vh.slice(0, -1), hh].join(" "));
-             if (void 0 !== Bh) return Bh
-           }
-         }
+       return mm.size === xm.size && [...mm].every((mm => xm.has(mm)))
+     }
+     Qm.d(xm, {
+       e: () => am
+     })
+   },
+   42804: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Om,
+       c: () => gm,
+       d: () => nm
+     });
+     const am = 4;
+     let Xm = null;
+ 
+     function Om(mm) {
+ ... (7 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1737-L1743` → after: `L731-L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L731-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L731-L736) · [Before (L1737-L1743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1737-L1743)

```diff
-     function Xh(hh) {
-       var bh, Bh;
-       const {
-         items: xh,
-         symbols: Vh
-       } = th(), kh = oh(hh);
-       return null !== (bh = null !== (Bh = fh(kh, xh)) && void 0 !== Bh ? Bh : fh(kh, Vh)) && void 0 !== bh ? bh : null
+     function gm(mm, xm, Qm, Om) {
+       const nm = function(mm, xm) {
+         return "randomCannon" === mm || "randomFirecracker" === mm ? "explosion" : mm.startsWith("gun") ? /_shot_|^headshot/.test(xm) ? "combat" : null : mm.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(xm) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
+       }(mm, xm);
+       if (null === nm || !Xm) return;
+       Qm * Qm + Om * Om >= am && Xm(nm, Math.PI / 2 - Math.atan2(Om, Qm))
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1746` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L739) · [Before (L1746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1746)

```diff
-   10453: (hh, bh, Bh) => {
+   13691: (mm, xm, Qm) => {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1748` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L741) · [Before (L1748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1748)

```diff
-       e: () => Rh,
+       d: () => Xm,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1750-L1757` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L743-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L743-L744) · [Before (L1750-L1757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1750-L1757)

```diff
-       h: () => Vh,
-       j: () => oh,
-       k: () => kh,
-       o: () => nh,
-       r: () => vh,
-       s: () => Oh,
-       w: () => Zh,
-       z: () => Th
+       i: () => gm,
+       k: () => Ym
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1759` → after: `L746-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L746-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L746-L748) · [Before (L1759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1759)

```diff
-     var xh = Bh(10251);
+     var am = Qm(23);
+     const Xm = "touchSprintChanged";
+     let Om = !0;
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1761-L1763` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L750-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L750-L751) · [Before (L1761-L1763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1761-L1763)

```diff
-     function Vh(hh, bh) {
-       const Bh = [];
-       return "disabled" === hh.status ? Bh.push(hh.disabledByDeveloper ? "disabledByDeveloper" : "disabled") : ("rejected" === hh.status || "pendingReview" === hh.status && !bh) && Bh.push(hh.status), null === hh.draft || null === hh.live || bh ? kh(hh) && Bh.push("changeRejected … [truncated]
+     function nm() {
+       return Om
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1767` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L755) · [Before (L1767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1767)

```diff
-       return ("approved" === hh.status || "disabled" === hh.status) && null !== hh.rejectionReason
+       mm !== Om && (Om = mm, am.k.LK(Xm, mm))
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1770-L1771` → after: `L758-L759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L758-L759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L758-L759) · [Before (L1770-L1771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1770-L1771)

```diff
-     function Oh(hh) {
-       return null !== hh.rejectionReason
+     function Ym(mm, xm) {
+       return null !== mm && null !== xm && mm > xm
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1775` → after: `L772-L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L772-L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L772-L776) · [Before (L1775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1775)

```diff
-       return "disabled" === hh.status && !hh.disabledByDeveloper
+       let {
+         action: xm,
+         flags: Qm
+       } = mm;
+       return "mid-fire" === xm && 0 !== (Qm & am.c.AltLeftClick)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1779` → after: `L781-L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L781-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L781-L783) · [Before (L1779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1779)

```diff
-       return "disabled" === hh.status && hh.disabledByDeveloper
+       return nm.add(mm), () => {
+         nm.delete(mm)
+       }
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1782-L1783` → after: `L786-L796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L786-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L786-L796) · [Before (L1782-L1783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1782-L1783)

```diff
-     function Rh(hh, bh) {
-       return bh ? Zh(hh) : vh(hh)
+     function Ym(mm) {
+       const xm = Xm.e[255 & mm];
+       if (void 0 === xm) return;
+       const Qm = mm >>> 8 & 255,
+         Om = {
+           action: xm,
+           down: 0 !== (Qm & am.c.Down),
+           flags: Qm,
+           press: mm >>> 16
+         };
+       for (const am of nm) am(Om)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1787` → after: `L817-L819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L817-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L817-L819) · [Before (L1787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1787)

```diff
-       return "approved" === hh.status || Rh(hh, bh) || bh && vh(hh)
+       if (cm = 0 !== mm || 0 !== xm, (0, nm.c)() && cm) return !1;
+       const Qm = (0, Om.q)(Xm.i.Joystick, 0, mm, xm, 0);
+       return Qm && (Km[0] = mm, Km[1] = xm), Qm
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1790-L1791` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L822-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L822-L823) · [Before (L1790-L1791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1790-L1791)

```diff
-     function oh(hh) {
-       return (0, xh.m)(hh) || nh(hh, !0)
+     function em() {
+       return cm
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1794-L1797` → after: `L826-L832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L826-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L826-L832) · [Before (L1794-L1797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1794-L1797)

```diff
-       rejected: 0,
-       pendingReview: 1,
-       approved: 2,
-       disabled: 3
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1801-L1807` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L836)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L836) · [Before (L1801-L1807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1801-L1807)

```diff
-       return [...hh].sort(((hh, bh) => {
-         const Bh = Oh(hh) ? 0 : 1,
-           Vh = Oh(bh) ? 0 : 1,
-           kh = (0, xh.m)(hh) ? 0 : 1,
-           vh = (0, xh.m)(bh) ? 0 : 1;
-         return Bh - Vh || Wh[hh.status] - Wh[bh.status] || kh - vh || (hh.sku < bh.sku ? -1 : hh.sku > bh.sku ? 1 : 0)
-       }))
+       return mm.classList.contains("TouchKeyHit") && Dm() ? null : mm.firstElementChild
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1816-L1870` → after: `L839-L842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L839-L842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L839-L842) · [Before (L1816-L1870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1816-L1870)

```diff
-     function th(hh, bh) {
-       return Hh.filter((Bh => hh[Bh] !== bh[Bh]))
-     }
-   },
-   10240: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       A: () => oh,
-       D: () => Rh,
-       H: () => Zh,
-       J: () => ih,
-       K: () => Yh,
-       L: () => lh,
-       N: () => Hh,
-       c: () => nh,
-       e: () => Ch,
-       i: () => Kh,
- ... (39 more removed lines; see GitHub link above)
+     function Vm(mm) {
+       return mm.classList.contains("TouchKeyHit") && !mm.classList.contains("CanvasZone") ? {
+         whole: !Dm(),
+         keyBox: null
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1872-L1881` → after: `L844-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L844-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L844-L845) · [Before (L1872-L1881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1872-L1881)

```diff
-         cursor: bh,
-         schematicId: Bh
-       }, {
-         retries: 2
-       });
-       if ("ok" !== xh.outcome) throw new Error(`Creator products on sale answered ${xh.outcome}`);
-       return {
-         items: xh.items,
-         gamesWithMore: xh.gamesWithMore,
-         cursor: xh.cursor
+         whole: !1,
+         keyBox: um(bm(mm))
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1885-L1971` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L849-L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L849-L850) · [Before (L1885-L1971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1885-L1971)

```diff
-     function Hh(hh) {
-       const {
-         userContext: bh,
-         isUserContextUpdating: Bh
-       } = (0, kh.e)();
-       return (0, Oh.d)((async () => {
-         const Bh = await Vh.c.makeSocialApiRequest("/social/creator-sales/summary", bh, {
-           schematicId: hh
-         }, {
-           retries: 2
-         });
-         if ("ok" !== Bh.outcome) throw new Error(`Creator sales summary answered ${Bh.outcome}`);
-         return Bh.summary
-       }), [bh, hh], !Bh, "Failed to load creator sales")
-     }
-     async function th(hh, bh, Bh) {
- ... (71 more removed lines; see GitHub link above)
+     function Dm() {
+       return document.documentElement.classList.contains(gm.p)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L1975-L2021` → after: `L854-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L854-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L854-L856) · [Before (L1975-L2021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L1975-L2021)

```diff
-       const {
-         userContext: bh,
-         isUserContextUpdating: Bh
-       } = (0, kh.e)(), [Vh, Zh] = (0, Oh.g)((async () => await Ch(bh, hh)), [bh, hh], !Bh, "Failed to load creator products", {
-         keepOnReload: bh => bh.schematicId === hh
-       });
-       return {
-         state: Vh,
-         onProduct: (0, xh.useCallback)((hh => {
-           Zh((bh => ({
-             ...bh,
-             products: (0, vh.f)(bh.products, hh)
-           })))
-         }), [Zh]),
-         onDeleted: (0, xh.useCallback)((hh => {
-           Zh((bh => {
- ... (31 more removed lines; see GitHub link above)
+       return !(mm instanceof HTMLElement) || mm.offsetWidth <= 0 || mm.offsetHeight <= 0 ? null : {
+         width: mm.offsetWidth,
+         height: mm.offsetHeight
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2032-L2044` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR861) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L861-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L861-L862) · [Before (L2032-L2044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2032-L2044)

```diff
-       const Bh = new Date(bh).getFullYear() === (new Date).getFullYear() ? void 0 : "numeric";
-       return (0, xh.g)(hh, "creatorPayout:salesTitle", bh, {
-         day: "numeric",
-         month: "short",
-         year: Bh,
-         hour: "2-digit",
-         minute: "2-digit"
-       })
-     }
-   },
-   10470: (hh, bh, Bh) => {
-     function xh(hh, bh, Bh, xh) {
-       return Bh && xh ? hh("creatorPayout:buyerYou") : null !== bh && void 0 !== bh ? bh : hh("creatorPayout:buyerDeleted")
+       const Qm = mm => Math.min(65535, Math.round(4 * mm));
+       return (Qm(mm) | Qm(xm) << 16) >>> 0
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2073-L2078` → after: `L866-L869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L866-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L866-L869) · [Before (L2073-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2073-L2078)

```diff
-       let bh = kh[hh];
-       const Bh = hh.split(" ");
-       if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
-         const hh = Bh.join(" "),
-           xh = Vh[hh];
-         xh && (bh = xh)
+       return {
+         x: mm.left + mm.width / 2,
+         y: mm.top + mm.height / 2,
+         radius: Math.min(mm.width, mm.height) / 2
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2082-L2109` → after: `L872-L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR872) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L872-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L872-L874) · [Before (L2082-L2109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2082-L2109)

```diff
-     Bh.d(bh, {
-       e: () => kh,
-       g: () => xh
-     });
-     const Vh = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
- ... (12 more removed lines; see GitHub link above)
+     const Jm = new class {
+       constructor(mm) {
+         this.write = mm, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2111-L2232` → after: `L876-L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L876-L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L876-L908) · [Before (L2111-L2232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2111-L2232)

```diff
-   },
-   10438: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => xh
-     });
-     const xh = {
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
- ... (106 more removed lines; see GitHub link above)
+       set(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         xm ? this.elements.set(mm, {
+           element: xm,
+           hidden: Qm
+         }) : this.elements.delete(mm), this.measureOne(mm)
+       }
+       measure() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           left: this.canvasLeft,
+           top: this.canvasTop
+         };
+         this.canvasLeft = mm.left, this.canvasTop = mm.top;
+         for (const xm of this.elements.keys()) this.measureOne(xm)
+       }
+       hitZone(mm, xm) {
+ ... (17 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2234-L2243` → after: `L910-L930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L910-L930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L910-L930) · [Before (L2234-L2243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2234-L2243)

```diff
-       },
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+         return Qm
+       }
+       measureOne(mm) {
+         const xm = this.shown(mm);
+         if (!xm) return void this.write(Xm.i.TouchZone, mm, 0, 0, 0);
+         const {
+           rect: Qm,
+           element: am
+         } = xm, Om = tm(Qm);
+         this.write(Xm.i.TouchZone, mm, Om.x - this.canvasLeft, Om.y - this.canvasTop, Pm(Qm.width, Qm.height));
+         const nm = um(bm(am));
+         this.write(Xm.i.TouchZone, 256 | mm, 0, 0, nm ? Pm(nm.width, nm.height) : 0)
+       }
+       shown(mm) {
+         const xm = this.elements.get(mm),
+           Qm = am.e.get("worldPanelHud");
+ ... (5 more added lines; see GitHub link above)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2274` → after: `L933-L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L933-L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L933-L936) · [Before (L2274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2274)

```diff
-     }
+     }(Om.q);
+     (0, Ym.n)(gm.g, (() => {
+       Jm.measure()
+     }))
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2276` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L938) · [Before (L2276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2276)

```diff
-   10266: (hh, bh, Bh) => {
+   39737: (mm, xm, Qm) => {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2278` → after: `L940-L941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR940) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L940-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L940-L941) · [Before (L2278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2278)

```diff
-       c: () => fh,
+       e: () => em,
+       f: () => nm,
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2280-L2282` → after: `L943-L944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L943-L944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L943-L944) · [Before (L2280-L2282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2280-L2282)

```diff
-       i: () => Hh,
-       j: () => oh,
-       n: () => Wh
+       h: () => cm,
+       l: () => Ym
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2284-L2290` → after: `L946-L1021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L946-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L946-L1021) · [Before (L2284-L2290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2284-L2290)

```diff
-     var xh = Bh(10274),
-       Vh = Bh(10283),
-       kh = Bh(10281),
-       Oh = Bh(119);
-     const vh = new Set(["Air", "Unloaded", "temp"]),
-       Zh = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
-       Rh = new Set(xh.g);
+     var am = Qm(135);
+     const Xm = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       Om = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
+         },
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+ ... (60 more added lines; see GitHub link above)
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2294-L2302` → after: `L1025-L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1025-L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1025-L1027) · [Before (L2294-L2302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2294-L2302)

```diff
-       return !vh.has(hh) && !Zh.test(hh) && (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.name) === hh
-     }
- 
-     function oh(hh) {
-       return Rh.has(hh)
-     }
- 
-     function Wh(hh) {
-       return nh(hh) || oh(hh)
+       return null !== (xm = Om[mm]) && void 0 !== xm ? xm : {
+         translationKey: ""
+       }
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2304` → after: `L1029-L1080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1029-L1080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1029-L1080) · [Before (L2304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2304)

```diff
-     const Th = ["SuperGem", "MemberCore"];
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
+         min: 5,
+ ... (36 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2316-L2317` → after: `L1087-L1088`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1087-L1088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1087-L1088) · [Before (L2316-L2317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2316-L2317)

```diff
-       var bh, Bh;
-       return ("GrayscaleArmour" === (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.type) || Object.hasOwn(kh.e, hh)) && null !== (Bh = (0, kh.g)(hh)) && void 0 !== Bh ? Bh : null
+       var xm;
+       return !0 === (null === mm || void 0 === mm || null === (xm = mm.customAttributes) || void 0 === xm ? void 0 : xm.cannotEnchant)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2339-L2346` → after: `L1092-L1101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1092-L1101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1092-L1101) · [Before (L2339-L2346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2339-L2346)

```diff
-       return "string" === typeof hh && Vh.test(hh)
-     }
-     const Oh = 40,
-       vh = 200,
-       Zh = {
-         product: {
-           min: 250,
-           max: 1e4
+       const xm = Math.sin(mm / 80),
+         Qm = mm => {
+           if (mm <= 0) return 0;
+           if (mm > 1) return 1;
+           let xm = 0;
+           const Qm = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let am = 0; am < Qm.length; am++) {
+             xm += (am % 2 === 0 ? 1 : -1) * Qm[am] * Math.pow(mm, 2 + am) / (2 + am)
+           }
+           return 72 * xm
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2348-L2358` → after: `L1103-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1103-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1103-L1119) · [Before (L2348-L2358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2348-L2358)

```diff
-         membership: {
-           min: 1,
-           max: 10
-         }
-       },
-       Rh = {
-         product: 30,
-         membership: 5
-       },
-       nh = 100,
-       oh = 20;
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
+         legendaryProb: 1 - (Km + cm + Ym + gm)
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2361` → after: `L1122-L1144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1122-L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1122-L1144) · [Before (L2361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2361)

```diff
-       return void 0 !== hh.draft && null !== hh.draft && "rejected" !== hh.status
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
+       }, {
+         item: "Tier 3",
+         weight: am
+ ... (7 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2364-L2365` → after: `L1147-L1155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1147-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1147-L1155) · [Before (L2364-L2365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2364-L2365)

```diff
-     function Th(hh) {
-       return void 0 === hh.live || null === hh.live
+     function em(mm, xm) {
+       const {
+         min: Qm,
+         max: Xm
+       } = gm[mm][xm], Om = am.c.sampleUniformIntDistribution(Qm, Xm, "includeMax");
+       return {
+         ...Km(Om),
+         level: Om
+       }
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2370` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1158) · [Before (L2370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2370)

```diff
-   10274: (hh, bh, Bh) => {
+   43041: (mm, xm, Qm) => {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2373-L2381` → after: `L1161-L1166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1161-L1166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1161-L1166) · [Before (L2373-L2381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2373-L2381)

```diff
-       g: () => Vh
-     });
-     const xh = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       Vh = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
-   },
-   10422: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Vh,
-       g: () => kh
+       g: () => Xm,
+       h: () => Ym,
+       k: () => Om,
+       o: () => cm,
+       p: () => am,
+       q: () => gm
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2383-L2385` → after: `L1168-L1189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR1168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L1168-L1189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/128.js#L1168-L1189) · [Before (L2383-L2385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/128.js#L2383-L2385)

```diff
-     var xh = Bh(10324);
-     const Vh = "Air",
-       kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
+     let am = function(mm) {
+         return mm[mm.DEFAULT = 0] = "DEFAULT", mm[mm.BOAT = 1] = "BOAT", mm[mm.GLIDER = 2] = "GLIDER", mm[mm.BALLOON = 3] = "BALLOON", mm[mm.SLEEPING = 4] = "SLEEPING", mm[mm.RIDING_MOB = 5] = "RIDING_MOB", mm[mm.CAR = 6] = "CAR", mm[mm.HOVERCRAFT = 7] = "HOVERCRAFT", mm
+       }({}),
+       Xm = function(mm) {
+         return mm[mm.WOOD = 0] = "WOOD", mm[mm.OBSIDIAN = 1] = "OBSIDIAN", mm[mm.SPEED = 2] = "SPEED", mm
+       }({}),
+       Om = function(mm) {
+         return mm[mm.WOOD = 0] = "WOOD", mm[mm.IRON = 1] = "IRON", mm[mm.GOLD = 2] = "GOLD", mm[mm.DIAMOND = 3] = "DIAMOND", mm
+       }({}),
+       nm = function(mm) {
+         return mm[mm.YELLOW = 0] = "YELLOW", mm[mm.WHITE = 1] = "WHITE", mm[mm.RED = 2] = "RED", mm[mm.PURPLE = 3] = "PURPLE", mm[mm.PINK = 4] = "PINK", mm[mm.ORANGE = 5] = "ORANGE", mm[mm.MAGENTA = 6] = "MAGENTA", mm[mm.LIME = 7] = "LIME", mm[mm.LIGHT_GRAY = 8] = "LIGHT_GRAY", m … [truncated]
+       }({}),
+       gm = function(mm) {
+         return mm[mm.ROTATION_1 = 0] = "ROTATION_1", mm[mm.ROTATION_2 = 1] = "ROTATION_2", mm[mm.ROTATION_3 = 2] = "ROTATION_3", mm[mm.ROTATION_4 = 3] = "ROTATION_4", mm
+       }({}),
+       Ym = function(mm) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (143 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129, 712];
+ export const ids = [129];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L4)

```diff
-   55581: (hh, bh, Bh) => {
+   10361: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L6) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L6-L12)

```diff
-       c: () => Th,
-       g: () => Wh,
-       h: () => oh,
-       k: () => Rh,
-       o: () => Oh,
-       r: () => nh,
-       t: () => vh
+       b: () => em
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L14-L34` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L8-L16) · [Before (L14-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L14-L34)

```diff
-     var xh = Bh(52),
-       Vh = Bh(55541),
-       kh = Bh(55549);
-     const Oh = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new Vh.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (hh => {
-           this.setStatus(hh)
-         }), (() => {
-           this.setStatus(null)
-         })), this.getStatus = () => this.status, this.subscribe = hh => (this.listeners.add(hh), () => {
-           this.listeners.delete(hh)
-         })
-       }
-       setStatus(hh) {
-         this.status = hh;
-         for (const bh of this.listeners) bh()
- ... (5 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1469),
+       Om = Qm(1949),
+       nm = Qm(1807),
+       gm = Qm(1934),
+       Ym = Qm(8695),
+       cm = Qm(1394),
+       Km = Qm(7984),
+       ym = Qm(1375);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L36-L40` → after: `L18-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L18-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L18-L118) · [Before (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L36-L40)

```diff
-     function vh() {
-       const [hh, bh] = (0, xh.useState)(Oh.getStatus);
-       return (0, xh.useEffect)((() => (bh(Oh.getStatus()), Oh.subscribe((() => {
-         bh(Oh.getStatus())
-       })))), []), hh
+     function em(mm) {
+       let {
+         close: xm,
+         mode: Qm
+       } = mm;
+       const {
+         t: em,
+         selectedLanguage: Fm
+       } = (0, Xm.A)(), {
+         userContext: bm
+       } = (0, cm.d)(), [Vm, Dm] = (0, am.useState)(null), [um, Pm] = (0, am.useState)(0), [tm, Jm] = (0, am.useState)(null), [Am, Zm] = (0, am.useState)(!1), [km, om] = (0, am.useState)(null), Sm = "ok" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) ? Vm.agreement.versi … [truncated]
+         Jm(Sm)
+       }), [Sm]), sm = () => {
+         Pm((mm => mm + 1))
+       }, Gm = "refused" === (null === km || void 0 === km ? void 0 : km.kind) ? "ok" === (null === Vm || void 0 === Vm ? void 0 : Vm.outcome) && (Vm.agreement.version === km.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : km && "creatorMonetise:a … [truncated]
+       (0, am.useEffect)((() => {
+ ... (85 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L43-L45` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L130-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L130-L135) · [Before (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L43-L45)

```diff
-     function Zh(hh, bh) {
-       const Bh = (0, kh.L)(hh.resetsAt, bh);
-       return null === Bh ? "" : ` ${Bh}.`
+     function nm(mm, xm, Qm) {
+       return "deletionPending" === Qm.reason ? mm("creatorMonetise:heldDeletionPending") : null === Qm.until ? mm("creatorMonetise:heldBanned") : mm("creatorMonetise:heldBannedUntil", {
+         date: (0, am.f)(xm, "creatorMonetise:heldBannedUntil", Qm.until, {
+           dateStyle: "medium"
+         })
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L49-L61` → after: `L139-L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L139-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L139-L154) · [Before (L49-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L49-L61)

```diff
-       var bh;
-       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (hh.availability) {
-         case "guest":
-           return "Sign in and play for a week to use Bot.xd.";
-         case "tooNew":
-           return `Bot.xd unlocks in ${(0,kh.e)((null!==(bh=hh.availableFrom)&&void 0!==bh?bh:Bh)-Bh)}.`;
-         case "noUsageLeft":
-           return `You've used this week's Bot.xd usage.${Zh(hh,Bh)}`;
-         case "ok":
-         case "unavailable":
-           return null
-       }
+       let {
+         status: xm
+       } = mm;
+       const {
+         t: Qm,
+         selectedLanguage: gm
+       } = (0, am.A)();
+       return null === xm.revokedAt && null !== xm.hold ? (0, Om.jsx)("div", {
+         className: "StudioPageMessage",
+         children: nm(Qm, gm.code, xm.hold)
+       }) : (null === xm.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", xm.dbId), (0, Om.jsx)("div", {
+         className: "StudioPageMessage",
+         children: (0, Om.jsx)(Xm.e, {
+           translationKey: "creatorMonetise:revokedLine"
+         })
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L65-L77` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR207) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L207-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L207-L210) · [Before (L65-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L65-L77)

```diff
-       var bh;
-       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       switch (hh.availability) {
-         case "guest":
-           return !0;
-         case "tooNew":
-           return (null !== (bh = hh.availableFrom) && void 0 !== bh ? bh : 0) > Bh;
-         case "noUsageLeft":
-           return hh.resetsAt > Bh;
-         case "ok":
-         case "unavailable":
-           return !1
-       }
+       let {
+         kind: xm
+       } = mm;
+       return "product" === xm ? (0, Xm.jsx)(am.l, {}) : (0, Xm.jsx)(am.g, {})
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L81` → after: `L214-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L214-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L214-L223) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L81)

```diff
-       return `This needs more Bot.xd usage than you have left. Start a new chat or ask in fewer words.${Zh(hh,arguments.length>1&&void 0!==arguments[1]?arguments[1]:Date.now())}`
+       let {
+         kind: xm,
+         price: Qm
+       } = mm;
+       return (0, Xm.jsxs)("span", {
+         className: "CreatorProductPrice",
+         children: [(0, Xm.jsx)(Om, {
+           kind: xm
+         }), Qm.toLocaleString()]
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L84-L85` → after: `L251-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L251-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L251-L255) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L84-L85)

```diff
-     function Wh(hh) {
-       return "guest" === (null === hh || void 0 === hh ? void 0 : hh.availability) ? "Log in to use Bot.xd." : null
+     function km(mm, xm) {
+       const Qm = Math.floor((Date.now() - xm) / em.e);
+       return Qm < 1 ? mm("creatorMonetise:memberJoinedToday") : mm(1 === Qm ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
+         count: Qm
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L89-L91` → after: `L295-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L295-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L295-L340) · [Before (L89-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L89-L91)

```diff
-       var bh, Bh;
-       const xh = null === hh ? "" : null !== (bh = Rh(hh)) && void 0 !== bh ? bh : "ok" === hh.availability ? (0, kh.v)(hh) : "";
-       return null !== (Bh = Wh(hh)) && void 0 !== Bh ? Bh : `Bloxd's own AI. ${xh}`.trim()
+       let {
+         close: xm,
+         membershipName: Qm,
+         isOwn: am,
+         firstLoad: Xm,
+         load: nm
+       } = mm;
+       const {
+         t: Ym
+       } = (0, gm.A)(), [cm, ym] = (0, Om.useState)(0), em = (0, Pm.f)((() => 0 === cm ? Xm : nm()), [cm], !0, "Failed to load a membership's members"), Fm = "loaded" === em.status && em.data.length > 0 ? em.data : null;
+       return (0, Zm.jsxs)(Vm.i, {
+         close: xm,
+         className: "CreatorMembersPopup",
+         title: "creatorMonetise:membersTitle",
+         textOpts: {
+           title: {
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L150` → after: `L344-L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L344-L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L344-L378) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L150)

```diff
-       return hh > 36e5
+       var xm, Qm;
+       let {
+         product: am,
+         label: Xm,
+         isOwn: nm
+       } = mm;
+       const {
+         userContext: gm
+       } = (0, ym.d)(), [Ym, cm] = (0, Om.useState)(null), {
+         schematicId: Km,
+         sku: em
+       } = am, bm = (0, Om.useCallback)((() => (0, Jm.p)(gm, Km, em)), [gm, Km, em]), Vm = (0, Om.useCallback)((() => {
+         cm(null)
+       }), []);
+       return (0, Zm.jsxs)(Zm.Fragment, {
+         children: [(0, Zm.jsx)("button", {
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L153-L156` → after: `L387-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L387-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L387-L413) · [Before (L153-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L153-L156)

```diff
-     function Oh(hh, bh) {
-       var Bh;
-       const xh = null === (Bh = hh.headers.get(bh)) || void 0 === Bh ? void 0 : Bh.trim();
-       return void 0 !== xh && /^\d+$/.test(xh) ? Number(xh) : null
+     function Um(mm) {
+       let {
+         product: xm,
+         write: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, gm.A)(), {
+         userContext: Xm
+       } = (0, ym.d)(), {
+         busy: Om,
+         asking: nm,
+         act: cm,
+         ask: em
+       } = Qm;
+       return (0, Zm.jsxs)(Km.V, {
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L160-L162` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L417-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L417-L439) · [Before (L160-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L160-L162)

```diff
-       var bh;
-       const Bh = null !== (bh = Oh(hh, "retry-after")) && void 0 !== bh ? bh : Oh(hh, "ratelimit-reset");
-       return null === Bh ? null : 1e3 * Bh
+       let {
+         product: xm,
+         draft: Qm,
+         write: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)(), {
+         userContext: Om
+       } = (0, ym.d)(), {
+         busy: nm,
+         asking: cm,
+         act: em
+       } = am;
+       return (0, Zm.jsxs)(Km._, {
+         disabled: nm || cm,
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L165-L166` → after: `L442-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L442-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L442-L471) · [Before (L165-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L165-L166)

```diff
-     function Zh(hh, bh) {
-       return `${function(hh){var bh;if("string"===typeof hh)return hh;if(429!==hh.status)return`http-${hh.status}`;if(kh(null!==(bh=vh(hh))&&void 0!==bh?bh:0))return"yearly-limit";const Bh=Oh(hh,"retry-after");return null===Bh?"busy":`busy-ra${Bh}`}(bh)}__${hh.replace(/[^A-Za-z0- … [truncated]
+     function wm(mm) {
+       let {
+         product: xm,
+         write: Qm,
+         onEdit: am
+       } = mm;
+       const {
+         t: Om
+       } = (0, gm.A)(), cm = (0, hm.p)(), ym = "rejected" === xm.status ? xm.draft : null;
+       return (0, Zm.jsxs)("div", {
+         className: Xm()("CreatorProductRowOwner", {
+           CreatorProductRowOwnerRejected: null !== ym
+         }),
+         children: [(0, nm.c)(xm) && (0, Zm.jsx)(Um, {
+           product: xm,
+           write: Qm
+ ... (14 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L168-L188` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L473) · [Before (L168-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L168-L188)

```diff
-     new class {
-       constructor(hh) {
-         this.loadReporter = hh, this.reportedCodes = new Set
-       }
-       report(hh, bh) {
-         const Bh = Zh(hh, bh);
-         "undefined" === typeof window || this.reportedCodes.has(Bh) || this.reportedCodes.size >= 2 || (this.reportedCodes.add(Bh), this.loadReporter().then((bh => {
-           let {
-             reportCappedWasmFailure: xh
-           } = bh;
-           xh("ai_helper_failed", `World Code AI: ${hh} failed`, Bh)
-         })).catch((hh => {
-           console.error("World Code AI: couldn't report a failure", hh)
-         })))
-       }
-     }((() => Bh.e(304).then((() => Bh(41994)))));
- ... (5 more removed lines; see GitHub link above)
+     var Im = Qm(10607);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L192-L200` → after: `L477-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L477-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L477-L498) · [Before (L192-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L192-L200)

```diff
-       return {
-         format: null !== (bh = hh.callFormat) && void 0 !== bh ? bh : "simple",
-         nativeTools: !0 === hh.nativeTools
-       }
-     }
-     class th extends Error {
-       constructor(hh, bh) {
-         super(`World Code AI ${hh}`), this.reason = hh, this.why = bh
-       }
+       let {
+         listing: Qm,
+         sku: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)();
+       return (0, Zm.jsxs)("div", {
+         className: "CreatorProductRowText",
+         children: [(0, Zm.jsx)("div", {
+           className: "CreatorProductRowName",
+           children: null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : am
+         }), null !== Qm && "" !== Qm.description && (0, Zm.jsx)("div", {
+           className: "CreatorProductRowDescription",
+           children: Qm.description
+         }), (0, Zm.jsx)("div", {
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L205-L217` → after: `L512-L529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L512-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L512-L529) · [Before (L205-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L205-L217)

```diff
-         case "busy":
-           return "Bot.xd is busy right now.";
-         case "tooLarge":
-         case "failed":
-           return "The AI couldn't answer this time. Try again, or ask in fewer words.";
-         case "timeout":
-           return "Bot.xd was thinking for too long and timed out.";
-         case "turnedAway":
-           return "Bot.xd was unable to answer.";
-         case "unavailable":
-           return "Bot.xd (free) can't answer for now.";
-         case "checkUnavailable":
-           return "The safety check isn't available right now."
+         case "name":
+           return (0, Zm.jsx)(Zm.Fragment, {
+             children: am.name
+           });
+         case "description":
+           return (0, Zm.jsx)(Zm.Fragment, {
+             children: "" === am.description ? Om("creatorMonetise:devNoDescription") : am.description
+           });
+         case "icon":
+           return (0, Zm.jsx)(dm.e, {
+             name: am.icon,
+             assets: Xm
+           });
+         case "price":
+           return (0, Zm.jsx)(tm.e, {
+             kind: Qm,
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L221-L227` → after: `L533-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L533-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L533-L557) · [Before (L221-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L221-L227)

```diff
-     function Xh(hh, bh) {
-       var Bh, xh, Vh, kh, Oh;
-       const vh = hh[null !== (Bh = bh.index) && void 0 !== Bh ? Bh : 0] ??= {
-         name: "",
-         args: ""
-       };
-       vh.name += null !== (xh = null === (Vh = bh.function) || void 0 === Vh ? void 0 : Vh.name) && void 0 !== xh ? xh : "", vh.args += null !== (kh = null === (Oh = bh.function) || void 0 === Oh ? void 0 : Oh.arguments) && void 0 !== kh ? kh : ""
+     function pm(mm) {
+       let {
+         kind: xm,
+         live: Qm,
+         draft: am,
+         assets: Xm
+       } = mm;
+       const {
+         t: nm
+       } = (0, gm.A)();
+       return (0, Zm.jsx)("dl", {
+         className: "CreatorProductDevChange",
+         children: (0, Im.g)(Qm, am).map((mm => (0, Zm.jsxs)(Om.Fragment, {
+           children: [(0, Zm.jsx)("dt", {
+             children: nm(`creatorMonetise:devNew_${mm}`)
+           }), (0, Zm.jsx)("dd", {
+ ... (9 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L231` → after: `L561-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L561-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L561-L606) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L231)

```diff
-       return "mcp" === hh ? "simple" : hh
+       let {
+         product: xm,
+         assets: Qm,
+         write: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)(), {
+         userContext: Om
+       } = (0, ym.d)(), {
+         busy: cm,
+         asking: em,
+         act: Fm,
+         ask: bm
+       } = am;
+       return (0, nm.h)(xm) ? (0, Zm.jsxs)("div", {
+ ... (30 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L235-L277` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L610) · [Before (L235-L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L235-L277)

```diff
-       let Vh = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       return wh(hh, bh, Bh, Kh(xh), Vh).answer
-     }
- 
-     function wh(hh, bh, Bh, Vh, kh) {
-       const Oh = Bh.flatMap((hh => {
-         const bh = (0, Wh.i)(hh.name, hh.args);
-         return null === bh ? [] : [(0, Th.j)((0, xh.c)(Vh), bh.name, bh.args)]
-       }));
-       let vh = !1;
-       return 0 !== Oh.length || 0 !== (0, Wh.j)(hh, Vh).length || hh.includes("```") || (Oh.push(...kh ? [] : (0, Wh.e)(bh, Vh, Rh.v)), vh = Oh.length > 0), {
-         answer: [hh, ...Oh].join("\n\n").trim(),
-         hasCallsFromReasoning: vh
-       }
-     }
-     async function lh(hh, bh) {
- ... (27 more removed lines; see GitHub link above)
+       return !xm || am || Qm && !mm.disabledByDeveloper ? Qm && (0, Im.e)(mm, !1) ? "owner" : null : "developer"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L281-L312` → after: `L614-L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L614-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L614-L637) · [Before (L281-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L281-L312)

```diff
-       return hh.map((hh => ({
-         type: "function",
-         function: {
-           name: hh.name,
-           description: hh.description,
-           parameters: hh.inputSchema
-         }
-       })))
-     }
- 
-     function ih(hh, bh, Bh, xh, Vh) {
-       var kh;
-       let Oh = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         vh = bh;
-       var Zh;
-       hh.nativeTools && Oh && (vh = null !== (Zh = function(hh) {
- ... (16 more removed lines; see GitHub link above)
+       let {
+         product: xm,
+         seller: Qm,
+         write: am
+       } = mm;
+       const {
+         userContext: Xm
+       } = (0, ym.d)(), {
+         busy: Om,
+         asking: nm,
+         act: gm,
+         ask: Ym
+       } = am;
+       return null === Qm ? null : (0, Zm.jsx)(rm.b, {
+         product: xm,
+         disabled: Om || nm,
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L316-L317` → after: `L641-L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L641-L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L641-L668) · [Before (L316-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L316-L317)

```diff
-       const bh = hh.trim();
-       return bh.length <= 400 && !/<tool_call|<function=|<\|channel\|>|```/.test(bh) && !/^\s*(?:\d+[.)]|[-*\u2022])\s/m.test(bh) && /^(?:I['\u2019]ll|I will|I['\u2019]m going to|We(?:['\u2019]ll| will| need to| should)|Let me(?! know)|Will|Need to)\s(?!not\b|never\b)[^.!?\n]*\b( … [truncated]
+       let {
+         product: xm,
+         count: Qm,
+         isOwn: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, gm.A)();
+       if (null === xm.live) return null;
+       if ("product" === xm.kind) return (0, Zm.jsx)(sm.g, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         name: xm.live.name,
+         count: Qm,
+         isOwn: am
+       });
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L320` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L757) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L320)

```diff
-   55532: (hh, bh, Bh) => {
+   10628: (mm, xm, Qm) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L322` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L759-L760) · [Before (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L322)

```diff
-       d: () => nh
+       b: () => em,
+       e: () => Fm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L324-L330` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L762-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L762-L769) · [Before (L324-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L324-L330)

```diff
-     var xh = Bh(55545),
-       Vh = Bh(55541);
-     const kh = 15e3,
-       Oh = xh.c;
-     let vh = [],
-       Zh = 0,
-       Rh = null;
+     var am = Qm(1469),
+       Xm = Qm(1807),
+       Om = Qm(1934),
+       nm = Qm(1394),
+       gm = Qm(10637),
+       Ym = Qm(10607),
+       cm = Qm(10316),
+       Km = Qm(1375);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L332-L333` → after: `L771-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L771-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L771-L788) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L332-L333)

```diff
-     function nh() {
-       Zh += 1, oh()
+     function ym(mm) {
+       let {
+         product: xm,
+         disabled: Qm,
+         act: Xm
+       } = mm;
+       const {
+         t: Ym
+       } = (0, am.A)(), {
+         userContext: ym
+       } = (0, nm.d)(), em = (0, cm.p)();
+       return (0, Km.jsx)(Om.f, {
+         disabled: Qm || em,
+         onClick: em ? void 0 : () => {
+           Xm((0, gm.w)(ym, xm, !0))
+         },
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L336-L353` → after: `L791-L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L791-L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L791-L823) · [Before (L336-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L336-L353)

```diff
-     function oh() {
-       Rh ??= setTimeout((() => {
-         Wh()
-       }), kh)
-     }
-     async function Wh() {
-       null !== Rh && (clearTimeout(Rh), Rh = null);
-       const hh = vh.slice(0, Oh);
-       vh = vh.slice(Oh), vh.length > 0 && (Rh = setTimeout((() => {
-         Wh()
-       }), kh));
-       const bh = Zh;
-       if (Zh = 0, 0 !== hh.length || 0 !== bh) try {
-         await (0, Vh.postToGameServer)("/ai-helper/usage", {
-           calls: hh,
-           pastes: bh
- ... (2 more removed lines; see GitHub link above)
+     function em(mm) {
+       let {
+         product: xm,
+         disabled: Qm,
+         asDeveloper: Xm,
+         askStop: cm,
+         act: em
+       } = mm;
+       const {
+         t: Fm
+       } = (0, am.A)(), {
+         userContext: bm
+       } = (0, nm.d)();
+       return (0, Ym.t)(xm, Xm) ? (0, Km.jsxs)("div", {
+         className: "CreatorProductSaleActions",
+         children: ["approved" === xm.status && (0, Km.jsx)(Om.V, {
+ ... (17 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L355-L374` → after: `L825-L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L825-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L825-L858) · [Before (L355-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L355-L374)

```diff
-   },
-   55541: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       ServerBotStatusRequest: () => kh,
-       postToGameServer: () => Vh
-     });
-     var xh = Bh(23);
-     async function Vh(hh, bh, xh) {
-       const [{
-         clientSideServerUrls: Vh
-       }, {
-         postJsonWithMetricsCookiesAndJsonResponse: kh
-       }, {
-         gameBridge: Oh
-       }] = await Promise.all([Promise.resolve().then((() => Bh(1473))), Promise.resolve().then((() => Bh(1391))), Promise.resolve().then((() => Bh(2639)))]), vh = Oh.latest("connectedGame").websocketUrl;
-       if (!vh) throw new Error("AI Helper: not connected to a game server");
- ... (4 more removed lines; see GitHub link above)
+ 
+     function Fm(mm) {
+       let {
+         product: xm,
+         saving: Qm,
+         answer: am,
+         act: Om,
+         onKeep: Ym
+       } = mm;
+       const {
+         userContext: cm
+       } = (0, nm.d)(), {
+         confirmText: ym,
+         cancelText: em,
+         ...Fm
+       } = (0, gm.p)(xm, !1);
+ ... (18 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L399` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L862) · [Before (L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L399)

```diff
-   55549: (hh, bh, Bh) => {
+   10648: (mm, xm, Qm) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L401-L419` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L864-L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L864-L865) · [Before (L401-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L401-L419)

```diff
-       B: () => ph,
-       F: () => sh,
-       I: () => Qh,
-       L: () => ah,
-       P: () => lh,
-       S: () => Jh,
-       V: () => fh,
-       Z: () => Xh,
-       d: () => Hh,
-       e: () => Nh,
-       g: () => Th,
-       k: () => Fh,
-       n: () => qh,
-       p: () => Lh,
-       q: () => dh,
-       t: () => Ih,
- ... (3 more removed lines; see GitHub link above)
+       c: () => dm,
+       g: () => rm
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L421-L438` → after: `L867-L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L867-L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L867-L893) · [Before (L421-L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L421-L438)

```diff
-     var xh = Bh(52),
-       Vh = Bh(133),
-       kh = Bh(55553),
-       Oh = Bh(5764),
-       vh = Bh(55541);
-     const Zh = "Super Bot.xd",
-       Rh = {
-         ovh: {
-           name: Zh,
-           temperature: .6,
-           nativeTools: !0,
-           callFormat: "qwenXml"
-         },
-         deepseek: {
-           name: Zh,
-           temperature: 1,
- ... (2 more removed lines; see GitHub link above)
+     Qm(10323);
+     var am = Qm(54),
+       Xm = Qm(1969),
+       Om = Qm(1469),
+       nm = Qm(1349),
+       gm = Qm.n(nm),
+       Ym = Qm(10392),
+       cm = Qm(1835),
+       Km = Qm(1949),
+       ym = Qm(1807),
+       em = Qm(4998),
+       Fm = Qm(1523),
+       bm = Qm(1934),
+       Vm = Qm(1394),
+       Dm = Qm(10141),
+       um = Qm(10612),
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L440-L452` → after: `L895-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L895-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L895-L934) · [Before (L440-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L440-L452)

```diff
-         openai: {
-           name: Zh,
-           temperature: 1,
-           nativeTools: !0,
-           callFormat: "deepseek"
-         }
-       };
- 
-     function nh(hh) {
-       return Rh[null !== hh && void 0 !== hh ? hh : "ovh"]
-     }
-     const oh = "bloxdAiHelperSuperBot",
-       Wh = "bloxdAiHelperDeepSeekNotice";
+         isOwn: nm
+       } = mm;
+       const {
+         t: Ym,
+         selectedLanguage: cm
+       } = (0, Om.A)(), Km = (0, Jm.b)(Ym, Qm.buyerName, Qm.byCreator, nm);
+       return (0, Am.jsxs)(Fm.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: "CreatorPayoutLine",
+         children: [(0, Am.jsxs)("span", {
+           className: "CreatorPayoutLineText",
+           children: [(0, Am.jsx)("span", {
+             className: "CreatorPayoutLineTitle",
+             children: null !== xm && void 0 !== xm ? xm : Km
+ ... (24 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L455-L537` → after: `L937-L1020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR937) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L937-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L937-L1020) · [Before (L455-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L455-L537)

```diff
-       if ("deepseek" !== hh) return !0;
-       try {
-         return "undefined" !== typeof window && "1" === window.localStorage.getItem(Wh)
-       } catch {
-         return !1
-       }
-     }
- 
-     function Hh() {
-       try {
-         window.localStorage.setItem(Wh, "1")
-       } catch {}
-     }
- 
-     function th() {
-       try {
- ... (67 more removed lines; see GitHub link above)
+       var xm;
+       let {
+         name: Qm,
+         isOwn: Xm,
+         getPage: nm,
+         close: gm
+       } = mm;
+       const {
+         t: em
+       } = (0, Om.A)(), {
+         isUserContextUpdating: Fm
+       } = (0, Vm.d)(), [um, Pm] = (0, am.useState)(0), [tm, Jm] = (0, Dm.g)((async () => await nm(null)), [nm, um], !Fm, "Failed to load a creator's sales"), [km, om] = (0, am.useState)(!1), [Sm, Tm] = (0, am.useState)(!1), rm = "loaded" === tm.status ? tm.data : null, dm = null  … [truncated]
+       return (0, Am.jsx)(ym.i, {
+         close: gm,
+         className: "CreatorSkuSalesPopup",
+         title: "creatorMonetise:salesOfTitle",
+ ... (68 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L539-L576` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1022) · [Before (L539-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L539-L576)

```diff
-       }
-       refresh(hh) {
-         return this.statusRequest.run(hh)
-       }
-       update(hh) {
-         this.state = {
-           ...this.state,
-           ...hh
-         };
-         try {
-           window.sessionStorage.setItem(oh, this.state.picked ? "1" : "0")
-         } catch {}
-         for (const bh of this.listeners) bh()
-       }
-     };
- 
- ... (22 more removed lines; see GitHub link above)
+       })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L586-L587` → after: `L1027-L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1027-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1027-L1031) · [Before (L586-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L586-L587)

```diff
-         canBuySuperRank: xh,
-         holdsSuperGems: Vh
+         schematicId: xm,
+         sku: Qm,
+         name: Xm,
+         isOwn: Om,
+         close: nm
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L589-L600` → after: `L1033-L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1033-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1033-L1041) · [Before (L589-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L589-L600)

```diff
-       return (!1 !== xh || !0 === Vh) && (null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.usagePointsPerGem) && void 0 !== Bh ? Bh : 0) > 0
-     }
- 
-     function Ch(hh, bh) {
-       return lh(hh, bh) && ("noUsageLeft" === hh.availability || "guest" === hh.availability || "tooNew" === hh.availability)
-     }
- 
-     function ih(hh, bh) {
-       return "ok" === hh.availability || Ch(hh, {
-         ...bh,
-         holdsSuperGems: !1 !== bh.holdsSuperGems
-       }) || !1 !== bh.canBuySuperRank && wh(hh)
+       const {
+         userContext: gm
+       } = (0, Vm.d)(), Ym = (0, am.useCallback)((mm => (0, Pm.A)(gm, xm, Qm, mm)), [gm, xm, Qm]);
+       return (0, Am.jsx)(km, {
+         name: Xm,
+         isOwn: Om,
+         getPage: Ym,
+         close: nm
+       })
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L604` → after: `L1045-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1045-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1045-L1075) · [Before (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L604)

```diff
-       return Ch(hh.status, hh) || !0 === hh.canBuySuperRank && wh(hh.status)
+       let {
+         schematicId: xm,
+         name: Qm,
+         onSold: Xm,
+         close: Om
+       } = mm;
+       const {
+         userContext: nm
+       } = (0, Vm.d)(), gm = (0, am.useCallback)((async mm => {
+         const Qm = await (0, Pm.j)(nm, xm, mm);
+         return null === mm && (Xm(Qm.sold), (0, um.e)(nm, xm, Qm.sold)), {
+           sales: Qm.sales.map((mm => {
+             var xm;
+             return {
+               ...mm,
+               title: null !== (xm = mm.productName) && void 0 !== xm ? xm : mm.sku
+ ... (15 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L608` → after: `L1079-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1079-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1079-L1103) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L608)

```diff
-       return Yh(hh) ? null : mh(hh.status)
+       let {
+         count: xm,
+         analyticsId: Qm,
+         renderPopup: nm
+       } = mm;
+       const {
+         t: gm
+       } = (0, Om.A)(), [Ym, cm] = (0, am.useState)(!1);
+       return (0, Am.jsxs)(Am.Fragment, {
+         children: [null !== xm && (0, Am.jsx)("button", {
+           type: "button",
+           className: "CreatorProductRowCount StudioMonetiseLink",
+           ...(0, Xm.getAnalyticsClickAttributes)({
+             id: Qm
+           }),
+           onClick: () => {
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L612-L613` → after: `L1107-L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1107-L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1107-L1124) · [Before (L612-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L612-L613)

```diff
-       const bh = Ch(hh.status, hh) ? null : mh(hh.status);
-       return null !== bh && void 0 !== bh ? bh : `Bloxd's better AI. ${hh.status?Sh(hh.status):""}`.trim()
+       let {
+         schematicId: xm,
+         sku: Qm,
+         name: am,
+         count: Xm,
+         isOwn: Om
+       } = mm;
+       return (0, Am.jsx)(Tm, {
+         count: Xm,
+         analyticsId: "studio_monetise.product_sales",
+         renderPopup: mm => (0, Am.jsx)(om, {
+           schematicId: xm,
+           sku: Qm,
+           name: am,
+           isOwn: Om,
+           close: mm
+ ... (2 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L617` → after: `L1128-L1145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1128-L1145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1128-L1145) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L617)

```diff
-       return null === hh.status || null === Qh(hh) ? hh.picked ? "Try again to ask Super Bot.xd." : "Pick Super Bot.xd in the AI model menu, then try again." : hh.status.isSuper || "unavailable" === hh.status.availability ? "Use your own API key to keep going." : "Get Hyper Rank  … [truncated]
+       let {
+         schematicId: xm,
+         name: Qm,
+         count: Xm
+       } = mm;
+       const [Om, nm] = (0, am.useState)(Xm);
+       return (0, am.useEffect)((() => {
+         nm(Xm)
+       }), [Xm]), (0, Am.jsx)(Tm, {
+         count: Om,
+         analyticsId: "studio_monetise.game_sales",
+         renderPopup: mm => (0, Am.jsx)(Sm, {
+           schematicId: xm,
+           name: Qm,
+           onSold: nm,
+           close: mm
+ ... (2 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L621` → after: `L1163-L1176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1163-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1163-L1176) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L621)

```diff
-       return hh.picked && null === Qh(hh)
+       let {
+         product: xm,
+         inReviewQueue: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Om.A)();
+       return (0, cm.jsx)("span", {
+         className: "CreatorProductBadges",
+         children: (0, nm.j)(xm, Qm).map((mm => (0, cm.jsx)("span", {
+           className: Xm()("CreatorProductBadge", `CreatorProductBadge_${mm}`),
+           children: am(`creatorMonetise:badge_${mm}`)
+         }, mm)))
+       })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L625` → after: `L1180-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1180-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1180-L1191) · [Before (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L625)

```diff
-       return hh.picked && Yh(hh)
+       let {
+         product: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)();
+       return null === xm.rejectionReason ? null : (0, cm.jsx)("div", {
+         className: "CreatorProductRejection",
+         children: "" === xm.rejectionReason ? Qm("creatorMonetise:rejectedNoReason") : Qm("creatorMonetise:rejectedBecause", {
+           reason: xm.rejectionReason
+         })
+       })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L629-L664` → after: `L1195-L1225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1195-L1225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1195-L1225) · [Before (L629-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L629-L664)

```diff
-       const bh = hh.weeklyLeft < hh.minQuestionPoints ? 0 : hh.weeklyLeft;
-       return Math.round(bh + hh.bonusUsage)
-     }
- 
-     function Sh(hh) {
-       return `Usage left: ${Jh(hh)}`
-     }
- 
-     function ah(hh, bh) {
-       return hh <= bh ? null : `Limit resets in ${(0,Oh.e)(Math.ceil((hh-bh)/6e4))}`
-     }
- 
-     function Nh(hh) {
-       const bh = Math.max(1, Math.ceil(hh / Vh.g));
-       return 1 === bh ? "1 day" : `${bh} days`
-     }
- ... (20 more removed lines; see GitHub link above)
+       let {
+         product: xm,
+         action: Qm
+       } = mm;
+       const {
+         t: am
+       } = (0, Om.A)(), Xm = function(mm) {
+         return "approved" === mm.status ? null !== mm.draft ? null : (0, nm.p)(mm) ? "creatorMonetise:statusLine_changeRejected" : "creatorMonetise:statusLine_approved" : (0, nm.B)(mm) ? "creatorMonetise:statusLine_disabledByDeveloper" : "rejected" === mm.status ? "creatorMonetis … [truncated]
+       }(xm), em = (0, nm.B)(xm);
+       return (0, cm.jsxs)("div", {
+         className: "CreatorProductStatusLine",
+         children: [(0, cm.jsx)(Km, {
+           product: xm,
+           inReviewQueue: !1
+         }), null !== Xm && (0, cm.jsxs)("span", {
+           className: "CreatorProductStatusLineText",
+ ... (15 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L667` → after: `L1228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1228) · [Before (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L667)

```diff
-   55448: (hh, bh, Bh) => {
+   10370: (mm, xm, Qm) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L669-L681` → after: `L1230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1230) · [Before (L669-L681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L669-L681)

```diff
-       A: () => nh,
-       E: () => wh,
-       I: () => th,
-       L: () => Rh,
-       P: () => Zh,
-       e: () => Wh,
-       g: () => Th,
-       k: () => vh,
-       n: () => oh,
-       r: () => mh,
-       t: () => fh,
-       x: () => Kh,
-       y: () => Xh
+       e: () => Ym
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L683-L797` → after: `L1232-L1237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1232-L1237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1232-L1237) · [Before (L683-L797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L683-L797)

```diff
-     var xh = Bh(55328),
-       Vh = Bh.n(xh);
-     const kh = 10,
-       Oh = 7;
- 
-     function vh(hh, bh) {
-       return Vh().isCallExpression(hh) && Vh().isPropertyAccessExpression(hh.expression) && "api" === hh.expression.expression.getText(bh)
-     }
- 
-     function Zh(hh) {
-       return (null !== hh && void 0 !== hh && hh.isUnion() ? hh.types : hh ? [hh] : []).filter((hh => hh.isStringLiteral())).map((hh => hh.value))
-     }
- 
-     function Rh(hh, bh) {
-       var Bh;
-       const xh = hh.getPropertiesOfType(hh.getNonNullableType(bh)),
- ... (99 more removed lines; see GitHub link above)
+     Qm(10323);
+     var am = Qm(1469),
+       Xm = Qm(2317),
+       Om = Qm(10316),
+       nm = Qm(1375);
+     const gm = "help@bloxd.io";
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L800-L803` → after: `L1240-L1241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1240-L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1240-L1241) · [Before (L800-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L800-L803)

```diff
-       let bh = hh;
-       for (; Vh().isParenthesizedExpression(bh.parent) || Vh().isArrayLiteralExpression(bh.parent) || Vh().isSpreadElement(bh.parent) || Vh().isSpreadAssignment(bh.parent) || Vh().isShorthandPropertyAssignment(bh.parent) || Vh().isPropertyAssignment(bh.parent) && bh.parent.initia … [truncated]
-       const {
-         parent: Bh
+       let {
+         translationKey: xm
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L805-L832` → after: `L1243-L1255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1243-L1255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1243-L1255) · [Before (L805-L832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L805-L832)

```diff
-       return Xh(Bh) === bh || (Vh().isForOfStatement(Bh) || Vh().isForInStatement(Bh)) && Bh.initializer === bh
-     }
- 
-     function mh(hh, bh, Bh, xh) {
-       var kh, Oh;
-       if (!bh || "ItemAttributes" !== (null === (kh = xh.getNonNullableType(bh).aliasSymbol) || void 0 === kh ? void 0 : kh.name)) return !1;
-       if (fh(hh, Bh)) return !0;
-       const vh = Vh().isIdentifier(hh) ? xh.getSymbolAtLocation(hh) : void 0,
-         Zh = 1 === (null === vh || void 0 === vh || null === (Oh = vh.declarations) || void 0 === Oh ? void 0 : Oh.length) ? vh.declarations[0] : void 0;
-       if (!Zh || !Vh().isVariableDeclaration(Zh) || !fh(Zh.initializer, Bh)) return !1;
-       const Rh = hh => Vh().isIdentifier(hh) && Kh(hh) && xh.getSymbolAtLocation(hh) === vh || !0 === Vh().forEachChild(hh, Rh);
-       return 0 !== (Zh.parent.flags & Vh().NodeFlags.Const) || !Rh(Bh)
-     }
- 
-     function wh(hh, bh) {
-       const Bh = new Set,
- ... (12 more removed lines; see GitHub link above)
+       const {
+         t: Qm
+       } = (0, am.A)(), Ym = (0, Om.p)(), [cm, Km] = (0, Xm.d)(Qm, xm, "email");
+       return (0, nm.jsxs)(nm.Fragment, {
+         children: [cm, Ym && (0, nm.jsx)("span", {
+           className: "StudioMonetiseLink StudioMonetiseLinkOff",
+           children: gm
+         }), !Ym && (0, nm.jsx)("a", {
+           className: "StudioMonetiseLink",
+           href: `mailto:${gm}`,
+           children: gm
+         }), Km]
+       })
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L835` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1258) · [Before (L835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L835)

```diff
-   55422: (hh, bh, Bh) => {
+   10612: (mm, xm, Qm) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L837-L859` → after: `L1260-L1261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1260-L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1260-L1261) · [Before (L837-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L837-L859)

```diff
-       D: () => Rh,
-       F: () => nh,
-       H: () => Lh,
-       L: () => oh,
-       O: () => mh,
-       P: () => Th,
-       T: () => Fh,
-       X: () => jh,
-       Y: () => ph,
-       _: () => eh,
-       ab: () => dh,
-       d: () => Sh,
-       db: () => Kh,
-       f: () => Zh,
-       j: () => Dh,
-       k: () => Wh,
- ... (7 more removed lines; see GitHub link above)
+       e: () => ym,
+       g: () => em
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L861-L958` → after: `L1263-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1263-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1263-L1268) · [Before (L861-L958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L861-L958)

```diff
-     var xh = Bh(55328),
-       Vh = Bh.n(xh),
-       kh = Bh(55431),
-       Oh = Bh(55445),
-       vh = Bh(55448);
- 
-     function Zh(hh, bh) {
-       const Bh = [],
-         xh = kh => {
-           Vh().isCallExpression(kh) && kh.expression.getText(hh) === bh && Bh.push(kh), Vh().forEachChild(kh, xh)
-         };
-       return xh(hh), Bh
-     }
- 
-     function Rh(hh, bh, Bh) {
-       const xh = Vh().isStringLiteral(hh) ? hh.getText(Bh)[0] : "";
- ... (82 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(10392),
+       Om = Qm(1394),
+       nm = Qm(10378);
+     const gm = 3e4,
+       Ym = 3e5;
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L961-L1004` → after: `L1271-L1273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1271-L1273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1271-L1273) · [Before (L961-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L961-L1004)

```diff
-       if (Vh().isStringLiteralLike(hh)) return !0;
-       if (!Vh().isObjectLiteralExpression(hh)) return !1;
-       const bh = hh.properties.map(Oh.q);
-       return (bh.includes("str") || bh.includes("icon")) && bh.every((hh => "str" === hh || "icon" === hh || "style" === hh))
-     }
- 
-     function Kh(hh, bh, Bh) {
-       const xh = (0, Oh.m)(hh).file,
-         kh = Zh(xh, bh).flatMap((hh => hh.arguments.flatMap((bh => Vh().isArrayLiteralExpression(bh) && th(hh, bh) && (0, vh.A)(bh.getText(xh)) === Bh ? [bh] : []))));
-       return kh.every(fh) ? (0, Oh.e)(hh, kh.map((hh => ({
-         from: hh.getStart(xh),
-         to: hh.getEnd(),
-         text: `{ content: ${hh.getText(xh)} }`
-       })))) : hh
-     }
-     const mh = ["api.setTargetedPlayerSettingForEveryone", "api.setEveryoneSettingForPlayer", "api.setOtherEntitySetting"],
- ... (28 more removed lines; see GitHub link above)
+       const xm = [];
+       for (let Qm = 0; Qm < mm.length; Qm += Xm.d) xm.push(mm.slice(Qm, Qm + Xm.d));
+       return xm
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1006-L1022` → after: `L1275-L1280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1275-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1275-L1280) · [Before (L1006-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L1006-L1022)

```diff
- 
-     function Lh(hh, bh, Bh) {
-       if (!Qh(bh, Bh)) return hh;
-       const xh = (0, Oh.m)(hh).file,
-         kh = [];
-       for (const Oh of Zh(xh, bh))
-         for (const bh of Oh.arguments) {
-           if (!th(Oh, bh)) continue;
-           if (!Vh().isObjectLiteralExpression(bh)) {
-             if (Yh(bh, Bh)) return hh;
-             continue
-           }
-           const vh = ih(bh, Bh, xh);
-           if (!vh) return hh;
-           kh.push(...vh)
-         }
- ... (1 more removed lines; see GitHub link above)
+     const Km = new WeakMap;
+     async function ym(mm, xm, Qm) {
+       var am, Xm;
+       const Om = Km.get(mm),
+         nm = await (null === Om || void 0 === Om || null === (am = Om.get(xm)) || void 0 === am ? void 0 : am.answer);
+       (null === nm || void 0 === nm || null === (Xm = nm.get(xm)) || void 0 === Xm ? void 0 : Xm.sold) !== Qm && (null === Om || void 0 === Om || Om.delete(xm))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1026-L1031` → after: `L1284-L1296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1284-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1284-L1296) · [Before (L1026-L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L1026-L1031)

```diff
-       return mh.flatMap((bh => Zh(hh, bh).flatMap((hh => hh.arguments.flatMap((bh => {
-         if (!th(hh, bh)) return [];
-         const Bh = Vh().isObjectLiteralExpression(bh) ? bh.properties.filter(Vh().isPropertyAssignment) : [];
-         return [{
-           value: bh,
-           texts: Bh.filter((hh => {
+       const {
+         userContext: xm
+       } = (0, Om.d)(), [Qm, Xm] = (0, am.useState)(new Map), [ym, em] = (0, am.useState)(new Map), Fm = mm.map((mm => {
+         let {
+           schematicId: xm
+         } = mm;
+         return xm
+       })).join(",");
+       return (0, am.useEffect)((() => {
+         if ("" === Fm) return;
+         const mm = Fm.split(",");
+         let Qm = !1;
+         for (const gm of function(mm, xm) {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1033` → after: `L1298-L1338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1298-L1338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1298-L1338) · [Before (L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L1033)

```diff
-             return ["content", "subtitle"].includes(null !== (bh = (0, Oh.q)(hh)) && void 0 !== bh ? bh : "")
+             const am = Date.now(),
+               Xm = null !== (Qm = Km.get(mm)) && void 0 !== Qm ? Qm : new Map;
+             Km.set(mm, Xm);
+             const Om = async xm => {
+               const Qm = new Map;
+               try {
+                 for (const am of await (0, nm.n)(mm, xm)) Qm.set(am.schematicId, am)
+               } catch (am) {
+                 console.error("Failed to load games' sales counts", am)
+               }
+               for (const mm of xm) Qm.has(mm) || Xm.delete(mm);
+               return Qm
+             }, gm = xm.filter((mm => {
+               var xm, Qm;
+               return am - (null !== (xm = null === (Qm = Xm.get(mm)) || void 0 === Qm ? void 0 : Qm.readAt) && void 0 !== xm ? xm : -1 / 0) >= Ym
+             }));
+ ... (25 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1079-L1133` → after: `L1341-L1344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1341-L1344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1341-L1344) · [Before (L1079-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L1079-L1133)

```diff
-       for (const Vh of Zh(xh, bh)) Vh.arguments.forEach(Rh);
-       const nh = [...kh],
-         oh = nh.every((hh => fh(hh) && function(hh, bh, Bh) {
-           const xh = hh.parent;
-           if (!Vh().isArrayLiteralExpression(xh) || 1 !== xh.elements.length) return !1;
-           let kh = xh;
-           if (Vh().isPropertyAssignment(xh.parent)) {
-             if ("content" !== (0, Oh.q)(xh.parent)) return !1;
-             kh = xh.parent.parent
-           }
-           const vh = kh.parent;
-           return !(!Vh().isCallExpression(vh) || vh.expression.getText(bh) !== Bh) && (kh === xh ? !mh.includes(Bh) : th(vh, kh))
-         }(hh, xh, bh)));
-       return oh ? (0, Oh.e)(hh, nh.map((hh => ({
-         from: hh.parent.getStart(xh),
-         to: hh.parent.getEnd(),
- ... (39 more removed lines; see GitHub link above)
+         am();
+         const Om = setInterval(am, gm);
+         return () => {
+           Qm = !0, clearInterval(Om)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1135-L1170` → after: `L1346-L1350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1346-L1350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1346-L1350) · [Before (L1135-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L1135-L1170)

```diff
-       }
-       const vh = Oh;
-       if (!kh || !vh) return;
-       const Zh = vh.initializer;
-       if (!(Vh().isVariableDeclarationList(vh.parent) && 0 !== (vh.parent.flags & Vh().NodeFlags.Const)) || vh.type || !Zh || !Vh().isArrayLiteralExpression(Zh) || 1 !== Zh.elements.length) return;
-       const Rh = Zh.elements[0];
-       if (!Vh().isIdentifier(Rh)) return;
-       const nh = ah(kh.statements, Rh.text),
-         oh = "other" === nh ? void 0 : nh,
-         Wh = null === oh || void 0 === oh ? void 0 : oh.initializer;
-       if (!oh || 0 === (oh.parent.flags & Vh().NodeFlags.BlockScoped) || oh.end > vh.getStart(bh) || !Wh || !Vh().isArrayLiteralExpression(Wh) || 0 !== Wh.elements.length && !fh(Wh)) return;
-       let Th = !0;
-       const Hh = kh => {
-         Vh().isIdentifier(kh) && !Nh(kh) && (kh.text !== hh.text || kh === vh.name || (hh => {
-           const kh = hh.parent;
-           return Vh().isCallExpression(kh) && kh.arguments[xh] === hh && kh.expression.getText(bh) === Bh
- ... (20 more removed lines; see GitHub link above)
+       }), [xm, Fm]), mm => {
+         var xm, am;
+         return {
+           counts: null !== (xm = Qm.get(mm)) && void 0 !== xm ? xm : null,
+           players: null !== (am = ym.get(mm)) && void 0 !== am ? am : null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1244` → after: `L1355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1355) · [Before (L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L1244)

```diff
-   55483: (hh, bh, Bh) => {
+   10637: (mm, xm, Qm) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1246` → after: `L1357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1357) · [Before (L1246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L1246)

```diff
-       c: () => Mh,
+       d: () => Vm,
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1249-L1250` → after: `L1360-L1361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1360-L1361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1360-L1361) · [Before (L1249-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L1249-L1250)

```diff
-       j: () => bb,
-       n: () => Bb,
+       i: () => bm,
+       m: () => Ym,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1252` → after: `L1363-L1365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1363-L1365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1363-L1365) · [Before (L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L1252)

```diff
-       s: () => Ah
+       q: () => cm,
+       u: () => ym,
+       w: () => gm
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L1254-L17708` → after: `L1367-L1386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1367-L1386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1367-L1386) · [Before (L1254-L17708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L1254-L17708)

```diff
-     var xh = Bh(747),
-       Vh = Bh(55328),
-       kh = Bh.n(Vh),
-       Oh = Bh(55431),
-       vh = Bh(55445),
-       Zh = Bh(55422),
-       Rh = Bh(889);
-     const nh = "inbuiltLevel",
-       oh = new Set(["magnitude", "strength", "power", "potency"]),
-       Wh = /^api\.applyEffect has no setting called "([^"]+)"\. It takes \{[^}]*\binbuiltLevel\?[^}]*\}\.$/;
- 
-     function Th(hh) {
-       const bh = void 0 !== hh && kh().isNumericLiteral(hh) ? Number(hh.text) : 0;
-       return Number.isInteger(bh) && bh >= 1 && bh <= Rh.i
-     }
- 
- ... (16439 more removed lines; see GitHub link above)
+     var am = Qm(1805),
+       Xm = Qm(10401),
+       Om = Qm(10378);
+     async function nm(mm, xm, Qm) {
+       try {
+         const mm = await Qm();
+         return "saved" === mm.outcome ? {
+           product: mm.product,
+           problemKey: null
+         } : "deleted" === mm.outcome || "conflict" === mm.outcome && null === mm.product ? {
+           deleted: xm
+         } : {
+           product: "conflict" === mm.outcome ? mm.product : null,
+           problemKey: (0, Xm.o)(mm, !1).key
+         }
+       } catch (am) {
+ ... (4 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17710-L17719` → after: `L1388-L1422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1388-L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1388-L1422) · [Before (L17710-L17719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17710-L17719)

```diff
-     }, {
-       name: "find_names",
-       title: "Look up block and item names",
-       description: "Finds the exact block, item and mob names that match some words",
-       inputSchema: {
-         type: "object",
-         properties: {
-           words: {
-             type: "string",
-             description: "A few words, e.g. gold sword"
+     }
+     async function gm(mm, xm, Qm) {
+       return await nm("turn on or off", xm, (() => (0, Om.E)(mm, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         enabled: Qm,
+         expectedVersion: xm.version
+       })))
+     }
+     async function Ym(mm, xm) {
+       return await nm("delete", xm, (() => (0, Om.d)(mm, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         expectedVersion: xm.version,
+         submittedAt: xm.submittedAt,
+         reviewedAt: xm.reviewedAt
+ ... (19 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17722-L17737` → after: `L1425-L1447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1425-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1425-L1447) · [Before (L17722-L17737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17722-L17737)

```diff
-         required: ["words"]
-       },
-       annotations: vh,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "list_prefabs",
-       title: "Look at ready-made games",
-       description: "Lists the prefabs (ready-made games and features) of one kind of game, with their settings, and the ready-made functions for it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           category: {
-             type: "string",
-             description: "The kind of game, e.g. pvp; left out, every prefab"
+         confirmText: "general:delete",
+         cancelText: "general:cancel",
+         tone: "destructive"
+       }).getResult()
+     }
+     async function ym(mm, xm, Qm, am) {
+       return await nm(Qm, xm, (() => (0, Om.D)(mm, {
+         schematicId: xm.schematicId,
+         sku: xm.sku,
+         decision: Qm,
+         reason: am,
+         expectedVersion: xm.version,
+         submittedAt: xm.submittedAt
+       })))
+     }
+     async function em(mm) {
+ ... (7 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17740-L17755` → after: `L1450-L1467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1450-L1467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1450-L1467) · [Before (L17740-L17755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17740-L17755)

```diff
-         required: []
-       },
-       annotations: vh,
-       _meta: {
-         isLookup: !0
-       }
-     }, {
-       name: "view_prefab",
-       title: "Look at a ready-made game",
-       description: "Shows one prefab in full: how it plays, every setting with its default, and the functions to replace by name to change it",
-       inputSchema: {
-         type: "object",
-         properties: {
-           name: {
-             type: "string",
-             description: "The prefab's name, e.g. parkour"
+         maxLength: 500,
+         multiline: !0,
+         submitText: "creatorMonetise:reject",
+         secondaryButtonText: "general:cancel",
+         tone: "destructive",
+         disableExitButton: !0
+       }).getResult();
+       return "object" === typeof Xm && "submit" === (null === Xm || void 0 === Xm ? void 0 : Xm.type) ? Xm.value.trim() : null
+     }
+ 
+     function Fm(mm, xm) {
+       var Qm, am;
+       return {
+         title: "creatorMonetise:stopTitle",
+         subtitle: `creatorMonetise:${xm?"stopLineDev":"stopLine"}_${mm.kind}`,
+         textOpts: {
+ ... (2 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17758-L17762` → after: `L1470-L1472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1470-L1472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1470-L1472) · [Before (L17758-L17762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17758-L17762)

```diff
-         required: ["name"]
-       },
-       annotations: vh,
-       _meta: {
-         isLookup: !0
+         confirmText: "creatorMonetise:stop",
+         cancelText: "creatorMonetise:keepSelling",
+         tone: "destructive"
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17764-L17771` → after: `L1474-L1510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1474-L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1474-L1510) · [Before (L17764-L17771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17764-L17771)

```diff
-     }, {
-       name: "view_errors",
-       title: "Look at errors",
-       description: "Shows every error their world showed recently, not only the newest few",
-       inputSchema: {
-         type: "object",
-         properties: {},
-         required: []
+     }
+     async function bm(mm) {
+       return !0 === await am.NotificationProvider.showPromptPopup(Fm(mm, !0)).getResult()
+     }
+ 
+     function Vm(mm) {
+       am.NotificationProvider.showAlertPopup({
+         title: mm
+       })
+     }
+   },
+   10401: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => em,
+       d: () => gm,
+       g: () => Dm,
+ ... (21 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17773-L17777` → after: `L1512-L1515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1512-L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1512-L1515) · [Before (L17773-L17777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17773-L17777)

```diff
-       annotations: vh,
-       _meta: {
-         isLookup: !0
-       }
-     }];
+       Ym = {
+         product: "Gold Coin",
+         membership: "Gold Trophy"
+       };
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17779-L17781` → after: `L1517-L1520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1517-L1520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1517-L1520) · [Before (L17779-L17781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17779-L17781)

```diff
-   function Rh(hh) {
-     return Zh.some((bh => bh.name === hh))
-   }
+     function cm(mm, xm) {
+       var Qm;
+       return null !== (Qm = (0, Om.m)(xm)) && void 0 !== Qm ? Qm : Ym[mm]
+     }
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17783-L17786` → after: `L1522-L1530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1522-L1530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1522-L1530) · [Before (L17783-L17786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17783-L17786)

```diff
-   function nh(hh) {
-     var bh;
-     return !0 === (null === (bh = oh(hh)._meta) || void 0 === bh ? void 0 : bh.isLookup)
-   }
+     function Km(mm) {
+       return {
+         sku: "",
+         name: "",
+         description: "",
+         icon: Ym[mm],
+         price: String(am.y[mm].min)
+       }
+     }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L17788-L17813` → after: `L1532-L1534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR1532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L1532-L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/129.js#L1532-L1534) · [Before (L17788-L17813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/129.js#L17788-L17813)

```diff
-   function oh(hh) {
-     const bh = Zh.find((bh => bh.name === hh));
-     if (!bh) throw new Error(`No AI Helper tool ${hh}`);
-     return bh
-   }
- }, 55562: (hh, bh, Bh) => {
-   Bh.d(bh, {
-     D: () => Zh,
-     b: () => vh,
-     f: () => Th,
-     j: () => lh,
-     l: () => Ch,
-     n: () => fh,
-     o: () => th,
-     r: () => Kh,
-     t: () => Xh,
- ... (10 more removed lines; see GitHub link above)
+     function ym(mm) {
+       var xm;
+       return null !== (xm = mm.draft) && void 0 !== xm ? xm : mm.live
```
