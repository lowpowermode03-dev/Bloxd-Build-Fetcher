# Changed — Bundle Modifications Report (Part 054 / 140)

- **Updated at**: `2026-12-30T21:02 JST`
- **Part**: `54 / 140` (**417** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 053](part-053.md) · [Part 055 →](part-055.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/302.js` (damc28.c01b215b → sc9uua.5741bbec · continued)

- **File**: `bundles/bloxd.io/chunks/js/302.js` (488 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a)

#### 407. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6539` → after: `L6539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6539) · [Before (L6539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6539)

```diff
-           if (!dw.includes(ww.source._codec)) throw new Error(`Codec '${ww.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${dw.map((ww=>`'${ww}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ww.source._codec))
+           if (!Hm.includes(mm.source._codec)) throw new Error(`Codec '${mm.source._codec}' cannot be contained within ${this.format._name}. Supported audio codecs are: ${Hm.map((mm=>`'${mm}'`)).join(", ")}.` + this.format._codecUnsupportedHint(mm.source._codec))
```

#### 408. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6543` → after: `L6543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6543) · [Before (L6543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6543)

```diff
-           if (!dw.includes(ww.source._codec)) throw new Error(`Codec '${ww.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${dw.map((ww=>`'${ww}'`)).join(", ")}.` + this.format._codecUnsupportedHint(ww.source._codec))
+           if (!Hm.includes(mm.source._codec)) throw new Error(`Codec '${mm.source._codec}' cannot be contained within ${this.format._name}. Supported subtitle codecs are: ${Hm.map((mm=>`'${mm}'`)).join(", ")}.` + this.format._codecUnsupportedHint(mm.source._codec))
```

#### 409. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6560` → after: `L6560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6560) · [Before (L6560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6560)

```diff
-           if (dw < sw) throw new Error(sw === ww[xw].max ? `${this.format._name} requires exactly ${sw} ${xw} track${1===sw?"":"s"}.` : `${this.format._name} requires at least ${sw} ${xw} track${1===sw?"":"s"}.`)
+           if (Hm < dm) throw new Error(dm === mm[Um].max ? `${this.format._name} requires exactly ${dm} ${Um} track${1===dm?"":"s"}.` : `${this.format._name} requires at least ${dm} ${Um} track${1===dm?"":"s"}.`)
```

#### 410. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6563` → after: `L6563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6563) · [Before (L6563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6563)

```diff
-         if (this.tracks.length < dw) throw new Error(dw === ww.total.max ? `${this.format._name} requires exactly ${dw} track` + (1 === dw ? "" : "s") + "." : `${this.format._name} requires at least ${dw} track` + (1 === dw ? "" : "s") + ".");
+         if (this.tracks.length < Hm) throw new Error(Hm === mm.total.max ? `${this.format._name} requires exactly ${Hm} track` + (1 === Hm ? "" : "s") + "." : `${this.format._name} requires at least ${Hm} track` + (1 === Hm ? "" : "s") + ".");
```

#### 411. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6565` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6565) · [Before (L6565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6565)

```diff
-         return this._startPromise ? (Sw.d._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
+         return this._startPromise ? (Lm.b._warn("Output has already been started."), this._startPromise) : this._startPromise = (async () => {
```

#### 412. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6590` → after: `L6590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6590) · [Before (L6590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6590)

```diff
-         })() : void("finalized" === this.state && Sw.d._warn("Output has already been finalized."))
+         })() : void("finalized" === this.state && Lm.b._warn("Output has already been finalized."))
```

#### 413. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6595` → after: `L6595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6595) · [Before (L6595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6595)

```diff
-         return this._finalizePromise ? (Sw.d._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
+         return this._finalizePromise ? (Lm.b._warn("Output has already been finalized."), this._finalizePromise) : this._finalizePromise = (async () => {
```

#### 414. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6614` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6614) · [Before (L6614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6614)

```diff
-   43458: (ww, dw, xw) => {
+   43734: (mm, Hm, Um) => {
```

#### 415. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6617` → after: `L6617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6617) · [Before (L6617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6617)

```diff
-       d: () => Kw
+       c: () => xm
```

#### 416. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6619` → after: `L6619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6619) · [Before (L6619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6619)

```diff
-     var sw = xw(43392);
+     var dm = Um(43668);
```

#### 417. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6642` → after: `L6642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6642) · [Before (L6642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6642)

```diff
-         return Math.trunc(sw.w * this.timestamp)
+         return Math.trunc(dm.t * this.timestamp)
```

#### 418. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6645` → after: `L6645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6645) · [Before (L6645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6645)

```diff
-         return Math.trunc(sw.w * this.duration)
+         return Math.trunc(dm.t * this.duration)
```

#### 419. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6696` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6696) · [Before (L6696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6696)

```diff
-   43469: (ww, dw, xw) => {
+   43743: (mm, Hm, Um) => {
```

#### 420. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6701-L6702` → after: `L6702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6702) · [Before (L6701-L6702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6701-L6702)

```diff
-       l: () => rw,
-       o: () => Nw
+       m: () => Mm
```

#### 421. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6704-L6705` → after: `L6704-L6705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6704-L6705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6704-L6705) · [Before (L6704-L6705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6704-L6705)

```diff
-     var sw = xw(43392),
-       Kw = xw(43432),
+     var dm = Um(43668),
+       xm = Um(43704),
```

#### 422. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6761` → after: `L6761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6761) · [Before (L6761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6761)

```diff
-     (0, sw.Ac)();
+     (0, dm.oc)();
```

#### 423. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6767` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6767) · [Before (L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6767)

```diff
-       "video" === ww.type ? (dw - Ow >= 1e3 && (Kw.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Ow = dw), "undefined" !== typeof V … [truncated]
+       "video" === mm.type ? (Hm - Bm >= 1e3 && (xm.b._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), Bm = Hm), "undefined" !== typeof V … [truncated]
```

#### 424. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6790` → after: `L6790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6790) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6790) · [Before (L6790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6790)

```diff
-         return Math.trunc(sw.w * this.timestamp)
+         return Math.trunc(dm.t * this.timestamp)
```

#### 425. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6793` → after: `L6793`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6793) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6793) · [Before (L6793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6793)

```diff
-         return Math.trunc(sw.w * this.duration)
+         return Math.trunc(dm.t * this.duration)
```

#### 426. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6816` → after: `L6816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6816) · [Before (L6816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6816)

```diff
-           if (void 0 !== dw.visibleRect && (0, sw.wd)(dw.visibleRect, "init.visibleRect"), void 0 !== dw.displayWidth && (!Number.isInteger(dw.displayWidth) || dw.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
+           if (void 0 !== Hm.visibleRect && (0, dm.jd)(Hm.visibleRect, "init.visibleRect"), void 0 !== Hm.displayWidth && (!Number.isInteger(Hm.displayWidth) || Hm.displayWidth <= 0)) throw new TypeError("init.displayWidth, when provided, must be a positive integer.");
```

#### 427. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6837` → after: `L6837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6837) · [Before (L6837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6837)

```diff
-           }, void 0 !== dw.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? dw.displayWidth : dw.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? dw.displayHeight : dw.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squa … [truncated]
+           }, void 0 !== Hm.displayWidth ? (this.squarePixelWidth = this.rotation % 180 === 0 ? Hm.displayWidth : Hm.displayHeight, this.squarePixelHeight = this.rotation % 180 === 0 ? Hm.displayHeight : Hm.displayWidth) : (this.squarePixelWidth = this.visibleRect.width, this.squa … [truncated]
```

#### 428. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6843` → after: `L6843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6843) · [Before (L6843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6843)

```diff
-           void 0 !== dw?.visibleRect && (0, sw.wd)(dw.visibleRect, "init.visibleRect"), this._data = ww, this._layout = null, this.format = ww.format, this.visibleRect = {
+           void 0 !== Hm?.visibleRect && (0, dm.jd)(Hm.visibleRect, "init.visibleRect"), this._data = mm, this._layout = null, this.format = mm.format, this.visibleRect = {
```

#### 429. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6855-L6857` → after: `L6855-L6857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6855-L6857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6855-L6857) · [Before (L6855-L6857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6855-L6857)

```diff
-           if (void 0 !== dw.visibleRect && (0, sw.wd)(dw.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new mw(new VideoFrame(ww, {
-             timestamp: Math.trunc(dw.timestamp * sw.w),
-             duration: Math.trunc((dw.duration ?? 0) * sw.w) || void 0,
+           if (void 0 !== Hm.visibleRect && (0, dm.jd)(Hm.visibleRect, "init.visibleRect"), "undefined" !== typeof VideoFrame) return new am(new VideoFrame(mm, {
+             timestamp: Math.trunc(Hm.timestamp * dm.t),
+             duration: Math.trunc((Hm.duration ?? 0) * dm.t) || void 0,
```

#### 430. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6876` → after: `L6876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6876) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6876) · [Before (L6876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6876)

```diff
-               alpha: (0, sw.Rb)(),
+               alpha: (0, dm.Eb)(),
```

#### 431. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6910` → after: `L6910`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6910) · [Before (L6910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6910)

```diff
-         this.encodeOptions = dw?.encodeOptions ?? {}, this.pixelAspectRatio = (0, sw.jd)({
+         this.encodeOptions = Hm?.encodeOptions ?? {}, this.pixelAspectRatio = (0, dm.Wc)({
```

#### 432. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6920` → after: `L6920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6920) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6920) · [Before (L6920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6920)

```diff
-         return (0, sw.S)(null !== this._data), this._data instanceof Cw ? new mw(this._data, {
+         return (0, dm.H)(null !== this._data), this._data instanceof Fm ? new am(this._data, {
```

#### 433. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6932` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6932) · [Before (L6932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6932)

```diff
-         }) : this._data instanceof Uint8Array ? ((0, sw.S)(this._layout), new mw(this._data, {
+         }) : this._data instanceof Uint8Array ? ((0, dm.H)(this._layout), new am(this._data, {
```

#### 434. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6974` → after: `L6974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6974) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6974) · [Before (L6974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6974)

```diff
-         if (!(0, sw.Gb)(ww)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!(0, dm.Bb)(mm)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 435. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6977` → after: `L6977`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6977) · [Before (L6977)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6977)

```diff
-         if ((0, sw.S)(null !== this._data), Vw(this._data)) return this._data.copyTo(ww, dw);
+         if ((0, dm.H)(null !== this._data), sm(this._data)) return this._data.copyTo(mm, Hm);
```

#### 436. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L6998` → after: `L6998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR6998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L6998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L6998) · [Before (L6998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L6998)

```diff
-               if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(sw.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${sw.format}' instead.`);
+               if (!["RGBA", "RGBX", "BGRA", "BGRX"].includes(dm.format)) throw new Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${dm.format}' instead.`);
```

#### 437. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7008-L7010` → after: `L7008-L7010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7008) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7008-L7010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7008-L7010) · [Before (L7008-L7010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7008-L7010)

```diff
-         (0, sw.S)(this.format);
-         const Kw = (0, sw.rd)(ww);
-         if (Kw.byteLength < xw.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${xw.allocationSize}, Available: ${Kw.byteLength}`);
+         (0, dm.H)(this.format);
+         const xm = (0, dm.fd)(mm);
+         if (xm.byteLength < Um.allocationSize) throw new TypeError(`Destination buffer too small. Required: ${Um.allocationSize}, Available: ${xm.byteLength}`);
```

#### 438. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7015` → after: `L7015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7015) · [Before (L7015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7015)

```diff
-           if ((0, sw.gc)(ww) && (ww = await ww), !Array.isArray(ww) || ww.some((ww => !(ww.data instanceof Uint8Array) || !Number.isInteger(ww.stride) || ww.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
+           if ((0, dm.Qb)(mm) && (mm = await mm), !Array.isArray(mm) || mm.some((mm => !(mm.data instanceof Uint8Array) || !Number.isInteger(mm.stride) || mm.stride < 0))) throw new TypeError('getDataPlanes() must return an array of objects with a Uint8Array "data" property and a  … [truncated]
```

#### 439. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7017` → after: `L7017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7017) · [Before (L7017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7017)

```diff
-         } else if (this._data instanceof Uint8Array)(0, sw.S)(this._layout), (0, sw.S)(this._layout.length === Ow.length), Ww = this._layout.map(((ww, dw) => {
+         } else if (this._data instanceof Uint8Array)(0, dm.H)(this._layout), (0, dm.H)(this._layout.length === Bm.length), Pm = this._layout.map(((mm, Hm) => {
```

#### 440. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7026` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7026) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7026) · [Before (L7026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7026)

```diff
-           (0, sw.S)(ww);
+           (0, dm.H)(mm);
```

#### 441. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7029` → after: `L7029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7029) · [Before (L7029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7029)

```diff
-             data: (0, sw.rd)(dw.data),
+             data: (0, dm.fd)(Hm.data),
```

#### 442. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7072` → after: `L7072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7072) · [Before (L7072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7072)

```diff
-         if ((0, sw.S)(null !== this._data), this._data instanceof Cw) {
+         if ((0, dm.H)(null !== this._data), this._data instanceof Fm) {
```

#### 443. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7075` → after: `L7075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7075) · [Before (L7075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7075)

```diff
-           if ((0, sw.gc)(ww)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
+           if ((0, dm.Qb)(mm)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
```

#### 444. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7100` → after: `L7100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7100) · [Before (L7100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7100)

```diff
-         }) : this._data instanceof Uint8Array ? ((0, sw.S)(this._layout), new VideoFrame(this._data, {
+         }) : this._data instanceof Uint8Array ? ((0, dm.H)(this._layout), new VideoFrame(this._data, {
```

#### 445. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7223` → after: `L7223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7223) · [Before (L7223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7223)

```diff
-         if ((0, sw.S)(null !== this._data), this._data instanceof Cw || this._data instanceof Uint8Array) {
+         if ((0, dm.H)(null !== this._data), this._data instanceof Fm || this._data instanceof Uint8Array) {
```

#### 446. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7242` → after: `L7242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7242) · [Before (L7242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7242)

```diff
-         } = (0, sw.nb)(this.rotation, this.flip, ww.rotate ?? 0, ww.flip ?? !1), [Kw, ow] = dw % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
+         } = (0, dm.db)(this.rotation, this.flip, mm.rotate ?? 0, mm.flip ?? !1), [xm, Am] = Hm % 180 === 0 ? [this.squarePixelWidth, this.squarePixelHeight] : [this.squarePixelHeight, this.squarePixelWidth];
```

#### 447. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7249` → after: `L7249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7249) · [Before (L7249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7249)

```diff
-         void 0 !== ww.width && void 0 === ww.height ? (Cw = ww.width, Hw = Cw / Sw) : void 0 === ww.width && void 0 !== ww.height ? (Hw = ww.height, Cw = Hw * Sw) : void 0 !== ww.width && void 0 !== ww.height ? (Cw = ww.width, Hw = ww.height) : (Cw = Ow, Hw = Ww), Cw = (0, sw.Uc) … [truncated]
+         void 0 !== mm.width && void 0 === mm.height ? (Fm = mm.width, hm = Fm / Lm) : void 0 === mm.width && void 0 !== mm.height ? (hm = mm.height, Fm = hm * Lm) : void 0 !== mm.width && void 0 !== mm.height ? (Fm = mm.width, hm = mm.height) : (Fm = Bm, hm = Pm), Fm = (0, dm.Gc) … [truncated]
```

#### 448. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7266` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7266) · [Before (L7266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7266)

```diff
-           if ((0, sw.gc)(ww) && (ww = await ww), null !== ww) return ww
+           if ((0, dm.Qb)(mm) && (mm = await mm), null !== mm) return mm
```

#### 449. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7331` → after: `L7331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7331) · [Before (L7331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7331)

```diff
-       return Yw.length >= 3 && Yw.splice((0, sw.L)(Yw, (ww => ww.age)), 1), Yw.push({
+       return Rm.length >= 3 && Rm.splice((0, dm.D)(Rm, (mm => mm.age)), 1), Rm.push({
```

#### 450. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7345-L7350` → after: `L7345-L7350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7345-L7350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7345-L7350) · [Before (L7345-L7350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7345-L7350)

```diff
-           const dw = Object.keys(sw.h);
-           if (null != ww.primaries && !dw.includes(ww.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${dw.join(", ")}.`);
-           const xw = Object.keys(sw.A);
-           if (null != ww.transfer && !xw.includes(ww.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${xw.join(", ")}.`);
-           const Kw = Object.keys(sw.s);
-           if (null != ww.matrix && !Kw.includes(ww.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${Kw.join(", ")}.`);
+           const Hm = Object.keys(dm.f);
+           if (null != mm.primaries && !Hm.includes(mm.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Hm.join(", ")}.`);
+           const Um = Object.keys(dm.x);
+           if (null != mm.transfer && !Um.includes(mm.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Um.join(", ")}.`);
+           const xm = Object.keys(dm.o);
+           if (null != mm.matrix && !xm.includes(mm.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${xm.join(", ")}.`);
```

#### 451. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7370` → after: `L7370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7370) · [Before (L7370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7370)

```diff
-         return (0, sw.S)(vw >= 0), (0, sw.S)(Ow >= 0), {
+         return (0, dm.H)(Dm >= 0), (0, dm.H)(Bm >= 0), {
```

#### 452. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7492` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7492) · [Before (L7492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7492)

```diff
-             (0, sw.O)(ww), (0, sw.S)(!1)
+             (0, dm.G)(mm), (0, dm.H)(!1)
```

#### 453. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7540` → after: `L7540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7540) · [Before (L7540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7540)

```diff
-         if (void 0 !== xw && xw.length !== Kw) throw new TypeError(`Layout must have ${Kw} planes.`);
+         if (void 0 !== Um && Um.length !== xm) throw new TypeError(`Layout must have ${xm} planes.`);
```

#### 454. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7559` → after: `L7559`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7559) · [Before (L7559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7559)

```diff
-             if (ww.stride < Hw.sourceWidthBytes) throw new TypeError(`Stride for plane ${Ww} is too small.`);
+             if (mm.stride < hm.sourceWidthBytes) throw new TypeError(`Stride for plane ${Pm} is too small.`);
```

#### 455. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7584` → after: `L7584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7584) · [Before (L7584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7584)

```diff
-         return Math.trunc(sw.w * this.timestamp)
+         return Math.trunc(dm.t * this.timestamp)
```

#### 456. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7587` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7587) · [Before (L7587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7587)

```diff
-         return Math.trunc(sw.w * this.duration)
+         return Math.trunc(dm.t * this.duration)
```

#### 457. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7639` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7639) · [Before (L7639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7639)

```diff
-         return (ow ? sw : sw * this.numberOfChannels) * Kw
+         return (Am ? dm : dm * this.numberOfChannels) * xm
```

#### 458. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7642` → after: `L7642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7642) · [Before (L7642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7642)

```diff
-         if (!(0, sw.Gb)(ww)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
+         if (!(0, dm.Bb)(mm)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
```

#### 459. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7663` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7663) · [Before (L7663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7663)

```diff
-         const bw = void 0 !== Kw ? Kw : Sw - Hw;
+         const bm = void 0 !== xm ? xm : Lm - hm;
```

#### 460. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7669) · [Before (L7669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7669)

```diff
-         const Yw = (Dw ? bw : bw * Cw) * mw;
+         const Rm = (km ? bm : bm * Fm) * am;
```

#### 461. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7671` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7671) · [Before (L7671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7671)

```diff
-         const tw = (0, sw.qd)(ww),
+         const lm = (0, dm.dd)(mm),
```

#### 462. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7674` → after: `L7674`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7674) · [Before (L7674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7674)

```diff
-           if ((0, sw.jc)() && Cw > 2 && Ww !== Ow) return void lw(this._data, tw, Ow, Ww, Cw, vw, Hw, bw);
+           if ((0, dm.Vb)() && Fm > 2 && Pm !== Bm) return void Sm(this._data, lm, Bm, Pm, Fm, Dm, hm, bm);
```

#### 463. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7696` → after: `L7696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7696) · [Before (L7696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7696)

```diff
-             if (dw.byteLength !== xw) throw new TypeError(`Data plane ${ww} has invalid size. Expected exactly ${xw} bytes, got ${dw.byteLength} bytes.`);
+             if (Hm.byteLength !== Um) throw new TypeError(`Data plane ${mm} has invalid size. Expected exactly ${Um} bytes, got ${Hm.byteLength} bytes.`);
```

#### 464. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7710` → after: `L7710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7710) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7710) · [Before (L7710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7710)

```diff
-         else if ((0, sw.S)("f32-planar" === Ow), Dw) Nw = new Uint8Array(this._data.allocationSize({
+         else if ((0, dm.H)("f32-planar" === Bm), km) Mm = new Uint8Array(this._data.allocationSize({
```

#### 465. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7727` → after: `L7727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7727) · [Before (L7727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7727)

```diff
-         const Pw = (0, sw.qd)(Nw);
+         const Km = (0, dm.dd)(Mm);
```

#### 466. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7731` → after: `L7731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7731) · [Before (L7731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7731)

```diff
-             ww = Iw ? (vw * Sw + (sw + Hw)) * Vw : ((sw + Hw) * Cw + vw) * Vw;
+             mm = pm ? (Dm * Lm + (dm + hm)) * sm : ((dm + hm) * Fm + Dm) * sm;
```

#### 467. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7736` → after: `L7736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7736) · [Before (L7736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7736)

```diff
-               dw = Iw ? (ww * Sw + (sw + Hw)) * Vw : ((sw + Hw) * Cw + ww) * Vw;
+               Hm = pm ? (mm * Lm + (dm + hm)) * sm : ((dm + hm) * Fm + mm) * sm;
```

#### 468. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7963` → after: `L7963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7963) · [Before (L7963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7963)

```diff
-             return (ww, dw, xw) => ww.setUint8(dw, (0, sw.eb)(Math.round(128 * xw) + 128, 0, 255));
+             return (mm, Hm, Um) => mm.setUint8(Hm, (0, dm.U)(Math.round(128 * Um) + 128, 0, 255));
```

#### 469. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7966` → after: `L7966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7966) · [Before (L7966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7966)

```diff
-             return (ww, dw, xw) => ww.setInt16(dw, (0, sw.eb)(Math.round(32768 * xw), -32768, 32767), !0);
+             return (mm, Hm, Um) => mm.setInt16(Hm, (0, dm.U)(Math.round(32768 * Um), -32768, 32767), !0);
```

#### 470. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7969` → after: `L7969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7969) · [Before (L7969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7969)

```diff
-             return (ww, dw, xw) => ww.setInt32(dw, (0, sw.eb)(Math.round(2147483648 * xw), -2147483648, 2147483647), !0);
+             return (mm, Hm, Um) => mm.setInt32(Hm, (0, dm.U)(Math.round(2147483648 * Um), -2147483648, 2147483647), !0);
```

#### 471. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L7999` → after: `L7999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR7999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L7999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L7999) · [Before (L7999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L7999)

```diff
-               ow = (0, sw.qd)(Kw);
+               Am = (0, dm.dd)(xm);
```

#### 472. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8011` → after: `L8011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8011) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8011) · [Before (L8011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8011)

```diff
-               mw = (0, sw.qd)(Kw);
+               am = (0, dm.dd)(xm);
```

#### 473. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8024` → after: `L8024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8024) · [Before (L8024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8024)

```diff
-             vw = (0, sw.qd)(Kw);
+             Dm = (0, dm.dd)(xm);
```

#### 474. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8038` → after: `L8038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8038) · [Before (L8038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8038)

```diff
-             vw = (0, sw.qd)(Kw);
+             Dm = (0, dm.dd)(xm);
```

#### 475. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8071` → after: `L8071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8071) · [Before (L8071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8071)

```diff
-   43436: (ww, dw, xw) => {
+   43711: (mm, Hm, Um) => {
```

#### 476. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8134` → after: `L8134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8134) · [Before (L8134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8134)

```diff
-   43449: (ww, dw, xw) => {
+   43725: (mm, Hm, Um) => {
```

#### 477. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8139-L8140` → after: `L8139-L8140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8139-L8140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8139-L8140) · [Before (L8139-L8140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8139-L8140)

```diff
-       f: () => bw,
-       g: () => vw
+       e: () => bm,
+       f: () => Dm
```

#### 478. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8142-L8143` → after: `L8142-L8143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8142-L8143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8142-L8143) · [Before (L8142-L8143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8142-L8143)

```diff
-     var Kw = xw(43454),
-       ow = xw(43392);
+     var xm = Um(43729),
+       Am = Um(43668);
```

#### 479. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8145` → after: `L8145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8145) · [Before (L8145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8145)

```diff
-     class vw extends ow.n {
+     class Dm extends Am.l {
```

#### 480. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8242` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8242) · [Before (L8242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8242)

```diff
-   43434: (ww, dw, xw) => {
+   43707: (mm, Hm, Um) => {
```

#### 481. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8244` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8244) · [Before (L8244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8244)

```diff
-       e: () => sw
+       b: () => dm
```

#### 482. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8248` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8248) · [Before (L8248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8248)

```diff
-   43441: (ww, dw, xw) => {
+   43720: (mm, Hm, Um) => {
```

#### 483. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8250` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8250) · [Before (L8250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8250)

```diff
-       c: () => Kw
+       b: () => xm
```

#### 484. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8252` → after: `L8252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8252) · [Before (L8252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8252)

```diff
-     var sw = xw(43392);
+     var dm = Um(43668);
```

#### 485. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8259` → after: `L8259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8259) · [Before (L8259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8259)

```diff
-         (0, sw.S)(!this.started), this.target._start(), this.started = !0
+         (0, dm.H)(!this.started), this.target._start(), this.started = !0
```

#### 486. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8262` → after: `L8262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8262) · [Before (L8262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8262)

```diff
-         (0, sw.S)(this.started && !this.finalized), this.maybeTrackWrites(ww), this.target._write(ww, this.pos), this.pos += ww.byteLength
+         (0, dm.H)(this.started && !this.finalized), this.maybeTrackWrites(mm), this.target._write(mm, this.pos), this.pos += mm.byteLength
```

#### 487. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8271` → after: `L8271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8271) · [Before (L8271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8271)

```diff
-         return (0, sw.S)(this.started && !this.finalized), this.target._flush()
+         return (0, dm.H)(this.started && !this.finalized), this.target._flush()
```

#### 488. `bundles/bloxd.io/chunks/js/302.js` (Changed code · before: `L8274` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5aR8274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-e116d97003168c22082306a53048759cc1cd2422e59326251660a1da2f9c0f5a) · [After (L8274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/302.js#L8274) · [Before (L8274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/302.js#L8274)

```diff
-         (0, sw.S)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
+         (0, dm.H)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/303.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/303.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a)

#### 1. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/303.js#L4)

```diff
-   44366: (ww, dw, xw) => {
+   44658: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/303.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/303.js#L8)

```diff
-     var sw = xw(42081),
+     var dm = Um(42325),
```

#### 3. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/303.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/303.js#L12)

```diff
-       return Kw()('/*! For license information please see replayMoments.worker.cc94f0fb.worker.js.LICENSE.txt */\n(()=>{var ww={13:(ww,dw,xw)=>{var sw=xw(22),Kw=xw(44);ww.exports={Protocol:sw.Service,assemble:sw.assembleProtocol},Kw.copyOwnProperties(sw,ww.exports)},22:(ww,dw,xw) … [truncated]
+       return xm()('/*! For license information please see replayMoments.worker.74e1ce41.worker.js.LICENSE.txt */\n(()=>{var mm={9:(mm,Hm,Um)=>{var dm=Um(18),xm=Um(35);mm.exports={Protocol:dm.Service,assemble:dm.assembleProtocol},xm.copyOwnProperties(dm,mm.exports)},18:(mm,Hm,Um)= … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/303.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284aR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ccca1be76c5fbf721f5c351f39cf63c643686f8476441f5d65a3f6687dab284a) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/303.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/303.js#L15)

```diff
-   42081: ww => {
+   42325: mm => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/304.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/304.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc)

#### 1. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/304.js#L4)

```diff
-   42086: (ww, dw, xw) => {
+   42327: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/304.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedcR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ebe4583ac03a40be38982c3673e44b871b0a7725e523dbe4384a3dac1b46bedc) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/304.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/304.js#L12)

```diff
-     var sw = xw(2606);
+     var dm = Um(2483);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/305.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/305.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e)

#### 1. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L4)

```diff
-   42094: (ww, dw, xw) => {
+   42335: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L8)

```diff
-       g: () => ow
+       h: () => Am
```

#### 3. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L17)

```diff
-   42354: (ww, dw, xw) => {
+   42589: (mm, Hm, Um) => {
```

#### 4. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L21-L23` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L21) · [Before (L21-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L21-L23)

```diff
-       g: () => Fw,
-       i: () => Gw,
-       j: () => rw,
+       h: () => Om,
```

#### 5. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L25` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L23-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L23-L25) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L25)

```diff
-       o: () => Rw
+       n: () => em,
+       r: () => Vm,
+       t: () => ym
```

#### 6. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L27-L40` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L27-L40) · [Before (L27-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L27-L40)

```diff
-     var sw = xw(952),
-       Kw = xw(106),
-       ow = xw(879),
-       vw = xw(1019),
-       Ow = xw(6495),
-       Ww = xw(7471),
-       Sw = xw(1254),
-       Cw = xw(1708),
-       Hw = xw(7475),
-       bw = xw(3325),
-       mw = xw(7486),
-       Dw = xw(42360),
-       Yw = xw(42362),
-       tw = xw(42365);
+     var dm = Um(911),
+       xm = Um(92),
+       Am = Um(843),
+       Dm = Um(945),
+       Bm = Um(6519),
+       Pm = Um(7477),
+       Lm = Um(1191),
+       Fm = Um(1616),
+       hm = Um(7479),
+       bm = Um(3289),
+       am = Um(7494),
+       km = Um(42595),
+       Rm = Um(42602),
+       lm = Um(42611);
```

#### 7. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L61)

```diff
-       if ("ios" === xw) switch ((0, vw.e)(ww)) {
+       if ("ios" === Um) switch ((0, Dm.c)(mm)) {
```

#### 8. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L81)

```diff
-         basis: `memory-${sw}`,
+         basis: `memory-${dm}`,
```

#### 9. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L88) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L88)

```diff
-         footprintBytes: Tw(Dw.o, dw),
+         footprintBytes: jm(km.f, Hm),
```

#### 10. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L96) · [Before (L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L96)

```diff
-       return Vw + (0, Yw.g)(null !== (dw = ww.jsFloor) && void 0 !== dw ? dw : null) - Yw.d
+       return sm + (0, Rm.g)(null !== (Hm = mm.jsFloor) && void 0 !== Hm ? Hm : null) - Rm.d
```

#### 11. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L128)

```diff
-       xw && (Yw = iw(Yw, bw), tw += "+killed", Mw = !0), null !== dw && Tw(dw, bw) < Yw && (Yw = Tw(dw, bw), tw += "+learned", Mw = !0), tw += (0, mw.B)(null !== (Kw = ww.x32) && void 0 !== Kw ? Kw : null) + (0, Hw.h)(null !== (ow = ww.lowRam) && void 0 !== ow ? ow : null) + (0,  … [truncated]
+       Um && (Rm = Cm(Rm, bm), lm += "+killed", Im = !0), null !== Hm && jm(Hm, bm) < Rm && (Rm = jm(Hm, bm), lm += "+learned", Im = !0), lm += (0, am.y)(null !== (xm = mm.x32) && void 0 !== xm ? xm : null) + (0, hm.i)(null !== (Am = mm.lowRam) && void 0 !== Am ? Am : null) + (0,  … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L132) · [Before (L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L132)

```diff
-           return Math.min(Dw.c, Math.max(Dw.k, xw))
+           return Math.min(km.c, Math.max(km.e, Um))
```

#### 13. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L134-L135` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L134-L135) · [Before (L134-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L134-L135)

```diff
-         Nw = Mw && nw < Dw.c ? Math.min(nw, Dw.g) : nw,
-         yw = (0, Dw.t)(Nw);
+         Mm = Im && Nm < km.c ? Math.min(Nm, km.d) : Nm,
+         Qm = (0, km.k)(Mm);
```

#### 14. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L140-L141` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L140-L141) · [Before (L140-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L140-L141)

```diff
-         maxHorizDistance: null !== (Ww = null === yw || void 0 === yw ? void 0 : yw.horizontal) && void 0 !== Ww ? Ww : sw.f.maxChunkHorizAddDistance,
-         maxVertDistance: null !== (Sw = null === yw || void 0 === yw ? void 0 : yw.vertical) && void 0 !== Sw ? Sw : sw.f.maxChunkVertAddDistance,
+         maxHorizDistance: null !== (Pm = null === Qm || void 0 === Qm ? void 0 : Qm.horizontal) && void 0 !== Pm ? Pm : dm.h.maxChunkHorizAddDistance,
+         maxVertDistance: null !== (Lm = null === Qm || void 0 === Qm ? void 0 : Qm.vertical) && void 0 !== Lm ? Lm : dm.h.maxChunkVertAddDistance,
```

#### 15. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L154-L155` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L154-L155) · [Before (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L154-L155)

```diff
-         ...(0, vw.h)(),
-         oldIosLowMem: (0, bw.h)()
+         ...(0, Dm.d)(),
+         oldIosLowMem: (0, bm.e)()
```

#### 16. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L158-L165` → after: `L158-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L158-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L158-L165) · [Before (L158-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L158-L165)

```diff
-         x32: null !== (ww = (0, mw.y)()) && void 0 !== ww ? ww : void 0,
-         lowRam: null !== (dw = (0, Hw.g)()) && void 0 !== dw ? dw : void 0,
-         jsFloor: null !== (xw = (0, Ow.b)()) && void 0 !== xw ? xw : void 0
-       }
-     }
- 
-     function uw() {
-       return aw(qw(), (0, Ww.f)(), (0, Sw.eb)("wasm").length > 0, Rw())
+         x32: null !== (mm = (0, am.x)()) && void 0 !== mm ? mm : void 0,
+         lowRam: null !== (Hm = (0, hm.g)()) && void 0 !== Hm ? Hm : void 0,
+         jsFloor: null !== (Um = (0, Bm.b)()) && void 0 !== Um ? Um : void 0
+       }
+     }
+ 
+     function Tm() {
+       return nm(um(), (0, Pm.g)(), (0, Lm._)("wasm").length > 0, ym())
```

#### 17. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L181)

```diff
-         ww = JSON.parse(null !== (dw = (0, Cw.q)((0, Cw.A)(), lw)) && void 0 !== dw ? dw : "null")
+         mm = JSON.parse(null !== (Hm = (0, Fm.o)((0, Fm.A)(), Sm)) && void 0 !== Hm ? Hm : "null")
```

#### 18. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L191) · [Before (L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L191)

```diff
-         halvedAt: "number" === typeof xw && Number.isFinite(xw) ? xw : null,
+         halvedAt: "number" === typeof Um && Number.isFinite(Um) ? Um : null,
```

#### 19. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L208) · [Before (L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L208)

```diff
-       return (0, Cw.q)(dw, lw) === xw
+       return (0, Fm.o)(Hm, Sm) === Um
```

#### 20. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L230` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L230) · [Before (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L230)

```diff
-       return (null !== (ww = jw) && void 0 !== ww ? ww : uw()).basis
+       return (null !== (mm = zm) && void 0 !== mm ? mm : Tm()).basis
```

#### 21. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L237) · [Before (L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L237)

```diff
-   42362: (ww, dw, xw) => {
+   42602: (mm, Hm, Um) => {
```

#### 22. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L242)

```diff
-       k: () => Sw
+       i: () => Lm
```

#### 23. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L244) · [Before (L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L244)

```diff
-     var sw = xw(42094);
+     var dm = Um(42335);
```

#### 24. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L253-L257` → after: `L253-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L253-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L253-L257) · [Before (L253-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L253-L257)

```diff
-       return null !== (ww = null === (dw = performance.memory) || void 0 === dw ? void 0 : dw.YV) && void 0 !== ww ? ww : null
-     }
- 
-     function Cw(ww) {
-       return "floor" === ww ? Ow : vw
+       return null !== (mm = null === (Hm = performance.memory) || void 0 === Hm ? void 0 : Hm.hN) && void 0 !== mm ? mm : null
+     }
+ 
+     function Fm(mm) {
+       return "floor" === mm ? Bm : Dm
```

#### 25. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L267) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L267)

```diff
-           vw = Math.max(null !== (dw = this.reads.jsHeapBytes()) && void 0 !== dw ? dw : 0, this.reads.jsHeapFloorBytes),
+           Dm = Math.max(null !== (Hm = this.reads.jsHeapBytes()) && void 0 !== Hm ? Hm : 0, this.reads.jsHeapFloorBytes),
```

#### 26. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L293) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L293)

```diff
-         return null === ww ? null : `estimate ${(0,sw.g)(ww.totalBytes)} MiB of budget ${null===dw?"none":(0,sw.g)(dw)}: wasm ${(0,sw.g)(ww.wasmBytes)} js ${(0,sw.g)(ww.jsHeapBytes)} gpu ${(0,sw.g)(ww.gpuBytes)} chunks ${ww.storedChunks}`
+         return null === mm ? null : `estimate ${(0,dm.h)(mm.totalBytes)} MiB of budget ${null===Hm?"none":(0,dm.h)(Hm)}: wasm ${(0,dm.h)(mm.wasmBytes)} js ${(0,dm.h)(mm.jsHeapBytes)} gpu ${(0,dm.h)(mm.gpuBytes)} chunks ${mm.storedChunks}`
```

#### 27. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L302-L304` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L302-L304) · [Before (L302-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L302-L304)

```diff
-             footprintMiB: Number((0, sw.g)(ww.totalBytes)),
-             footprintJsMiB: Number((0, sw.g)(ww.jsHeapBytes)),
-             gpuMiB: Number((0, sw.g)(ww.gpuBytes)),
+             footprintMiB: Number((0, dm.h)(mm.totalBytes)),
+             footprintJsMiB: Number((0, dm.h)(mm.jsHeapBytes)),
+             gpuMiB: Number((0, dm.h)(mm.gpuBytes)),
```

#### 28. `bundles/bloxd.io/chunks/js/305.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8eR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-f0c92a1ed43226d93a2f2962a4f8f260848e4a18dd5e07203e4c77bf53c81f8e) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/305.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/305.js#L307)

```diff
-           footprintBudgetMiB: null === dw ? -1 : Number((0, sw.g)(dw))
+           footprintBudgetMiB: null === Hm ? -1 : Number((0, dm.h)(Hm))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/306.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/306.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2)

#### 1. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/306.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/306.js#L4)

```diff
-   42094: (ww, dw, xw) => {
+   42335: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/306.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/306.js#L8)

```diff
-       g: () => ow
+       h: () => Am
```

#### 3. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/306.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/306.js#L17)

```diff
-   42417: (ww, dw, xw) => {
+   42680: (mm, Hm, Um) => {
```

#### 4. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L19-L24` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/306.js#L19-L24) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/306.js#L19-L24)

```diff
-       e: () => sw,
-       f: () => Cw,
-       i: () => vw,
-       m: () => Kw,
-       q: () => Ow,
-       r: () => Sw
+       b: () => dm,
+       d: () => Fm,
+       g: () => Dm,
+       j: () => xm,
+       l: () => Bm,
+       m: () => Lm
```

#### 5. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/306.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/306.js#L39)

```diff
-       return ww instanceof WebAssembly.RuntimeError || ww instanceof sw || Kw(ww) && ow.test(null !== (dw = ww.stack) && void 0 !== dw ? dw : "")
+       return mm instanceof WebAssembly.RuntimeError || mm instanceof dm || xm(mm) && Am.test(null !== (Hm = mm.stack) && void 0 !== Hm ? Hm : "")
```

#### 6. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/306.js#L48) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/306.js#L48)

```diff
-       if (dw % Kw !== 0 || dw + xw > ww.byteLength) throw new sw(`${ow}: ${xw} bytes at ${dw}, ${Kw}-aligned, outside ${ww.byteLength} bytes of memory`)
+       if (Hm % xm !== 0 || Hm + Um > mm.byteLength) throw new dm(`${Am}: ${Um} bytes at ${Hm}, ${xm}-aligned, outside ${mm.byteLength} bytes of memory`)
```

#### 7. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/306.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/306.js#L59)

```diff
-   42468: (ww, dw, xw) => {
+   42722: (mm, Hm, Um) => {
```

#### 8. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L61-L68` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L61-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/306.js#L61-L68) · [Before (L61-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/306.js#L61-L68)

```diff
-       B: () => Dw,
-       c: () => sw,
-       f: () => Mw,
-       i: () => Yw,
-       m: () => tw,
-       o: () => bw,
-       s: () => mw,
-       w: () => Cw,
+       b: () => dm,
+       d: () => Im,
+       h: () => Rm,
+       l: () => lm,
+       n: () => bm,
+       q: () => am,
+       t: () => Fm,
+       u: () => hm,
```

#### 9. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/306.js#L73) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/306.js#L73)

```diff
-         super(`the join's code did not load: ${ww instanceof Error?ww.message:String(ww)}`, {
+         super(`the join's code did not load: ${mm instanceof Error?mm.message:String(mm)}`, {
```

#### 10. `bundles/bloxd.io/chunks/js/306.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-71736d497ce32d7bb3a2705e47e9ddbffc5e462ab5d31b17ade2e653233d75f2) · [After (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/306.js#L101) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/306.js#L101)

```diff
-       return Kw ??= Promise.all([xw.e(102), xw.e(139), xw.e(227), xw.e(106), xw.e(265), xw.e(308), xw.e(166), xw.e(291), xw.e(136), xw.e(347), xw.e(348), xw.e(312), xw.e(111), xw.e(113), xw.e(290), xw.e(170), xw.e(269), xw.e(60), xw.e(127), xw.e(349), xw.e(335), xw.e(322), xw.e(3 … [truncated]
+       return xm ??= Promise.all([Um.e(102), Um.e(139), Um.e(227), Um.e(106), Um.e(265), Um.e(308), Um.e(166), Um.e(291), Um.e(136), Um.e(347), Um.e(348), Um.e(312), Um.e(111), Um.e(113), Um.e(290), Um.e(170), Um.e(269), Um.e(60), Um.e(127), Um.e(349), Um.e(335), Um.e(322), Um.e(3 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/307.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/307.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a)

#### 1. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L9` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L4-L9) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L4-L9)

```diff
-   44894: (ww, dw, xw) => {
-     xw.d(dw, {
-       e: () => ow,
-       h: () => vw
-     });
-     var sw = xw(2838);
+   45175: (mm, Hm, Um) => {
+     Um.d(Hm, {
+       d: () => Am,
+       f: () => Dm
+     });
+     var dm = Um(2714);
```

#### 2. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L20-L24` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L20-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L20-L24) · [Before (L20-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L20-L24)

```diff
-   42768: (ww, dw, xw) => {
-     xw.d(dw, {
-       e: () => ow,
-       h: () => vw,
-       k: () => Ow
+   43050: (mm, Hm, Um) => {
+     Um.d(Hm, {
+       c: () => Am,
+       f: () => Dm,
+       g: () => Bm
```

#### 3. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L44-L46` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L44-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L44-L45) · [Before (L44-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L44-L46)

```diff
-   44885: (ww, dw, xw) => {
-     xw.d(dw, {
-       b: () => vw,
+   45170: (mm, Hm, Um) => {
+     Um.d(Hm, {
```

#### 4. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L48-L51` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L47-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L47-L51) · [Before (L48-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L48-L51)

```diff
-       h: () => Ow
-     });
-     var sw = xw(44435),
-       Kw = xw(42468);
+       i: () => Am,
+       k: () => Bm
+     });
+     var dm = Um(44727),
+       xm = Um(42722);
```

#### 5. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L116) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L116)

```diff
-       const ww = (0, Kw.i)();
+       const mm = (0, xm.h)();
```

#### 6. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L134) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L134)

```diff
-           value: `${vw(dw)}`
+           value: `${Dm(Hm)}`
```

#### 7. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L137) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L137)

```diff
-           value: `${xw} opaque / ${sw} transparent (${Kw} shader pack)`
+           value: `${Um} opaque / ${dm} transparent (${xm} shader pack)`
```

#### 8. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L140) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L140)

```diff
-           value: `${Sw} / ${Cw}`
+           value: `${Lm} / ${Fm}`
```

#### 9. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L143)

```diff
-           value: `${bw} / ${Hw}`
+           value: `${bm} / ${hm}`
```

#### 10. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L146)

```diff
-           value: `${Ow+Ww} / ${mw}`
+           value: `${Bm+Pm} / ${am}`
```

#### 11. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L151) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L151)

```diff
-   44855: (ww, dw, xw) => {
+   45136: (mm, Hm, Um) => {
```

#### 12. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L154-L164` → after: `L154-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L154-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L154-L164) · [Before (L154-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L154-L164)

```diff
-       e: () => bw,
-       i: () => mw
-     });
-     var sw = xw(2844),
-       Kw = xw(13484),
-       ow = xw(1691),
-       vw = xw(44466),
-       Ow = xw(44862),
-       Ww = xw(44471),
-       Sw = xw(44487);
-     const Cw = new ow.e;
+       c: () => bm,
+       f: () => am
+     });
+     var dm = Um(2719),
+       xm = Um(13597),
+       Am = Um(1597),
+       Dm = Um(44753),
+       Bm = Um(45144),
+       Pm = Um(44758),
+       Lm = Um(44779);
+     const Fm = new Am.d;
```

#### 13. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L168)

```diff
-       Hw || (Hw = !0, (0, Sw.l)(vw.i, (ww => {
+       hm || (hm = !0, (0, Lm.h)(Dm.m, (mm => {
```

#### 14. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L170-L171` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L170-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L170-L171) · [Before (L170-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L170-L171)

```diff
-         const sw = (0, Ww.d)(vw.i, ww);
-         if (!(0, Ww.b)(sw)) return;
+         const dm = (0, Pm.i)(Dm.m, mm);
+         if (!(0, Pm.e)(dm)) return;
```

#### 15. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L173-L177` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L173-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L173-L177) · [Before (L173-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L173-L177)

```diff
-         (0, Kw.e)(ow.Mx, Ow.b) && mw(ow.nx, {
-           icon: ow.Ix,
-           level: ow.Px,
-           displayName: null !== (dw = ow.Vx) && void 0 !== dw ? dw : null,
-           durationMs: null !== (xw = ow.Nx) && void 0 !== xw ? xw : null
+         (0, xm.h)(Am.hU, Bm.b) && am(Am.bU, {
+           icon: Am.kU,
+           level: Am.lU,
+           displayName: null !== (Hm = Am.aU) && void 0 !== Hm ? Hm : null,
+           durationMs: null !== (Um = Am.RU) && void 0 !== Um ? Um : null
```

#### 16. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L179-L181` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L179-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L179-L181) · [Before (L179-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L179-L181)

```diff
-       })), (0, Sw.l)(vw.M, (ww => {
-         const dw = (0, Ww.d)(vw.M, ww);
-         if (!(0, Ww.b)(dw)) return;
+       })), (0, Lm.h)(Dm.R, (mm => {
+         const Hm = (0, Pm.i)(Dm.R, mm);
+         if (!(0, Pm.e)(Hm)) return;
```

#### 17. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L183-L187` → after: `L183-L187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L183-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L183-L187) · [Before (L183-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L183-L187)

```diff
-         (0, Kw.e)(xw.Mx, Ow.b) && sw.e.remove(xw.nx)
-       })), (0, Sw.h)((() => {
-         sw.e.clear()
-       })), (0, Kw.p)((() => {
-         sw.e.clear()
+         (0, xm.h)(Um.hU, Bm.b) && dm.d.remove(Um.bU)
+       })), (0, Lm.e)((() => {
+         dm.d.clear()
+       })), (0, xm.r)((() => {
+         dm.d.clear()
```

#### 18. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L192` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L192) · [Before (L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L192)

```diff
-       sw.e.update(ww, dw), Cw.forEach((dw => {
+       dm.d.update(mm, Hm), Fm.forEach((Hm => {
```

#### 19. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L202) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L202)

```diff
-   44864: (ww, dw, xw) => {
+   45153: (mm, Hm, Um) => {
```

#### 20. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L206-L211` → after: `L206-L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L206-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L206-L211) · [Before (L206-L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L206-L211)

```diff
-     var sw = xw(8527),
-       Kw = xw(8524),
-       ow = xw(44478),
-       vw = xw(44487);
-     const Ow = new Set(sw.nb),
-       Ww = sw.nb.map((ww => (new TextEncoder).encode(ww))),
+     var dm = Um(8576),
+       xm = Um(8570),
+       Am = Um(44766),
+       Dm = Um(44779);
+     const Bm = new Set(dm.lb),
+       Pm = dm.lb.map((mm => (new TextEncoder).encode(mm))),
```

#### 21. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L217-L218` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L217-L218) · [Before (L217-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L217-L218)

```diff
-     }(0, vw.l)(sw.Wc.NewOtherEntitySettings, (ww => {
-       ww.payloadKind === Kw.Cc.Msgpack && Ww.some((dw => function(ww, dw) {
+     }(0, Dm.h)(dm.Nc.NewOtherEntitySettings, (mm => {
+       mm.payloadKind === xm.xc.Msgpack && Pm.some((Hm => function(mm, Hm) {
```

#### 22. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L237-L238` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L237-L238) · [Before (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L237-L238)

```diff
-       }((0, ow.c)(ww.payload))
-     })), (0, vw.h)((() => {
+       }((0, Am.d)(mm.payload))
+     })), (0, Dm.e)((() => {
```

#### 23. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L242)

```diff
-   44862: (ww, dw, xw) => {
+   45144: (mm, Hm, Um) => {
```

#### 24. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L246-L249` → after: `L246-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L246-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L246-L249) · [Before (L246-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L246-L249)

```diff
-     var sw = xw(42468);
- 
-     function Kw(ww) {
-       const dw = (0, sw.i)();
+     var dm = Um(42722);
+ 
+     function xm(mm) {
+       const Hm = (0, dm.h)();
```

#### 25. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L253-L256` → after: `L253-L256`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L253-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L253-L256) · [Before (L253-L256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L253-L256)

```diff
-   44852: (ww, dw, xw) => {
-     xw.d(dw, {
-       e: () => bw,
-       g: () => Ww,
+   45128: (mm, Hm, Um) => {
+     Um.d(Hm, {
+       c: () => bm,
+       d: () => Pm,
```

#### 26. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L259-L263` → after: `L259-L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L259-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L259-L263) · [Before (L259-L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L259-L263)

```diff
-     var sw = xw(2831),
-       Kw = xw(1691),
-       ow = xw(44466),
-       vw = xw(44471),
-       Ow = xw(44487);
+     var dm = Um(2711),
+       xm = Um(1597),
+       Am = Um(44753),
+       Dm = Um(44758),
+       Bm = Um(44779);
```

#### 27. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L274-L275` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L274-L275) · [Before (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L274-L275)

```diff
-         for (const sw of ww.av) {
-           let ww = this.members.get(sw.Av);
+         for (const dm of mm.RD) {
+           let mm = this.members.get(dm.lD);
```

#### 28. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L279-L280` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L279-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L279-L280) · [Before (L279-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L279-L280)

```diff
-             }, this.members.set(sw.Av, ww), dw.added.push(sw.Av)), null !== sw.jv && (ww.name = sw.jv), null !== sw.hv || sw.qv.length > 0) {
-             const xw = null === sw.hv ? {} : JSON.parse(sw.hv);
+             }, this.members.set(dm.lD, mm), Hm.added.push(dm.lD)), null !== dm.ND && (mm.name = dm.ND), null !== dm.sD || dm.pD.length > 0) {
+             const Um = null === dm.sD ? {} : JSON.parse(dm.sD);
```

#### 29. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L282) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L282)

```diff
-             for (const dw of sw.qv) delete ww.settings[dw], xw[dw] = void 0;
+             for (const Hm of dm.pD) delete mm.settings[Hm], Um[Hm] = void 0;
```

#### 30. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L284) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L284)

```diff
-               playerId: sw.Av,
+               playerId: dm.lD,
```

#### 31. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L289) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L289)

```diff
-         for (const sw of ww.uv) {
+         for (const dm of mm.MD) {
```

#### 32. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L294) · [Before (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L294)

```diff
-             name: null !== (xw = ww.name) && void 0 !== xw ? xw : void 0
+             name: null !== (Um = mm.name) && void 0 !== Um ? Um : void 0
```

#### 33. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L307` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L307) · [Before (L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L307)

```diff
-         return null !== (dw = null === (xw = this.members.get(ww)) || void 0 === xw ? void 0 : xw.name) && void 0 !== dw ? dw : void 0
+         return null !== (Hm = null === (Um = this.members.get(mm)) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : void 0
```

#### 34. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L326) · [Before (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L326)

```diff
-     const Hw = new Kw.e;
+     const hm = new xm.d;
```

#### 35. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L334-L335` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L334-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L334-L335) · [Before (L334-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L334-L335)

```diff
-     }(0, Ow.l)(ow.Z, (ww => {
-       const dw = (0, vw.d)(ow.Z, ww);
+     }(0, Bm.h)(Am.Z, (mm => {
+       const Hm = (0, Dm.i)(Am.Z, mm);
```

#### 36. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L337) · [Before (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L337)

```diff
-       const xw = dw.av.some((ww => {
+       const Um = Hm.RD.some((mm => {
```

#### 37. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L339-L340` → after: `L339-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L339-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L339-L340) · [Before (L339-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L339-L340)

```diff
-             Av: dw,
-             jv: xw
+             lD: Hm,
+             ND: Um
```

#### 38. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L366-L367` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L366-L367) · [Before (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L366-L367)

```diff
-     })), (0, Ow.l)(ow.K, (ww => {
-       const dw = (0, vw.d)(ow.K, ww);
+     })), (0, Bm.h)(Am.P, (mm => {
+       const Hm = (0, Dm.i)(Am.P, mm);
```

#### 39. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L370-L372` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L370-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L370-L372) · [Before (L370-L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L370-L372)

```diff
-             MK: ww,
-             nK: xw,
-             VK: sw
+             mx: mm,
+             Hx: Um,
+             Ux: dm
```

#### 40. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L383) · [Before (L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L383)

```diff
-     })), (0, Ow.h)((() => {
+     })), (0, Bm.e)((() => {
```

#### 41. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L388) · [Before (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L388)

```diff
-     })), (0, Ow.j)((() => {
+     })), (0, Bm.g)((() => {
```

#### 42. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L395) · [Before (L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L395)

```diff
-   44876: (ww, dw, xw) => {
+   45164: (mm, Hm, Um) => {
```

#### 43. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L398-L413` → after: `L398-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L398-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L398-L413) · [Before (L398-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L398-L413)

```diff
-       c: () => Mw,
-       d: () => Aw,
-       h: () => jw
-     });
-     var sw = xw(1635),
-       Kw = xw(460),
-       ow = xw(106),
-       vw = xw(8527),
-       Ow = xw(44435),
-       Ww = xw(44460),
-       Sw = xw(42468),
-       Cw = xw(44864),
-       Hw = xw(44862),
-       bw = xw(44852),
-       mw = xw(44471),
-       Dw = xw(44487);
+       f: () => Im,
+       h: () => om,
+       k: () => zm
+     });
+     var dm = Um(1533),
+       xm = Um(456),
+       Am = Um(92),
+       Dm = Um(8576),
+       Bm = Um(44727),
+       Pm = Um(44747),
+       Lm = Um(42722),
+       Fm = Um(45153),
+       hm = Um(45144),
+       bm = Um(45128),
+       am = Um(44758),
+       km = Um(44779);
```

#### 44. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L458) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L458)

```diff
-       return bw.g.has(ww) ? null === (xw = bw.g.getSettings(ww)) || void 0 === xw ? void 0 : xw[dw] : (0, Cw.b)(ww, dw)
+       return bm.d.has(mm) ? null === (Um = bm.d.getSettings(mm)) || void 0 === Um ? void 0 : Um[Hm] : (0, Fm.b)(mm, Hm)
```

#### 45. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L474) · [Before (L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L474)

```diff
-           lifeformType: null === ww && null !== tw && void 0 !== tw ? tw : null,
+           lifeformType: null === mm && null !== lm && void 0 !== lm ? lm : null,
```

#### 46. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L481) · [Before (L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L481)

```diff
-         Nw = null === (dw = (0, Sw.i)()) || void 0 === dw ? void 0 : dw.api,
+         Mm = null === (Hm = (0, Lm.h)()) || void 0 === Hm ? void 0 : Hm.api,
```

#### 47. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L483-L485` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR483) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L483-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L483-L485) · [Before (L483-L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L483-L485)

```diff
-         yw = null !== (xw = bw.g.getName(Mw)) && void 0 !== xw ? xw : null,
-         Ew = null !== (vw = Iw(Mw, "hideNameSeed")) && void 0 !== vw ? vw : null;
-       let fw = null === yw ? null : (0, sw.d)(yw, !ow.featureFlags.canSeeRealPlayerNames, Ew) || null,
+         Qm = null !== (Um = bm.d.getName(Im)) && void 0 !== Um ? Um : null,
+         qm = null !== (Dm = pm(Im, "hideNameSeed")) && void 0 !== Dm ? Dm : null;
+       let cm = null === Qm ? null : (0, dm.c)(Qm, !Am.featureFlags.canSeeRealPlayerNames, qm) || null,
```

#### 48. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L489` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L489) · [Before (L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L489)

```diff
-         "Player" !== ww && (fw = (0, Ww.h)(Nw, +Mw) || null), Jw = Kw.i.includes(ww) ? ww : null
+         "Player" !== mm && (cm = (0, Pm.g)(Mm, +Im) || null), Xm = xm.j.includes(mm) ? mm : null
```

#### 49. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L494-L495` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L494-L495) · [Before (L494-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L494-L495)

```diff
-         lifeformType: null === fw && null !== (Ow = null !== (Cw = Jw) && void 0 !== Cw ? Cw : tw) && void 0 !== Ow ? Ow : null,
-         colour: Yw || Iw(Mw, "killfeedColour") || (Pw ? nw : Vw),
+         lifeformType: null === cm && null !== (Bm = null !== (Fm = Xm) && void 0 !== Fm ? Fm : lm) && void 0 !== Bm ? Bm : null,
+         colour: Rm || pm(Im, "killfeedColour") || (Km ? Nm : sm),
```

#### 50. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L511-L517` → after: `L511-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L511-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L511-L517) · [Before (L511-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L511-L517)

```diff
-       Jw || (Jw = !0, (0, Dw.l)(vw.Wc.PlayerKilled, (ww => {
-         const dw = (0, mw.f)(ww);
-         (0, mw.b)(dw) && pw((() => Yw(dw)))
-       })), (0, Dw.l)(vw.Wc.CustomKillfeed, (ww => {
-         const dw = (0, mw.f)(ww);
-         (0, mw.b)(dw) && (0, mw.b)(dw.killer) && (0, mw.b)(dw.victim) && pw((() => tw(dw)))
-       })), (0, Dw.h)((() => {
+       Xm || (Xm = !0, (0, km.h)(Dm.Nc.PlayerKilled, (mm => {
+         const Hm = (0, am.m)(mm);
+         (0, am.e)(Hm) && tm((() => Rm(Hm)))
+       })), (0, km.h)(Dm.Nc.CustomKillfeed, (mm => {
+         const Hm = (0, am.m)(mm);
+         (0, am.e)(Hm) && (0, am.e)(Hm.killer) && (0, am.e)(Hm.victim) && tm((() => lm(Hm)))
+       })), (0, km.e)((() => {
```

#### 51. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L547) · [Before (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L547)

```diff
-           const ww = (0, Sw.i)();
+           const mm = (0, Lm.h)();
```

#### 52. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L550` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L550) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L550)

```diff
-           for (let xw = 0; xw < 3; xw++) iw[xw] = Ow.u.localPos(dw, 0, xw);
+           for (let Um = 0; Um < 3; Um++) Cm[Um] = Bm.x.localPos(Hm, 0, Um);
```

#### 53. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L554-L556` → after: `L554-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L554-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L554-L556) · [Before (L554-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L554-L556)

```diff
-           const ww = (0, Sw.i)();
-           if (null === ww || Ow.u.targetBlockId(ww.api.apiView, 0) === Ow.qd) return null;
-           for (let dw = 0; dw < 3; dw++) aw[dw] = Ow.u.targetBlock(ww.api.apiView, 0, dw);
+           const mm = (0, Lm.h)();
+           if (null === mm || Bm.x.targetBlockId(mm.api.apiView, 0) === Bm.Sc) return null;
+           for (let Hm = 0; Hm < 3; Hm++) nm[Hm] = Bm.x.targetBlock(mm.api.apiView, 0, Hm);
```

#### 54. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L561) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L561)

```diff
-   42094: (ww, dw, xw) => {
+   42335: (mm, Hm, Um) => {
```

#### 55. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L565) · [Before (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L565)

```diff
-       g: () => ow
+       h: () => Am
```

#### 56. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L574-L576` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L574-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L574-L576) · [Before (L574-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L574-L576)

```diff
-   44872: (ww, dw, xw) => {
-     xw.d(dw, {
-       e: () => Ow,
+   45162: (mm, Hm, Um) => {
+     Um.d(Hm, {
+       d: () => Bm,
```

#### 57. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L578-L580` → after: `L578-L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L578-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L578-L580) · [Before (L578-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L578-L580)

```diff
-       k: () => vw
-     });
-     var sw = xw(44639);
+       i: () => Dm
+     });
+     var dm = Um(44914);
```

#### 58. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L603) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L603)

```diff
-         this.lockLostAtMs = !ww && dw ? xw : -1, ww && (this.menusSeen = this.menus())
+         this.lockLostAtMs = !mm && Hm ? Um : -1, mm && (this.menusSeen = this.menus())
```

#### 59. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L609` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L609) · [Before (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L609)

```diff
-         const dw = dw => dw >= 0 && dw >= this.lastShowMs && ww - dw <= 3e3 ? ww - dw : NaN,
+         const Hm = Hm => Hm >= 0 && Hm >= this.lastShowMs && mm - Hm <= 3e3 ? mm - Hm : NaN,
```

#### 60. `bundles/bloxd.io/chunks/js/307.js` (Changed code · before: `L627-L628` → after: `L627-L628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07aR627) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-7d6e3e96530f95fdcb30182787c29818cb83dfd4bd8f1ca1c470d6468ac8a07a) · [After (L627-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/307.js#L627-L628) · [Before (L627-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/307.js#L627-L628)

```diff
-         const xw = (0, sw.z)(((ww, dw) => {
-           this.lockChanged(ww, (0, sw.f)(), dw)
+         const Um = (0, dm.K)(((mm, Hm) => {
+           this.lockChanged(mm, (0, dm.h)(), Hm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/308.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/308.js` (167 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e)

#### 1. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L4)

```diff
-   42165: (ww, dw, xw) => {
+   42403: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L15)

```diff
-       d: () => Kw,
+       e: () => xm,
```

#### 3. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L19)

```diff
-   42432: (ww, dw, xw) => {
+   42685: (mm, Hm, Um) => {
```

#### 4. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L21)

```diff
-       e: () => Ow
+       d: () => Bm
```

#### 5. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L35) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L35)

```diff
-   42423: (ww, dw, xw) => {
+   42682: (mm, Hm, Um) => {
```

#### 6. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L38-L40` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L38-L41) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L38-L40)

```diff
-       h: () => vw,
-       k: () => Kw,
-       m: () => ow,
+       f: () => Dm,
+       j: () => xm,
+       n: () => Am,
+       p: () => Fm,
```

#### 7. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L42-L44` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L43-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L43-L44) · [Before (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L42-L44)

```diff
-       t: () => Sw,
-       u: () => Ww,
-       w: () => Ow
+       s: () => Pm,
+       v: () => Bm
```

#### 8. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L46-L47) · [Before (L46-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L46-L47)

```diff
-     xw(6402);
-     xw(42432);
+     Um(6413);
+     Um(42685);
```

#### 9. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L65)

```diff
-   42415: (ww, dw, xw) => {
+   42671: (mm, Hm, Um) => {
```

#### 10. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L67-L75` → after: `L67-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L67-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L67-L73) · [Before (L67-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L67-L75)

```diff
-       b: () => yw,
-       d: () => gw,
-       h: () => aw,
-       j: () => hw,
-       m: () => qw,
-       o: () => Pw,
-       p: () => Iw,
-       t: () => Nw,
-       v: () => iw,
+       c: () => Qm,
+       f: () => im,
+       i: () => nm,
+       k: () => Jm,
+       n: () => um,
+       r: () => Km,
+       s: () => pm,
```

#### 11. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L77` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L75-L76) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L77)

```diff
-       z: () => Jw,
+       A: () => Cm,
+       B: () => Wm,
```

#### 12. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L81` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L79-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L79-L81) · [Before (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L81)

```diff
-       L: () => lw
+       J: () => Ym,
+       N: () => Tm,
+       P: () => Sm
```

#### 13. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L83-L85` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L83-L85) · [Before (L83-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L83-L85)

```diff
-     var sw = xw(8524),
-       Kw = xw(42417),
-       ow = (xw(42423), xw(7));
+     var dm = Um(8570),
+       xm = Um(42680),
+       Am = (Um(42682), Um(8));
```

#### 14. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L88) · [Before (L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L88)

```diff
-         this.memory = ww, this.access = dw, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new ow.k(0), this.f32 = new ow.f(0), this.u8 = new ow.e(0), this.dataView = new ow.g(new ArrayBuffer(0)), this.refresh()
+         this.memory = mm, this.access = Hm, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Am.j(0), this.f32 = new Am.f(0), this.u8 = new Am.b(0), this.dataView = new Am.i(new ArrayBuffer(0)), this.refresh()
```

#### 15. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L91) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L91)

```diff
-         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, ow.F)(this.memory()), this.u32 = new ow.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new ow.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new ow.e(this.buffer,  … [truncated]
+         this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Am.L)(this.memory()), this.u32 = new Am.j(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Am.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Am.b(this.buffer,  … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L94) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L94)

```diff
-         (0, ow.F)(this.memory()) !== this.buffer && this.refresh()
+         (0, Am.L)(this.memory()) !== this.buffer && this.refresh()
```

#### 17. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L106) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L106)

```diff
-         return xw <= this.capacity || xw <= sw.dd && 0 !== this.access.reserve(xw) && (this.refresh(), xw <= this.capacity)
+         return Um <= this.capacity || Um <= dm.ad && 0 !== this.access.reserve(Um) && (this.refresh(), Um <= this.capacity)
```

#### 18. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L110)

```diff
-         dw > 0 && ww > 0 && (this.ensureViews(), this.u8.copyWithin(0, ww, this.cursor)), this.cursor = dw > 0 ? dw : 0
+         Hm > 0 && mm > 0 && (this.ensureViews(), this.u8.copyWithin(0, mm, this.cursor)), this.cursor = Hm > 0 ? Hm : 0
```

#### 19. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L113) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L113)

```diff
-         if (!this.room(sw.Nb)) return !1;
+         if (!this.room(dm.Ab)) return !1;
```

#### 20. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L115) · [Before (L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L115)

```diff
-         return this.u32[vw] = 65535 & ww | (65535 & dw) << 16, this.f32[vw + 1] = xw, this.f32[vw + 2] = Kw, this.u32[vw + 3] = ow >>> 0, this.cursor += sw.Nb, !0
+         return this.u32[Dm] = 65535 & mm | (65535 & Hm) << 16, this.f32[Dm + 1] = Um, this.f32[Dm + 2] = xm, this.u32[Dm + 3] = Am >>> 0, this.cursor += dm.Ab, !0
```

#### 21. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L119) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L119)

```diff
-           Kw = sw.Nb + (0, sw._e)(xw);
+           xm = dm.Ab + (0, dm.Pe)(Um);
```

#### 22. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L123-L124` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L123-L124) · [Before (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L123-L124)

```diff
-         this.u32[vw] = sw.Rb.Options, this.u32[vw + 1] = xw, this.u32[vw + 2] = 0, this.u32[vw + 3] = ww >>> 0;
-         const Ow = ow + sw.Nb;
+         this.u32[Dm] = dm.Db.Options, this.u32[Dm + 1] = Um, this.u32[Dm + 2] = 0, this.u32[Dm + 3] = mm >>> 0;
+         const Bm = Am + dm.Ab;
```

#### 23. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L129-L130` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L129-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L129-L130) · [Before (L129-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L129-L130)

```diff
-           Ww = sw.qe + (0, sw._e)(Ow);
-         if (Ow > sw.ne) return this.dropped++, !1;
+           Pm = dm.de + (0, dm.Pe)(Bm);
+         if (Bm > dm.ae) return this.dropped++, !1;
```

#### 24. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L135` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L135) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L135)

```diff
-         const Hw = Sw + sw.qe;
+         const hm = Lm + dm.de;
```

#### 25. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L142) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L142)

```diff
-         return this.writeNet(sw.nc.Frame, ww, dw)
+         return this.writeNet(dm.oc.Frame, mm, Hm)
```

#### 26. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L146) · [Before (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L146)

```diff
-         return this.writeNet(sw.nc.Open, ww, Ww(dw))
+         return this.writeNet(dm.oc.Open, mm, Pm(Hm))
```

#### 27. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L150) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L150)

```diff
-         return this.writeNet(sw.nc.Close, ww, Ww(dw))
+         return this.writeNet(dm.oc.Close, mm, Pm(Hm))
```

#### 28. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L154) · [Before (L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L154)

```diff
-           ow = sw.jc + (0, sw._e)(Kw);
+           Am = dm.kc + (0, dm.Pe)(xm);
```

#### 29. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L158-L159` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L158-L159) · [Before (L158-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L158-L159)

```diff
-         this.u32[vw >>> 2] = Kw, this.u32[1 + (vw >>> 2)] = (0, sw.We)(ww, dw);
-         const Ow = vw + sw.jc;
+         this.u32[Dm >>> 2] = xm, this.u32[1 + (Dm >>> 2)] = (0, dm.Me)(mm, Hm);
+         const Bm = Dm + dm.kc;
```

#### 30. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L163) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L163)

```diff
-         const Kw = sw.I + (0, sw._e)(xw);
+         const xm = dm.y + (0, dm.Pe)(Um);
```

#### 31. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L167) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L167)

```diff
-         const vw = ow + sw.I;
+         const Dm = Am + dm.y;
```

#### 32. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L171)

```diff
-         return this.fits(sw.I + (0, sw._e)(ww), 0)
+         return this.fits(dm.y + (0, dm.Pe)(mm), 0)
```

#### 33. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L174) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L174)

```diff
-         const sw = this.ab(ww, dw, xw.byteLength);
+         const dm = this.Lb(mm, Hm, Um.byteLength);
```

#### 34. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L181)

```diff
-     const Ow = new ow.e(0);
+     const Bm = new Am.b(0);
```

#### 35. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L185-L186` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L185-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L185-L186) · [Before (L185-L186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L185-L186)

```diff
-       const dw = new ow.e(sw.hc);
-       for (let xw = 0; xw < sw.hc; xw++) dw[xw] = ww >>> 8 * xw & 255;
+       const Hm = new Am.b(dm.jc);
+       for (let Um = 0; Um < dm.jc; Um++) Hm[Um] = mm >>> 8 * Um & 255;
```

#### 36. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L192-L194` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L192-L194) · [Before (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L192-L194)

```diff
-           ptr: () => ww.mD(),
-           capacity: () => ww.F_(),
-           reserve: dw => ww.oww(dw)
+           ptr: () => mm.wa(),
+           capacity: () => mm.h_(),
+           reserve: Hm => mm.R0(Hm)
```

#### 37. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L196-L198` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L196-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L196-L198) · [Before (L196-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L196-L198)

```diff
-           ptr: () => ww.q4(),
-           capacity: () => ww.W4(),
-           reserve: dw => ww.vww(dw)
+           ptr: () => mm.v_(),
+           capacity: () => mm.q_(),
+           reserve: Hm => mm.K9(Hm)
```

#### 38. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L200-L202` → after: `L200-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L200-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L200-L202) · [Before (L200-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L200-L202)

```diff
-           ptr: () => ww.uww(),
-           capacity: () => ww.qww(),
-           reserve: dw => ww.Oww(dw)
+           ptr: () => mm.nmm(),
+           capacity: () => mm.Cmm(),
+           reserve: Hm => mm.G9(Hm)
```

#### 39. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L204-L206` → after: `L204-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L204-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L204-L206) · [Before (L204-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L204-L206)

```diff
-           ptr: () => ww.M_(),
-           capacity: () => ww.S_(),
-           reserve: dw => ww.m_(dw)
+           ptr: () => mm.N7(),
+           capacity: () => mm.I5(),
+           reserve: Hm => mm.o5(Hm)
```

#### 40. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L213-L219` → after: `L213-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR213) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L213-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L213-L219) · [Before (L213-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L213-L219)

```diff
-     var Cw = xw(6447),
-       Hw = xw(42441),
-       bw = xw(42445),
-       mw = xw(42097),
-       Dw = xw(4968),
-       Yw = xw(8516),
-       tw = xw(42451);
+     var Fm = Um(6461),
+       hm = Um(42687),
+       bm = Um(42696),
+       am = Um(42338),
+       km = Um(4943),
+       Rm = Um(8564),
+       lm = Um(42704);
```

#### 41. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L242)

```diff
-         if ((0, sw.Pe)(xw)) try {
+         if ((0, dm.Ce)(Um)) try {
```

#### 42. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L269) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L269)

```diff
-       return jw.has(ww.site) ? ww.error instanceof WebAssembly.RuntimeError || (0, Kw.m)(ww.error) : !kw.has(ww.site) && ww.error instanceof Error
+       return zm.has(mm.site) ? mm.error instanceof WebAssembly.RuntimeError || (0, xm.j)(mm.error) : !rm.has(mm.site) && mm.error instanceof Error
```

#### 43. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR285) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L285) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L285)

```diff
-       } = ww, vw = ow ? (0, sw.Ie)(ow.lastError) : "noFrame", Ow = `CORE-${xw===Vw?vw:xw}`, Ww = null === Kw || void 0 === Kw ? "" : ` ${(0,mw.l)(Kw)}`, Sw = {
+       } = mm, Dm = Am ? (0, dm.we)(Am.lastError) : "noFrame", Bm = `CORE-${Um===sm?Dm:Um}`, Pm = null === xm || void 0 === xm ? "" : ` ${(0,am.g)(xm)}`, Lm = {
```

#### 44. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L292) · [Before (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L292)

```diff
-         message: `core ${xw}, last error ${vw};${Ww}`,
+         message: `core ${Um}, last error ${Dm};${Pm}`,
```

#### 45. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L319) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L319)

```diff
-           return this.core.k_(ww)
+           return this.core.B_(mm)
```

#### 46. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L325) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L325)

```diff
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return sw.ac.Refused;
+         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return dm.Vb.Refused;
```

#### 47. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L327` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L327) · [Before (L327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L327)

```diff
-           return this.core.nD(ww, this.rings.input.cursor)
+           return this.core.Uk(mm, this.rings.input.cursor)
```

#### 48. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L329) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L329)

```diff
-           return this.crash(nw, dw), sw.ac.Refused
+           return this.crash(Nm, Hm), dm.Vb.Refused
```

#### 49. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L333) · [Before (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L333)

```diff
-         if (this.stopped || this.drawsHeld || void 0 === this.core.o4) return Mw;
+         if (this.stopped || this.drawsHeld || void 0 === this.core.Q_) return Im;
```

#### 50. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L335) · [Before (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L335)

```diff
-           return this.core.o4(ww)
+           return this.core.Q_(mm)
```

#### 51. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L354) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L354)

```diff
-         let bw = sw.$.Fatal;
+         let bm = dm.T.Fatal;
```

#### 52. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L361-L362` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L361-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L361-L362) · [Before (L361-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L361-L362)

```diff
-           const dw = (Hw ? sw.vb.Draws : 0) | (ow ? sw.vb.NetAll : 0) | (yw ? sw.vb.StopForSends : 0);
-           bw = (0, tw.g)((() => {
+           const Hm = (hm ? dm.nb.Draws : 0) | (Am ? dm.nb.NetAll : 0) | (Qm ? dm.nb.StopForSends : 0);
+           bm = (0, lm.e)((() => {
```

#### 53. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L364) · [Before (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L364)

```diff
-             for (; xw === sw.Kd && yw;) {
+             for (; Um === dm.Bd && Qm;) {
```

#### 54. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L366-L367` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L366-L367) · [Before (L366-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L366-L367)

```diff
-               if (Iw ??= null === (Kw = this.gameHost) || void 0 === Kw ? void 0 : Kw.takeFault(), void 0 === Iw && !this.takeSends(yw)) return sw.$.Fatal;
-               xw = this.core.pD()
+               if (pm ??= null === (xm = this.gameHost) || void 0 === xm ? void 0 : xm.takeFault(), void 0 === pm && !this.takeSends(Qm)) return dm.T.Fatal;
+               Um = this.core.Fk()
```

#### 55. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L380) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L380)

```diff
-           Jw = fw && !this.stopped && bw === sw.$.Fatal && 0 === this.core.e_(),
+           Xm = cm && !this.stopped && bm === dm.T.Fatal && 0 === this.core.F_(),
```

#### 56. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L383-L385` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L383-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L383-L385) · [Before (L383-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L383-L385)

```diff
-             ...null !== (aw = this.lastHeader) && void 0 !== aw ? aw : (0, sw.$e)(new Uint32Array(sw.Ab)),
-             status: sw.$.Fatal,
-             lastError: sw.Y.CoreBusy,
+             ...null !== (nm = this.lastHeader) && void 0 !== nm ? nm : (0, dm.Re)(new Uint32Array(dm.tb)),
+             status: dm.T.Fatal,
+             lastError: dm.Q.CoreBusy,
```

#### 57. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L387) · [Before (L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L387)

```diff
-           } : null === Uw ? null : (0, sw.$e)(Uw);
+           } : null === Zm ? null : (0, dm.Re)(Zm);
```

#### 58. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L390-L392` → after: `L390-L392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L390-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L390-L392) · [Before (L390-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L390-L392)

```diff
-         const Aw = null !== iw && bw !== sw.$.Fatal,
-           jw = Aw && null !== Uw ? Uw[sw.Bb.NetInKept] : 0,
-           hw = Aw && jw <= Cw && jw % 4 === 0 ? jw : null;
+         const om = null !== Cm && bm !== dm.T.Fatal,
+           zm = om && null !== Zm ? Zm[dm.ub.NetInKept] : 0,
+           Jm = om && zm <= Fm && zm % 4 === 0 ? zm : null;
```

#### 59. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L394-L396` → after: `L394-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L394-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L394-L396) · [Before (L394-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L394-L396)

```diff
-         null !== iw && null !== hw && bw === sw.$.Errors && (null === (qw = (uw = this.handlers).onErrors) || void 0 === qw || qw.call(uw, iw));
-         const rw = null === hw ? zw : this.readEvents(Cw);
-         if (Ow.consume(Cw - (null !== hw && void 0 !== hw ? hw : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== hw && void 0 !== hw ? hw : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Nw) return this.crash(nw … [truncated]
+         null !== Cm && null !== Jm && bm === dm.T.Errors && (null === (um = (Tm = this.handlers).onErrors) || void 0 === um || um.call(Tm, Cm));
+         const em = null === Jm ? Em : this.readEvents(Fm);
+         if (Bm.consume(Fm - (null !== Jm && void 0 !== Jm ? Jm : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== Jm && void 0 !== Jm ? Jm : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Mm) return this.crash(Nm … [truncated]
```

#### 60. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L399-L401` → after: `L399-L401`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L399-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L399-L401) · [Before (L399-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L399-L401)

```diff
-         const lw = this.headerView()[sw.Bb.FrameDraw];
-         if (this.lastFrameKind = (0, Yw.h)(Hw, lw), bw === sw.$.Fatal) return this.crash(Vw, null), !1;
-         if (null === hw) return this.crash(Pw, `the core kept ${jw} of ${Cw} net-in bytes`), !1;
+         const Sm = this.headerView()[dm.ub.FrameDraw];
+         if (this.lastFrameKind = (0, Rm.h)(hm, Sm), bm === dm.T.Fatal) return this.crash(sm, null), !1;
+         if (null === Jm) return this.crash(Km, `the core kept ${zm} of ${Fm} net-in bytes`), !1;
```

#### 61. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L406) · [Before (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L406)

```diff
-           ww.ptr = dw[sw.Bb.EventsPtr], ww.len = dw[sw.Bb.EventsLen], ww.net = rw, ww.kind = this.lastFrameKind;
+           mm.ptr = Hm[dm.ub.EventsPtr], mm.len = Hm[dm.ub.EventsLen], mm.net = em, mm.kind = this.lastFrameKind;
```

#### 62. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L451) · [Before (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L451)

```diff
-         return null !== (ww = this.frameEvents.afterWalkMs) && void 0 !== ww ? ww : 0
+         return null !== (mm = this.frameEvents.afterWalkMs) && void 0 !== mm ? mm : 0
```

#### 63. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L460) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L460)

```diff
-           dw && ww.writeRecord(sw.Rb.UiPrefs, 0, dw.nametagCutDistance, 0, (0, sw.af)(dw)) && (this.unsentUiPrefs = null);
+           Hm && mm.writeRecord(dm.Db.UiPrefs, 0, Hm.nametagCutDistance, 0, (0, dm.Se)(Hm)) && (this.unsentUiPrefs = null);
```

#### 64. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L462) · [Before (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L462)

```diff
-           xw && ww.writeRecord(sw.Rb.EnvPrefs, (0, sw.Le)(xw), xw.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
+           Um && mm.writeRecord(dm.Db.EnvPrefs, (0, dm.ye)(Um), Um.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
```

#### 65. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L464) · [Before (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L464)

```diff
-           Kw && ww.writeRecord(sw.Rb.Sensitivity, 0, Kw.mouse, Kw.touch, (0, Dw.j)(Kw.fovPercent)) && (this.unsentLookPrefs = null);
+           xm && mm.writeRecord(dm.Db.Sensitivity, 0, xm.mouse, xm.touch, (0, km.f)(xm.fovPercent)) && (this.unsentLookPrefs = null);
```

#### 66. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L508) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L508)

```diff
-         return this.callCore("setChunkCap", null, (dw => dw.tww(ww)))
+         return this.callCore("setChunkCap", null, (Hm => Hm.Lmm(mm)))
```

#### 67. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L511` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L511) · [Before (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L511)

```diff
-         const dw = this.callCore("shedMemory", null, (dw => dw.Tww(ww)));
+         const Hm = this.callCore("shedMemory", null, (Hm => Hm.qmm(mm)));
```

#### 68. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L516) · [Before (L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L516)

```diff
-           ww.Y1()
+           mm.S_()
```

#### 69. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L520` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L520) · [Before (L520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L520)

```diff
-         const ww = this.callCore("addDistanceInUse", null, (ww => ww.pL()));
+         const mm = this.callCore("addDistanceInUse", null, (mm => mm.aY()));
```

#### 70. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L524) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L524)

```diff
-         return this.callCore("setChunkAddDistance", !1, (xw => xw.Yww(ww, dw)))
+         return this.callCore("setChunkAddDistance", !1, (Um => Um.Pmm(mm, Hm)))
```

#### 71. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L527) · [Before (L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L527)

```diff
-         return this.callCore("setGameHost", !1, (dw => (dw.l_(ww), this.gameHost = ww, !0)))
+         return this.callCore("setGameHost", !1, (Hm => (Hm.x_(mm), this.gameHost = mm, !0)))
```

#### 72. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L530) · [Before (L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L530)

```diff
-         return this.callCore("setAntiCheatProbes", !1, (dw => dw.bww(ww)))
+         return this.callCore("setAntiCheatProbes", !1, (Hm => Hm.Amm(mm)))
```

#### 73. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L534) · [Before (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L534)

```diff
-           dw.Hww(ww)
+           Hm.xmm(mm)
```

#### 74. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L539` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L539) · [Before (L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L539)

```diff
-           dw.Vww(ww)
+           Hm.amm(mm)
```

#### 75. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L544) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L544)

```diff
-           dw.rG(ww)
+           Hm.jW(mm)
```

#### 76. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L549) · [Before (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L549)

```diff
-           dw.yD(ww)
+           Hm.Dk(mm)
```

#### 77. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L554) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L554)

```diff
-           xw.ND(ww, dw)
+           Um.xk(mm, Hm)
```

#### 78. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L558) · [Before (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L558)

```diff
-         return this.callCore(ew, [], (dw => dw.PD(ww)))
+         return this.callCore(Vm, [], (Hm => Hm.Ak(mm)))
```

#### 79. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR561) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L561) · [Before (L561)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L561)

```diff
-         return this.callCore("setTextureLayers", !1, (dw => dw.Jww(ww)))
+         return this.callCore("setTextureLayers", !1, (Hm => Hm.Kmm(mm)))
```

#### 80. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L569) · [Before (L569)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L569)

```diff
-         return this.callCore("setBlockColours", !1, (ww => ww.pG(dw, xw, sw)))
+         return this.callCore("setBlockColours", !1, (mm => mm.FW(Hm, Um, dm)))
```

#### 81. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L572` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L572) · [Before (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L572)

```diff
-         return this.callCore(Gw, [], (ww => ww.hww()))
+         return this.callCore(Wm, [], (mm => mm.Zmm()))
```

#### 82. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L575` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L575) · [Before (L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L575)

```diff
-         return this.callCore(Gw, !1, (Kw => Kw.fww(ww, xw, dw, sw)))
+         return this.callCore(Wm, !1, (xm => xm.pmm(mm, Um, Hm, dm)))
```

#### 83. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L580) · [Before (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L580)

```diff
-           return null !== (Ow = null === (Ww = vw.Pww) || void 0 === Ww ? void 0 : Ww.call(vw, ww, dw, xw, sw, Kw, ow)) && void 0 !== Ow && Ow
+           return null !== (Bm = null === (Pm = Dm.lmm) || void 0 === Pm ? void 0 : Pm.call(Dm, mm, Hm, Um, dm, xm, Am)) && void 0 !== Bm && Bm
```

#### 84. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L586` → after: `L586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L586) · [Before (L586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L586)

```diff
-           return null !== (sw = null === (Kw = xw.Dp) || void 0 === Kw ? void 0 : Kw.call(xw, ww, dw)) && void 0 !== sw && sw
+           return null !== (dm = null === (xm = Um.JC) || void 0 === xm ? void 0 : xm.call(Um, mm, Hm)) && void 0 !== dm && dm
```

#### 85. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L590` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L590) · [Before (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L590)

```diff
-         return this.callCore(Fw, !1, (dw => !!dw.yww && (dw.yww(ww), !0)))
+         return this.callCore(Om, !1, (Hm => !!Hm.Imm && (Hm.Imm(mm), !0)))
```

#### 86. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L593) · [Before (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L593)

```diff
-         (0, Hw.d)(dw, performance.now()), dw !== bw.c.Joined && ((0, Cw.p)(this.webGpu), (0, Cw.d)(this.webGpu)) || this.callCore(Xw, void 0, (sw => {
+         (0, hm.c)(Hm, performance.now()), Hm !== bm.d.Joined && ((0, Fm.q)(this.webGpu), (0, Fm.c)(this.webGpu)) || this.callCore(Gm, void 0, (dm => {
```

#### 87. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR595) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L595) · [Before (L595)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L595)

```diff
-           null === (Kw = sw.q_) || void 0 === Kw || Kw.call(sw, ww, dw, xw)
+           null === (xm = dm.m_) || void 0 === xm || xm.call(dm, mm, Hm, Um)
```

#### 88. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L601) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L601)

```diff
-           return null !== (dw = null === (xw = ww.r_) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : null
+           return null !== (Hm = null === (Um = mm.U_) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : null
```

#### 89. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L607) · [Before (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L607)

```diff
-           return null !== (dw = null === (xw = ww.XM) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : new Uint32Array
+           return null !== (Hm = null === (Um = mm.yI) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : new Uint32Array
```

#### 90. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L613` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L613) · [Before (L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L613)

```diff
-           return null !== (dw = null === (xw = ww.aww) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : []
+           return null !== (Hm = null === (Um = mm.Xmm) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : []
```

#### 91. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L619) · [Before (L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L619)

```diff
-           return null !== (dw = null === (xw = ww.Uww) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : null
+           return null !== (Hm = null === (Um = mm.cmm) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : null
```

#### 92. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L625` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L625) · [Before (L625)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L625)

```diff
-           null === (vw = ow.Eww) || void 0 === vw || vw.call(ow, ww, dw, xw, sw, Kw)
+           null === (Dm = Am.Nmm) || void 0 === Dm || Dm.call(Am, mm, Hm, Um, dm, xm)
```

#### 93. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L631` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L631) · [Before (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L631)

```diff
-           return null !== (dw = null === (xw = ww.Aww) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : []
+           return null !== (Hm = null === (Um = mm.tmm) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : []
```

#### 94. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L637` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L637) · [Before (L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L637)

```diff
-           return null !== (dw = null === (xw = ww.iww) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : null
+           return null !== (Hm = null === (Um = mm.vmm) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : null
```

#### 95. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L643) · [Before (L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L643)

```diff
-           return null !== (dw = null === (xw = ww.pww) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : null
+           return null !== (Hm = null === (Um = mm.Qmm) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : null
```

#### 96. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L657-L658` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L657-L658) · [Before (L657-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L657-L658)

```diff
-           xw = dw[sw.Bb.EventsPtr],
-           Kw = dw[sw.Bb.EventsLen];
+           Um = Hm[dm.ub.EventsPtr],
+           xm = Hm[dm.ub.EventsLen];
```

#### 97. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L662) · [Before (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L662)

```diff
-         if (xw % 4 !== 0 || xw + Kw > vw.byteLength) return this.crash(Rw, `events of ${Kw} bytes at ${xw} outside ${vw.byteLength} bytes of memory`), zw;
+         if (Um % 4 !== 0 || Um + xm > Dm.byteLength) return this.crash(ym, `events of ${xm} bytes at ${Um} outside ${Dm.byteLength} bytes of memory`), Em;
```

#### 98. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L668` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR668) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L668) · [Before (L668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L668)

```diff
-           const ww = Cw + sw.kb,
+           const mm = Fm + dm.cb,
```

#### 99. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L671` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L671) · [Before (L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L671)

```diff
-           if (dw < 0 || Ww > Kw - ww) return this.crash(Rw, `event record at ${Cw} overruns its ${Kw} bytes`), zw;
+           if (Hm < 0 || Pm > xm - mm) return this.crash(ym, `event record at ${Fm} overruns its ${xm} bytes`), Em;
```

#### 100. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L674-L677` → after: `L674-L677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L674-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L674-L677) · [Before (L674-L677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L674-L677)

```diff
-           if (pw === sw.nb.RawMessage) {
-             const ww = Ww >= sw.hd.BYTES ? 65535 & Tw(1) : -1,
-               dw = ww === sw.hd.STRING_TYPE,
-               xw = Ww === (dw ? sw.hd.STRING_TYPE_BYTES : sw.hd.BYTES) ? Sw(Tw(2), Tw(3)) : null,
+           if (tm === dm.gb.RawMessage) {
+             const mm = Pm >= dm.bd.BYTES ? 65535 & jm(1) : -1,
+               Hm = mm === dm.bd.STRING_TYPE,
+               Um = Pm === (Hm ? dm.bd.STRING_TYPE_BYTES : dm.bd.BYTES) ? Lm(jm(2), jm(3)) : null,
```

#### 101. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L679` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L679) · [Before (L679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L679)

```diff
-             if (!xw || dw && !Kw) return this.crash(Rw, `RawMessage at ${Cw} of ${Ww} bytes names bytes outside net-in`), zw;
+             if (!Um || Hm && !xm) return this.crash(ym, `RawMessage at ${Fm} of ${Pm} bytes names bytes outside net-in`), Em;
```

#### 102. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR683) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L683) · [Before (L683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L683)

```diff
-               yO: ww,
+               BB: mm,
```

#### 103. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR688) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L688) · [Before (L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L688)

```diff
-           } else if (pw === sw.nb.CoreErrors) {
+           } else if (tm === dm.gb.CoreErrors) {
```

#### 104. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L691) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L691)

```diff
-             if (ww < 0 || ww > sw.X.PAIRS_MAX || Ww !== 4 * (sw.X.FIXED_WORDS + sw.X.PAIR_WORDS * ww)) return this.crash(Rw, `CoreErrors at ${Cw} of ${Ww} bytes`), zw;
+             if (mm < 0 || mm > dm.M.PAIRS_MAX || Pm !== 4 * (dm.M.FIXED_WORDS + dm.M.PAIR_WORDS * mm)) return this.crash(ym, `CoreErrors at ${Fm} of ${Pm} bytes`), Em;
```

#### 105. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L698) · [Before (L698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L698)

```diff
-           } else if (pw === sw.nb.RenderReload) {
+           } else if (tm === dm.gb.RenderReload) {
```

#### 106. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L700) · [Before (L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L700)

```diff
-             if (Ww !== sw.rd.BYTES) return this.crash(Rw, `RenderReload at ${Cw} of ${Ww} bytes`), zw;
+             if (Pm !== dm.id.BYTES) return this.crash(ym, `RenderReload at ${Fm} of ${Pm} bytes`), Em;
```

#### 107. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L702` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L702) · [Before (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L702)

```diff
-           } else if (pw === sw.nb.JoinPreloadEnded) {
+           } else if (tm === dm.gb.JoinPreloadEnded) {
```

#### 108. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L704) · [Before (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L704)

```diff
-             if (Ww !== sw.Ub.BYTES) return this.crash(Rw, `JoinPreloadEnded at ${Cw} of ${Ww} bytes`), zw;
+             if (Pm !== dm.Hb.BYTES) return this.crash(ym, `JoinPreloadEnded at ${Fm} of ${Pm} bytes`), Em;
```

#### 109. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L706-L710` → after: `L706-L710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L706-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L706-L710) · [Before (L706-L710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L706-L710)

```diff
-               chunks: Tw(sw.Ub.CHUNKS),
-               bytes: Tw(sw.Ub.BYTES_HELD),
-               asked: Tw(sw.Ub.ASKED),
-               replaced: Tw(sw.Ub.REPLACED),
-               dropped: Tw(sw.Ub.DROPPED)
+               chunks: jm(dm.Hb.CHUNKS),
+               bytes: jm(dm.Hb.BYTES_HELD),
+               asked: jm(dm.Hb.ASKED),
+               replaced: jm(dm.Hb.REPLACED),
+               dropped: jm(dm.Hb.DROPPED)
```

#### 110. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L712) · [Before (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L712)

```diff
-           } else if (pw === sw.nb.Images) {
+           } else if (tm === dm.gb.Images) {
```

#### 111. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L715` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L715) · [Before (L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L715)

```diff
-           } else if (pw === sw.nb.ModelRequests)
+           } else if (tm === dm.gb.ModelRequests)
```

#### 112. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR719) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L719) · [Before (L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L719)

```diff
-             } else if (pw === sw.nb.ModelTaken) {
+             } else if (tm === dm.gb.ModelTaken) {
```

#### 113. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L721) · [Before (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L721)

```diff
-               if (Ww < 4) return this.crash(Rw, `ModelTaken at ${Cw} of ${Ww} bytes`), zw;
+               if (Pm < 4) return this.crash(ym, `ModelTaken at ${Fm} of ${Pm} bytes`), Em;
```

#### 114. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L725) · [Before (L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L725)

```diff
-             } else if (pw === sw.nb.TerrainTexturesWanted) {
+             } else if (tm === dm.gb.TerrainTexturesWanted) {
```

#### 115. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L727` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L727) · [Before (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L727)

```diff
-             if (0 !== Ww) return this.crash(Rw, `TerrainTexturesWanted at ${Cw} of ${Ww} bytes`), zw;
+             if (0 !== Pm) return this.crash(ym, `TerrainTexturesWanted at ${Fm} of ${Pm} bytes`), Em;
```

#### 116. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L729` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L729) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L729)

```diff
-           } else if (pw === sw.nb.KeepAliveDue) {
+           } else if (tm === dm.gb.KeepAliveDue) {
```

#### 117. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L731) · [Before (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L731)

```diff
-             if (Ww > sw.Vb) return this.crash(Rw, `KeepAliveDue at ${Cw} of ${Ww} bytes`), zw;
+             if (Pm > dm.Ib) return this.crash(ym, `KeepAliveDue at ${Fm} of ${Pm} bytes`), Em;
```

#### 118. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L733-L734` → after: `L733-L734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L733-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L733-L734) · [Before (L733-L734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L733-L734)

```diff
-           } else if (pw === sw.nb.ConnectionState) {
-             if (Ww !== sw.L) return this.crash(Rw, `ConnectionState at ${Cw} of ${Ww} bytes`), zw;
+           } else if (tm === dm.gb.ConnectionState) {
+             if (Pm !== dm.A) return this.crash(ym, `ConnectionState at ${Fm} of ${Pm} bytes`), Em;
```

#### 119. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L741-L742` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L741-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L741-L742) · [Before (L741-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L741-L742)

```diff
-           } else if (pw === sw.nb.EnvLighting || pw === sw.nb.SkyImages) {
-             if (Ww !== (pw === sw.nb.EnvLighting ? sw.hb : sw.Pd)) return this.crash(Rw, `event ${pw} at ${Cw} of ${Ww} bytes`), zw;
+           } else if (tm === dm.gb.EnvLighting || tm === dm.gb.SkyImages) {
+             if (Pm !== (tm === dm.gb.EnvLighting ? dm._ : dm.Hd)) return this.crash(ym, `event ${tm} at ${Fm} of ${Pm} bytes`), Em;
```

#### 120. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L747-L748` → after: `L747-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L747-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L747-L748) · [Before (L747-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L747-L748)

```diff
-           } else if (pw === sw.nb.ReconnectGrace) {
-             if (Ww !== sw.Jc) return this.crash(Rw, `ReconnectGrace at ${Cw} of ${Ww} bytes`), zw;
+           } else if (tm === dm.gb.ReconnectGrace) {
+             if (Pm !== dm.Ec) return this.crash(ym, `ReconnectGrace at ${Fm} of ${Pm} bytes`), Em;
```

#### 121. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L753-L754` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L753-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L753-L754) · [Before (L753-L754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L753-L754)

```diff
-               sessionBased: 0 !== (ww & sw.id.SessionBased),
-               replayOffer: 0 !== (ww & sw.id.ReplayOffer)
+               sessionBased: 0 !== (mm & dm.cd.SessionBased),
+               replayOffer: 0 !== (mm & dm.cd.ReplayOffer)
```

#### 122. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L757) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L757)

```diff
-           Cw = ww + (0, sw._e)(Ww)
+           Fm = mm + (0, dm.Pe)(Pm)
```

#### 123. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L773-L775` → after: `L773-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L773-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L773-L775) · [Before (L773-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L773-L775)

```diff
-         this.forEachOut(Ew, "net-out", sw.Bb.NetOutPtr, sw.Bb.NetOutLen, sw.jc, 0, ((dw, xw, Kw, ow) => {
-           const vw = (0, sw.Ue)(xw);
-           vw === sw.nc.Frame ? ww((0, sw.Qe)(xw), Kw) : this.crash(Ew, `net-out record at ${ow} is kind ${vw}, not a frame`)
+         this.forEachOut(qm, "net-out", dm.ub.NetOutPtr, dm.ub.NetOutLen, dm.kc, 0, ((Hm, Um, xm, Am) => {
+           const Dm = (0, dm.Ie)(Um);
+           Dm === dm.oc.Frame ? mm((0, dm.Ee)(Um), xm) : this.crash(qm, `net-out record at ${Am} is kind ${Dm}, not a frame`)
```

#### 124. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L779` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L779) · [Before (L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L779)

```diff
-         this.forEachOut(fw, "worker-out", sw.Bb.WorkerOutPtr, sw.Bb.WorkerOutLen, sw.je, 4, ((dw, xw, Kw, ow) => {
+         this.forEachOut(cm, "worker-out", dm.ub.WorkerOutPtr, dm.ub.WorkerOutLen, dm.Yd, 4, ((Hm, Um, xm, Am) => {
```

#### 125. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L781) · [Before (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L781)

```diff
-             Ow = vw === sw.Be.Init ? this.initOf(Kw, ow) : Kw;
+             Bm = Dm === dm.me.Init ? this.initOf(xm, Am) : xm;
```

#### 126. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L787-L788` → after: `L787-L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L787-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L787-L788) · [Before (L787-L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L787-L788)

```diff
-         if (ww.byteLength !== sw.Fb) return this.crash(fw, `worker-out Init record at ${dw} is ${ww.byteLength} bytes, not a view`), null;
-         const Kw = new DataView(ww.buffer, ww.byteOffset, sw.Fb),
+         if (mm.byteLength !== dm.vb) return this.crash(cm, `worker-out Init record at ${Hm} is ${mm.byteLength} bytes, not a view`), null;
+         const xm = new DataView(mm.buffer, mm.byteOffset, dm.vb),
```

#### 127. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L791) · [Before (L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L791)

```diff
-         return ow + vw > xw.byteLength ? (this.crash(fw, `worker-out Init record at ${dw} names ${vw} bytes at ${ow} outside ${xw.byteLength} bytes of memory`), null) : new Uint8Array(xw, ow, vw)
+         return Am + Dm > Um.byteLength ? (this.crash(cm, `worker-out Init record at ${Hm} names ${Dm} bytes at ${Am} outside ${Um.byteLength} bytes of memory`), null) : new Uint8Array(Um, Am, Dm)
```

#### 128. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L800) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L800)

```diff
-         if (Sw % 4 !== 0 || Sw + Cw > Hw.byteLength) return void this.crash(ww, `${dw} of ${Cw} bytes at ${Sw} outside ${Hw.byteLength} bytes of memory`);
+         if (Lm % 4 !== 0 || Lm + Fm > hm.byteLength) return void this.crash(mm, `${Hm} of ${Fm} bytes at ${Lm} outside ${hm.byteLength} bytes of memory`);
```

#### 129. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L806` → after: `L806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L806) · [Before (L806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L806)

```diff
-           if (Kw < 0 || Kw > Cw - xw) return void this.crash(ww, `${dw} record at ${mw} overruns its ${Cw} bytes`);
+           if (xm < 0 || xm > Fm - Um) return void this.crash(mm, `${Hm} record at ${am} overruns its ${Fm} bytes`);
```

#### 130. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L808` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L808) · [Before (L808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L808)

```diff
-           mw = xw + (0, sw._e)(Kw)
+           am = Um + (0, dm.Pe)(xm)
```

#### 131. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L814-L815` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L814-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L814-L815) · [Before (L814-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L814-L815)

```diff
-           xw = dw[sw.Bb.EventsPtr],
-           Kw = dw[sw.Bb.EventsLen];
+           Um = Hm[dm.ub.EventsPtr],
+           xm = Hm[dm.ub.EventsLen];
```

#### 132. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L818` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L818) · [Before (L818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L818)

```diff
-         if (xw % 4 !== 0 || xw + Kw > ow.byteLength) return void this.crash(Rw, `events of ${Kw} bytes at ${xw} outside ${ow.byteLength} bytes of memory`);
+         if (Um % 4 !== 0 || Um + xm > Am.byteLength) return void this.crash(ym, `events of ${xm} bytes at ${Um} outside ${Am.byteLength} bytes of memory`);
```

#### 133. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L822) · [Before (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L822)

```diff
-           const dw = Ow + sw.kb,
+           const Hm = Bm + dm.cb,
```

#### 134. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L825-L826` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L825-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L825-L826) · [Before (L825-L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L825-L826)

```diff
-           if (xw < 0 || ow > Kw - dw) return void this.crash(Rw, `event record at ${Ow} overruns its ${Kw} bytes`);
-           ww(65535 & xw, vw, dw, ow), Ow = dw + (0, sw._e)(ow)
+           if (Um < 0 || Am > xm - Hm) return void this.crash(ym, `event record at ${Bm} overruns its ${xm} bytes`);
+           mm(65535 & Um, Dm, Hm, Am), Bm = Hm + (0, dm.Pe)(Am)
```

#### 135. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L830) · [Before (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L830)

```diff
-         dw instanceof Kw.e ? this.crash(Rw, dw.message) : this.crash(ww, dw)
+         Hm instanceof xm.b ? this.crash(ym, Hm.message) : this.crash(mm, Hm)
```

#### 136. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L850) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L850)

```diff
-         return null !== dw && (ww.chunksReceived = dw[sw._b.ChunksReceived], ww.chunksCancelled = this.headerView()[sw.Bb.ChunksCancelled], ww.chunksStored = dw[sw._b.ChunksStored], ww.jobsSent = dw[sw._b.JobsSent], ww.jobsDone = dw[sw._b.JobsDone], ww.jobsInFlight = dw[sw._b.Job … [truncated]
+         return null !== Hm && (mm.chunksReceived = Hm[dm.Qb.ChunksReceived], mm.chunksCancelled = this.headerView()[dm.ub.ChunksCancelled], mm.chunksStored = Hm[dm.Qb.ChunksStored], mm.jobsSent = Hm[dm.Qb.JobsSent], mm.jobsDone = Hm[dm.Qb.JobsDone], mm.jobsInFlight = Hm[dm.Qb.Job … [truncated]
```

#### 137. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L854` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L854) · [Before (L854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L854)

```diff
-         return null !== dw && (ww.results = dw[sw._b.WorldgenResults], ww.workerMs = dw[sw._b.WorldgenWorkerMs], ww.Vb = dw[sw._b.WorldgenKept], ww.replaced = dw[sw._b.WorldgenReplaced], !0)
+         return null !== Hm && (mm.results = Hm[dm.Qb.WorldgenResults], mm.workerMs = Hm[dm.Qb.WorldgenWorkerMs], mm.Gh = Hm[dm.Qb.WorldgenKept], mm.replaced = Hm[dm.Qb.WorldgenReplaced], !0)
```

#### 138. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L858) · [Before (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L858)

```diff
-         return null !== dw && (ww.chunksWanted = dw[sw._b.ChunksWanted], ww.jobsOpen = dw[sw._b.JobsInFlight] + dw[sw._b.JobsQueued], ww.jobsDone = dw[sw._b.JobsDone], !0)
+         return null !== Hm && (mm.chunksWanted = Hm[dm.Qb.ChunksWanted], mm.jobsOpen = Hm[dm.Qb.JobsInFlight] + Hm[dm.Qb.JobsQueued], mm.jobsDone = Hm[dm.Qb.JobsDone], !0)
```

#### 139. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L863-L868` → after: `L863-L868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR863) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L863-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L863-L868) · [Before (L863-L868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L863-L868)

```diff
-           received: ww[sw._b.ChunksReceived],
-           Sw: this.headerView()[sw.Bb.ChunksCancelled],
-           stored: ww[sw._b.ChunksStored],
-           generated: ww[sw._b.WorldgenResults],
-           requestsWaiting: ww[sw._b.RequestsWaiting],
-           oldestRequestMs: ww[sw._b.OldestRequestMs]
+           received: mm[dm.Qb.ChunksReceived],
+           Pm: this.headerView()[dm.ub.ChunksCancelled],
+           stored: mm[dm.Qb.ChunksStored],
+           generated: mm[dm.Qb.WorldgenResults],
+           requestsWaiting: mm[dm.Qb.RequestsWaiting],
+           oldestRequestMs: mm[dm.Qb.OldestRequestMs]
```

#### 140. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L873` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L873) · [Before (L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L873)

```diff
-         const xw = null !== (ww = null === (dw = this.loadCountWords()) || void 0 === dw ? void 0 : dw[sw._b.ViewQueuedPrograms]) && void 0 !== ww ? ww : 0;
+         const Um = null !== (mm = null === (Hm = this.loadCountWords()) || void 0 === Hm ? void 0 : Hm[dm.Qb.ViewQueuedPrograms]) && void 0 !== mm ? mm : 0;
```

#### 141. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L878) · [Before (L878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L878)

```diff
-         return null === xw ? null : [xw[sw._b.FirstViewLinkMs], xw[sw._b.FirstViewTerrainMs], xw[sw._b.FirstViewHeldMs], xw[sw._b.FirstViewOtherMs], xw[sw._b.FirstViewGaps], xw[sw._b.FirstViewGapMs], ww, dw]
+         return null === Um ? null : [Um[dm.Qb.FirstViewLinkMs], Um[dm.Qb.FirstViewTerrainMs], Um[dm.Qb.FirstViewHeldMs], Um[dm.Qb.FirstViewOtherMs], Um[dm.Qb.FirstViewGaps], Um[dm.Qb.FirstViewGapMs], mm, Hm]
```

#### 142. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L882) · [Before (L882)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L882)

```diff
-         const ww = this.core.VD();
+         const mm = this.core.dk();
```

#### 143. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L885) · [Before (L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L885)

```diff
-         return dw !== this.loadCountsBuffer && (this.loadCountsBuffer = dw, this.loadCounts = new Uint32Array(dw, ww, sw.Xb)), this.loadCounts
+         return Hm !== this.loadCountsBuffer && (this.loadCountsBuffer = Hm, this.loadCounts = new Uint32Array(Hm, mm, dm.Mb)), this.loadCounts
```

#### 144. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L889` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR889) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L889) · [Before (L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L889)

```diff
-         return ww !== this.headerBuffer && (this.headerBuffer = ww, this.header = new Uint32Array(ww, this.core.e_(), sw.Ab)), this.header
+         return mm !== this.headerBuffer && (this.headerBuffer = mm, this.header = new Uint32Array(mm, this.core.F_(), dm.tb)), this.header
```

#### 145. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L893) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L893)

```diff
-   42441: (ww, dw, xw) => {
+   42687: (mm, Hm, Um) => {
```

#### 146. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L895-L896` → after: `L895-L896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L895-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L895-L896) · [Before (L895-L896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L895-L896)

```diff
-       d: () => Cw,
-       h: () => Hw
+       c: () => Fm,
+       e: () => hm
```

#### 147. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L898-L900` → after: `L898-L900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L898-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L898-L900) · [Before (L898-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L898-L900)

```diff
-     var sw = xw(1693),
-       Kw = xw(6447),
-       ow = xw(42445);
+     var dm = Um(1603),
+       xm = Um(6461),
+       Am = Um(42696);
```

#### 148. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR907) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L907) · [Before (L907)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L907)

```diff
-       ww !== ow.c.Joined ? (Ow ??= dw, Sw ||= null !== Ww) : Ww = dw
+       mm !== Am.d.Joined ? (Bm ??= Hm, Lm ||= null !== Pm) : Pm = Hm
```

#### 149. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L914` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L914) · [Before (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L914)

```diff
-       (0, sw.I)(Sw ? [{
+       (0, dm.D)(Lm ? [{
```

#### 150. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L947` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L947) · [Before (L947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L947)

```diff
-   42445: (ww, dw, xw) => {
+   42696: (mm, Hm, Um) => {
```

#### 151. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L949` → after: `L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR949) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L949) · [Before (L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L949)

```diff
-       c: () => sw
+       d: () => dm
```

#### 152. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L957` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR957) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L957) · [Before (L957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L957)

```diff
-   42451: (ww, dw, xw) => {
+   42704: (mm, Hm, Um) => {
```

#### 153. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L959-L960` → after: `L959-L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L959-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L959-L960) · [Before (L959-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L959-L960)

```diff
-       e: () => vw,
-       g: () => ow
+       d: () => Dm,
+       e: () => Am
```

#### 154. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L962) · [Before (L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L962)

```diff
-     var sw = xw(8244);
+     var dm = Um(8276);
```

#### 155. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L978-L979` → after: `L978-L979`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR978) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L978-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L978-L979) · [Before (L978-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L978-L979)

```diff
-       if (null === ww) return (0, sw.c)();
-       const dw = (0, sw.c)(!ww.scanned);
+       if (null === mm) return (0, dm.e)();
+       const Hm = (0, dm.e)(!mm.scanned);
```

#### 156. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L983) · [Before (L983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L983)

```diff
-   42569: (ww, dw, xw) => {
+   42829: (mm, Hm, Um) => {
```

#### 157. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L993` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L993) · [Before (L993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L993)

```diff
-   42510: (ww, dw, xw) => {
+   42764: (mm, Hm, Um) => {
```

#### 158. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L995-L997` → after: `L995-L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR995) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L995-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L995-L997) · [Before (L995-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L995-L997)

```diff
-       c: () => Sw,
-       f: () => vw,
-       h: () => Ow,
+       e: () => Lm,
+       g: () => Dm,
+       i: () => Bm,
```

#### 159. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1000-L1001` → after: `L1000-L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1000-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L1000-L1001) · [Before (L1000-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L1000-L1001)

```diff
-     var sw = xw(6436),
-       Kw = xw(6430);
+     var dm = Um(6449),
+       xm = Um(6447);
```

#### 160. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1009` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L1009) · [Before (L1009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L1009)

```diff
-         const xw = ww.filter((ww => (0, sw.m)([ww], dw))),
+         const Um = mm.filter((mm => (0, dm.t)([mm], Hm))),
```

#### 161. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1027` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1027) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L1027) · [Before (L1027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L1027)

```diff
-       }(ww) ? `${ww}_spot` : ww
+       }(mm) ? `${mm}_spot` : mm
```

#### 162. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1035` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L1035) · [Before (L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L1035)

```diff
-       return 0 === xw ? dw : `${dw}_levers${xw}`
+       return 0 === Um ? Hm : `${Hm}_levers${Um}`
```

#### 163. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L1038) · [Before (L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L1038)

```diff
-   42097: (ww, dw, xw) => {
+   42338: (mm, Hm, Um) => {
```

#### 164. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1040-L1042` → after: `L1040-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1040-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L1040-L1042) · [Before (L1040-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L1040-L1042)

```diff
-       d: () => Ow,
-       h: () => ow,
-       l: () => Sw
+       c: () => Bm,
+       e: () => Am,
+       g: () => Lm
```

#### 165. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1044` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L1044) · [Before (L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L1044)

```diff
-     var sw = xw(7);
+     var dm = Um(8);
```

#### 166. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1062` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L1062) · [Before (L1062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L1062)

```diff
-         arrayBufferDetached: (0, sw.Q)(null === (dw = (0, sw.M)(xw, "detached")) || void 0 === dw ? void 0 : dw.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+         arrayBufferDetached: (0, dm.Z)(null === (Hm = (0, dm.V)(Um, "detached")) || void 0 === Hm ? void 0 : Hm.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
```

#### 167. `bundles/bloxd.io/chunks/js/308.js` (Changed code · before: `L1075` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37eR1075) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-ce6cf20fc656a75e966af9d19386b0c80cd0ea2233800e4a660e75703d5ce37e) · [After (L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/308.js#L1075) · [Before (L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/308.js#L1075)

```diff
-         return null !== (xw = null === (sw = JSON.stringify(ww)) || void 0 === sw ? void 0 : sw.slice(0, Ww)) && void 0 !== xw ? xw : dw
+         return null !== (Um = null === (dm = JSON.stringify(mm)) || void 0 === dm ? void 0 : dm.slice(0, Pm)) && void 0 !== Um ? Um : Hm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/309.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/309.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868)

#### 1. `bundles/bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-09bdf769a507feb3e5f148f970d708a4e6215e82ff66aaea6a87e8958dbb2868) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/309.js#L4)

```diff
-   42112: (ww, dw, xw) => {
+   42346: (mm, Hm, Um) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 1. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L4)

```diff
-   42146: (ww, dw, xw) => {
+   42384: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L8-L10) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L8-L10)

```diff
-     var sw = xw(42149),
-       Kw = xw(42158),
-       ow = xw(42249);
+     var dm = Um(42386),
+       xm = Um(42394),
+       Am = Um(42476);
```

#### 3. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L13) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L13)

```diff
-       await ow.j.load();
+       await Am.l.load();
```

#### 4. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L17)

```diff
-           colour: null !== (dw = ww.nameColour) && void 0 !== dw ? dw : "default",
+           colour: null !== (Hm = mm.nameColour) && void 0 !== Hm ? Hm : "default",
```

#### 5. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L21) · [Before (L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L21)

```diff
-           OW: null,
+           EB: null,
```

#### 6. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L29) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L29)

```diff
-       const [Ow, Ww] = (0, Kw.b)((0, Kw.f)(sw.e.Nametag, xw), vw, !0);
+       const [Bm, Pm] = (0, xm.b)((0, xm.f)(dm.c.Nametag, Um), Dm, !0);
```

#### 7. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L37)

```diff
-   42119: (ww, dw, xw) => {
+   42350: (mm, Hm, Um) => {
```

#### 8. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L39)

```diff
-       holdPreviewsLow: () => ow.f,
+       holdPreviewsLow: () => Am.h,
```

#### 9. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L41)

```diff
-       pageRenderBackend: () => Iw.P,
+       pageRenderBackend: () => pm.T,
```

#### 10. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L45-L52` → after: `L45-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L45-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L45-L52) · [Before (L45-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L45-L52)

```diff
-     var sw = xw(3805),
-       Kw = xw(39971),
-       ow = xw(42121),
-       vw = xw(42123),
-       Ow = xw(6257),
-       Ww = xw(7057);
-     var Sw = xw(42130),
-       Cw = xw(42136);
+     var dm = Um(3784),
+       xm = Um(40125),
+       Am = Um(42356),
+       Dm = Um(42364),
+       Bm = Um(6256),
+       Pm = Um(7091);
+     var Lm = Um(42369),
+       Fm = Um(42375);
```

#### 11. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L76-L77` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L76-L77) · [Before (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L76-L77)

```diff
-     var Yw = xw(821),
-       tw = xw(5363);
+     var Rm = Um(793),
+       lm = Um(5303);
```

#### 12. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L80-L81` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L80-L81) · [Before (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L80-L81)

```diff
-     var Vw = xw(42146),
-       Iw = xw(42291);
+     var sm = Um(42384),
+       pm = Um(42521);
```

#### 13. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L84-L85` → after: `L84-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L84-L85) · [Before (L84-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L84-L85)

```diff
-         joinedAt: ow.B,
-         playable: ow.E
+         joinedAt: Am.L,
+         playable: Am.M
```

#### 14. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L94) · [Before (L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L94)

```diff
-     const fw = vw.e * Ww.e / Ww.b;
+     const cm = Dm.d * Pm.e / Pm.b;
```

#### 15. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L97) · [Before (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L97)

```diff
-       const mw = Kw.l.openCharacter(ww, "player");
+       const am = xm.h.openCharacter(mm, "player");
```

#### 16. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L110) · [Before (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L110)

```diff
-             (0, ow.d)((() => {
+             (0, Am.e)((() => {
```

#### 17. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L121) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L121)

```diff
-               return null !== dw && (0, Cw.b)(dw.pixels)
+               return null !== Hm && (0, Fm.d)(Hm.pixels)
```

#### 18. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L143)

```diff
-         for (const vw of Yw.y) {
+         for (const Dm of Rm.q) {
```

#### 19. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L145) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L145)

```diff
-           ww.setCosmetic(vw, null !== (sw = dw.cosmetics[vw]) && void 0 !== sw ? sw : (0, tw.d)(vw))
+           mm.setCosmetic(Dm, null !== (dm = Hm.cosmetics[Dm]) && void 0 !== dm ? dm : (0, lm.b)(Dm))
```

#### 20. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L147) · [Before (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L147)

```diff
-         const Kw = Promise.all(Yw.y.map((dw => ww.untilDrawn(dw)))).then((() => {
+         const xm = Promise.all(Rm.q.map((Hm => mm.untilDrawn(Hm)))).then((() => {
```

#### 21. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L159-L160` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L159-L160) · [Before (L159-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L159-L160)

```diff
-       }(mw, dw, ow.d))).then((async ww => {
-         if (!Vw && mw.isReady() && (pw = ww, await Uw() && ww)) return (0, Sw.e)(mw.dev.canvas(), (() => !Vw && mw.isReady()), Ww, Mw, Tw(!1))
+       }(am, Hm, Am.e))).then((async mm => {
+         if (!sm && am.isReady() && (tm = mm, await Zm() && mm)) return (0, Lm.g)(am.dev.canvas(), (() => !sm && am.isReady()), Pm, Im, jm(!1))
```

#### 22. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L165) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L165)

```diff
-           const sw = (0, vw.j)(ww, dw, window.devicePixelRatio, void 0, fw),
+           const dm = (0, Dm.i)(mm, Hm, window.devicePixelRatio, void 0, cm),
```

#### 23. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L171` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L171) · [Before (L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L171)

```diff
-             yw = (0, Ow.h)(yw, ww, dw), mw.setOrbit({
+             Qm = (0, Bm.k)(Qm, mm, Hm), am.setOrbit({
```

#### 24. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L181)

```diff
-             Jw = (0, ow.d)((() => {
+             Xm = (0, Am.e)((() => {
```

#### 25. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L190) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L190)

```diff
-                   if (null === dw || !(0, Cw.b)(dw.pixels)) return null;
+                   if (null === Hm || !(0, Fm.d)(Hm.pixels)) return null;
```

#### 26. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L199) · [Before (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L199)

```diff
-               null !== sw ? Ew = sw : ww > 1 && !Vw && dw(ww - 1)
+               null !== dm ? qm = dm : mm > 1 && !sm && Hm(mm - 1)
```

#### 27. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L212) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L212)

```diff
-   42123: (ww, dw, xw) => {
+   42364: (mm, Hm, Um) => {
```

#### 28. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L215-L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L216) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L215-L216)

```diff
-       h: () => Kw,
-       j: () => vw
+       i: () => Dm
```

#### 29. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/310.js#L223) · [Before (L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/310.js#L223)

```diff
-       let [Kw, vw] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ww, dw], Ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : sw, Ww = Math.min(Number.isFinite(xw) && xw > 0 ? xw : 1, ow);
+       let [xm, Dm] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [mm, Hm], Bm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : dm, Pm = Math.min(Number.isFinite(Um) && Um > 0 ? Um : 1, Am);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (damc28.c01b215b → sc9uua.5741bbec)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (98 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   44812: (ww, dw, xw) => {
+   45100: (mm, Hm, Um) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L6)

```diff
-       c: () => Hw
+       b: () => hm
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L8-L9)

```diff
-     var sw = xw(1696),
-       Kw = xw(1279);
+     var dm = Um(1607),
+       xm = Um(1207);
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L19-L20` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L19-L20) · [Before (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L19-L20)

```diff
-         const xw = Number(null !== (dw = sessionStorage.getItem(Ww)) && void 0 !== dw ? dw : 0);
-         return xw < ("preview" === ww ? Ow : vw) && (sessionStorage.setItem(Ww, String(xw + 1)), !0)
+         const Um = Number(null !== (Hm = sessionStorage.getItem(Pm)) && void 0 !== Hm ? Hm : 0);
+         return Um < ("preview" === mm ? Bm : Dm) && (sessionStorage.setItem(Pm, String(Um + 1)), !0)
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L28)

```diff
-       let xw = null === ww || void 0 === ww || null === (dw = ww.uB) || void 0 === dw ? void 0 : dw.call(ww);
+       let Um = null === mm || void 0 === mm || null === (Hm = mm.Iw) || void 0 === Hm ? void 0 : Hm.call(mm);
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L31)

```diff
-         const [, dw, Ww, Hw, bw, mw] = null !== (vw = Sw.exec(xw)) && void 0 !== vw ? vw : [];
+         const [, Hm, Pm, hm, bm, am] = null !== (Dm = Lm.exec(Um)) && void 0 !== Dm ? Dm : [];
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L39)

```diff
-         }), xw = null === ww || void 0 === ww || null === (Ow = ww.uB) || void 0 === Ow ? void 0 : Ow.call(ww)
+         }), Um = null === mm || void 0 === mm || null === (Bm = mm.Iw) || void 0 === Bm ? void 0 : Bm.call(mm)
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L43)

```diff
-   44799: (ww, dw, xw) => {
+   45089: (mm, Hm, Um) => {
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L45) · [Before (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L45)

```diff
-       b: () => vw,
+       c: () => Dm,
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L48-L49) · [Before (L48-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L48-L49)

```diff
-     var sw = xw(3246),
-       Kw = xw(156);
+     var dm = Um(3181),
+       xm = Um(144);
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L52)

```diff
-       return null !== ww.gameSource && (0, sw.q)(dw, ww.gameSource)
+       return null !== mm.gameSource && (0, dm.k)(Hm, mm.gameSource)
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L57` → after: `L57`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L57) · [Before (L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L57)

```diff
-       const xw = (0, Kw.m)(dw) ? (0, Kw.v)(dw) : null;
+       const Um = (0, xm.i)(Hm) ? (0, xm.r)(Hm) : null;
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L61)

```diff
-   44715: (ww, dw, xw) => {
+   45010: (mm, Hm, Um) => {
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L63) · [Before (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L63)

```diff
-       e: () => Sw
+       c: () => Lm
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L65) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L65)

```diff
-     var sw = xw(460);
+     var dm = Um(456);
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L120-L121` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L120-L121) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L120-L121)

```diff
-     var vw = xw(44721),
-       Ow = xw(42541);
+     var Dm = Um(45013),
+       Bm = Um(42796);
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L123-L129` → after: `L123-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L123-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L123-L129) · [Before (L123-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L123-L129)

```diff
-       const dw = await (0, vw.m)({
-         Helmet: xw(44763),
-         Chestplate: xw(44772),
-         Gauntlets: xw(44778),
-         Leggings: xw(44783),
-         Boots: xw(44787)
-       } [sw.d[ww]]);
+       const Hm = await (0, Dm.l)({
+         Helmet: Um(45050),
+         Chestplate: Um(45059),
+         Gauntlets: Um(45067),
+         Leggings: Um(45070),
+         Boots: Um(45075)
+       } [dm.c[mm]]);
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L131) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L131)

```diff
-         return (0, Ow.q)(dw)
+         return (0, Bm.n)(Hm)
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L139-L140) · [Before (L139-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L139-L140)

```diff
-           dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vw.v,
-           xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vw.r;
+           Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dm.u,
+           Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dm.q;
```

#### 20. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L144-L145` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L144-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L144-L145) · [Before (L144-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L144-L145)

```diff
-         for (let ww = 0; ww < sw.d.length; ww++) this.part(ww).catch((dw => {
-           console.warn(`The grayscale armour ${sw.d[ww]} image didn't decode ahead of use`, dw)
+         for (let mm = 0; mm < dm.c.length; mm++) this.part(mm).catch((Hm => {
+           console.warn(`The grayscale armour ${dm.c[mm]} image didn't decode ahead of use`, Hm)
```

#### 21. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L166) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L166)

```diff
-         const Hw = `grayscale armour ${sw.d[ww]}`,
+         const hm = `grayscale armour ${dm.c[mm]}`,
```

#### 22. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L175) · [Before (L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L175)

```diff
-           throw new vw.g("decode", Hw, {
+           throw new Dm.e("decode", hm, {
```

#### 23. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L189) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L189)

```diff
-           throw this.decoded.delete(ww), dw instanceof vw.g ? dw : new vw.g("decode", `grayscale armour ${sw.d[ww]}`, {
+           throw this.decoded.delete(mm), Hm instanceof Dm.e ? Hm : new Dm.e("decode", `grayscale armour ${dm.c[mm]}`, {
```

#### 24. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L197) · [Before (L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L197)

```diff
-   44646: (ww, dw, xw) => {
+   44921: (mm, Hm, Um) => {
```

#### 25. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L199) · [Before (L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L199)

```diff
-       d: () => Hw
+       c: () => hm
```

#### 26. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L201-L206` → after: `L201-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L201-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L201-L206) · [Before (L201-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L201-L206)

```diff
-     var sw = xw(7494),
-       Kw = xw(1065),
-       ow = xw(30),
-       vw = xw(1061),
-       Ow = xw(6482),
-       Ww = xw(42291);
+     var dm = Um(7503),
+       xm = Um(986),
+       Am = Um(25),
+       Dm = Um(977),
+       Bm = Um(6504),
+       Pm = Um(42521);
```

#### 27. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L228` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L228) · [Before (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L228)

```diff
-             qB: vw
+             mw: Dm
```

#### 28. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L273) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L273)

```diff
-         const ow = !0 === this.enabled && !0 === (null === ww || void 0 === ww || null === (xw = (Kw = ww).cL) || void 0 === xw ? void 0 : xw.call(Kw));
+         const Am = !0 === this.enabled && !0 === (null === mm || void 0 === mm || null === (Um = (xm = mm).FY) || void 0 === Um ? void 0 : Um.call(xm));
```

#### 29. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L276) · [Before (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L276)

```diff
-           since: null !== (vw = this.frameAt) && void 0 !== vw ? vw : 0,
+           since: null !== (Dm = this.frameAt) && void 0 !== Dm ? Dm : 0,
```

#### 30. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L278) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L278)

```diff
-         }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== dw && (0, sw.r)(dw) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
+         }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== Hm && (0, dm.t)(Hm) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
```

#### 31. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L289) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L289)

```diff
-         return null !== (ww = this.fellBack) && void 0 !== ww ? ww : this.heldBack
+         return null !== (mm = this.fellBack) && void 0 !== mm ? mm : this.heldBack
```

#### 32. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L292-L296` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L292-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L292-L296) · [Before (L292-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L292-L296)

```diff
-       on: Ow.h,
-       hidden: ww => "hidden" === (0, vw.j)((0, Kw.h)(), ww),
-       restoresSkipped: () => (0, Ww.bb)(),
-       adapterRestoreLost: () => (0, Ww._)(),
-       drewAt: () => (0, Kw.h)(),
+       on: Bm.f,
+       hidden: mm => "hidden" === (0, Dm.j)((0, xm.i)(), mm),
+       restoresSkipped: () => (0, Pm.db)(),
+       adapterRestoreLost: () => (0, Pm.bb)(),
+       drewAt: () => (0, xm.i)(),
```

#### 33. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L300) · [Before (L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L300)

```diff
-       readLog: () => ow.k.getItem(Sw),
+       readLog: () => Am.f.getItem(Lm),
```

#### 34. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR302) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/91c3d96f2826ecad4eed5eb341457d773bb44d01...build/bloxd.io/sc9uua.5741bbec#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/sc9uua.5741bbec/bundles/bloxd.io/chunks/js/311.js#L302) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/91c3d96f2826ecad4eed5eb341457d773bb44d01/bundles/bloxd.io/chunks/js/311.js#L302)

```diff
-         ow.k.setItem(Sw, ww)
+         Am.f.setItem(Lm, mm)
```
