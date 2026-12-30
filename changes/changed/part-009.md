# Changed — Bundle Modifications Report (Part 009 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `9 / 182` (**339** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 33. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1011` → after: `L510-L517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L510-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L510-L517) · [Before (L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1011)

```diff
-     const dm = 1 / .6;
+     var am = Qm(10870),
+       Xm = Qm(433),
+       Om = Qm(1994),
+       nm = Qm(102),
+       gm = Qm(1397),
+       Ym = Qm(10867);
+     const cm = "~potg",
+       Km = "~start";
```

#### 34. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1013-L1018` → after: `L519-L524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L519-L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L519-L524) · [Before (L1013-L1018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1013-L1018)

```diff
-     function xm(mm, Hm, Um) {
-       return {
-         at: mm,
-         colours: [Hm, Um],
-         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
-       }
+     function ym(mm, xm) {
+       const {
+         from: Qm,
+         followEntityId: Xm
+       } = xm, Om = null !== Xm && am.e.test(Xm) ? `~${Xm}` : "";
+       return "start" === Qm ? "" === Om ? mm : `${mm}${Km}${Om}` : `${mm}${cm}${Om}`
```

#### 35. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1024-L1090` → after: `L527-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L527-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L527-L539) · [Before (L1024-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1024-L1090)

```diff
-     function Dm(mm) {
-       const [
-         [Hm, Um, dm],
-         [xm, Am, Dm]
-       ] = mm.colours, [Bm, Pm] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, Lm = {
-         minColor: [Hm, Um, dm, Bm],
-         maxColor: [xm, Am, Dm, Pm]
-       }, Fm = [{
-         timeFraction: 0,
-         ...Lm
-       }];
-       return mm.hold && Fm.push({
-         timeFraction: mm.hold,
-         ...Lm
-       }), Fm.push({
-         timeFraction: 1,
- ... (51 more removed lines; see GitHub link above)
+     function em() {
+       const mm = nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM);
+       return null === mm ? null : (nm.currentUrl.removeSearchParam(nm.MATCH_REPLAY_PARAM), function(mm) {
+         const xm = mm.includes(Km),
+           Qm = xm ? Km : cm,
+           Xm = mm.indexOf(Qm),
+           Om = Xm < 0 ? mm : mm.slice(0, Xm);
+         if (!(0, am.j)(Om)) return null;
+         if (Xm < 0) return {
+           key: Om,
+           start: {
+             from: "start",
+             followEntityId: null
```

#### 36. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1092-L1104` → after: `L541-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L541-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L541-L550) · [Before (L1092-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1092-L1104)

```diff
-         }(this.style, this.capacity), {
-           pos: Hm,
-           half: this.half
-         });
-         return xm.isLive() ? (this.retryFrames = 0, this.particles = xm, xm) : (xm.dispose(), this.failedFrame = Um, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
-       }
-       hide() {
-         this.hidden = !0, this.dispose()
-       }
-       dispose() {
-         var mm;
-         null === (mm = this.particles) || void 0 === mm || mm.stop(), this.particles = null, this.retryFrames = 0
-       }
+         };
+         const nm = mm.slice(Xm + Qm.length);
+         return "" === nm || nm.startsWith("~") ? {
+           key: Om,
+           start: {
+             from: xm ? "start" : "playOfTheGame",
+             followEntityId: am.e.test(nm.slice(1)) ? nm.slice(1) : null
+           }
+         } : null
+       }(mm))
```

#### 37. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1116-L1117` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L554) · [Before (L1116-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1116-L1117)

```diff
-       return "undefined" !== typeof window && (mm = (0, xm.isMobile)(), Hm = (0, dm.d)(), mm && null !== Hm && Am.has(Hm));
-       var mm, Hm
+       return nm.currentUrl.getSearchParam(nm.MATCH_REPLAY_PARAM)
```

#### 38. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1137-L1163` → after: `L558-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L558-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L558-L579) · [Before (L1137-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1137-L1163)

```diff
-       const Hm = dm.k[mm];
-       return !!Hm && mm !== dm.c && !Hm.model && !Hm.zb && !1 !== Hm.solid && !Hm.jV
-     }
-     class Pm {
-       constructor(mm) {
-         this.model = mm, this.reshapeOffsets = [...Dm, [0, -1, 0]]
-       }
-       handles(mm) {
-         const Hm = dm.k[mm];
-         return (null === Hm || void 0 === Hm ? void 0 : Hm.model) === this.model && void 0 !== Hm.attachedTop
-       }
-       affects(mm) {
-         return this.handles(mm) || Bm(mm) || (0, Am.p)(dm.k[mm])
-       }
-       shape(mm, Hm, Um, Dm, Pm) {
-         let Lm = this.handles(mm(Hm, Um + 1, Dm)) ? xm.l : 0;
- ... (11 more removed lines; see GitHub link above)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fm();
+       if (null === xm) return mm;
+       const Qm = new URL(mm, window.location.origin);
+       return Qm.searchParams.set(nm.MATCH_REPLAY_PARAM, xm), Qm.pathname + Qm.search + Qm.hash
+     }
+     async function Vm(mm) {
+       (0, Ym.l)(Ym.d.matchDownloading);
+       try {
+         return {
+           bytes: await Om.b.getMatchReplay(await gm.userContextManager.getCurrentUserContext(), mm),
+           source: {
+             fileName: mm.slice(mm.lastIndexOf("/") + 1),
+             matchKey: mm
+           }
+         }
+       } catch (xm) {
+ ... (6 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1167` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L583) · [Before (L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1167)

```diff
-   8639: (mm, Hm, Um) => {
+   10867: (mm, xm, Qm) => {
```

#### 40. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1172-L1173` → after: `L587-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L587-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L587-L588) · [Before (L1172-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1172-L1173)

```diff
-       k: () => Pm,
-       m: () => Dm
+       l: () => Km,
+       o: () => Ym
```

#### 41. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1175-L1176` → after: `L590-L592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L590-L592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L590-L592) · [Before (L1175-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1175-L1176)

```diff
-     const dm = ["sine", "triangle", "square", "sawtooth"],
-       xm = 55,
+     var am = Qm(23);
+     const Xm = 1500,
+       Om = 1e3,
```

#### 42. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1178-L1193` → after: `L594-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L594-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L594-L596) · [Before (L1178-L1193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1178-L1193)

```diff
-         soft: {
-           waveform: "sine",
-           pitchHz: 300,
-           glideSemitones: -.5,
-           durationMs: 80,
-           attackMs: 6,
-           releaseMs: 18,
-           lowpassHz: null,
-           volume: .6,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 3.5,
-             exclaimLiftSemitones: 1.5
-           },
-           syllableMs: 60
+         recordingStarted: {
+           text: "Started recording",
+           type: "Success"
```

#### 43. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1195-L1210` → after: `L598-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L598-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L598-L600) · [Before (L1195-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1195-L1210)

```diff
-         regular: {
-           waveform: "triangle",
-           pitchHz: 195,
-           glideSemitones: -.6,
-           durationMs: 70,
-           attackMs: 2,
-           releaseMs: 12,
-           lowpassHz: null,
-           volume: 1,
-           intonation: {
-             variationSemitones: 1.5,
-             declineSemitones: 2,
-             questionRiseSemitones: 4,
-             exclaimLiftSemitones: 2
-           },
-           syllableMs: 52
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
```

#### 44. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1212-L1227` → after: `L602-L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L602-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L602-L604) · [Before (L1212-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1212-L1227)

```diff
-         dark: {
-           waveform: "sawtooth",
-           pitchHz: 80,
-           glideSemitones: -.6,
-           durationMs: 85,
-           attackMs: 6,
-           releaseMs: 16,
-           lowpassHz: 420,
-           volume: 1.05,
-           intonation: {
-             variationSemitones: 1,
-             declineSemitones: 3.5,
-             questionRiseSemitones: 2.5,
-             exclaimLiftSemitones: 1
-           },
-           syllableMs: 64
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
```

#### 45. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1229-L1244` → after: `L606-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L606-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L606-L608) · [Before (L1229-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1229-L1244)

```diff
-         "high-pitched": {
-           waveform: "triangle",
-           pitchHz: 300,
-           glideSemitones: -.8,
-           durationMs: 55,
-           attackMs: 2,
-           releaseMs: 10,
-           lowpassHz: null,
-           volume: .8,
-           intonation: {
-             variationSemitones: 2.2,
-             declineSemitones: 2,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 3
-           },
-           syllableMs: 44
+         clipSaved: {
+           text: "Clip saved",
+           type: "Success"
```

#### 46. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1246-L1261` → after: `L610-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L610-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L610-L612) · [Before (L1246-L1261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1246-L1261)

```diff
-         gruff: {
-           waveform: "sawtooth",
-           pitchHz: 105,
-           glideSemitones: -.8,
-           durationMs: 75,
-           attackMs: 4,
-           releaseMs: 14,
-           lowpassHz: 900,
-           volume: .85,
-           intonation: {
-             variationSemitones: 1.2,
-             declineSemitones: 3,
-             questionRiseSemitones: 3,
-             exclaimLiftSemitones: 2
-           },
-           syllableMs: 58
+         limitReached: {
+           text: "Your recording reached its size limit, so it was saved.",
+           type: "Warning"
```

#### 47. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1263-L1278` → after: `L614-L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L614-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L614-L616) · [Before (L1263-L1278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1263-L1278)

```diff
-         lively: {
-           waveform: "square",
-           pitchHz: 230,
-           glideSemitones: .6,
-           durationMs: 55,
-           attackMs: 2,
-           releaseMs: 10,
-           lowpassHz: 2400,
-           volume: .5,
-           intonation: {
-             variationSemitones: 2.6,
-             declineSemitones: 1.5,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 3.5
-           },
-           syllableMs: 44
+         recordingDiscarded: {
+           text: "Your recording stopped and couldn't be saved.",
+           type: "Error"
```

#### 48. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1280-L1295` → after: `L618-L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L618-L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L618-L621) · [Before (L1280-L1295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1280-L1295)

```diff
-         posh: {
-           waveform: "triangle",
-           pitchHz: 175,
-           glideSemitones: 1.2,
-           durationMs: 90,
-           attackMs: 6,
-           releaseMs: 20,
-           lowpassHz: 2e3,
-           volume: 1,
-           intonation: {
-             variationSemitones: 2,
-             declineSemitones: 4,
-             questionRiseSemitones: 5,
-             exclaimLiftSemitones: 2.5
-           },
-           syllableMs: 60
+         recordingTurnedOff: {
+           text: "This game turned off recording, so your recording was discarded",
+           type: "Error",
+           timeoutMs: 3e3
```

#### 49. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1297-L1312` → after: `L623-L699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L623-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L623-L699) · [Before (L1297-L1312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1297-L1312)

```diff
-         mechanical: {
-           waveform: "square",
-           pitchHz: 140,
-           glideSemitones: 0,
-           durationMs: 60,
-           attackMs: 0,
-           releaseMs: 4,
-           lowpassHz: 1400,
-           volume: .55,
-           intonation: {
-             variationSemitones: 0,
-             declineSemitones: 0,
-             questionRiseSemitones: 0,
-             exclaimLiftSemitones: 0
-           },
-           syllableMs: 62
+         recordingFailed: {
+           text: "Your recording couldn't be saved, so try again.",
+           type: "Error"
+         },
+         clipFailed: {
+           text: "Your clip couldn't be saved, so try again.",
+           type: "Error"
+         },
+         clipEmpty: {
+           text: "Clip buffer is empty",
+           type: "Error"
+         },
+         clippingNotOn: {
+           text: "Clipping is not enabled",
+           type: "Error"
+         },
+ ... (61 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1314` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L701-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L701-L702) · [Before (L1314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1314)

```diff
-       };
+       },
+       gm = new Set(Object.values(nm).filter((mm => "Error" === mm.type)).map((mm => mm.text)));
```

#### 51. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1317` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L705) · [Before (L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1317)

```diff
-       return "string" !== typeof mm ? mm : Object.hasOwn(Am, mm) ? Am[mm] : null
+       return mm instanceof Error && gm.has(mm.message) ? mm.message : void 0
```

#### 52. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1320-L1321` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R708) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L708-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L708-L709) · [Before (L1320-L1321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1320-L1321)

```diff
-     function Bm(mm, Hm, Um) {
-       return Math.min(Um, Math.max(Hm, mm))
+     function cm(mm) {
+       am.k.LK("hideBottomMessage", mm.text)
```

#### 53. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L1325-L1346` → after: `L713-L764`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L713-L764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/133.js#L713-L764) · [Before (L1325-L1346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/133.js#L1325-L1346)

```diff
-       const Hm = Bm(mm.durationMs, 10, 500),
-         Um = Bm(mm.attackMs, 0, Hm),
-         {
-           intonation: xm
-         } = mm;
-       return {
-         waveform: dm.includes(mm.waveform) ? mm.waveform : "sine",
-         pitchHz: Bm(mm.pitchHz, 20, 4e3),
-         glideSemitones: Bm(mm.glideSemitones, -24, 24),
-         durationMs: Hm,
-         attackMs: Um,
-         releaseMs: Bm(mm.releaseMs, 0, Hm - Um),
-         lowpassHz: null === mm.lowpassHz ? null : Bm(mm.lowpassHz, 20, 2e4),
-         volume: Bm(mm.volume, 0, 2),
-         intonation: {
-           variationSemitones: Bm(xm.variationSemitones, 0, 6),
- ... (6 more removed lines; see GitHub link above)
+       var xm;
+       const Qm = null !== (xm = mm.timeoutMs) && void 0 !== xm ? xm : "Error" === mm.type ? Xm : Om;
+       am.k.LK("showBottomMessage", {
+         message: mm.text,
+         timeoutLength: Qm,
+         type: mm.type
+       })
+     }
+   },
+   8563: (mm, xm, Qm) => {
+     function am(mm) {
+       return `#${[0,1,2].map((xm=>Math.round(Math.min(255,Math.max(0,mm[xm]))).toString(16).padStart(2,"0"))).join("")}`
+     }
+ 
+     function Xm(mm) {
+       return [parseInt(mm.slice(1, 3), 16), parseInt(mm.slice(3, 5), 16), parseInt(mm.slice(5, 7), 16)]
+ ... (36 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L4-L7) · [Before (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L4-L13)

```diff
-   8652: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       Howl: () => xm.Howl,
-       Howler: () => xm.Howler,
-       howlerOutput: () => Pm,
-       howlerResumed: () => Qm,
-       musicOutput: () => pm,
-       readyAudioContext: () => cm,
-       resumeHowler: () => Km,
-       whenAudioOutput: () => lm
+   8583: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Um,
+       i: () => hm
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L9-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L9-L28) · [Before (L15-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L15-L19)

```diff
-     var dm, xm = Um(8656),
-       Am = Um(1147),
-       Dm = Um(7851);
-     const Bm = xm.Howler,
-       Pm = Bm;
+     var am = Qm(8591),
+       Xm = Qm(454);
+     const Om = 120,
+       nm = 260,
+       gm = 1.15,
+       Ym = 1.2,
+       cm = 2,
+       Km = 1.08,
+       ym = .8,
+       em = .95,
+       Fm = 8,
+       bm = "[\"')\\]\u300d\u300f\uff09]*",
+       Vm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${bm}$`),
+       Dm = new RegExp(`[?\uff1f]${bm}$`),
+       um = new RegExp(`[!\uff01]${bm}$`),
+       Pm = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L21-L29` → after: `L30-L207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L30-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L30-L207) · [Before (L21-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L21-L29)

```diff
-     function Lm() {
-       var mm, Hm;
-       if (Bm.ctx || !Bm.usingWebAudio || "undefined" === typeof AudioContext || !(0, Dm.i)()) return;
-       const Um = navigator.audioSession;
-       let dm;
-       "auto" === (null === Um || void 0 === Um ? void 0 : Um.type) && (Um.type = "ambient");
-       try {
-         dm = new AudioContext({
-           sampleRate: 44100
+     function km(mm) {
+       let xm = 2166136261;
+       for (let Qm = 0; Qm < mm.length; Qm++) xm ^= mm.charCodeAt(Qm), xm = Math.imul(xm, 16777619);
+       return (xm >>> 0) / 4294967295 * 2 - 1
+     }
+ 
+     function om(mm) {
+       var xm;
+       if (Jm.test(mm)) return 1;
+       const Qm = mm.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         am = Qm.replace(/[^0-9]/g, "");
+       if (am.length > 0 && !/\p{L}/u.test(Qm)) return Math.min(am.length, 4);
+       const Xm = null !== (xm = Qm.match(Zm)) && void 0 !== xm ? xm : [];
+       if (0 === Xm.length) {
+         var Om, nm;
+         const mm = null !== (Om = null === (nm = Qm.match(/\p{L}/gu)) || void 0 === nm ? void 0 : nm.length) && void 0 !== Om ? Om : 0;
+ ... (162 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L31-L32` → after: `L209-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L209-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L209-L246) · [Before (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L31-L32)

```diff
-       } catch {
-         return
+       })),
+       Ym = new Map;
+     for (const fx of gm) Ym.set(fx.sourceId, Object.freeze({
+       kind: fx,
+       state: "source",
+       distance: 0
+     })), Ym.set(fx.fallingId, Object.freeze({
+       kind: fx,
+       state: "falling",
+       distance: 0
+     })), fx.flowingIds.forEach(((mm, xm) => {
+       Ym.set(mm, Object.freeze({
+         kind: fx,
+         state: "flowing",
+         distance: xm + 1
+       }))
+ ... (22 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L34-L35` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L248-L249) · [Before (L34-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L34-L35)

```diff
-       const xm = dm.createGain();
-       xm.gain.setValueAtTime(Bm._muted ? 0 : null !== (mm = Bm._volume) && void 0 !== mm ? mm : 1, dm.currentTime), xm.connect(dm.destination), Bm.ctx = dm, Bm.masterGain = xm, null === (Hm = Bm._setup) || void 0 === Hm || Hm.call(Bm)
+       var Xm;
+       return am
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L37-L47` → after: `L251-L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L251-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L251-L774) · [Before (L37-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L37-L47)

```diff
-     Bm._mobileUnloaded = !0;
-     const Fm = Bm.volume.bind(xm.Howler);
-     Bm.volume = function() {
-       return Lm(), Fm(...arguments)
-     };
-     const hm = Bm.mute.bind(xm.Howler);
-     Bm.mute = mm => (Lm(), hm(mm));
-     const bm = xm.Howl.prototype,
-       am = bm.init;
-     bm.init = function(mm) {
-       return Lm(), am.call(this, mm)
+ 
+     function Fm() {
+       let mm = 0;
+       for (const xm of gm) mm = Math.max(mm, xm.stillId, xm.sourceId, xm.fallingId, ...xm.flowingIds);
+       return mm
+     }
+     var bm = Qm(65747),
+       Vm = Qm(45687);
+     class Dm {
+       constructor() {
+         this.bounds = new Int32Array(6 * Vm.k), this.next = new Float64Array(4 * Vm.k), this.sent = new Float64Array(4 * Vm.k), this.dN = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       yy(mm, xm, Qm, am, Xm) {
+         this.midX = mm + am / 2, this.midY = xm + Xm / 2, this.midZ = Qm + am / 2;
+         const Om = this.bounds;
+         for (let nm = 0; nm < Om.length; nm += 6) Om[nm] = Om[nm + 1] = Om[nm + 2] = 2147483647, Om[nm + 3] = Om[nm + 4] = Om[nm + 5] = -2147483648
+ ... (508 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L49-L50` → after: `L776-L795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L776-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L776-L795) · [Before (L49-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L49-L50)

```diff
-     let km = [];
-     const Rm = Bm._setup;
+ 
+     function Xx() {
+       return !0
+     }
+ 
+     function Ox(mm, xm, Qm, am) {
+       return (mm - am[0]) ** 2 + (xm - am[1]) ** 2 + (Qm - am[2]) ** 2
+     }
+ 
+     function nx(mm, xm) {
+       mm[0] = xm[0], mm[1] = xm[1], mm[2] = xm[2]
+     }
+ 
+     function gx(mm, xm) {
+       Yx(mm, xm[0] + .5, xm[1] + 1, xm[2] + .5)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L53` → after: `L798-L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L798-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L798-L873) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L53)

```diff
-       Bm.ctx && Bm.masterGain ? mm() : km.push(mm)
+       let [xm, Qm] = mm;
+       return xm + Math.random() * (Qm - xm)
+     }
+     const cx = 17,
+       Kx = Math.ceil(4.25),
+       yx = 64,
+       ex = 6 - .3 * Math.SQRT2,
+       Fx = {
+         colours: [
+           [255, 205, 95],
+           [255, 120, 35]
+         ],
+         alpha: 1,
+         size: [.05, .09],
+         life: [1.2, 2.2],
+         power: [.5, 1],
+ ... (60 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L57-L59` → after: `L877-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L877-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L877-L891) · [Before (L57-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L57-L59)

```diff
-       for (; Bm._html5AudioPool.length < Bm.html5PoolSize;) {
-         const mm = new Audio;
-         mm._unlocked = !0, Bm._releaseHtml5Audio(mm)
+       return {
+         xs: new Int32Array(yx),
+         ys: new Int32Array(yx),
+         zs: new Int32Array(yx),
+         blockIds: new Uint16Array(yx),
+         surfaceYs: new Float32Array(yx)
+       }
+     }
+     class dx {
+       constructor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = mm, this.sounds = xm, this.lava = Lm, this.fluidColumn = em(), this.embers = new bm.g(Fx, Zx, ux), this.pops = new bm.g(bx, kx, Px), this.popSmoke = new bm.g(Vx, ox, tx), this.smoke = new bm.g(Dx, Sx, Jx), this.drips = new hm(this.lava, this.fluidColu … [truncated]
+       }
+       get sourceCount() {
+         return this.count
```

#### 10. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L61-L63` → after: `L893-L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L893-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L893-L912) · [Before (L61-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L61-L63)

```diff
-       for (const Hm of Bm._howls)
-         if (!Hm._webAudio)
-           for (const Um of Hm._getSoundIds()) {
+       drawNoParticles() {
+         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
+       }
+       onAfterRender(mm, xm) {
+         this.frame++;
+         const Qm = mm.particlesEnabled();
+         if (!Qm && !this.sounds) return void this.reset(mm);
+         const am = this.eye;
+         am && (this.lavaNear || am.busy) && am.update(mm, performance.now()) && (this.lastSweepMs = -1 / 0);
+         const Xm = Qm && this.drawsParticles;
+         if (this.dripping && !Xm && this.drips.reset(), this.dripping = Xm, this.band < 4) {
+           var Om;
+           if (this.sweepBand(mm), xm >= 50) null === (Om = this.sounds) || void 0 === Om || Om.readAhead(mm, performance.now())
+         } else {
+           const xm = performance.now();
+           if (xm - this.lastSweepMs >= 500) {
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L65-L66` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L914) · [Before (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L65-L66)

```diff
-             const dm = null === (mm = Hm._soundById(Um)) || void 0 === mm ? void 0 : mm._node;
-             dm && !dm._unlocked && (dm._unlocked = !0, dm.load())
+             null === (nm = this.sounds) || void 0 === nm || nm.readAhead(mm, xm)
```

#### 12. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L68-L87` → after: `L916-L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L916-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L916-L943) · [Before (L68-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L68-L87)

```diff
-     }
-     Bm._setup = function() {
-       if (null === Rm || void 0 === Rm || Rm.call(this), Bm.ctx && Bm.masterGain && km.length > 0) {
-         const Hm = km;
-         km = [];
-         for (const Um of Hm) try {
-           Um()
-         } catch (mm) {
-           console.error("Audio output waiter failed", mm)
-         }
-       }
-     }, (0, Dm.i)() && (Bm._unlockAudio = () => {
-       const mm = Bm.ctx;
-       if (Bm._audioUnlocked || !mm) return;
-       Bm.autoUnlock = !1;
-       const Hm = mm.createBuffer(1, 1, 22050);
- ... (4 more removed lines; see GitHub link above)
+         }
+         const gm = Math.min(xm, 250) / 1e3;
+         this.emit(mm, gm, Qm), Xm && this.drips.update(mm, gm, this.frame)
+       }
+       dispose(mm) {
+         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(mm)
+       }
+       reset(mm) {
+         var xm, Qm;
+         this.lights.clear(mm), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (xm = this.eye) || void 0 === xm || xm … [truncated]
+       }
+       startSweep(mm) {
+         var xm;
+         this.x0 = Math.floor(mm[0]) - 8, this.y0 = Math.floor(mm[1]) - 5, this.z0 = Math.floor(mm[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = mm[0], this.ear[1] = mm[1] + xx, this.ear[2] = mm[2], this.feetY = mm[1], this.band = 0, this.lights.yy(t … [truncated]
+       }
+       sweepBand(mm) {
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L89-L94` → after: `L945-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L945-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L945-L962) · [Before (L89-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L89-L94)

```diff
-           if (Bm._audioUnlocked) return;
-           null === (dm = Bm._autoResume) || void 0 === dm || dm.call(Bm);
-           const xm = mm.createBufferSource();
-           xm.buffer = Hm, xm.connect(mm.destination), xm.start(0), mm.resume().catch((() => {})), xm.onended = () => {
-             xm.disconnect(0), Bm._audioUnlocked = !0, Um.abort();
-             for (const mm of Bm._howls) mm._emit("unlock")
+           const cm = xm[Dm];
+           if (0 === cm) continue;
+           this.lavaSeen = !0;
+           const Km = nm + Dm % cx,
+             Fm = Qm[Dm],
+             bm = Ym + Math.floor(Dm / cx);
+           if (this.lights.add(Km, gm, Fm, bm), this.dripping && this.drips.consider(mm, Km, Fm, bm), !mm.isBlockInLoadedChunk(Km, Fm + 1, bm) || 0 !== mm.getBlockId(Km, Fm + 1, bm)) continue;
+           null === (em = this.sounds) || void 0 === em || em.offer(Km, Fm, bm, cm), this.seen++;
+           const Vm = this.seen <= yx ? this.seen - 1 : Math.floor(Math.random() * this.seen),
+             um = Fm + 1 - (ym ? (15 & this.fluidColumn[cm]) / 16 : 0);
+           Vm < yx && Tx(am, Vm, Km, Fm, bm, cm, um);
+           const Pm = Km + .5 - Om[0],
+             tm = bm + .5 - Om[2],
+             Jm = Math.max(Math.abs(um - Om[1]), Math.abs(um - this.feetY));
+           if (Pm * Pm + Jm * Jm + tm * tm <= ex * ex) {
+             this.nearSeen++;
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L97-L98` → after: `L996-L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L996-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L996-L997) · [Before (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L97-L98)

```diff
-         Pm = () => {
-           Im(), xm()
+         onAfterRender(mm) {
+           Xm.onAfterRender(Qm, mm)
```

#### 15. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L100-L115` → after: `L999-L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L999-L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L999-L1007) · [Before (L100-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L100-L115)

```diff
-         Lm = Hm => {
-           if (Im(), "inTap" === dm) {
-             if ("running" === mm.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), xm()
-           } else "afterPaint" === dm && (dm = "queued", (0, Am.e)(Hm.timeStamp, (() => {
-             dm = "inTap", xm()
-           })))
-         };
-       for (const Am of ["touchstart", "touchend"]) document.addEventListener(Am, Pm, {
-         capture: !0,
-         signal: Um.signal
-       });
-       for (const Am of Dm.c) document.addEventListener(Am, Lm, {
-         capture: !0,
-         signal: Um.signal
-       })
+         onClose() {
+           Xm.dispose(Qm)
+         }
+       }
+     }
+   },
+   65763: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => bm
```

#### 16. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L117-L118` → after: `L1009-L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1009-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L1009-L1114) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L117-L118)

```diff
-     let Nm = 0;
-     const sm = null === (dm = Bm._autoSuspend) || void 0 === dm ? void 0 : dm.bind(xm.Howler);
+     const am = "skyblockLoot";
+     var Xm = Qm(3256),
+       Om = Qm(4797);
+ 
+     function nm(mm, xm) {
+       return [{
+         timeFraction: 0,
+         minColor: [255 * mm[0], 255 * mm[1], 255 * mm[2], 1],
+         maxColor: [255 * xm[0], 255 * xm[1], 255 * xm[2], 1]
+       }, {
+         timeFraction: 1,
+         minColor: [0, 0, 0, 1]
+       }]
+     }
+     const gm = [0, 0, 0],
+       Ym = {
+ ... (90 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L121-L131` → after: `L1117-L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1117-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L1117-L1121) · [Before (L121-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L121-L131)

```diff
-       cm();
-       const {
-         ctx: mm,
-         masterGain: Hm
-       } = Bm;
-       return mm && Hm ? {
-         ctx: mm,
-         destination: Hm,
-         holdAwake: mm => {
-           var Hm, Um;
-           (Nm += mm ? 1 : -1, mm) ? null === (Hm = Bm._autoResume) || void 0 === Hm || Hm.call(Bm): null === (Um = Bm._autoSuspend) || void 0 === Um || Um.call(Bm)
+       let mm, xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm.h;
+       const Qm = new Fm(xm);
+       return {
+         onCreate(xm) {
+           mm = xm
```

#### 18. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L133-L144` → after: `L1123-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1123-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L1123-L1127) · [Before (L133-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L133-L144)

```diff
-         sleep: () => {
-           var Hm;
-           if (Nm > 0 || "suspending" === Bm.state || "running" !== mm.state) return;
-           Mm(), null === (Hm = Bm._autoSuspend) || void 0 === Hm || Hm.call(Bm);
-           const Um = Bm._suspendTimer;
-           if (null === Um || void 0 === Um) return;
-           clearTimeout(Um), Bm._suspendTimer = null, Bm.state = "suspending";
-           const dm = () => {
-             var mm, Hm;
-             (Bm.state = "suspended", Bm._resumeAfterSuspend) && (delete Bm._resumeAfterSuspend, null === (mm = Bm._autoResume) || void 0 === mm || mm.call(Bm), null === (Hm = Bm._autoSuspend) || void 0 === Hm || Hm.call(Bm))
-           };
-           mm.suspend().then(dm, dm)
+         onReceivedMessageFromServer(xm, Xm) {
+           xm === am && Qm.Dy(mm, Xm)
+         },
+         Py() {
+           Qm.Py(mm)
```

#### 19. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L146-L147` → after: `L1129-L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1129-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L1129-L1132) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L146-L147)

```diff
-         wake: Km
-       } : null
+         onClose() {
+           Qm.dispose()
+         }
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L150-L151` → after: `L1143-L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1143-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L1143-L1148) · [Before (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L150-L151)

```diff
-     function Mm() {
-       Bm._suspendTimer && (clearTimeout(Bm._suspendTimer), Bm._suspendTimer = null)
+     function Xm(mm, xm, Qm) {
+       return {
+         at: mm,
+         colours: [xm, Qm],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L154-L158` → after: `L1154-L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1154-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L1154-L1233) · [Before (L154-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L154-L158)

```diff
-     function Km() {
-       const mm = Bm.ctx;
-       if (mm && "running" !== mm.state) {
-         if ("suspending" === Bm.state) return Bm._resumeAfterSuspend = !0, void mm.resume().catch((() => {}));
-         Mm(), mm.resume().then(qm, (() => {}))
+     function nm(mm) {
+       const [
+         [xm, Qm, am],
+         [Xm, Om, nm]
+       ] = mm.colours, [gm, Ym] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, cm = {
+         minColor: [xm, Qm, am, gm],
+         maxColor: [Xm, Om, nm, Ym]
+       }, Km = [{
+         timeFraction: 0,
+         ...cm
+       }];
+       return mm.hold && Km.push({
+         timeFraction: mm.hold,
+         ...cm
+       }), Km.push({
+         timeFraction: 1,
+ ... (64 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L163` → after: `L1246-L1247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1246-L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L1246-L1247) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L163)

```diff
-       "suspending" !== Bm.state ? qm() : Bm._resumeAfterSuspend = !0
+       return "undefined" !== typeof window && (mm = (0, Xm.isMobile)(), xm = (0, am.d)(), mm && null !== xm && Om.has(xm));
+       var mm, xm
```

#### 23. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L166-L170` → after: `L1266-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1266-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L1266-L1268) · [Before (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L166-L170)

```diff
-     function qm() {
-       var mm;
-       Bm.state = "running";
-       for (const Hm of Bm._howls) Hm._emit("resume");
-       null === (mm = Bm._autoSuspend) || void 0 === mm || mm.call(Bm)
+     function gm(mm) {
+       const xm = am.k[mm];
+       return !!xm && mm !== am.d && !xm.model && !xm.ly && !1 !== xm.solid && !xm.pE
```

#### 24. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L173-L175` → after: `L1446-L1476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R1446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L1446-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/134.js#L1446-L1476) · [Before (L173-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/134.js#L173-L175)

```diff
-     function cm() {
-       var mm;
-       (Bm.volume(), Bm.ctx && Bm.autoUnlock) && (null === (mm = Bm._unlockAudio) || void 0 === mm || mm.call(Bm))
+     function nm(mm) {
+       return "string" !== typeof mm ? mm : Object.hasOwn(Om, mm) ? Om[mm] : null
+     }
+ 
+     function gm(mm, xm, Qm) {
+       return Math.min(Qm, Math.max(xm, mm))
+     }
+ 
+     function Ym(mm) {
+       const xm = gm(mm.durationMs, 10, 500),
+         Qm = gm(mm.attackMs, 0, xm),
+         {
+           intonation: Xm
+         } = mm;
+       return {
+         waveform: am.includes(mm.waveform) ? mm.waveform : "sine",
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [134, 135, 264];
+ export const ids = [135];
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/135.js#L4) · [Before (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/135.js#L4-L17)

```diff
-   14203: (mm, Hm, Um) => {
-     async function dm(mm) {
-       const Hm = await fetch(mm, {
-         priority: "low"
-       });
-       if (!Hm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${Hm.status}`);
-       const Um = Hm.body.getReader();
-       for (; !(await Um.read()).done;);
-     }
-     Um.d(Hm, {
-       c: () => dm
-     })
-   },
-   8652: (mm, Hm, Um) => {
+   8598: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L28-L30` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/135.js#L15-L17) · [Before (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/135.js#L28-L30)

```diff
-     var dm, xm = Um(8656),
-       Am = Um(1147),
-       Dm = Um(7851);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L36` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/135.js#L23) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/135.js#L36)

```diff
-       if (Bm.ctx || !Bm.usingWebAudio || "undefined" === typeof AudioContext || !(0, Dm.i)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L92` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/135.js#L79) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/135.js#L92)

```diff
-     }, (0, Dm.i)() && (Bm._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L117` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/135.js#L104) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/135.js#L117)

```diff
-           } else "afterPaint" === dm && (dm = "queued", (0, Am.e)(Hm.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L125` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/135.js#L112) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/135.js#L125)

```diff
-       for (const Am of Dm.c) document.addEventListener(Am, Lm, {
+       for (const Om of nm.b) document.addEventListener(Om, cm, {
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L190` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/135.js#L177) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/135.js#L190)

```diff
-     sm && (Bm._autoSuspend = () => Nm > 0 ? xm.Howler : sm()), Promise.all([Um.e(265), Um.e(264)]).then((() => Um(14200))).catch((mm => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 1. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [134, 136, 137];
+ export const ids = [135, 136, 266];
```

#### 2. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L106` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L4) · [Before (L4-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L4-L106)

```diff
-   39766: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       countDecodesAs: () => bm,
-       decodedAudio: () => am
-     });
-     var dm = Um(6573),
-       xm = Um(1116),
-       Am = Um(8652);
-     const Dm = Am.Howler,
-       Bm = new Map;
-     let Pm = 0;
-     const Lm = {
-         song: 0,
-         sound: 0
-       },
-       Fm = new WeakMap,
- ... (87 more removed lines; see GitHub link above)
+   14101: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L111` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L9) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L111)

```diff
-       if (!Hm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${Hm.status}`);
+       if (!xm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${xm.status}`);
```

#### 4. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L116` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L14) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L116)

```diff
-       c: () => dm
+       b: () => am
```

#### 5. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L119` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L17) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L119)

```diff
-   8652: (mm, Hm, Um) => {
+   8598: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L130-L132` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L28-L30) · [Before (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L130-L132)

```diff
-     var dm, xm = Um(8656),
-       Am = Um(1147),
-       Dm = Um(7851);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 7. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L138` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L36) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L138)

```diff
-       if (Bm.ctx || !Bm.usingWebAudio || "undefined" === typeof AudioContext || !(0, Dm.i)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 8. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L194` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L92) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L194)

```diff
-     }, (0, Dm.i)() && (Bm._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 9. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L219` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L117) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L219)

```diff
-           } else "afterPaint" === dm && (dm = "queued", (0, Am.e)(Hm.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 10. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L227` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L125) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L227)

```diff
-       for (const Am of Dm.c) document.addEventListener(Am, Lm, {
+       for (const Om of nm.b) document.addEventListener(Om, cm, {
```

#### 11. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L292` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L190) · [Before (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L292)

```diff
-     sm && (Bm._autoSuspend = () => Nm > 0 ? xm.Howler : sm()), Promise.all([Um.e(265), Um.e(264)]).then((() => Um(14200))).catch((mm => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

#### 12. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L296` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L194) · [Before (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L296)

```diff
-   14225: (mm, Hm, Um) => {
+   14123: (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L303` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L201) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L303)

```diff
-         Pm: Dm = () => !1
+         bQ: nm = () => !1
```

#### 14. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L317` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L215) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L317)

```diff
-       e: () => dm
+       d: () => am
```

#### 15. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L320` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L218) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L320)

```diff
-   14238: (mm, Hm, Um) => {
+   14132: (mm, xm, Qm) => {
```

#### 16. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L324-L325` → after: `L221-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L221-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L221-L223) · [Before (L324-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L324-L325)

```diff
-       f: () => Am,
-       g: () => xm
+       h: () => nm,
+       j: () => Om,
+       l: () => Xm
```

#### 17. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L378` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L276) · [Before (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L378)

```diff
-   39775: (mm, Hm, Um) => {
+   14127: (mm, xm, Qm) => {
```

#### 18. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L380-L387` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L278-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L278-L279) · [Before (L380-L387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L380-L387)

```diff
-       c: () => dm
-     });
-     const dm = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
-   },
-   14233: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => bm,
-       g: () => am,
+       d: () => em,
+       f: () => Fm,
```

#### 19. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L390-L394` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L282-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L282-L286) · [Before (L390-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L390-L394)

```diff
-     var dm = Um(14),
-       xm = Um(1229),
-       Am = Um(14238),
-       Dm = Um(17),
-       Bm = Um(930);
+     var am = Qm(16),
+       Xm = Qm(1238),
+       Om = Qm(14132),
+       nm = Qm(23),
+       gm = Qm(922);
```

#### 20. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L398` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L290) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L398)

```diff
-           (0, xm.e)(Hm(), (() => {
+           (0, Xm.b)(xm(), (() => {
```

#### 21. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L402` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L294) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L402)

```diff
-         Am = Dm.l.subscribe("appManagerUpdated|gameState", (Hm => {
+         Om = nm.k.subscribe("appManagerUpdated|gameState", (xm => {
```

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L412` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L304) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L412)

```diff
-             return (0, xm.h)(Um) || "inGame" === Um && !mm.settled
+             return (0, Xm.d)(Qm) || "inGame" === Qm && !mm.settled
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L427` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L319) · [Before (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L427)

```diff
-           Dm.l.unsubscribe(Am)
+           nm.k.unsubscribe(Om)
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L431-L433` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L323-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L323-L325) · [Before (L431-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L431-L433)

```diff
-     const Lm = () => dm.d.get("gameState"),
-       Fm = Pm(Am.f, Lm, Bm.e),
-       hm = Pm(Am.g, Lm, Bm.e),
+     const cm = () => am.e.get("gameState"),
+       Km = Ym(Om.j, cm, gm.d),
+       ym = Ym(Om.l, cm, gm.d),
```

#### 25. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L438` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L330) · [Before (L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L438)

```diff
-   14215: (mm, Hm, Um) => {
+   14111: (mm, xm, Qm) => {
```

#### 26. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L440-L441` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L332-L333) · [Before (L440-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L440-L441)

```diff
-       e: () => Bm,
-       i: () => Pm
+       d: () => gm,
+       e: () => Ym
```

#### 27. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L443-L446` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L335-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L335-L338) · [Before (L443-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L443-L446)

```diff
-     var dm = Um(14223),
-       xm = Um(14203),
-       Am = Um(8652),
-       Dm = Um(14225);
+     var am = Qm(14117),
+       Xm = Qm(14101),
+       Om = Qm(8598),
+       nm = Qm(14123);
```

#### 28. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L459` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L351) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L459)

```diff
-           const Um = Bm((0, dm.u)(Hm).src, mm.canPlay);
+           const Qm = gm((0, am.s)(xm).src, mm.canPlay);
```

#### 29. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L464` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L356) · [Before (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L464)

```diff
-         const Pm = (0, dm.i)(Am),
+         const Ym = (0, am.h)(Om),
```

#### 30. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L467` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L359) · [Before (L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L467)

```diff
-         const [Fm, hm] = null !== (Bm = [...dm.b].find((mm => {
+         const [Km, ym] = null !== (gm = [...am.d].find((mm => {
```

#### 31. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L470` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L362) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L470)

```diff
-         }))) && void 0 !== Bm ? Bm : [void 0, []];
+         }))) && void 0 !== gm ? gm : [void 0, []];
```

#### 32. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L475` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L367) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L475)

```diff
-         Lm.length > 0 && (0, Dm.e)(Lm, mm)
+         cm.length > 0 && (0, nm.d)(cm, mm)
```

#### 33. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L478-L479` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L370-L371) · [Before (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L478-L479)

```diff
-       ...Um(14233).e,
-       fetchFile: xm.c,
+       ...Qm(14127).d,
+       fetchFile: Xm.b,
```

#### 34. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L483-L503` → after: `L375-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L375-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L375-L385) · [Before (L483-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L483-L503)

```diff
-   39778: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => sm,
-       e: () => Im,
-       h: () => lm
-     });
-     var dm = Um(2342),
-       xm = Um(8652);
-     const Am = {
-         water: {
-           hz: 1600,
-           q: 1
-         },
-         lava: {
-           hz: 650,
-           q: .7
- ... (5 more removed lines; see GitHub link above)
+   14093: (mm, xm, Qm) => {
+     Qm.r(xm);
+     var am = Qm(1139),
+       Xm = Qm(14101),
+       Om = Qm(8598),
+       nm = Qm(14109),
+       gm = Qm(922),
+       Ym = Qm(14111),
+       cm = Qm(7856),
+       Km = Qm(14117),
+       ym = Qm(2294);
```

#### 35. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L508-L564` → after: `L389-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L389-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/136.js#L389-L417) · [Before (L508-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/136.js#L508-L564)

```diff
-       am = !1,
-       km = !1;
- 
-     function Rm(mm) {
-       return Math.min(2e4, mm.sampleRate / 2)
-     }
- 
-     function lm(mm) {
-       am = mm, Nm()
-     }
- 
-     function Im(mm) {
-       mm !== km && (0, dm.q)("audio") && (0, dm.j)("audio", "lava: muffle " + (mm ? "on" : "off")), km = mm, Nm()
-     }
- 
-     function Nm() {
- ... (41 more removed lines; see GitHub link above)
+       Vm = 0;
+ 
+     function Dm(mm, xm, Qm) {
+       if ("loaded" !== mm.state()) return void(Fm = {
+         volume: xm,
+         inputAt: Qm
+       });
+       if (Fm = null, (0, ym.d)(Qm)) return;
+       if (Vm = Qm, null !== bm && mm._playLock) return void(0, nm.f)(mm, .5 * xm, bm);
+       const am = (0, nm.e)(mm, .5 * xm);
+       bm = mm._playLock ? am : null, null !== bm && mm.once("resume", (() => {
+         (0, ym.d)(Vm) && (0, nm.f)(mm, 0, am)
+       }))
+     }(0, ym.t)(((mm, xm) => {
+       var Qm;
+       const Xm = em ??= function() {
+ ... (13 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [134, 137];
+ export const ids = [135, 137, 138];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L4)

```diff
-   39766: (mm, Hm, Um) => {
+   39471: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L9-L11)

```diff
-     var dm = Um(6573),
-       xm = Um(1116),
-       Am = Um(8652);
+     var am = Qm(6644),
+       Xm = Qm(1117),
+       Om = Qm(8598);
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L50)

```diff
-               Pm += Am - (null !== (dm = null === (xm = Bm.get(Hm)) || void 0 === xm ? void 0 : xm.bytes) && void 0 !== dm ? dm : 0), Bm.set(Hm, {
+               Ym += Om - (null !== (am = null === (Xm = gm.get(xm)) || void 0 === Xm ? void 0 : Xm.bytes) && void 0 !== am ? am : 0), gm.set(xm, {
```

#### 5. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L52)

```diff
-                 songBuffer: Rm(mm) ? Um : null
+                 songBuffer: Vm(mm) ? Qm : null
```

#### 6. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L67) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L67)

```diff
-       return "song" === Fm.get(mm) && (0, xm.j)("userAgentData" in navigator, navigator.userAgent)
+       return "song" === Km.get(mm) && (0, Xm.i)("userAgentData" in navigator, navigator.userAgent)
```

#### 7. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L106` → after: `L106-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L106-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L106-L119) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L106)

```diff
-   8652: (mm, Hm, Um) => {
+   14101: (mm, xm, Qm) => {
+     async function am(mm) {
+       const xm = await fetch(mm, {
+         priority: "low"
+       });
+       if (!xm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${xm.status}`);
+       const Qm = xm.body.getReader();
+       for (; !(await Qm.read()).done;);
+     }
+     Qm.d(xm, {
+       b: () => am
+     })
+   },
+   8598: (mm, xm, Qm) => {
```

#### 8. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L117-L119` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L130-L132) · [Before (L117-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L117-L119)

```diff
-     var dm, xm = Um(8656),
-       Am = Um(1147),
-       Dm = Um(7851);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 9. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L125` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L138) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L125)

```diff
-       if (Bm.ctx || !Bm.usingWebAudio || "undefined" === typeof AudioContext || !(0, Dm.i)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 10. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L181` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L194) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L181)

```diff
-     }, (0, Dm.i)() && (Bm._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 11. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L206` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L219) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L206)

```diff
-           } else "afterPaint" === dm && (dm = "queued", (0, Am.e)(Hm.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 12. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L214` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L227) · [Before (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L214)

```diff
-       for (const Am of Dm.c) document.addEventListener(Am, Lm, {
+       for (const Om of nm.b) document.addEventListener(Om, cm, {
```

#### 13. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L279` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/137.js#L292) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/137.js#L279)

```diff
-     sm && (Bm._autoSuspend = () => Nm > 0 ? xm.Howler : sm()), Promise.all([Um.e(265), Um.e(264)]).then((() => Um(14200))).catch((mm => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [134, 138];
+ export const ids = [135, 138];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L4)

```diff
-   42997: (mm, Hm, Um) => {
+   39471: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L6)

```diff
-       recoverAudio: () => Bm
+       countDecodesAs: () => em,
+       decodedAudio: () => Fm
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L8-L11` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L9-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L9-L32) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L8-L11)

```diff
-     var dm = Um(1147),
-       xm = Um(8652),
-       Am = Um(7851);
-     let Dm = null;
+     var am = Qm(6644),
+       Xm = Qm(1117),
+       Om = Qm(8598);
+     const nm = Om.Howler,
+       gm = new Map;
+     let Ym = 0;
+     const cm = {
+         song: 0,
+         sound: 0
+       },
+       Km = new WeakMap,
+       ym = new WeakSet;
+ 
+     function em(mm, xm) {
+       return Km.set(mm, xm), mm
+     }
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L14-L31` → after: `L35-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L35-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L35-L103) · [Before (L14-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L14-L31)

```diff
-       var Hm;
-       const Um = xm.howlerOutput.ctx;
-       if (!Um) return;
-       if (null === (Hm = Dm) || void 0 === Hm || Hm.abort(), Dm = null, "hidden" !== document.visibilityState && ("running" === Um.state ? (0, xm.howlerResumed)() : (0, xm.resumeHowler)(), mm()), "running" === Um.state) return;
-       const Bm = new AbortController;
-       Dm = Bm;
-       const Pm = mm => {
-         "running" !== Um.state ? (0, dm.e)(mm.timeStamp, xm.resumeHowler) : Bm.abort()
-       };
-       for (const dm of Am.d) document.addEventListener(dm, Pm, {
-         capture: !0,
-         signal: Bm.signal
-       });
-       Um.addEventListener("statechange", (() => {
-         "running" === Um.state && Bm.abort()
-       }), {
- ... (2 more removed lines; see GitHub link above)
+       if (ym.has(mm)) return;
+       ym.add(mm);
+       const xm = 1 === mm.decodeAudioData.length,
+         Qm = mm.decodeAudioData.bind(mm);
+       mm.decodeAudioData = (mm, am, Xm) => {
+         const Om = mm => {
+           const xm = nm._howls.filter((mm => "loaded" !== mm._state));
+           try {
+             null === am || void 0 === am || am(mm)
+           } finally {
+             const Qm = xm.find((mm => "loaded" === mm._state));
+             void 0 !== Qm && "string" === typeof Qm._src && function(mm, xm, Qm) {
+               var am, Xm;
+               const Om = Qm.length * Qm.numberOfChannels * Float32Array.BYTES_PER_ELEMENT,
+                 nm = Km.get(mm);
+               Ym += Om - (null !== (am = null === (Xm = gm.get(xm)) || void 0 === Xm ? void 0 : Xm.bytes) && void 0 !== am ? am : 0), gm.set(xm, {
+ ... (53 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L34` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L106) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L34)

```diff
-   8652: (mm, Hm, Um) => {
+   8598: (mm, xm, Qm) => {
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L45-L47` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L117-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L117-L119) · [Before (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L45-L47)

```diff
-     var dm, xm = Um(8656),
-       Am = Um(1147),
-       Dm = Um(7851);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L53` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L125) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L53)

```diff
-       if (Bm.ctx || !Bm.usingWebAudio || "undefined" === typeof AudioContext || !(0, Dm.i)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L109` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L181) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L109)

```diff
-     }, (0, Dm.i)() && (Bm._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L134` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L206) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L134)

```diff
-           } else "afterPaint" === dm && (dm = "queued", (0, Am.e)(Hm.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L142` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L214) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L142)

```diff
-       for (const Am of Dm.c) document.addEventListener(Am, Lm, {
+       for (const Om of nm.b) document.addEventListener(Om, cm, {
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L207` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/138.js#L279) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/138.js#L207)

```diff
-     sm && (Bm._autoSuspend = () => Nm > 0 ? xm.Howler : sm()), Promise.all([Um.e(265), Um.e(264)]).then((() => Um(14200))).catch((mm => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/139.js#L3)

```diff
- export const ids = [139];
+ export const ids = [135, 139];
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L4-L21) · [Before (L5-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/139.js#L5-L9)

```diff
-   8656: (mm, Hm, Um) => {
-     var dm;
-     ! function() {
-       var xm = function() {
-         this.init()
+   42562: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       recoverAudio: () => gm
+     });
+     var am = Qm(1139),
+       Xm = Qm(8598),
+       Om = Qm(7856);
+     let nm = null;
+ 
+     function gm(mm) {
+       var xm;
+       const Qm = Xm.howlerOutput.ctx;
+       if (!Qm) return;
+       if (null === (xm = nm) || void 0 === xm || xm.abort(), nm = null, "hidden" !== document.visibilityState && ("running" === Qm.state ? (0, Xm.howlerResumed)() : (0, Xm.resumeHowler)(), mm()), "running" === Qm.state) return;
+       const gm = new AbortController;
+       nm = gm;
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L23-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L23-L106) · [Before (L11-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/139.js#L11-L163)

```diff
-       xm.prototype = {
-         init: function() {
-           var mm = this || Am;
-           return mm._counter = 1e3, mm._html5AudioPool = [], mm.html5PoolSize = 10, mm._codecs = {}, mm._howls = [], mm._muted = !1, mm._volume = 1, mm._canPlayEvent = "canplaythrough", mm._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, m … [truncated]
-         },
-         volume: function(mm) {
-           var Hm = this || Am;
-           if (mm = parseFloat(mm), Hm.ctx || am(), "undefined" !== typeof mm && mm >= 0 && mm <= 1) {
-             if (Hm._volume = mm, Hm._muted) return Hm;
-             Hm.usingWebAudio && Hm.masterGain.gain.setValueAtTime(mm, Am.ctx.currentTime);
-             for (var Um = 0; Um < Hm._howls.length; Um++)
-               if (!Hm._howls[Um]._webAudio)
-                 for (var dm = Hm._howls[Um]._getSoundIds(), xm = 0; xm < dm.length; xm++) {
-                   var Dm = Hm._howls[Um]._soundById(dm[xm]);
-                   Dm && Dm._node && (Dm._node.volume = Dm._volume * mm)
-                 }
- ... (137 more removed lines; see GitHub link above)
+       for (const am of Om.f) document.addEventListener(am, Ym, {
+         capture: !0,
+         signal: gm.signal
+       });
+       Qm.addEventListener("statechange", (() => {
+         "running" === Qm.state && gm.abort()
+       }), {
+         signal: gm.signal
+       })
+     }
+   },
+   8598: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       Howl: () => Xm.Howl,
+       Howler: () => Xm.Howler,
+       howlerOutput: () => Ym,
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L108-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L108-L136) · [Before (L165-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/139.js#L165-L168)

```diff
-       };
-       var Am = new xm,
-         Dm = function(mm) {
-           mm.src && 0 !== mm.src.length ? this.init(mm) : console.error("An array of source files must be passed with any new Howl.")
+       }
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
+       const mm = gm.ctx;
+       if (gm._audioUnlocked || !mm) return;
+       gm.autoUnlock = !1;
+       const xm = mm.createBuffer(1, 1, 22050);
+       gm._scratchBuffer = xm;
+       const Qm = new AbortController;
+       let am = "afterPaint";
+       const Xm = () => {
+           var am;
+           if (gm._audioUnlocked) return;
+           null === (am = gm._autoResume) || void 0 === am || am.call(gm);
+           const Xm = mm.createBufferSource();
+           Xm.buffer = xm, Xm.connect(mm.destination), Xm.start(0), mm.resume().catch((() => {})), Xm.onended = () => {
+             Xm.disconnect(0), gm._audioUnlocked = !0, Qm.abort();
+ ... (13 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L138-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L138-L172) · [Before (L170-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/139.js#L170-L266)

```diff
-       Dm.prototype = {
-         init: function(mm) {
-           var Hm = this;
-           return Am.ctx || am(), Hm._autoplay = mm.autoplay || !1, Hm._format = "string" !== typeof mm.format ? mm.format : [mm.format], Hm._html5 = mm.html5 || !1, Hm._muted = mm.mute || !1, Hm._loop = mm.loop || !1, Hm._pool = mm.pool || 5, Hm._preload = "boolean" !== typeof mm … [truncated]
-             method: mm.xhr && mm.xhr.method ? mm.xhr.method : "GET",
-             headers: mm.xhr && mm.xhr.headers ? mm.xhr.headers : null,
-             withCredentials: !(!mm.xhr || !mm.xhr.withCredentials) && mm.xhr.withCredentials
-           }, Hm._duration = 0, Hm._state = "unloaded", Hm._sounds = [], Hm._endTimers = {}, Hm._queue = [], Hm._playLock = !1, Hm._onend = mm.onend ? [{
-             fn: mm.onend
-           }] : [], Hm._onfade = mm.onfade ? [{
-             fn: mm.onfade
-           }] : [], Hm._onload = mm.onload ? [{
-             fn: mm.onload
-           }] : [], Hm._onloaderror = mm.onloaderror ? [{
-             fn: mm.onloaderror
-           }] : [], Hm._onplayerror = mm.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const Om of ["touchstart", "touchend"]) document.addEventListener(Om, Ym, {
+         capture: !0,
+         signal: Qm.signal
+       });
+       for (const Om of nm.b) document.addEventListener(Om, cm, {
+         capture: !0,
+         signal: Qm.signal
+       })
+     });
+     let Pm = 0;
+     const tm = null === (am = gm._autoSuspend) || void 0 === am ? void 0 : am.bind(Xm.Howler);
+ 
+     function Jm() {
+       Sm();
+       const {
+         ctx: mm,
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L174-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L174-L188) · [Before (L268-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/139.js#L268-L891)

```diff
-           if (!(Lm >= am)) {
-             var Rm = Bm._node;
-             if (Um._webAudio) {
-               var lm = function() {
-                 Um._playLock = !1, km(), Um._refreshBuffer(Bm);
-                 var mm = Bm._muted || Um._muted ? 0 : Bm._volume;
-                 Rm.gain.setValueAtTime(mm, Am.ctx.currentTime), Bm._playStart = Am.ctx.currentTime, "undefined" === typeof Rm.bufferSource.start ? Bm._loop ? Rm.bufferSource.noteGrainOn(0, Lm, 86400) : Rm.bufferSource.noteGrainOn(0, Lm, Fm) : Bm._loop ? Rm.bufferSource.start(0, L … [truncated]
-                   Um._emit("play", Bm._id), Um._loadQueue()
-                 }), 0)
-               };
-               "running" === Am.state && "interrupted" !== Am.ctx.state ? lm() : (Um._playLock = !0, Um.once("resume", lm), Um._clearTimer(Bm._id))
-             } else {
-               var Im = function() {
-                 Rm.currentTime = Lm, Rm.muted = Bm._muted || Um._muted || Am._muted || Rm.muted, Rm.volume = Bm._volume * Am.volume(), Rm.playbackRate = Bm._rate;
-                 try {
-                   var dm = Rm.play();
- ... (608 more removed lines; see GitHub link above)
+           mm.suspend().then(am, am)
+         },
+         wake: Zm
+       } : null
+     }
+ 
+     function Am() {
+       gm._suspendTimer && (clearTimeout(gm._suspendTimer), gm._suspendTimer = null)
+     }
+ 
+     function Zm() {
+       const mm = gm.ctx;
+       if (mm && "running" !== mm.state) {
+         if ("suspending" === gm.state) return gm._resumeAfterSuspend = !0, void mm.resume().catch((() => {}));
+         Am(), mm.resume().then(om, (() => {}))
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L893` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L190-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/139.js#L190-L209) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/139.js#L893)

```diff
-     }()
+     }
+ 
+     function km() {
+       "suspending" !== gm.state ? om() : gm._resumeAfterSuspend = !0
+     }
+ 
+     function om() {
+       var mm;
+       gm.state = "running";
+       for (const xm of gm._howls) xm._emit("resume");
+       null === (mm = gm._autoSuspend) || void 0 === mm || mm.call(gm)
+     }
+ 
+     function Sm() {
+       var mm;
+       (gm.volume(), gm.ctx && gm.autoUnlock) && (null === (mm = gm._unlockAudio) || void 0 === mm || mm.call(gm))
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4-L214` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L5-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L5-L163) · [Before (L4-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/140.js#L4-L214)

```diff
-   8672: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => bm
-     });
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(1844),
-       Dm = Um(1957),
-       Bm = Um(5891),
-       Pm = Um(843),
-       Lm = Um(5862),
-       Fm = Um(7144),
-       hm = Um(1361);
- 
-     function bm(mm) {
-       let {
- ... (195 more removed lines; see GitHub link above)
+   8603: (mm, xm, Qm) => {
+     var am;
+     ! function() {
+       var Xm = function() {
+         this.init()
+       };
+       Xm.prototype = {
+         init: function() {
+           var mm = this || Om;
+           return mm._counter = 1e3, mm._html5AudioPool = [], mm.html5PoolSize = 10, mm._codecs = {}, mm._howls = [], mm._muted = !1, mm._volume = 1, mm._canPlayEvent = "canplaythrough", mm._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, m … [truncated]
+         },
+         volume: function(mm) {
+           var xm = this || Om;
+           if (mm = parseFloat(mm), xm.ctx || Fm(), "undefined" !== typeof mm && mm >= 0 && mm <= 1) {
+             if (xm._volume = mm, xm._muted) return xm;
+             xm.usingWebAudio && xm.masterGain.gain.setValueAtTime(mm, Om.ctx.currentTime);
+ ... (143 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L216-L280` → after: `L165-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L165-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L165-L782) · [Before (L216-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/140.js#L216-L280)

```diff
-       }), [Um, ...Hm]);
-       return [Bm, (0, dm.useCallback)((mm => {
-         Pm((Hm => "loaded" === Hm.status ? {
-           status: "loaded",
-           data: mm(Hm.data)
-         } : Hm))
-       }), [])]
-     }
- 
-     function Am(mm, Hm, Um, dm) {
-       return xm(mm, Hm, Um, dm)[0]
-     }
- 
-     function Dm() {
-       for (var mm = arguments.length, Hm = new Array(mm), Um = 0; Um < mm; Um++) Hm[Um] = arguments[Um];
-       return Hm.some((mm => "error" === mm.status)) ? "error" : Hm.some((mm => "loading" === mm.status)) ? "loading" : "ready"
- ... (49 more removed lines; see GitHub link above)
+       };
+       var Om = new Xm,
+         nm = function(mm) {
+           mm.src && 0 !== mm.src.length ? this.init(mm) : console.error("An array of source files must be passed with any new Howl.")
+         };
+       nm.prototype = {
+         init: function(mm) {
+           var xm = this;
+           return Om.ctx || Fm(), xm._autoplay = mm.autoplay || !1, xm._format = "string" !== typeof mm.format ? mm.format : [mm.format], xm._html5 = mm.html5 || !1, xm._muted = mm.mute || !1, xm._loop = mm.loop || !1, xm._pool = mm.pool || 5, xm._preload = "boolean" !== typeof mm … [truncated]
+             method: mm.xhr && mm.xhr.method ? mm.xhr.method : "GET",
+             headers: mm.xhr && mm.xhr.headers ? mm.xhr.headers : null,
+             withCredentials: !(!mm.xhr || !mm.xhr.withCredentials) && mm.xhr.withCredentials
+           }, xm._duration = 0, xm._state = "unloaded", xm._sounds = [], xm._endTimers = {}, xm._queue = [], xm._playLock = !1, xm._onend = mm.onend ? [{
+             fn: mm.onend
+           }] : [], xm._onfade = mm.onfade ? [{
+             fn: mm.onfade
+ ... (602 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L282-L285` → after: `L784-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L784-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L784-L789) · [Before (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/140.js#L282-L285)

```diff
-         for (let Pm = xm.exec(mm); Pm; Pm = xm.exec(mm)) {
-           const Um = bm(mm, Hm, Pm.index) - Pm.index;
-           if (Pm[0] = Pm[0].slice(Um), Pm.index += Um, Am.push(Pm), !Hm.global) break;
-           xm.lastIndex = Dm(Pm)
+         for (var Om = am._getSoundIds(Qm), nm = 0; nm < Om.length; nm++) {
+           var gm = am._soundById(Om[nm]);
+           if (gm) {
+             if ("number" !== typeof mm) return gm._stereo;
+             gm._stereo = mm, gm._pos = [mm, 0, 0], gm._node && (gm._pannerAttr.panningModel = "equalpower", gm._panner && gm._panner.pan || xm(gm, Xm), "spatial" === Xm ? "undefined" !== typeof gm._panner.positionX ? (gm._panner.positionX.setValueAtTime(mm, Howler.ctx.currentTime … [truncated]
+           }
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L288-L295` → after: `L792-L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L792-L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L792-L811) · [Before (L288-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/140.js#L288-L295)

```diff
-       }(mm, Hm, Um.notAfter) : function(mm, Hm, Um) {
-         const dm = new RegExp(Hm.source, `${Hm.flags.replace(/[gy]/g,"")}g`),
-           xm = [];
-         for (let Am = dm.exec(mm); Am; Am = dm.exec(mm))
-           if (!Um || Um(Am)) {
-             if (xm.push(Am), !Hm.global) break;
-             "" === Am[0] && (dm.lastIndex = bm(mm, Hm, dm.lastIndex))
-           } else dm.lastIndex = bm(mm, Hm, Am.index);
+       }, Howl.prototype.pos = function(mm, Qm, am, Xm) {
+         var Om = this;
+         if (!Om._webAudio) return Om;
+         if ("loaded" !== Om._state) return Om._queue.push({
+           event: "pos",
+           action: function() {
+             Om.pos(mm, Qm, am, Xm)
+           }
+         }), Om;
+         if (Qm = "number" !== typeof Qm ? 0 : Qm, am = "number" !== typeof am ? -.5 : am, "undefined" === typeof Xm) {
+           if ("number" !== typeof mm) return Om._pos;
+           Om._pos = [mm, Qm, am]
+         }
+         for (var nm = Om._getSoundIds(Xm), gm = 0; gm < nm.length; gm++) {
+           var Ym = Om._soundById(nm[gm]);
+           if (Ym) {
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L297-L505` → after: `L813-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L813-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L813-L891) · [Before (L297-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/140.js#L297-L505)

```diff
-       }(mm, Hm, Um)
-     }
- 
-     function Fm(mm, Hm, Um, dm) {
-       let xm = "",
-         Am = 0;
-       for (const Dm of Lm(mm, Hm, Um)) xm += mm.slice(Am, Dm.index) + dm(Dm), Am = Dm.index + Dm[0].length;
-       return xm + mm.slice(Am)
-     }
- 
-     function hm(mm, Hm, Um) {
-       const dm = [];
-       let xm = 0;
-       for (const Am of Lm(mm, Hm, Um)) dm.push(mm.slice(xm, Am.index)), xm = Am.index + Am[0].length;
-       return [...dm, mm.slice(xm)]
-     }
- ... (193 more removed lines; see GitHub link above)
+       }, Howl.prototype.orientation = function(mm, Qm, am, Xm) {
+         var Om = this;
+         if (!Om._webAudio) return Om;
+         if ("loaded" !== Om._state) return Om._queue.push({
+           event: "orientation",
+           action: function() {
+             Om.orientation(mm, Qm, am, Xm)
+           }
+         }), Om;
+         if (Qm = "number" !== typeof Qm ? Om._orientation[1] : Qm, am = "number" !== typeof am ? Om._orientation[2] : am, "undefined" === typeof Xm) {
+           if ("number" !== typeof mm) return Om._orientation;
+           Om._orientation = [mm, Qm, am]
+         }
+         for (var nm = Om._getSoundIds(Xm), gm = 0; gm < nm.length; gm++) {
+           var Ym = Om._soundById(nm[gm]);
+           if (Ym) {
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L507-L511` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L893-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/140.js#L893-L894) · [Before (L507-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/140.js#L507-L511)

```diff
-       return dm
-     }
-   },
-   10367: () => {},
-   8670: () => {}
+     }()
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4-L11)

```diff
-   55461: mm => {
-     function Hm(mm) {
-       var Hm = new Error("Cannot find module '" + mm + "'");
-       throw Hm.code = "MODULE_NOT_FOUND", Hm
-     }
-     Hm.keys = () => [], Hm.resolve = Hm, Hm.id = 55461, mm.exports = Hm
-   },
-   55522: (mm, Hm, Um) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L13-L14` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L6) · [Before (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L13-L14)

```diff
-       b: () => dm,
-       e: () => xm
+       c: () => em
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L16-L20` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L8-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L8-L48) · [Before (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L16-L20)

```diff
-     const dm = "Sends one question to the AI",
-       xm = {
-         title: dm,
-         "data-asks-ai": !0
-       }
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
+ 
+     function em(mm) {
+       let {
+         game: xm,
+         defer: Qm = !1
+       } = mm;
+       const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L22` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L50) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L22)

```diff
-   55439: (mm, Hm, Um) => {
+   10316: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L24` → after: `L52-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L52-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L52-L56) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L24)

```diff
-       b: () => dm
+       d: () => Vm,
+       h: () => ym,
+       j: () => bm,
+       l: () => Fm,
+       p: () => em
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L26-L2364` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L58-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L58-L67) · [Before (L26-L2364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L26-L2364)

```diff
-     const dm = String.raw`
- 	/** The ID of the player running the code.
- 	 *
- 	 * Lobby code usually has nobody running it, so this is null.
- 	 */
- 	declare const myId: string | null
- 	/** The position of the code block or press to code board */
- 	declare const thisPos: [number, number, number]
- 	/** The owner of the current custom lobby */
- 	declare const lobbyOwnerId: string | null
- 
- 	interface Console {
- 		/** Log a message to chat. */
- 		log(message: any): void
- 	}
- 	declare const console: Console
- ... (2323 more removed lines; see GitHub link above)
+     Qm(10323);
+     var am = Qm(54),
+       Xm = Qm(2012),
+       Om = Qm(1469),
+       nm = Qm(1835),
+       gm = Qm(2007),
+       Ym = Qm(1394),
+       cm = Qm(10327),
+       Km = Qm(1375);
+     const ym = (0, am.createContext)(!1);
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L2366-L3099` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L69-L71) · [Before (L2366-L3099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L2366-L3099)

```diff
- 	// Armour
- 	| "Protection"
- 	| "Health"
- 	| "Health Regen"
- 
- 	// Special Armour
- 	| "Stomp Damage"
- 	| "Knockback Resist"
- 
- 	// Bows & Crossbows
- 	| "Arrow Speed"
- 	| "Arrow Damage"
- 	| "Quick Charge"
- 
- 	// Tools
- 	| "Break Speed"
- ... (718 more removed lines; see GitHub link above)
+     function em() {
+       return (0, am.useContext)(ym)
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3101-L3102` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L73-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L73-L78) · [Before (L3101-L3102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L3101-L3102)

```diff
- 	altYVelocityInaccuracy?: number
- 	altInaccuracyFromJump?: number
+     function Fm() {
+       const {
+         userContext: mm
+       } = (0, Ym.d)(), [xm] = (0, Xm.j)();
+       return xm.get(cm.n) === cm.k && mm.playerHasRank("developer")
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3104` → after: `L80-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L80-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L80-L94) · [Before (L3104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L3104)

```diff
- 	hasVerticalInaccuracy?: boolean
+     function bm(mm) {
+       let {
+         to: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Om.A)();
+       return (0, Km.jsxs)(gm.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: xm,
+         children: [(0, Km.jsx)(nm.d, {
+           name: "eye"
+         }), Qm("creatorMonetise:viewAsCreator")]
+       })
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3106` → after: `L96-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L96-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L96-L139) · [Before (L3106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L3106)

```diff
- 	keepScopeOnShot?: boolean
+     function Vm(mm) {
+       let {
+         name: xm,
+         exitTo: Qm,
+         tabTo: am
+       } = mm;
+       const {
+         t: Xm
+       } = (0, Om.A)(), [Ym, cm] = Xm("creatorMonetise:viewingAs", {
+         name: "\x01"
+       }).split("\x01");
+       return (0, Km.jsxs)("div", {
+         className: "CreatorViewBar",
+         children: [(0, Km.jsxs)("span", {
+           className: "CreatorViewBarText",
+           children: [(0, Km.jsx)(nm.d, {
+ ... (28 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3108` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L141-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L141-L145) · [Before (L3108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L3108)

```diff
- 	aimZoomFactor?: number
+     function gm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Qm = (0, Xm.s)((0, am.e)(mm), "monetise");
+       return xm ? `${Qm}&${Om}=${nm}` : Qm
+     }
```

#### 12. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3110-L3119` → after: `L147-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L147-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L147-L162) · [Before (L3110-L3119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L3110-L3119)

```diff
- 	// Kickback
- 	kickbackDecreaseRate: number
- 	minKickback?: number
- 	maxKickback?: number
- 	kickbackRate?: number
- }
- type NonOverridableStats =
- 	// Precomputed values
- 	| "msPerRound"
- 	| "msPerRoundTouchScreen"
+     function Ym(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Qm = `${Xm.z.monetise}/${encodeURIComponent(mm)}`;
+       return xm ? `${Qm}?${Om}=${nm}` : Qm
+     }
+     const cm = "/docs/how-to-monetise-your-game"
+   },
+   10283: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Ym
+     });
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(715),
+       nm = Qm(1469),
+       gm = Qm(1375);
```

#### 13. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3121-L3243` → after: `L164-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L164-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L164-L189) · [Before (L3121-L3243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L3121-L3243)

```diff
- 	// These two don't even work lol
- 	// TODO: Fix them
- 	| "tagSpeedMult"
- 	| "subsequentTagSpeedReductionScalar"
- type GunCategory = (_TypeOf["gunCategories"])[number]
- type WeaponComboInfo = Readonly<{
- 	comboWindowMs: number
- 	comboMultipliers: readonly number[]
- 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
- }>
- type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
- type CustomItemStat = (_TypeOf["customItemStats"])[number]
- type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
- type RecipesForItem = RecursiveReadonly<
- 	{
- 		requires: { items: ItemName[]; amt: number }[]
- ... (107 more removed lines; see GitHub link above)
+     function Ym(mm) {
+       let {
+         ccu: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, nm.A)();
+       return (0, gm.jsxs)("div", {
+         className: Xm()("StudioLiveCcu", {
+           StudioLiveCcuUnknown: null === xm
+         }),
+         children: [(0, gm.jsx)("span", {
+           className: "StudioLiveCcuDot"
+         }), Qm("studio:liveCcu", {
+           players: null === xm ? "-" : (0, Om.E)(xm)
+         })]
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3245-L3247` → after: `L191-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L191-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L191-L223) · [Before (L3245-L3247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L3245-L3247)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function Xm(mm, xm, Qm, Xm) {
+       let {
+         keepOnReload: Om,
+         keepOnFailedReload: nm = !1
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [gm, Ym] = (0, am.useState)({
+         status: "loading"
+       });
+       (0, am.useEffect)((() => {
+         if (!Qm) return;
+         let xm = !1;
+         return Ym((mm => "loaded" === mm.status && !0 === (null === Om || void 0 === Om ? void 0 : Om(mm.data)) ? mm : {
+           status: "loading"
+         })), mm().then((mm => {
+           xm || Ym({
+             status: "loaded",
+ ... (17 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L3249-L4191` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L225-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L225-L227) · [Before (L3249-L4191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L3249-L4191)

```diff
- 	// If true, the item will "burst" out of the mob rather than just dropping.
- 	applyBurstImpulseToDrop?: boolean
- }>
- type MobBurstAttackInfo = Readonly<{
- 	burstAttackIntervals: readonly number[]
- }>
- type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
- type MobWarpTargetSpecialAttackInfo = Readonly<{
- 	cooldown: number
- 	range: number
- 	sound: string | null
- 	delay: number
- 	minDestinationRadius: number
- 	maxDestinationRadius: number
- 	swingArm: boolean
- 	particleOpts: TempMobParticleOpts | null
- ... (927 more removed lines; see GitHub link above)
+     function Om(mm, xm, Qm, am) {
+       return Xm(mm, xm, Qm, am)[0]
+     }
```

#### 16. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4193-L4454` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L229-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L229-L232) · [Before (L4193-L4454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4193-L4454)

```diff
- type ClientOptions = {
- 		canChange: boolean
- 		/** How far, in blocks from the eye, the player can break, place and use blocks. 0 to 20. */
- 		blockReach: number
- 		ezBridging: boolean
- 		/** How long an ez bridging block grows before it is solid. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezBridgingGrowMs: number
- 		ezTowering: boolean
- 		/** How long an ez towering block grows before it is solid, for players who can't jump up (flying, no jump, or able to fly); everyone else jumps instead. 0 places it instantly. Null uses 900ms, or instant in creative. */
- 		ezToweringGrowMs: number
- 		speedMultiplier: number
- 		crouchingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		walkingSpeed: number
- 		/** you should probably use speed multiplier - this doesn't make much sense on phone */
- 		runningSpeed: number
- ... (246 more removed lines; see GitHub link above)
+     function nm() {
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       return xm.some((mm => "error" === mm.status)) ? "error" : xm.some((mm => "loading" === mm.status)) ? "loading" : "ready"
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4456` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L234) · [Before (L4456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4456)

```diff
-   8660: (mm, Hm, Um) => {
+   8612: (mm, xm, Qm) => {
```

#### 18. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4463` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L241-L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L241-L242) · [Before (L4463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4463)

```diff
-       c: () => Pm,
+       b: () => Ym,
+       e: () => cm,
```

#### 19. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4485` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L263) · [Before (L4485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4485)

```diff
-       return mm.index > 0 && new RegExp(`[${Hm}]`).test(mm.input[mm.index - 1])
+       return mm.index > 0 && new RegExp(`[${xm}]`).test(mm.input[mm.index - 1])
```

#### 20. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4493` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L271) · [Before (L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4493)

```diff
-           xm = new RegExp(`[^${Um}](?:${Hm.source})`, `${dm}g`),
+           Xm = new RegExp(`[^${Qm}](?:${xm.source})`, `${am}g`),
```

#### 21. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4499` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L277) · [Before (L4499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4499)

```diff
-           Bm = new RegExp(`(?:${Hm.source})`, `${dm}y`).exec(mm);
+           gm = new RegExp(`(?:${xm.source})`, `${am}y`).exec(mm);
```

#### 22. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4511` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L289) · [Before (L4511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4511)

```diff
-         const dm = new RegExp(Hm.source, `${Hm.flags.replace(/[gy]/g,"")}g`),
+         const am = new RegExp(xm.source, `${xm.flags.replace(/[gy]/g,"")}g`),
```

#### 23. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4538` → after: `L316-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L316-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L316-L439) · [Before (L4538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4538)

```diff
-       return Um + (Hm.unicode && (null !== (dm = mm.codePointAt(Um)) && void 0 !== dm ? dm : 0) > 65535 ? 2 : 1)
+       return Qm + (xm.unicode && (null !== (am = mm.codePointAt(Qm)) && void 0 !== am ? am : 0) > 65535 ? 2 : 1)
+     }
+   },
+   10231: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm,
+       h: () => gm,
+       i: () => Om,
+       k: () => Xm
+     });
+     var am = Qm(10159);
+ 
+     function Xm(mm) {
+       return mm.split(" / ").pop()
+     }
+ 
+ ... (108 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4541` → after: `L442-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L442-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L442-L482) · [Before (L4541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4541)

```diff
-   55507: mm => {
+   10159: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       g: () => Om,
+       j: () => nm,
+       n: () => Xm,
+       q: () => gm,
+       t: () => Km,
+       x: () => Ym
+     });
+     const am = "All Game Categories",
+       Xm = 120,
+       Om = 200,
+       nm = 500;
+ 
+     function gm(mm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4543-L4544` → after: `L484-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L484-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L484-L507) · [Before (L4543-L4544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4543-L4544)

```diff
-       var Hm = new Error("Cannot find module '" + mm + "'");
-       throw Hm.code = "MODULE_NOT_FOUND", Hm
+       let xm = 3735928559,
+         Qm = 1103547991;
+       for (let am = 0; am < mm.length; am++) {
+         const Xm = mm.charCodeAt(am);
+         xm = Math.imul(xm ^ Xm, 2654435761), Qm = Math.imul(Qm ^ Xm, 1597334677)
+       }
+       return xm = Math.imul(xm ^ xm >>> 16, 2246822507) ^ Math.imul(Qm ^ Qm >>> 13, 3266489909), Qm = Math.imul(Qm ^ Qm >>> 16, 2246822507) ^ Math.imul(xm ^ xm >>> 13, 3266489909), (4294967296 * (2097151 & Qm) + (xm >>> 0)).toString(36)
+     }
+ 
+     function Km(mm, xm) {
+       const Qm = new Map;
+       mm.forEach((mm => {
+         Qm.set(mm, [])
+       })), xm.forEach((mm => {
+         var xm;
+         null === (xm = Qm.get(mm.toKey)) || void 0 === xm || xm.push(mm.fromKey)
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4548-L4555` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L510-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/141.js#L510-L511) · [Before (L4548-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/141.js#L4548-L4555)

```diff
-   55458: () => {},
-   55496: () => {},
-   55477: () => {},
-   55515: () => {},
-   55492: () => {},
-   55483: () => {},
-   55473: () => {},
-   55500: () => {}
+   10323: () => {},
+   8625: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4) · [Before (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L4-L17)

```diff
-   8672: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => bm
-     });
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(1844),
-       Dm = Um(1957),
-       Bm = Um(5891),
-       Pm = Um(843),
-       Lm = Um(5862),
-       Fm = Um(7144),
-       hm = Um(1361);
- 
+   55171: mm => {
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L19-L47` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L6-L7) · [Before (L19-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L19-L47)

```diff
-       let {
-         game: Hm,
-         defer: Um = !1
-       } = mm;
-       const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         bm = (0, Lm.g)(Hm, dm),
-         am = (0, Bm.e)(bm, {
-           defer: Um
-         }),
-         km = void 0 !== am.blurhash;
-       return (0, hm.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
-           loaderType: "Secondary"
-         }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
-           className: xm()("SchematicImage", Fm.k, {
- ... (13 more removed lines; see GitHub link above)
+       var xm = new Error("Cannot find module '" + mm + "'");
+       throw xm.code = "MODULE_NOT_FOUND", xm
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L50-L52` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L11-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L11-L14) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L50-L52)

```diff
-   8666: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => cm
+   55226: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am,
+       e: () => Xm
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L54-L75` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L16-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L16-L35) · [Before (L54-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L54-L75)

```diff
-     Um(8670);
-     var dm = Um(50),
-       xm = Um(1319),
-       Am = Um.n(xm),
-       Dm = Um(483),
-       Bm = Um(1299),
-       Pm = Um(780),
-       Lm = Um(1471),
-       Fm = Um(1376),
-       hm = Um(1988),
-       bm = Um(8672),
-       am = Um(1946),
-       km = Um(8679),
-       Rm = Um(1957),
-       lm = Um(1997),
-       Im = Um(3238),
- ... (6 more removed lines; see GitHub link above)
+     const am = "Sends one question to the AI",
+       Xm = {
+         title: am,
+         "data-asks-ai": !0
+       }
+   },
+   55142: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     const am = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L77-L124` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L37-L41) · [Before (L77-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L77-L124)

```diff
-     function qm() {
-       const {
-         t: mm
-       } = (0, Lm.I)(), Hm = (0, lm.useNavigatePreserveSearch)(), Um = (0, pm.j)(), xm = (0, dm.useMemo)((() => [...sm.b].sort(((Hm, dm) => {
-         var xm, Am;
-         const Dm = (null !== (xm = (0, pm.b)(dm, Um)) && void 0 !== xm ? xm : 0) - (null !== (Am = (0, pm.b)(Hm, Um)) && void 0 !== Am ? Am : 0);
-         return 0 !== Dm ? Dm : (0, Km.v)(Hm, mm).localeCompare((0, Km.v)(dm, mm))
-       }))), [Um, mm]);
-       return (0, Qm.jsxs)(Qm.Fragment, {
-         children: [(0, Qm.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, Qm.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: mm("studio:firstPartyGames")
-           })
-         }), (0, Qm.jsx)(km.e, {
- ... (32 more removed lines; see GitHub link above)
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L126-L238` → after: `L43-L4454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L43-L4454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L43-L4454) · [Before (L126-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L126-L238)

```diff
-     function cm() {
-       const {
-         t: mm
-       } = (0, Lm.I)(), Hm = (0, lm.useNavigatePreserveSearch)(), {
-         userContext: Um,
-         isUserContextUpdating: xm
-       } = (0, Fm.e)(), {
-         isCreating: sm,
-         create: pm
-       } = (0, Im.g)(), [cm, Xm] = (0, dm.useState)(null), [tm, jm] = (0, dm.useState)(null), [Zm, Cm] = (0, dm.useState)(!1);
-       (0, dm.useEffect)((() => {
-         xm || (Cm(!1), hm.d.getPublishedGamePreviews(Um, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
-           onlyFavouriteGames: !1,
- ... (97 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4396 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L240` → after: `L4456-L4461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4456-L4461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4456-L4461) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L240)

```diff
-   8688: (mm, Hm, Um) => {
+   8612: (mm, xm, Qm) => {
+     function am(mm) {
+       return {
+         notAfter: mm
+       }
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L243` → after: `L4465-L4471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4465-L4471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4465-L4471) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L243)

```diff
-       i: () => Lm
+       g: () => gm,
+       k: () => am,
+       n: () => Xm,
+       r: () => Om,
+       t: () => nm,
+       v: () => Km,
+       x: () => ym
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L245-L249` → after: `L4473-L4474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4473-L4474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4473-L4474) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L245-L249)

```diff
-     var dm = Um(780),
-       xm = Um(1471),
-       Am = Um(1822),
-       Dm = Um(2028),
-       Bm = Um(1361);
+     const Xm = am("\\w$."),
+       Om = am("\\w.,");
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L252-L269` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4477) · [Before (L252-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L252-L269)

```diff
-       let {
-         ccu: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)(), Dm = Um("studio:liveCcu", {
-         players: (0, dm.K)(Hm)
-       });
-       return (0, Bm.jsx)(Am.d, {
-         tooltipInner: Dm,
-         hoverOnly: !0,
-         children: (0, Bm.jsx)("span", {
-           className: "StudioTableThumbnailCcu SmallTextBold",
-           role: "img",
-           "aria-label": Dm,
-           children: (0, dm.K)(Hm)
- ... (2 more removed lines; see GitHub link above)
+       return xm => Ym(xm, mm)
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L273-L289` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4481) · [Before (L273-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L273-L289)

```diff
-       let {
-         thumbnail: Hm,
-         name: Um,
-         ccu: dm = null
-       } = mm;
-       return (0, Bm.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, Bm.jsxs)("div", {
-           className: "StudioTableThumbnail",
-           children: [Hm, null !== dm && (0, Bm.jsx)(Pm, {
-             ccu: dm
-           })]
-         }), (0, Bm.jsx)("span", {
-           className: "StudioTableGameName",
-           children: Um
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return xm => !mm.test(xm.input.slice(0, xm.index))
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L292-L300` → after: `L4484-L4485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4484-L4485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4484-L4485) · [Before (L292-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L292-L300)

```diff
-     function Fm(mm) {
-       let {
-         game: Hm
-       } = mm;
-       return (0, Bm.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, Dm.r)(Hm),
-         alt: ""
-       })
+     function Ym(mm, xm) {
+       return mm.index > 0 && new RegExp(`[${xm}]`).test(mm.input[mm.index - 1])
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L313-L335` → after: `L4543-L4544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4543-L4544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4543-L4544) · [Before (L313-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L313-L335)

```diff
-       let {
-         columns: Hm,
-         rows: Um,
-         getRowKey: xm,
-         renderRow: Bm,
-         className: Pm,
-         style: Lm
-       } = mm;
-       return (0, Dm.jsxs)("table", {
-         className: Am()("Table", Pm),
-         style: Lm,
-         children: [(0, Dm.jsx)("thead", {
-           children: (0, Dm.jsx)("tr", {
-             children: Hm.map((mm => (0, Dm.jsx)("th", {
-               children: mm.header
-             }, mm.key)))
- ... (7 more removed lines; see GitHub link above)
+       var xm = new Error("Cannot find module '" + mm + "'");
+       throw xm.code = "MODULE_NOT_FOUND", xm
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L338` → after: `L4548-L4555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4548-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/142.js#L4548-L4555) · [Before (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/142.js#L338)

```diff
-   8670: () => {}
+   55167: () => {},
+   55205: () => {},
+   55184: () => {},
+   55215: () => {},
+   55198: () => {},
+   55193: () => {},
+   55177: () => {},
+   55211: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L4)

```diff
-   8672: (mm, Hm, Um) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L8)

```diff
-     var dm = Um(1319),
+     var am = Qm(1349),
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L10-L16) · [Before (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L10-L16)

```diff
-       Am = Um(1844),
-       Dm = Um(1957),
-       Bm = Um(5891),
-       Pm = Um(843),
-       Lm = Um(5862),
-       Fm = Um(7144),
-       hm = Um(1361);
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L24-L25)

```diff
-         bm = (0, Lm.g)(Hm, dm),
-         am = (0, Bm.e)(bm, {
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L31)

```diff
-         children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
+         children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L34)

```diff
-           className: xm()("SchematicImage", Fm.k, {
+           className: Xm()("SchematicImage", Km.j, {
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L38)

```diff
-           children: (0, hm.jsx)(Fm.e, {
+           children: (0, ym.jsx)(Km.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L50)

```diff
-   10382: (mm, Hm, Um) => {
+   8616: (mm, xm, Qm) => {
```

#### 9. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L54-L55` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L54-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L54-L58) · [Before (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L54-L55)

```diff
-     Um(8670);
-     var dm = Um(50),
+     Qm(8625);
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(454),
```

#### 10. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L57-L148` → after: `L60-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L60-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L60-L75) · [Before (L57-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L57-L148)

```diff
-       Am = Um.n(xm),
-       Dm = Um(483),
-       Bm = Um(10380),
-       Pm = Um(1299),
-       Lm = Um(780),
-       Fm = Um(1291),
-       hm = Um(1471),
-       bm = Um(1988),
-       am = Um(7164),
-       km = Um(1376),
-       Rm = Um(8672),
-       lm = Um(3420),
-       Im = Um(3757),
-       Nm = Um(1946),
-       sm = Um(7689),
-       pm = Um(8679),
- ... (76 more removed lines; see GitHub link above)
+       Ym = Qm(715),
+       cm = Qm(1469),
+       Km = Qm(1394),
+       ym = Qm(1994),
+       em = Qm(8632),
+       Fm = Qm(1934),
+       bm = Qm(8636),
+       Vm = Qm(1949),
+       Dm = Qm(2007),
+       um = Qm(3213),
+       Pm = Qm(1835),
+       tm = Qm(1312),
+       Jm = Qm(5298),
+       Am = Qm(8645),
+       Zm = Qm(2033),
+       km = Qm(1375);
```

#### 11. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L154-L260` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L80-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L80-L85) · [Before (L154-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L154-L260)

```diff
-       } = (0, hm.I)(), xm = (0, Km.useNavigatePreserveSearch)(), {
-         userContext: Am,
-         isUserContextUpdating: tm
-       } = (0, km.e)(), um = (0, qm.j)(), [rm, gm] = (0, Qm.n)(), ym = (Em = rm.get(om), Cm.some((mm => mm.scope === Em)) ? Em : Jm);
-       var Em;
-       const Vm = function(mm) {
-           return Dm.ib.includes(mm) ? mm : null
-         }(rm.get(zm)),
-         Wm = (0, Qm.f)(rm.get(Qm.e)),
-         [Om, fm] = (0, dm.useState)(null),
-         [Gm, wm] = (0, dm.useState)(!1);
- 
-       function Ym(mm) {
-         gm((Hm => {
-           (0, Qm.j)(Hm, om, mm.scope === Jm ? null : mm.scope), (0, Qm.j)(Hm, zm, mm.category), (0, Qm.l)(Hm, mm.page)
-         }))
- ... (91 more removed lines; see GitHub link above)
+       } = (0, cm.A)(), xm = (0, Dm.useNavigatePreserveSearch)(), Qm = (0, Jm.k)(), Xm = (0, am.useMemo)((() => [...tm.d].sort(((xm, am) => {
+         var Xm, Om;
+         const nm = (null !== (Xm = (0, Jm.b)(am, Qm)) && void 0 !== Xm ? Xm : 0) - (null !== (Om = (0, Jm.b)(xm, Qm)) && void 0 !== Om ? Om : 0);
+         return 0 !== nm ? nm : (0, Zm.q)(xm, mm).localeCompare((0, Zm.q)(am, mm))
+       }))), [Qm, mm]);
+       return (0, km.jsxs)(km.Fragment, {
```

#### 12. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L265-L360` → after: `L90-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L90-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L90-L105) · [Before (L265-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L265-L360)

```diff
-             children: Um("studio:leaderboard")
-           })
-         }), (0, Zm.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!HH && (0, Zm.jsx)("div", {
-             children: Um("studio:leaderboardBanner")
-           }), HH && (0, Zm.jsx)("div", {
-             children: Um("studio:leaderboardDormantBanner")
-           }), (0, Zm.jsx)("div", {
-             children: Um("studio:leaderboardMetricsBanner", {
-               days: Dm.pb
-             })
-           })]
-         }), im && (0, Zm.jsx)("div", {
-           className: "StudioLeaderboardScopes",
-           children: Cm.map((mm => (0, Zm.jsx)(Nm.X, {
- ... (80 more removed lines; see GitHub link above)
+             children: mm("studio:firstPartyGames")
+           })
+         }), (0, km.jsx)(bm.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: mm("general:game")
+           }, {
+             key: "ccu",
+             header: mm("studio:metricCcu")
+           }],
+           rows: Xm,
+           getRowKey: mm => mm,
+           renderRow: am => {
+             var Xm;
+             return (0, km.jsxs)("tr", {
```

#### 13. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L362-L363` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L107-L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L107-L108) · [Before (L362-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L362-L363)

```diff
-               onClick: Hm => {
-                 null === Hm.target.closest(`[${Im.e}]`) && xm(mm.url)
+               onClick: () => {
+                 xm((0, Zm.s)((0, gm.h)(am, !0)))
```

#### 14. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L365-L366` → after: `L110-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L110-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L110-L116) · [Before (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L365-L366)

```diff
-               children: [(0, Zm.jsx)(Tm, {
-                 position: mm.position
+               children: [(0, km.jsx)("td", {
+                 children: (0, km.jsx)(Am.f, {
+                   thumbnail: (0, km.jsx)(Am.c, {
+                     game: am
+                   }),
+                   name: (0, Zm.q)(am, mm)
+                 })
```

#### 15. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L368-L388` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L118) · [Before (L368-L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L368-L388)

```diff
-                 children: (0, Zm.jsx)(Xm.i, {
-                   thumbnail: mm.thumbnail,
-                   name: mm.name,
-                   ccu: HH ? null : mm.ccu
-                 })
-               }), (0, Zm.jsxs)("td", {
-                 className: "StudioLeaderboardOwner",
-                 children: [null === mm.owner && "-", null !== mm.owner && (0, Zm.jsx)(lm.e, {
-                   playerSocialPreview: mm.owner,
-                   showLocation: !1
-                 })]
-               }), null === Vm && (0, Zm.jsx)("td", {
-                 children: (0, Dm.yb)(mm.category)
-               }), im && (0, Zm.jsx)(Sm, {
-                 discoverability: mm.discoverability
-               }), (0, Zm.jsx)(em, {
- ... (5 more removed lines; see GitHub link above)
+                 children: (0, Ym.E)(null !== (Xm = (0, Jm.b)(am, Qm)) && void 0 !== Xm ? Xm : 0)
```

#### 16. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L406-L421` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L125-L126) · [Before (L406-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L406-L421)

```diff
-   },
-   8688: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Fm,
-       i: () => Lm
-     });
-     var dm = Um(780),
-       xm = Um(1471),
-       Am = Um(1822),
-       Dm = Um(2028),
-       Bm = Um(1361);
- 
-     function Pm(mm) {
-       let {
-         ccu: Hm
-       } = mm;
+ 
+     function Sm() {
```

#### 17. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L424-L425` → after: `L129-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L129-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L129-L258) · [Before (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L424-L425)

```diff
-       } = (0, xm.I)(), Dm = Um("studio:liveCcu", {
-         players: (0, dm.K)(Hm)
+       } = (0, cm.A)(), xm = (0, Dm.useNavigatePreserveSearch)(), {
+         userContext: Qm,
+         isUserContextUpdating: Xm
+       } = (0, Km.d)(), {
+         isCreating: tm,
+         create: Jm
+       } = (0, um.h)(), [Sm, Tm] = (0, am.useState)(null), [rm, dm] = (0, am.useState)(null), [sm, Gm] = (0, am.useState)(!1);
+       (0, am.useEffect)((() => {
+         Xm || (Gm(!1), ym.b.getPublishedGamePreviews(Qm, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+ ... (114 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L427` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L260) · [Before (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L427)

```diff
-       return (0, Bm.jsx)(Am.d, {
+       return (0, gm.jsx)(Om.g, {
```

#### 19. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L434` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L267) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L434)

```diff
-           children: (0, dm.K)(Hm)
+           children: (0, am.E)(xm)
```

#### 20. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L465` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L298) · [Before (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L465)

```diff
-         src: (0, Dm.r)(Hm),
+         src: (0, nm.o)(xm),
```

#### 21. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L470` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L303) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L470)

```diff
-   10385: (mm, Hm, Um) => {
+   8636: (mm, xm, Qm) => {
```

#### 22. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L472-L474` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L305) · [Before (L472-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L472-L474)

```diff
-       e: () => hm,
-       f: () => Fm,
-       h: () => Lm
+       c: () => gm
```

#### 23. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L476-L551` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L307-L308) · [Before (L476-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L476-L551)

```diff
-     var dm = Um(10380),
-       xm = Um(780),
-       Am = Um(1471),
-       Dm = Um(4911),
-       Bm = Um(1822),
-       Pm = Um(1361);
- 
-     function Lm(mm) {
-       const Hm = (0, dm.d)(mm);
-       return 0 === Hm ? (0, xm.K)(Math.round(mm)) : mm.toLocaleString(void 0, {
-         minimumFractionDigits: Hm,
-         maximumFractionDigits: Hm
-       })
-     }
-     const Fm = [{
-       id: "superGems",
- ... (60 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 24. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L553` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L310) · [Before (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L553)

```diff
-       Dm = Um(1361);
+       nm = Qm(1375);
```

#### 25. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L581-L612` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/143.js#L338) · [Before (L581-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/143.js#L581-L612)

```diff
-   10380: (mm, Hm, Um) => {
-     function dm(mm) {
-       return Math.round(10 * mm) >= 1e3 ? 0 : Math.round(100 * mm) < 100 ? 2 : 1
-     }
- 
-     function xm(mm) {
-       const {
-         earningsPerPlayer_total: Hm,
-         earningsPerPlayer_superGems: Um,
-         earningsPerPlayer_memberCores: dm
-       } = mm;
-       return void 0 === Hm || void 0 === Um || void 0 === dm ? null : {
-         total: Hm,
-         superGems: Um,
-         memberCores: dm
-       }
- ... (16 more removed lines; see GitHub link above)
+   8625: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L4)

```diff
-   8672: (mm, Hm, Um) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L8)

```diff
-     var dm = Um(1319),
+     var am = Qm(1349),
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L10-L16` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L10-L16) · [Before (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L10-L16)

```diff
-       Am = Um(1844),
-       Dm = Um(1957),
-       Bm = Um(5891),
-       Pm = Um(843),
-       Lm = Um(5862),
-       Fm = Um(7144),
-       hm = Um(1361);
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L24-L25)

```diff
-         bm = (0, Lm.g)(Hm, dm),
-         am = (0, Bm.e)(bm, {
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L31) · [Before (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L31)

```diff
-         children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
+         children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L34)

```diff
-           className: xm()("SchematicImage", Fm.k, {
+           className: Xm()("SchematicImage", Km.j, {
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L38) · [Before (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L38)

```diff
-           children: (0, hm.jsx)(Fm.e, {
+           children: (0, ym.jsx)(Km.c, {
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L50-L52) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L50-L52)

```diff
-   40041: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => bm
+   10343: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => pm
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L54-L55` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L54-L56) · [Before (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L54-L55)

```diff
-     var dm = Um(1544),
-       xm = Um(1319),
+     Qm(8625);
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L57-L72` → after: `L58-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L58-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L58-L100) · [Before (L57-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L57-L72)

```diff
-       Dm = Um(1972),
-       Bm = Um(1968),
-       Pm = Um(2923),
-       Lm = Um(2660),
-       Fm = Um(1361);
- 
-     function hm(mm) {
-       return Array.isArray(mm) ? mm.map((mm => "object" === typeof mm && "style" in mm && mm.style ? {
-         ...mm,
-         style: {
-           ...mm.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : mm)) : mm
-     }
+       nm = Qm(454),
+       gm = Qm(10335),
+       Ym = Qm(1319),
+       cm = Qm(715),
+       Km = Qm(1312),
+       ym = Qm(1469),
+       em = Qm(1994),
+       Fm = Qm(7186),
+       bm = Qm(1394),
+       Vm = Qm(8632),
+       Dm = Qm(3392),
+       um = Qm(3780),
+       Pm = Qm(1934),
+       tm = Qm(7715),
+       Jm = Qm(8636),
+       Am = Qm(1949),
+ ... (27 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L77-L82` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L104) · [Before (L77-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L77-L82)

```diff
-         title: xm,
-         buttonText: bm,
-         onClick: am,
-         analyticsClick: km,
-         touchPressOn: Rm,
-         compact: lm = !1
+         position: xm
```

#### 12. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L84-L87` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L106-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L106-L110) · [Before (L84-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L84-L87)

```diff
-       return (0, Fm.jsxs)(dm.d, {
-         level: 2,
-         className: Am()("ShopHyperOffer", {
-           Compact: lm
+       const Qm = rm.b[xm];
+       return (0, sm.jsxs)("td", {
+         className: Om()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== Qm,
+           [`StudioLeaderboardTopPosition${xm}`]: void 0 !== Qm
```

#### 13. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L89-L106` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L112-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L112-L116) · [Before (L89-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L89-L106)

```diff
-         "data-pad-focusable": !0,
-         ...(0, Dm.getAnalyticsClickAttributes)(km),
-         ...Rm ? (0, Bm.e)(am, Rm) : {
-           onClick: am
-         },
-         children: [(0, Fm.jsx)(Pm.b, {
-           className: "ShopHyperOfferLogo"
-         }), (0, Fm.jsx)("div", {
-           className: "ShopHyperOfferTitle",
-           children: (0, Fm.jsx)(Lm.d, {
-             text: null !== (Hm = hm(xm)) && void 0 !== Hm ? Hm : ""
-           })
-         }), !lm && void 0 !== bm && (0, Fm.jsx)("div", {
-           className: "ShopHyperOfferButton",
-           children: (0, Fm.jsx)(Lm.d, {
-             text: null !== (Um = hm(bm)) && void 0 !== Um ? Um : ""
- ... (2 more removed lines; see GitHub link above)
+         children: [void 0 !== Qm && (0, sm.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: Qm,
+           alt: ""
+         }), xm]
```

#### 14. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L121-L126` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L122) · [Before (L121-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L121-L126)

```diff
-         columns: Hm,
-         rows: Um,
-         getRowKey: xm,
-         renderRow: Bm,
-         className: Pm,
-         style: Lm
+         discoverability: xm
```

#### 15. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L128-L140` → after: `L124-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L124-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L124-L135) · [Before (L128-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L128-L140)

```diff
-       return (0, Dm.jsxs)("table", {
-         className: Am()("Table", Pm),
-         style: Lm,
-         children: [(0, Dm.jsx)("thead", {
-           children: (0, Dm.jsx)("tr", {
-             children: Hm.map((mm => (0, Dm.jsx)("th", {
-               children: mm.header
-             }, mm.key)))
-           })
-         }), (0, Dm.jsx)("tbody", {
-           children: Um.map(((mm, Hm) => (0, Dm.jsx)(dm.Fragment, {
-             children: Bm(mm, Hm)
-           }, xm(mm))))
+       const {
+         playsPerDay: Qm,
+         avgPlaytimeMinutes: Xm,
+         retention: Om
+       } = null === xm ? wm : (0, Fm.m)(xm);
+       return (0, sm.jsxs)(am.Fragment, {
+         children: [(0, sm.jsx)("td", {
+           children: null !== Qm ? (0, Fm.d)(Qm) : "-"
+         }), (0, sm.jsx)("td", {
+           children: null !== Xm ? (0, Fm.f)(Xm) : "-"
+         }), (0, sm.jsx)("td", {
+           children: null !== Om ? (0, Fm.j)(Om) : "-"
```

#### 16. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L242-L244` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L142) · [Before (L242-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L242-L244)

```diff
-         place: Hm,
-         hidden: Um = !1,
-         children: dm
+         discoverability: xm
```

#### 17. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L246-L258` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L144-L146) · [Before (L246-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L246-L258)

```diff
-       return "OverHotbar" !== Hm ? (0, Dm.jsx)("div", {
-         className: xm()("ClientGameCentreSlot", Hm, {
-           Hidden: Um
-         }),
-         children: dm
-       }) : (0, Dm.jsx)(Am.c, {
-         children: (0, Dm.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, Dm.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
-             children: dm
-           })
-         })
+       return (0, sm.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === xm || void 0 === xm ? void 0 : xm.engagementScore) ? (0, cm.E)(Math.round(xm.engagementScore)) : "-"
```

#### 18. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L409` → after: `L154-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L154-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L154-L173) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L409)

```diff
-       } = (0, qm.I)(), [Bm, Pm] = (0, dm.useState)(!1), [Lm, Fm] = (0, dm.useState)(!1), hm = xm && "open" === (null === mm || void 0 === mm ? void 0 : mm[0]) ? mm[1] : null, bm = xm && "pending" === (null === mm || void 0 === mm ? void 0 : mm[0]);
+       } = (0, ym.A)(), Xm = (0, Zm.useNavigatePreserveSearch)(), {
+         userContext: Om,
+         isUserContextUpdating: rm
+       } = (0, bm.d)(), wm = (0, om.k)(), [pm, lm] = (0, km.p)(), Mm = (im = pm.get(hm), Gm.some((mm => mm.scope === im)) ? im : Nm);
+       var im;
+       const Wm = function(mm) {
+           return nm.hb.includes(mm) ? mm : null
+         }(pm.get(Um)),
+         jm = (0, km.h)(pm.get(km.e)),
+         [qm, zm] = (0, am.useState)(null),
+         [Lm, Cm] = (0, am.useState)(!1);
+ 
+       function Rm(mm) {
+         lm((xm => {
+           (0, km.j)(xm, hm, mm.scope === Nm ? null : mm.scope), (0, km.j)(xm, Um, mm.category), (0, km.m)(xm, mm.page)
+         }))
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L411-L425` → after: `L175-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L175-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L175-L196) · [Before (L411-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L411-L425)

```diff
-         if (!xm) return;
-         Hm.showAddMap(!0);
-         const mm = setInterval((() => {
-           Hm.showAddMap(!0)
-         }), gm);
-         return () => {
-           clearInterval(mm), Hm.showAddMap(!1)
-         }
-       }), [xm, Hm]), (0, dm.useEffect)((() => {
-         if (!Lm) return;
-         const mm = setTimeout((() => {
-           Fm(!1)
-         }), nm.e);
-         return () => {
-           clearTimeout(mm)
+         if (rm) return;
+         let mm = !1;
+         return zm(null), Cm(!1), em.b.getPublishedGamePreviews(Om, {
+           searchQuery: null,
+           pageNumber: jm,
+           pageSize: fm,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !1,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+           gameCategories: null !== Wm ? [Wm] : [],
+           upAndComing: !1,
+           dormantGames: xx,
+           sortByEngagementScore: !0,
+           firstPartyGameNames: mx ? Km.d : void 0,
+           includeOwners: !0
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L427-L473` → after: `L198-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L198-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L198-L253) · [Before (L427-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L427-L473)

```diff
-       }), [Lm, mm]);
-       const am = bm || void 0 !== mm && null !== mm && "open" !== mm[0];
-       (0, dm.useEffect)((() => {
-         am && Lm && Fm(!1)
-       }), [am, Lm]), (0, dm.useEffect)((() => {
-         null === hm && Pm(!1)
-       }), [hm]);
-       return {
-         maps: hm,
-         adding: bm || Lm,
-         pickerOpen: Bm && null !== hm,
-         pressAdd: () => {
-           (0, om.e)({
-             id: "map_vote.add_map"
-           }), Pm(!0)
-         },
- ... (31 more removed lines; see GitHub link above)
+       }), [rm, mx, xx, Wm, jm, Om]);
+       const Qx = null !== (mm = null === qm || void 0 === qm ? void 0 : qm.results) && void 0 !== mm ? mm : null,
+         ax = function(mm, xm, Qm) {
+           const [Xm, Om] = (0, am.useState)({}), nm = Qm ? (null !== mm && void 0 !== mm ? mm : []).flatMap((mm => "firstPartyGame" === mm.type ? [(0, Ym.h)(mm.gameNameWithVariation, !0)] : [])).join(",") : "", gm = (0, am.useMemo)((() => "" === nm ? [] : nm.split(",")), [nm]);
+           return (0, am.useEffect)((() => {
+             if (0 === gm.length) return void Om({});
+             let mm = !1;
+             return em.b.getGamesByAnalyticsIds(xm, gm).then((xm => {
+               mm || Om(xm)
+             })).catch((mm => {
+               console.error("Failed to load first party discoverability for the studio leaderboard", mm)
+             })), () => {
+               mm = !0
+             }
+           }), [gm, xm]), Xm
+         }(Qx, Om, Hm),
+ ... (40 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L475-L486` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L255-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L255-L258) · [Before (L475-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L475-L486)

```diff
-         }
-       }
-     }
- 
-     function Om(mm) {
-       let {
-         name: Hm,
-         src: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, qm.I)();
+         }(Qx, wm, ax, (jm - 1) * fm, Qm) : [],
+         Ox = !Lm && null === qm,
+         nx = !Ox && !Lm && 0 === Xx.length,
+         gx = null !== (xm = null === qm || void 0 === qm ? void 0 : qm.totalPages) && void 0 !== xm ? xm : 1;
```

#### 22. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L488-L497` → after: `L260-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L260-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L260-L402) · [Before (L488-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L488-L497)

```diff
-         className: "MapAddConfirmCard",
-         children: [(0, rm.jsx)("img", {
-           alt: "",
-           src: Um
-         }), (0, rm.jsx)("div", {
-           className: "MapAddConfirmName",
-           children: Hm
-         }), (0, rm.jsx)("div", {
-           className: "MapAddConfirmText",
-           children: dm("mapPick:confirmText")
+         className: "StudioPage StudioLeaderboard",
+         children: [(0, sm.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, sm.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: Qm("studio:leaderboard")
+           })
+         }), (0, sm.jsxs)("div", {
+           className: "StudioLeaderboardBanner",
+           children: [!xx && (0, sm.jsx)("div", {
+             children: Qm("studio:leaderboardBanner")
+           }), xx && (0, sm.jsx)("div", {
+             children: Qm("studio:leaderboardDormantBanner")
+           }), (0, sm.jsx)("div", {
+             children: Qm("studio:leaderboardMetricsBanner", {
+               days: nm.qb
+ ... (127 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L504-L516` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L420) · [Before (L504-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L504-L516)

```diff
-         price: Hm
-       } = mm;
-       return (0, rm.jsxs)("span", {
-         className: "MapAddPrice",
-         children: [(0, rm.jsx)(Jm.g, {}), Hm]
-       })
-     }
- 
-     function Gm(mm) {
-       let {
-         adding: Hm,
-         price: Um,
-         onOpen: dm
+         ccu: xm
```

#### 24. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L520-L530` → after: `L424-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L424-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L424-L435) · [Before (L520-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L520-L530)

```diff
-       } = (0, qm.I)();
-       return (0, rm.jsxs)("button", {
-         type: "button",
-         className: "MapAddHeaderButton",
-         disabled: Hm,
-         ...(0, cm.e)(dm, "pointerup"),
-         children: [(0, rm.jsx)(Pm.d, {
-           name: "plus"
-         }), xm(Hm ? "mapPick:adding" : "mapPick:addMapShort"), !Hm && (0, rm.jsx)(fm, {
-           price: Um
-         })]
+       } = (0, Xm.A)(), nm = Qm("studio:liveCcu", {
+         players: (0, am.E)(xm)
+       });
+       return (0, gm.jsx)(Om.g, {
+         tooltipInner: nm,
+         hoverOnly: !0,
+         children: (0, gm.jsx)("span", {
+           className: "StudioTableThumbnailCcu SmallTextBold",
+           role: "img",
+           "aria-label": nm,
+           children: (0, am.E)(xm)
+         })
```

#### 25. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L536-L539` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L441-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L441-L443) · [Before (L536-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L536-L539)

```diff
-         maps: Hm,
-         imageDir: Um,
-         onPick: dm,
-         onBack: xm
+         thumbnail: xm,
+         name: Qm,
+         ccu: am = null
```

#### 26. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L545` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L446) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L545)

```diff
-         className: "MapAddPicker",
+         className: "StudioTableGameCell",
```

#### 27. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L547-L557` → after: `L448-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L448-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L448-L450) · [Before (L547-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L547-L557)

```diff
-           className: "MapVoteHeader MapAddPickerHeader",
-           children: [(0, rm.jsx)("span", {
-             className: "MapVoteTitle",
-             children: Am("mapPick:pickTitle")
-           }), (0, rm.jsxs)("button", {
-             type: "button",
-             className: "MapVoteHide",
-             ...(0, cm.e)(xm, "pointerup"),
-             children: [(0, rm.jsx)(Pm.d, {
-               name: "arrow-left"
-             }), Am("mapPick:back")]
+           className: "StudioTableThumbnail",
+           children: [xm, null !== am && (0, gm.jsx)(Ym, {
+             ccu: am
```

#### 28. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L599` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L453) · [Before (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L599)

```diff
-           className: "MapAddPickerMapName",
+           className: "StudioTableGameName",
```

#### 29. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L608` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L461) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L608)

```diff
-         addedBy: Um
+         game: xm
```

#### 30. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L610-L622` → after: `L463-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L463-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L463-L466) · [Before (L610-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L610-L622)

```diff
-       const {
-         t: dm
-       } = (0, qm.I)(), xm = null === (Hm = (0, Qm.h)("players").byId[Um]) || void 0 === Hm ? void 0 : Hm.name, Am = xm ? dm("mapPick:addedBy", {
-         player: (0, em.f)(xm, um.gameBridge.latest("hiddenPlayerNames"))
-       }) : dm("mapPick:addedTag");
-       return (0, rm.jsxs)("span", {
-         className: "MapVoteCardAdded",
-         children: [(0, rm.jsx)(Pm.d, {
-           name: "plus"
-         }), (0, rm.jsx)("span", {
-           className: "MapVoteCardAddedText",
-           children: Am
-         })]
+       return (0, gm.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, nm.o)(xm),
+         alt: ""
```

#### 31. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L625-L632` → after: `L469-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L469-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L469-L481) · [Before (L625-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L625-L632)

```diff
-     var mH = Um(66173);
-     const HH = "mapVoteStrip",
-       UH = 8;
- 
-     function dH() {
-       const mm = (0, sm.t)();
-       return 1 === mm.length && mm[0] === HH && ((0, sm.u)(HH), !0)
-     }
+   },
+   10351: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => ym,
+       g: () => Km,
+       i: () => cm
+     });
+     var am = Qm(10335),
+       Xm = Qm(715),
+       Om = Qm(1469),
+       nm = Qm(4998),
+       gm = Qm(1809),
+       Ym = Qm(1375);
```

#### 32. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L635-L800` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L484-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L484-L487) · [Before (L635-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L635-L800)

```diff
-       var Hm, Um, xm, bm, km;
-       let {
-         maps: sm,
-         myVoteWeight: Qm,
-         votes: jm,
-         imageDir: Zm,
-         mutationLabel: Cm,
-         className: nm,
-         mapAdd: zm
-       } = mm;
-       const {
-         t: Jm
-       } = (0, qm.I)(), um = Qm > 1, em = (0, Fm.f)(), Sm = !um && em, [gm, Om] = (0, dm.useState)(null), fm = (0, Nm.h)(Xm.d, jm.getView()), {
-         isTouchScreen: Ym,
-         loadingOverlayVisible: im
-       } = (0, Mm.l)(["isTouchScreen", "loadingOverlayVisible"]), UH = (0, Km.n)().length > 0, xH = (0, mH.h)(gm, Ym), DH = function() {
- ... (150 more removed lines; see GitHub link above)
+       const xm = (0, am.e)(mm);
+       return 0 === xm ? (0, Xm.E)(Math.round(mm)) : mm.toLocaleString(void 0, {
+         minimumFractionDigits: xm,
+         maximumFractionDigits: xm
```

#### 33. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L806-L813` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L500) · [Before (L806-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L806-L813)

```diff
-         map: Hm,
-         chance: Um,
-         mine: xm,
-         onVote: Dm,
-         showHeads: Bm,
-         imageDir: Lm,
-         mutationLabel: Fm,
-         addShown: hm
+         earnings: xm
```

#### 34. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L817-L869` → after: `L504-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L504-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L504-L511) · [Before (L817-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L817-L869)

```diff
-       } = (0, qm.I)(), [Rm, lm, Im, , Nm, , , sm, pm, Mm] = Hm, [Km, Qm] = (0, dm.useState)(!1);
-       return (0, rm.jsxs)(am.d, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
-         className: Am()("MapVoteCard", {
-           Mine: xm
-         }),
-         "aria-pressed": xm,
-         ...(0, cm.e)((() => {
-           xm || Dm(Rm)
-         }), "pointerup"),
-         children: [(0, rm.jsxs)("div", {
-           className: "MapVoteCardImage",
-           children: [null !== pm && (0, rm.jsx)(bm.c, {
- ... (37 more removed lines; see GitHub link above)
+       } = (0, Om.A)();
+       return null === xm ? (0, Ym.jsx)("td", {
+         children: "-"
+       }) : (0, Ym.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Ym.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: cm(xm.total)
```

#### 35. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L871-L886` → after: `L513-L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L513-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L513-L531) · [Before (L871-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L871-L886)

```diff
-           className: "MapVoteCardBar",
-           children: (0, rm.jsx)("i", {
-             style: {
-               width: `${Um}%`
-             }
-           })
-         }), (0, rm.jsxs)("div", {
-           className: "MapVoteCardFooter",
-           children: [Bm && (0, rm.jsx)(DH, {
-             voters: sm
-           }), (0, rm.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: km("clientGameLobby:chance", {
-               percent: Um
-             })
-           })]
+           className: "StudioLeaderboardEarningsParts",
+           children: Km.map((mm => {
+             let {
+               id: am,
+               icon: Xm
+             } = mm;
+             const Om = Qm(`creatorMonetise:earningsPerPlayer_${am}`),
+               nm = cm(xm[am]);
+             return (0, Ym.jsx)(gm.g, {
+               tooltipInner: Om,
+               hoverOnly: !0,
+               children: (0, Ym.jsxs)("span", {
+                 className: "StudioLeaderboardEarningsPart",
+                 role: "img",
+                 "aria-label": `${Om}: ${nm}`,
+                 children: [Xm, nm]
+ ... (3 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L890-L905` → after: `L535-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L535-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L535-L543) · [Before (L890-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L890-L905)

```diff
- 
-     function DH(mm) {
-       let {
-         voters: Hm
-       } = mm;
-       const Um = (0, Qm.h)("players");
-       return (0, rm.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: Hm.slice(0, UH).map((mm => {
-           var Hm;
-           const dm = null === (Hm = Um.byId[mm]) || void 0 === Hm ? void 0 : Hm.cosmetics;
-           return dm && (0, rm.jsx)(km.c, {
-             cosmetics: dm
-           }, mm)
-         }))
-       })
+   },
+   10123: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     const am = {
+       1: Qm(10127),
+       2: Qm(10129),
+       3: Qm(10137)
```

#### 37. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L908` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L546) · [Before (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L908)

```diff
-   66127: (mm, Hm, Um) => {
+   8636: (mm, xm, Qm) => {
```

#### 38. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L910-L912` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L548) · [Before (L910-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L910-L912)

```diff
-       k: () => am,
-       d: () => Rm,
-       g: () => km
+       c: () => gm
```

#### 39. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L914` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L550-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L550-L551) · [Before (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L914)

```diff
-     var dm = Um(1319),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 40. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L916-L971` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L553) · [Before (L916-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L916-L971)

```diff
-       Am = Um(1844),
-       Dm = Um(1544),
-       Bm = Um(1946),
-       Pm = Um(7639),
-       Lm = Um(8679),
-       Fm = Um(5e3),
-       hm = Um(66132),
-       bm = Um(1361);
- 
-     function am(mm) {
-       let {
-         titleId: Hm,
-         title: Um,
-         meta: dm,
-         leading: Lm,
-         className: hm,
- ... (40 more removed lines; see GitHub link above)
+       nm = Qm(1375);
```

#### 41. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1016-L1020` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L564-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L564-L565) · [Before (L1016-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L1016-L1020)

```diff
-       return (0, bm.jsxs)("tr", {
-         className: xm()({
-           Mine: dm,
-           Dead: Am
-         }),
+       return (0, nm.jsxs)("table", {
+         className: Om()("Table", Ym),
```

#### 42. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1022-L1033` → after: `L567-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L567-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L567-L571) · [Before (L1022-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L1022-L1033)

```diff
-         children: [(0, bm.jsx)("td", {
-           children: (0, bm.jsxs)("span", {
-             className: "MatchBoardName",
-             children: [Bm, (0, bm.jsx)(hm.e, {
-               playerId: Hm
-             }), (0, bm.jsx)("span", {
-               className: "MatchBoardNameText",
-               children: Um
-             }), Pm && (0, bm.jsx)("small", {
-               className: "MatchBoardNote",
-               children: Pm
-             })]
+         children: [(0, nm.jsx)("thead", {
+           children: (0, nm.jsx)("tr", {
+             children: xm.map((mm => (0, nm.jsx)("th", {
+               children: mm.header
+             }, mm.key)))
```

#### 43. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1035-L1081` → after: `L573-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L573-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L573-L576) · [Before (L1035-L1081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L1035-L1081)

```diff
-         }), Dm.map(((mm, Hm) => (0, bm.jsx)("td", {
-           children: mm
-         }, Hm)))]
-       })
-     }
-   },
-   66209: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Lm
-     });
-     var dm = Um(1319),
-       xm = Um.n(dm),
-       Am = Um(1844),
-       Dm = Um(1361);
-     const Bm = 19,
-       Pm = 2 * Math.PI * Bm;
- ... (31 more removed lines; see GitHub link above)
+         }), (0, nm.jsx)("tbody", {
+           children: Qm.map(((mm, xm) => (0, nm.jsx)(am.Fragment, {
+             children: gm(mm, xm)
+           }, Xm(mm))))
```

#### 44. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1086-L1095` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L581) · [Before (L1086-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L1086-L1095)

```diff
-   66206: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Pm
-     });
-     var dm = Um(1844),
-       xm = Um(1544),
-       Am = Um(66209),
-       Dm = Um(66132),
-       Bm = Um(1361);
- 
+   10335: (mm, xm, Qm) => {
```

#### 45. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1097-L1135` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L583) · [Before (L1097-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L1097-L1135)

```diff
-       let {
-         killerId: Hm,
-         eyebrow: Um,
-         title: Pm,
-         detail: Lm,
-         state: Fm
-       } = mm;
-       return (0, Bm.jsxs)(xm.d, {
-         level: 3,
-         surface: "panel",
-         className: "MatchDeathKiller",
-         children: [null !== Hm && (0, Bm.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, Bm.jsx)(Dm.e, {
-             playerId: Hm
-           })
- ... (23 more removed lines; see GitHub link above)
+       return Math.round(10 * mm) >= 1e3 ? 0 : Math.round(100 * mm) < 100 ? 2 : 1
```

#### 46. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1146-L1152` → after: `L587-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L587-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L587-L596) · [Before (L1146-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L1146-L1152)

```diff
-       (0, dm.useEffect)((() => {
-         if (!mm) return;
-         const Hm = (0, xm.M)(xm.F);
-         return () => {
-           Hm(), (0, xm.n)()
-         }
-       }), [mm])
+       const {
+         earningsPerPlayer_total: xm,
+         earningsPerPlayer_superGems: Qm,
+         earningsPerPlayer_memberCores: am
+       } = mm;
+       return void 0 === xm || void 0 === Qm || void 0 === am ? null : {
+         total: xm,
+         superGems: Qm,
+         memberCores: am
+       }
```

#### 47. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1158-L1177` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R600) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L600-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L600-L601) · [Before (L1158-L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L1158-L1177)

```diff
-       f: () => Dm
-     });
-     var dm = Um(50);
-     const xm = 3e3;
- 
-     function Am(mm, Hm) {
-       return mm >= Hm - xm
-     }
- 
-     function Dm(mm, Hm) {
-       var Um;
-       const xm = (0, dm.useRef)(performance.now()),
-         Dm = (0, dm.useRef)(Hm);
-       !Hm && Dm.current && (xm.current = performance.now()), Dm.current = Hm;
-       const Bm = (0, dm.useRef)(null);
-       return mm && Am(mm.at, xm.current) && (Bm.current = {
- ... (4 more removed lines; see GitHub link above)
+       h: () => Xm
+     })
```

#### 48. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1179-L1192` → after: `L603-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L603-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L603-L605) · [Before (L1179-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L1179-L1192)

```diff
-   66178: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Am
-     });
-     var dm = Um(66165);
-     const xm = {
-       offsetVar: "--clientGameKillfeedOffset",
-       gapRem: .3,
-       find: () => document.querySelector(".InGameUi .Killfeed")
-     };
- 
-     function Am(mm, Hm) {
-       (0, dm.d)(null === Hm ? null : mm, Hm, xm)
-     }
+   8625: () => {},
+   10127: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 49. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1194-L1210` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L607-L608) · [Before (L1194-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L1194-L1210)

```diff
-   66190: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => xm
-     });
-     var dm = Um(50);
- 
-     function xm(mm) {
-       const [Hm, Um] = (0, dm.useReducer)((mm => mm + 1), 0);
-       (0, dm.useEffect)((() => {
-         const Hm = mm - performance.now();
-         if (0 === mm || Hm <= 0) return;
-         const dm = window.setTimeout(Um, Math.ceil(Hm));
-         return () => {
-           window.clearTimeout(dm)
-         }
-       }), [mm, Hm])
- ... (1 more removed lines; see GitHub link above)
+   10129: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 50. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L1212-L1228` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/144.js#L610-L611) · [Before (L1212-L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/144.js#L1212-L1228)

```diff
-   66119: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Bm,
-       c: () => Am,
-       e: () => Dm,
-       g: () => dm,
-       i: () => xm
-     });
-     const dm = "lobbyMapVote";
- 
-     function xm(mm, Hm) {
-       const Um = mm.reduce(((mm, Hm) => mm + Hm[5]), 0);
-       return 0 === Um ? 0 === mm.length ? 0 : Math.round(100 / mm.length) : Math.round(mm[Hm][5] / Um * 100)
-     }
-     const Am = "lobbyMapAdd",
-       Dm = "lobbyMapAddShown",
- ... (1 more removed lines; see GitHub link above)
+   10137: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145, 150];
+ export const ids = [145];
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L4-L6)

```diff
-   39672: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       CreateCustomLobby: () => nm
+   8632: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => em
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L8) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L8-L12)

```diff
-     var dm = Um(1544),
-       xm = (Um(39679), Um(8729)),
-       Am = Um(50),
-       Dm = Um(2317),
-       Bm = Um(1319),
+     var am = Qm(1349),
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L14-L35` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L10-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L10-L16) · [Before (L14-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L14-L35)

```diff
-       Lm = Um(5958),
-       Fm = Um(1385),
-       hm = Um(1478),
-       bm = Um(3240),
-       am = Um(1946),
-       km = Um(39687),
-       Rm = Um(1471),
-       lm = Um(115),
-       Im = Um(1997),
-       Nm = Um(14),
-       sm = Um(1953),
-       pm = Um(469),
-       Mm = Um(8708),
-       Km = Um(121),
-       Qm = Um(793),
-       qm = Um(780),
- ... (6 more removed lines; see GitHub link above)
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L40-L42` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L20-L21) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L40-L42)

```diff
-         gameNameWithVariation: om,
-         close: zm,
-         initialDefaultGamemode: Jm
+         game: xm,
+         defer: Qm = !1
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L44-L103` → after: `L23-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L23-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L23-L61) · [Before (L44-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L44-L103)

```diff
-       const {
-         t: um
-       } = (0, Rm.I)(), Tm = (0, Im.useNavigatePreserveSearch)(), [em, Sm] = (0, Am.useState)("Enter"), [rm, gm] = (0, Am.useState)(""), ym = Am.useRef(null), Em = null === (Hm = Km.b[om]) || void 0 === Hm ? void 0 : Hm.showWorldsInsteadOfCustomLobbies, Vm = Em ? 1 : null === (Um  … [truncated]
-       Jm || (Jm = "classic_creative" === om || "classic_creativeFlat" === om ? "creative" : "classic" === om ? "peaceful" : "survival");
-       const fm = {
-         baseOptions: {
-           gameNameWithVariation: Em ? "classic" : om,
-           name: "",
-           visibility: "unlisted"
-         },
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
- ... (44 more removed lines; see GitHub link above)
+       const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
+           defer: Qm
+         }),
+         bm = void 0 !== Fm.blurhash;
+       return (0, ym.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
+           loaderType: "Secondary"
+         }), !Fm.failed && (null !== Fm.src || bm) && (0, ym.jsx)("div", {
+           className: Xm()("SchematicImage", Km.j, {
+             SchematicImageFadeIn: Fm.fadeIn && !bm
+           }),
+           style: (0, Km.g)(Fm),
+           children: (0, ym.jsx)(Km.c, {
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L105-L113` → after: `L63-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L63-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L63-L72) · [Before (L105-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L105-L113)

```diff
-       function UH(mm, Hm) {
-         wm({
-           ...Gm,
-           worldOptions: {
-             ...Gm.worldOptions,
-             [mm]: Hm
-           }
-         })
-       }
+     function ym(mm) {
+       return Array.isArray(mm) ? mm.map((mm => "object" === typeof mm && "style" in mm && mm.style ? {
+         ...mm,
+         style: {
+           ...mm.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : mm)) : mm
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L115-L185` → after: `L74-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L74-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L74-L92) · [Before (L115-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L115-L185)

```diff
-       function dH(mm) {
-         wm({
-           ...Gm,
-           mapOptions: {
-             ...Gm.mapOptions,
-             ...mm
-           }
-         })
-       }(0, Am.useEffect)((() => {
-         bm.c.getNewStarterName().then((mm => {
-           wm((Hm => "" !== Hm.baseOptions.name ? Hm : {
-             ...Hm,
-             baseOptions: {
-               ...Hm.baseOptions,
-               name: mm
-             }
- ... (55 more removed lines; see GitHub link above)
+     function em(mm) {
+       var xm, Qm;
+       let {
+         title: Xm,
+         buttonText: em,
+         onClick: Fm,
+         analyticsClick: bm,
+         touchPressOn: Vm,
+         compact: Dm = !1
+       } = mm;
+       return (0, Km.jsxs)(am.e, {
+         level: 2,
+         className: Om()("ShopHyperOffer", {
+           Compact: Dm
+         }),
+         "data-pad-focusable": !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L187-L191` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L94-L97) · [Before (L187-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L187-L191)

```diff
-         AH = "Enter" !== em,
-         DH = (0, Cm.jsx)(Mm.f, {
-           className: "NameInput",
-           label: "general:name",
-           disabled: "Enter" !== em,
+         children: [(0, Km.jsx)(Ym.c, {
+           className: "ShopHyperOfferLogo"
+         }), (0, Km.jsx)("div", {
+           className: "ShopHyperOfferTitle",
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L193-L199` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L99) · [Before (L193-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L193-L199)

```diff
-             domRef: ym,
-             onValueChange: (mm, Hm) => {
-               const Um = (0, qm.gb)(mm);
-               mH("name", Um), ym.current.value = Um
-             },
-             maxLength: qm.H,
-             defaultValue: Gm.baseOptions.name
+             text: null !== (xm = ym(Xm)) && void 0 !== xm ? xm : ""
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L201-L448` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L101-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L101-L104) · [Before (L201-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L201-L448)

```diff
-         });
-       return (0, Cm.jsxs)("div", {
-         className: Pm()("CreateCustomLobby", {
-           CreateCustomLobbySuccess: "Success" === em,
-           AdvancedMode: Wm
-         }),
-         children: [(0, Cm.jsx)(Zm.b, {
-           children: um(Em ? "homePage:createWorld" : "homePage:createCustomLobby")
-         }), "Success" === em && (0, Cm.jsxs)("div", {
-           className: "CreateCustomLobbySuccessOverlay",
-           children: [(0, Cm.jsxs)("div", {
-             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
-             children: [(0, Cm.jsx)(Xm.d, {
-               name: "check"
-             }), (0, Cm.jsx)(sm.b, {})]
-           }), (0, Cm.jsx)("div", {
- ... (232 more removed lines; see GitHub link above)
+         }), !Dm && void 0 !== em && (0, Km.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, Km.jsx)(cm.b, {
+             text: null !== (Qm = ym(em)) && void 0 !== Qm ? Qm : ""
```

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L491` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L110) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L491)

```diff
-   39694: (mm, Hm, Um) => {
+   8636: (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L493` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L112) · [Before (L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L493)

```diff
-       b: () => Pm
+       c: () => gm
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L495` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L114-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L114-L115) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L495)

```diff
-     var dm = Um(1319),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L497-L499` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L117) · [Before (L497-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L497-L499)

```diff
-       Am = Um(50),
-       Dm = Um(2333),
-       Bm = Um(1361);
+       nm = Qm(1375);
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L503` → after: `L121-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L121-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L121-L243) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L503)

```diff
-         locked: Hm,
+         columns: xm,
+         rows: Qm,
+         getRowKey: Xm,
+         renderRow: gm,
+         className: Ym,
+         style: cm
+       } = mm;
+       return (0, nm.jsxs)("table", {
+         className: Om()("Table", Ym),
+         style: cm,
+         children: [(0, nm.jsx)("thead", {
+           children: (0, nm.jsx)("tr", {
+             children: xm.map((mm => (0, nm.jsx)("th", {
+               children: mm.header
+             }, mm.key)))
+           })
+ ... (107 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L506-L512` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L246-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L246-L248) · [Before (L506-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L506-L512)

```diff
-       const dm = (0, Am.useRef)(null),
-         Pm = (0, Dm.l)(dm, "y");
-       return (0, Bm.jsx)("div", {
-         ref: dm,
-         className: xm()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: Pm.before,
-           CreateCustomLobbyBodyMoreBelow: Pm.after
+       return "OverHotbar" !== xm ? (0, nm.jsx)("div", {
+         className: Xm()("ClientGameCentreSlot", xm, {
+           Hidden: Qm
```

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L519` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L262) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L519)

```diff
-   39687: (mm, Hm, Um) => {
+   65836: (mm, xm, Qm) => {
```

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L521-L522` → after: `L264-L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L264-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L264-L265) · [Before (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L521-L522)

```diff
-       e: () => bm,
-       h: () => km
+       d: () => nm,
+       g: () => Ym
```

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L524-L532` → after: `L267-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L267-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L267-L477) · [Before (L524-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L524-L532)

```diff
-     var dm = Um(50),
-       xm = Um(1814),
-       Am = Um(1471),
-       Dm = Um(1957),
-       Bm = Um(7108),
-       Pm = Um(8701),
-       Lm = Um(1544),
-       Fm = Um(1585),
-       hm = Um(1361);
+     var am = Qm(65843),
+       Xm = Qm(45703),
+       Om = Qm(23);
+     const nm = "clientGame:mapVote";
+     class gm {
+       constructor(mm, xm) {
+         this.LK = mm, this.api = xm, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = mm => {
+           this.unsent = !0, this.set({
+             hidden: !0,
+             pending: mm
+           }), this.flush()
+         }, this.addMap = (mm, xm) => {
+           this.api.sendMessageToServer(am.i, {
+ ... (195 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L536-L540` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L481-L482) · [Before (L536-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L536-L540)

```diff
-         loading: Hm,
-         schematics: Um,
-         onSchematicPicked: dm,
-         selectedSchematicIdList: xm = [],
-         disableAutoExport: Pm
+         name: xm,
+         src: Qm
```

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L544` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L486) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L544)

```diff
-       } = (0, Am.I)();
+       } = (0, om.A)();
```

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L546-L567` → after: `L488-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L488-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L488-L530) · [Before (L546-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L546-L567)

```diff
-         className: "SchematicList",
-         children: [Hm && (0, hm.jsx)(Dm.e, {}), !Hm && 0 === Um.length && (0, hm.jsx)("div", {
-           className: "NoSchematicsText",
-           children: Lm("worldBuilder:noSavedSchematic")
-         }), !Hm && Um.map((mm => (0, hm.jsx)(Bm.e, {
-           source: {
-             type: "schematic",
-             schematic: mm
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
-             dm(mm)
-           },
-           isSelected: xm.includes(mm.schematicId),
-           hideCcu: !0,
- ... (6 more removed lines; see GitHub link above)
+         className: "MapAddConfirmCard",
+         children: [(0, pm.jsx)("img", {
+           alt: "",
+           src: Qm
+         }), (0, pm.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: xm
+         }), (0, pm.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: am("mapPick:confirmText")
+         })]
+       })
+     }
+ 
+     function zm(mm) {
+       let {
+ ... (27 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L573-L575` → after: `L536-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L536-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L536-L539) · [Before (L573-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L573-L575)

```diff
-         ownedSchematics: Hm,
-         currentWorldSchematicId: Um,
-         onClose: xm
+         maps: xm,
+         imageDir: Qm,
+         onPick: am,
+         onBack: Xm
```

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L579` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L543) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L579)

```diff
-       } = (0, Am.I)(), [Bm, am] = (0, dm.useState)(null);
+       } = (0, om.A)();
```

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L581-L603` → after: `L545-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L545-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L545-L557) · [Before (L581-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L581-L603)

```diff
-         className: "SchematicListWindow",
-         children: [null === Bm && (0, hm.jsxs)(hm.Fragment, {
-           children: [(0, hm.jsx)(Fm.b, {
-             role: "heading",
-             "aria-level": 1,
-             children: Dm("worldBuilder:schematicList")
-           }), (0, hm.jsxs)("div", {
-             className: "SchematicPopupBody",
-             children: [(0, hm.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: Dm("worldBuilder:clickSchematicForOptions")
-             }), (0, hm.jsx)(Lm.d, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
-               children: (0, hm.jsx)(bm, {
-                 loading: !1,
- ... (7 more removed lines; see GitHub link above)
+         className: "MapAddPicker",
+         children: [(0, pm.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, pm.jsx)("span", {
+             className: "MapVoteTitle",
+             children: Om("mapPick:pickTitle")
+           }), (0, pm.jsxs)("button", {
+             type: "button",
+             className: "MapVoteHide",
+             ...(0, Sm.e)(Xm, "pointerup"),
+             children: [(0, pm.jsx)(Ym.d, {
+               name: "arrow-left"
+             }), Om("mapPick:back")]
```

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L605-L613` → after: `L559-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L559-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L559-L570) · [Before (L605-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L605-L613)

```diff
-         }), null !== Bm && (0, hm.jsx)(Pm.h, {
-           schematic: Bm,
-           inSourceWorld: Bm.schematicId === Um,
-           onSchematicUpdate: mm => {
-             am(mm)
-           },
-           onClose: () => {
-             am(null), xm()
-           }
+         }), (0, pm.jsx)("div", {
+           className: "MapAddPickerMaps",
+           children: xm.map((mm => {
+             const [xm, Xm, Om] = mm;
+             return (0, pm.jsx)(Rm, {
+               name: Xm,
+               src: `/textures/games/${Qm}/${Om}`,
+               onPick: () => {
+                 am(mm)
+               }
+             }, xm)
+           }))
```

#### 28. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L620-L622` → after: `L577-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L577-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L577-L579) · [Before (L620-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L620-L622)

```diff
-         ownedSchematics: Hm,
-         currentWorldSchematicId: Um,
-         onClose: dm
+         name: xm,
+         src: Qm,
+         onPick: Xm
```

#### 29. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L624-L632` → after: `L581-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L581-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L581-L601) · [Before (L624-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L624-L632)

```diff
-       xm.NotificationProvider.showCustomPopup({
-         body: mm => (0, hm.jsx)(am, {
-           ownedSchematics: Hm,
-           currentWorldSchematicId: Um,
-           onClose: mm
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: dm,
-         unlockPointerKey: "schematicListPopup"
+       const [Om, nm] = (0, am.useState)(!1);
+       return (0, pm.jsxs)(Fm.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, Sm.e)(Xm, "pointerup"),
+         children: [(0, pm.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !Om && (0, pm.jsx)("img", {
+             alt: "",
+             src: Qm,
+             onError: () => {
+               nm(!0)
+             }
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L652-L653` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L608) · [Before (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L652-L653)

```diff
-         game: Hm,
-         defer: Um = !1
+         addedBy: Qm
```

#### 31. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L655-L658` → after: `L610-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L610-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L610-L725) · [Before (L655-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L655-L658)

```diff
-       const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         bm = (0, Lm.g)(Hm, dm),
-         am = (0, Bm.e)(bm, {
-           defer: Um
+       const {
+         t: am
+       } = (0, om.A)(), Xm = null === (xm = (0, km.k)("players").byId[Qm]) || void 0 === xm ? void 0 : xm.name, Om = Xm ? am("mapPick:addedBy", {
+         player: (0, Em.h)(Xm, wm.gameBridge.latest("hiddenPlayerNames"))
+       }) : am("mapPick:addedTag");
+       return (0, pm.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, pm.jsx)(Ym.d, {
+           name: "plus"
+         }), (0, pm.jsx)("span", {
+           className: "MapVoteCardAddedText",
+           children: Om
+         })]
+       })
+     }
+     var mx = Qm(65885);
+ ... (100 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L660-L667` → after: `L727-L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L727-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L727-L736) · [Before (L660-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L660-L667)

```diff
-         km = void 0 !== am.blurhash;
-       return (0, hm.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
-           loaderType: "Secondary"
-         }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
-           className: xm()("SchematicImage", Fm.k, {
-             SchematicImageFadeIn: am.fadeIn && !km
+         style: null === Xx ? void 0 : {
+           top: Xx.top,
+           height: Xx.bottom - Xx.top
+         },
+         children: (0, pm.jsxs)(Fm.e, {
+           level: 3,
+           surface: "hud",
+           ref: qm,
+           className: Om()("MapVoteStrip", fm, {
+             Touch: Rm
```

#### 33. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L669-L678` → after: `L738-L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L738-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L738-L800) · [Before (L669-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L669-L678)

```diff
-           style: (0, Fm.g)(am),
-           children: (0, hm.jsx)(Fm.e, {
-             image: am
-           })
-         }), am.failed && (0, hm.jsx)("div", {
-           className: "SchematicImageError",
-           children: (0, hm.jsx)(Am.d, {
-             name: "face-dizzy"
-           })
-         })]
+           children: [(0, pm.jsxs)("div", {
+             className: "MapVoteHeader",
+             children: [(0, pm.jsx)("span", {
+               className: "MapVoteTitle",
+               children: Nm("clientGameLobby:voteTitle")
+             }), (0, pm.jsx)("span", {
+               className: "MapVoteHint",
+               children: Nm("clientGameLobby:voteHint")
+             }), Bm && (0, pm.jsx)(cm.b, {
+               title: Nm("hyperMapVote:popupTitle"),
+               compact: !0,
+               analyticsClick: {
+                 id: "map_vote.get_hyper",
+                 value: "strip"
+               },
+               touchPressOn: "pointerup",
+ ... (47 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L702-L706` → after: `L806-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L806-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L806-L813) · [Before (L702-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L702-L706)

```diff
-         folderName: Hm,
-         onTexturePackUpdated: xm,
-         disabled: lm = !1,
-         maxFileSizeMb: Im,
-         packOwner: Nm
+         map: xm,
+         chance: Qm,
+         mine: Xm,
+         onVote: nm,
+         showHeads: gm,
+         imageDir: cm,
+         mutationLabel: Km,
+         addShown: ym
```

#### 35. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L710-L774` → after: `L817-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L817-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L817-L829) · [Before (L710-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L710-L774)

```diff
-       } = (0, Pm.I)(), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)([]), Xm = (0, dm.useRef)(null);
-       async function tm(mm) {
-         Mm(!0), cm([]), Xm.current = null;
-         try {
-           const {
-             texturePackJson: Hm,
-             warnings: dm
-           } = await (0, Lm.p)(mm);
-           if ("customGame" === Nm && (0, Fm.k)(Hm)) return void Qm(sm(Fm.b));
-           if (void 0 !== Im) {
-             const mm = JSON.stringify(Hm).length / 1048576;
-             if (mm > Im) return void Qm(sm("customTexturePack:packTooBig", {
-               size: mm.toFixed(1),
-               max: Im
-             }))
-           }
- ... (49 more removed lines; see GitHub link above)
+       } = (0, om.A)(), [Vm, Dm, um, , Pm, , , tm, Jm, Am] = xm, [Zm, km] = (0, am.useState)(!1);
+       return (0, pm.jsxs)(Fm.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: Om()("MapVoteCard", {
+           Mine: Xm
+         }),
+         "aria-pressed": Xm,
+         ...(0, Sm.e)((() => {
+           Xm || nm(Vm)
+         }), "pointerup"),
```

#### 36. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L776-L790` → after: `L831-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L831-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L831-L848) · [Before (L776-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L776-L790)

```diff
-           className: "CustomTextureWarning",
-           children: [sm("settingsMenu:customTextureWarning"), ".", (0, Rm.jsx)("br", {}), sm("settingsMenu:viewDocumentation"), ":", " ", (0, Rm.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), Km && (0, Rm.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [sm("general:error"), ": ", Km]
-         }), qm.length > 0 && (0, Rm.jsxs)("div", {
-           className: "CustomTexturePackWarnings",
-           children: [(0, Rm.jsx)("div", {
-             children: sm("customTexturePack:loadedWithSkips")
-           }), qm.map((mm => (0, Rm.jsx)("div", {
+           className: "MapVoteCardImage",
+           children: [null !== Jm && (0, pm.jsx)(em.c, {
+             game: {
+               schematicId: Jm
+             }
+           }), null === Jm && !Zm && (0, pm.jsx)("img", {
+             alt: "",
+             src: `/textures/games/${cm}/${um}`,
+             onError: () => {
+               km(!0)
+             }
+           }), Pm && (0, pm.jsx)("span", {
+             className: "MapVoteCardNew",
+             children: bm("clientGameLobby:new")
+           }), Am && ym && (0, pm.jsx)(Hm, {
+             addedBy: Am
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L792-L802` → after: `L850-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L850-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L850-L856) · [Before (L792-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L792-L802)

```diff
-           }, mm)))]
-         }), (0, Rm.jsxs)("div", {
-           ...jm({
-             className: Am()("CustomTextureFolderUpload", {
-               ActiveDrag: Cm,
-               Disabled: lm
-             })
-           }),
-           children: [(0, Rm.jsx)("input", {
-             ...Zm({
-               webkitdirectory: "true"
+           }), !Xm && (0, pm.jsx)("span", {
+             className: "MapVoteCardVoteLabel",
+             children: bm("clientGameLobby:vote")
+           }), Xm && (0, pm.jsx)("span", {
+             className: "MapVoteCardCheck",
+             children: (0, pm.jsx)(Ym.d, {
+               name: "check"
```

#### 38. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L804-L825` → after: `L858-L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L858-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L858-L867) · [Before (L804-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L804-L825)

```diff
-           }), pm && (0, Rm.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, Rm.jsx)(Bm.e, {})
-           }), !pm && !Cm && Hm && (0, Rm.jsxs)(Rm.Fragment, {
-             children: [(0, Rm.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, Rm.jsx)(hm.d, {
-                 name: "folder-image"
-               })
-             }), (0, Rm.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: Hm
-             })]
-           }), !pm && (Cm || !Hm) && (0, Rm.jsxs)(Rm.Fragment, {
-             children: [(0, Rm.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon",
- ... (6 more removed lines; see GitHub link above)
+           })]
+         }), (0, pm.jsxs)("div", {
+           className: "MapVoteCardInfo",
+           children: [(0, pm.jsx)("span", {
+             className: "MapVoteCardName",
+             children: Dm
+           }), (0, pm.jsxs)("span", {
+             className: "MapVoteCardVotes",
+             children: [tm.length, (0, pm.jsx)(Ym.d, {
+               name: "user"
```

#### 39. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L827-L831` → after: `L869-L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L869-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L869-L874) · [Before (L827-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L827-L831)

```diff
-           }), !pm && (0, Rm.jsx)(km.d, {
-             disabled: lm,
-             openFolderPicker: nm,
-             onFiles: mm => {
-               tm(mm)
+           })]
+         }), (0, pm.jsx)("div", {
+           className: "MapVoteCardBar",
+           children: (0, pm.jsx)("i", {
+             style: {
+               width: `${Qm}%`
```

#### 40. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L856-L858` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L893) · [Before (L856-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L856-L858)

```diff
-         disabled: Hm,
-         openFolderPicker: Um,
-         onFiles: Dm
+         voters: xm
```

#### 41. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L860-L885` → after: `L895-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L895-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L895-L904) · [Before (L860-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L860-L885)

```diff
-       const {
-         t: Fm
-       } = (0, Am.I)(), hm = (0, dm.useRef)(null);
-       return (0, Pm.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, Pm.jsx)("input", {
-           ref: hm,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(mm) {
-             const Hm = Array.from(mm.target.files);
-             mm.target.value = "", Dm(Hm)
-           }
-         }), Lm() && (0, Pm.jsx)(xm.d, {
- ... (10 more removed lines; see GitHub link above)
+       const Qm = (0, km.k)("players");
+       return (0, pm.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: xm.slice(0, Qx).map((mm => {
+           var xm;
+           const am = null === (xm = Qm.byId[mm]) || void 0 === xm ? void 0 : xm.cosmetics;
+           return am && (0, pm.jsx)(bm.d, {
+             cosmetics: am
+           }, mm)
+         }))
```

#### 42. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L889` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L908) · [Before (L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L889)

```diff
-   8803: (mm, Hm, Um) => {
+   65849: (mm, xm, Qm) => {
```

#### 43. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L892` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L912) · [Before (L892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L892)

```diff
-       d: () => lm
+       g: () => bm
```

#### 44. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L894-L897` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L914) · [Before (L894-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L894-L897)

```diff
-     var dm = Um(6750),
-       xm = Um(3181),
-       Am = Um(50),
-       Dm = Um(1319),
+     var am = Qm(1349),
```

#### 45. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L899-L909` → after: `L916-L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L916-L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L916-L923) · [Before (L899-L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L899-L909)

```diff
-       Pm = Um(1544),
-       Lm = Um(1957),
-       Fm = Um(6745),
-       hm = Um(1814),
-       bm = Um(8806),
-       am = Um(8826),
-       km = Um(1361);
- 
-     function Rm() {
-       var mm;
-       const [, Hm] = (0, Am.useReducer)((mm => mm + 1), 0);
+       Om = Qm(1835),
+       nm = Qm(1523),
+       gm = Qm(1934),
+       Ym = Qm(7663),
+       cm = Qm(8636),
+       Km = Qm(5094),
+       ym = Qm(65855),
+       em = Qm(1375);
```

#### 46. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L911-L943` → after: `L925-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L925-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L925-L949) · [Before (L911-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L911-L943)

```diff
-       function Um(mm) {
-         Fm.e.setFromJson(mm, "player");
-         const Um = Fm.e.saveTexturePack(),
-           dm = Fm.e.toJson();
-         Um.then((mm => {
-           mm && (0, am.d)(dm)
-         })), Hm()
-       }
-       async function Dm(mm) {
-         if (Fm.e.getId() !== mm.metaData.id) {
-           if (Fm.e.getId() === xm.n.CUSTOM && Fm.e.getFromFolderName()) {
-             const mm = hm.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
-               confirmText: "general:continue",
-               tone: "destructive",
- ... (17 more removed lines; see GitHub link above)
+     function Fm(mm) {
+       let {
+         titleId: xm,
+         title: Qm,
+         meta: am,
+         leading: cm,
+         className: ym,
+         children: Fm,
+         footer: bm
+       } = mm;
+       return (0, em.jsx)(Ym.e, {
+         close: Km.s,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, em.jsxs)(nm.e, {
+           as: "section",
+ ... (9 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L945-L953` → after: `L951-L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L951-L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L951-L967) · [Before (L945-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L945-L953)

```diff
-               isSelected: mm === Fm.e.getId(),
-               setSelected: Dm
-             }, mm)))
-           }), Fm.e.getId() === xm.n.CUSTOM && (0, km.jsx)(bm.e, {
-             folderName: null !== (mm = Fm.e.getFromFolderName()) && void 0 !== mm ? mm : null,
-             onTexturePackUpdated: function(mm) {
-               Um(mm)
-             },
-             packOwner: "player"
+               className: "SmallTextBold",
+               children: [(0, em.jsx)(Om.d, {
+                 name: "list"
+               }), Qm]
+             }), (0, em.jsx)("div", {
+               className: "MatchBoardMeta SmallTextBold",
+               children: am
+             }), (0, em.jsx)(gm.h, {
+               className: "MatchBoardClose",
+               onClick: Km.s
+             })]
+           }), (0, em.jsx)("div", {
+             className: "MatchBoardColumns",
+             children: Fm
+           }), bm && (0, em.jsx)("footer", {
+             className: "MatchBoardFooter SmallTextBold",
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L961-L964` → after: `L975-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L975-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L975-L981) · [Before (L961-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L961-L964)

```diff
-         id: Hm,
-         isSelected: Um,
-         setSelected: Dm,
-         disabled: Fm = !1
+         columns: xm,
+         teamStyle: Qm,
+         rows: am,
+         getRowKey: Om,
+         renderRow: gm,
+         className: Ym,
+         card: Km = !1
```

#### 49. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L966-L981` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L983-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L983-L985) · [Before (L966-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L966-L981)

```diff
-       const [hm, bm] = (0, Am.useState)(!0), [am, Rm] = (0, Am.useState)(""), [lm, Im] = (0, Am.useState)(""), [Nm, sm] = (0, Am.useState)(""), pm = (0, Am.useRef)({});
-       return (0, Am.useEffect)((() => {
-         (0, dm.l)(Hm).then((mm => {
-           var Hm;
-           mm && (pm.current = mm, bm(!1), Rm(pm.current.metaData.name), Im(pm.current.metaData.author), sm(null !== (Hm = pm.current.metaData.previewImage) && void 0 !== Hm ? Hm : ""))
-         })).catch((mm => {
-           console.warn(`Failed to fetch texture pack ${Hm}`, mm)
-         }))
-       }), [Hm]), (0, km.jsxs)(Pm.d, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": Fm || void 0,
-         className: Bm()("TexturePack", {
-           Selected: Um,
-           Custom: Hm === xm.n.CUSTOM,
-           Disabled: Fm
+       const ym = (0, em.jsx)(cm.c, {
+         className: Xm()("MatchBoardTable", {
+           Team: void 0 !== Qm
```

#### 50. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L983-L1000` → after: `L987-L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L987-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L987-L1001) · [Before (L983-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L983-L1000)

```diff
-         onClick: () => {
-           hm || Fm || Dm(pm.current)
-         },
-         children: [(0, km.jsx)("div", {
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: Nm ? `url(${Nm})` : void 0
-           }
-         }), hm && (0, km.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, km.jsx)(Lm.e, {})
-         }), !hm && am && (0, km.jsx)("div", {
-           className: "TexturePackName",
-           children: am
-         }), !hm && lm && (0, km.jsx)("div", {
-           className: "TexturePackAuthor",
- ... (2 more removed lines; see GitHub link above)
+         columns: xm,
+         rows: am,
+         getRowKey: Om,
+         renderRow: gm
+       });
+       return Km ? (0, em.jsx)(nm.e, {
+         level: 2,
+         surface: "content",
+         className: Xm()("MatchBoardColumn", Ym),
+         style: Qm,
+         children: ym
+       }) : (0, em.jsx)("div", {
+         className: Xm()("MatchBoardColumn", Ym),
+         style: Qm,
+         children: ym
```

#### 51. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1037-L1057` → after: `L1006-L1038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1006-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1006-L1038) · [Before (L1037-L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1037-L1057)

```diff
-       const Hm = xm.map((Hm => new Set(mm.map(Hm)))),
-         Um = Hm.reduce(((mm, Hm) => mm * Hm.size), 1),
-         dm = Hm.every(((mm, Hm) => 1 === mm.size || mm.size === Lm[Hm]));
-       if (Um === mm.length && dm) return [xm.filter(((mm, Um) => 1 === Hm[Um].size)).map((Hm => Hm(mm[0])))];
-       let Am = null;
-       for (let Dm = 0; Dm < xm.length; Dm++) {
-         if (1 === Hm[Dm].size) continue;
-         const Um = hm(mm, xm[Dm]).flatMap(Fm);
-         (null === Am || Um.length < Am.length) && (Am = Um)
-       }
-       return Am
-     }
- 
-     function hm(mm, Hm) {
-       const Um = new Map;
-       for (const xm of mm) {
- ... (5 more removed lines; see GitHub link above)
+       let {
+         playerId: xm,
+         name: Qm,
+         mine: am,
+         dead: Om,
+         values: nm,
+         lead: gm,
+         note: Ym,
+         style: cm
+       } = mm;
+       return (0, em.jsxs)("tr", {
+         className: Xm()({
+           Mine: am,
+           Dead: Om
+         }),
+         style: cm,
+ ... (17 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1060` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1041) · [Before (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1060)

```diff
-   39690: (mm, Hm, Um) => {
+   65933: (mm, xm, Qm) => {
```

#### 53. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1062-L1063` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1043) · [Before (L1062-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1062-L1063)

```diff
-       c: () => Fm,
-       d: () => hm
+       e: () => cm
```

#### 54. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1065-L1066` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1045) · [Before (L1065-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1065-L1066)

```diff
-     var dm = Um(1544),
-       xm = (Um(50), Um(1319)),
+     var am = Qm(1349),
```

#### 55. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1068-L1071` → after: `L1047-L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1047-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1047-L1050) · [Before (L1068-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1068-L1071)

```diff
-       Dm = Um(8729),
-       Bm = Um(483),
-       Pm = Um(1471),
-       Lm = Um(1361);
+       Om = Qm(1835),
+       nm = Qm(1375);
+     const gm = 19,
+       Ym = 2 * Math.PI * gm;
```

#### 56. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1075-L1078` → after: `L1054-L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1054-L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1054-L1057) · [Before (L1075-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1075-L1078)

```diff
-         value: Hm,
-         onChange: Um,
-         showAll: xm,
-         disabled: Fm = !1
+         secondsLeft: xm,
+         totalSeconds: Qm,
+         done: am,
+         className: cm
```

#### 57. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1080-L1082` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1059) · [Before (L1080-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1080-L1082)

```diff
-       const {
-         t: hm
-       } = (0, Pm.I)();
+       const Km = Qm > 0 ? Math.min(1, xm / Qm) : 0;
```

#### 58. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1084-L1106` → after: `L1061-L1081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1061-L1081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1061-L1081) · [Before (L1084-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1084-L1106)

```diff
-         className: Am()("BloxdForm GamemodeForm", {
-           BasicOptions: !xm
-         }),
-         children: [(0, Lm.jsx)("div", {
-           className: "SectionTitle",
-           children: hm("classic:defaultGamemode")
-         }), (0, Lm.jsx)(dm.d, {
-           level: 2,
-           className: "SectionBody",
-           children: Dm.D.map((mm => xm || (0, Dm.x)(mm) ? (0, Lm.jsx)("button", {
-             type: "button",
-             className: Am()("WorldGamemode", {
-               Selected: Hm === mm
-             }),
-             disabled: Fm,
-             onClick: () => {
- ... (7 more removed lines; see GitHub link above)
+         className: Xm()("MatchCountdownRing", cm),
+         children: [(0, nm.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, nm.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: gm
+           }), (0, nm.jsx)("circle", {
+             className: "MatchCountdownRingFill",
+             cx: "22",
+             cy: "22",
+             r: gm,
+             strokeDasharray: Ym,
+             strokeDashoffset: Ym * (1 - (am ? 0 : Km))
+           })]
+ ... (5 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1113-L1118` → after: `L1098-L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1098-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1098-L1102) · [Before (L1113-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1113-L1118)

```diff
-         mapTypes: Hm,
-         value: Um,
-         onChange: xm,
-         showAll: Fm,
-         disabled: hm = !1,
-         children: bm
+         killerId: xm,
+         eyebrow: Qm,
+         title: Ym,
+         detail: cm,
+         state: Km
```

#### 60. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1120-L1147` → after: `L1104-L1134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1104-L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1104-L1134) · [Before (L1120-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1120-L1147)

```diff
-       const {
-         t: am
-       } = (0, Pm.I)();
-       return (0, Lm.jsxs)("div", {
-         className: Am()("BloxdForm MapTypeForm", {
-           BasicOptions: !Fm
-         }),
-         children: [(0, Lm.jsx)("div", {
-           className: "SectionTitle",
-           children: am("customLobby:mapType")
-         }), (0, Lm.jsx)(dm.d, {
-           level: 2,
-           className: "SectionBody",
-           children: Hm.map((mm => Fm || (0, Dm.A)(mm) ? (0, Lm.jsx)("button", {
-             type: "button",
-             className: Am()("MapType", {
- ... (12 more removed lines; see GitHub link above)
+       return (0, gm.jsxs)(Xm.e, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== xm && (0, gm.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, gm.jsx)(nm.b, {
+             playerId: xm
+           })
+         }), null === xm && (0, gm.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, gm.jsx)(am.d, {
+             name: "skull"
+           })
+         }), (0, gm.jsxs)("div", {
+           className: "MatchDeathWho",
+ ... (15 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1151` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1138) · [Before (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1151)

```diff
-   8811: (mm, Hm, Um) => {
+   65924: (mm, xm, Qm) => {
```

#### 62. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1153-L1155` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1140) · [Before (L1153-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1153-L1155)

```diff
-       d: () => dm.j,
-       g: () => xm,
-       i: () => dm.v
+       e: () => Om
```

#### 63. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1157-L1170` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1142-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1142-L1143) · [Before (L1157-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1157-L1170)

```diff
-     var dm = Um(8818);
-     const xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((Hm => ({
-       strict: mm,
-       program: Hm
-     })))))
-   },
-   8830: (mm, Hm, Um) => {
-     function dm(mm, Hm) {
-       return Dm(mm, Hm)
-     }
- 
-     function xm(mm, Hm) {
-       return Dm(Am(mm), Am(Hm))
-     }
+     var am = Qm(54),
+       Xm = Qm(5094);
```

#### 64. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1173-L1192` → after: `L1146-L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1146-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1146-L1152) · [Before (L1173-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1173-L1192)

```diff
-       var Hm, Um, dm, xm, Am;
-       return {
-         textureOverrides: null !== (Hm = mm.textureOverrides) && void 0 !== Hm ? Hm : {},
-         modelOverrides: null !== (Um = mm.modelOverrides) && void 0 !== Um ? Um : {},
-         skyBoxes: null !== (dm = mm.skyBoxes) && void 0 !== dm ? dm : {},
-         customCss: null !== (xm = mm.customCss) && void 0 !== xm ? xm : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (Am = mm.animations) && void 0 !== Am ? Am : {}
-       }
-     }
- 
-     function Dm(mm, Hm) {
-       if (mm === Hm) return !0;
-       if ("object" !== typeof mm || "object" !== typeof Hm || null === mm || null === Hm || Array.isArray(mm) !== Array.isArray(Hm)) return !1;
- ... (4 more removed lines; see GitHub link above)
+       (0, am.useEffect)((() => {
+         if (!mm) return;
+         const xm = (0, Xm.K)(Xm.G);
+         return () => {
+           xm(), (0, Xm.p)()
+         }
+       }), [mm])
```

#### 65. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1199` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1155) · [Before (L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1199)

```diff
-   8826: (mm, Hm, Um) => {
+   65916: (mm, xm, Qm) => {
```

#### 66. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1201-L1202` → after: `L1157-L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1157-L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1157-L1158) · [Before (L1201-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1201-L1202)

```diff
-       d: () => Dm,
-       g: () => Bm
+       e: () => Om,
+       h: () => nm
```

#### 67. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1204-L1206` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1160-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1160-L1161) · [Before (L1204-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1204-L1206)

```diff
-     var dm = Um(3181),
-       xm = Um(8830);
-     let Am = null;
+     var am = Qm(54);
+     const Xm = 3e3;
```

#### 68. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1208-L1211` → after: `L1163-L1164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1163-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1163-L1164) · [Before (L1208-L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1208-L1211)

```diff
-     function Dm(mm) {
-       Am = {
-         pack: mm.metaData.id === dm.e ? null : mm
-       }
+     function Om(mm, xm) {
+       return mm >= xm - Xm
```

#### 69. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1214-L1215` → after: `L1167-L1176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1167-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1167-L1176) · [Before (L1214-L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1214-L1215)

```diff
-     function Bm(mm) {
-       return !(null === Am || !(0, xm.f)(Am.pack, mm)) && (Am = null, !0)
+     function nm(mm, xm) {
+       var Qm;
+       const Xm = (0, am.useRef)(performance.now()),
+         nm = (0, am.useRef)(xm);
+       !xm && nm.current && (Xm.current = performance.now()), nm.current = xm;
+       const gm = (0, am.useRef)(null);
+       return mm && Om(mm.at, Xm.current) && (gm.current = {
+         diedAt: Xm.current,
+         wire: mm.wire
+       }), (null === (Qm = gm.current) || void 0 === Qm ? void 0 : Qm.diedAt) === Xm.current ? gm.current.wire : null
```

#### 70. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1218` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1179) · [Before (L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1218)

```diff
-   8729: (mm, Hm, Um) => {
+   65899: (mm, xm, Qm) => {
```

#### 71. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1220-L1232` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1181) · [Before (L1220-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1220-L1232)

```diff
-       A: () => Rm,
-       C: () => Am,
-       D: () => Bm,
-       G: () => Lm,
-       d: () => Dm,
-       e: () => xm,
-       i: () => hm,
-       k: () => bm,
-       m: () => lm,
-       q: () => Pm,
-       s: () => dm,
-       v: () => am,
-       x: () => km
+       d: () => Om
```

#### 72. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1234-L1284` → after: `L1183-L1188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1183-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1183-L1188) · [Before (L1234-L1284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1234-L1284)

```diff
-     const dm = ["public", "unlisted", "private"],
-       xm = {
-         public: "Public",
-         unlisted: "Unlisted",
-         private: "Private"
-       },
-       Am = 20,
-       Dm = {
-         adminLocked: "Lobby was locked by a Bloxd admin.",
-         banned: "Banned from lobby.",
-         private: "Lobby was locked by owner.",
-         notWhitelisted: "Only players on this world's whitelist can join."
-       },
-       Bm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
-       Pm = ["default", "customSchematic"],
-       Lm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
- ... (35 more removed lines; see GitHub link above)
+     var am = Qm(65879);
+     const Xm = {
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
```

#### 73. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1286-L1313` → after: `L1190-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1190-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1190-L1191) · [Before (L1286-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1286-L1313)

```diff
-       function Hm() {
-         return mm
-       }
-       mm.isRequired = mm;
-       var Um = {
-         array: mm,
-         bigint: mm,
-         bool: mm,
-         func: mm,
-         number: mm,
-         object: mm,
-         string: mm,
-         symbol: mm,
-         any: mm,
-         arrayOf: Hm,
-         element: mm,
- ... (12 more removed lines; see GitHub link above)
+     function Om(mm, xm) {
+       (0, am.c)(null === xm ? null : mm, xm, Xm)
```

#### 74. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1316-L1323` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1194) · [Before (L1316-L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1316-L1323)

```diff
-   8775: (mm, Hm, Um) => {
-     mm.exports = Um(8784)()
-   },
-   8787: mm => {
-     mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   39679: () => {},
-   8818: (mm, Hm, Um) => {
+   65911: (mm, xm, Qm) => {
```

#### 75. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1325-L1334` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1196) · [Before (L1325-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1325-L1334)

```diff
-       A: () => Fm,
-       E: () => bm,
-       c: () => Bm,
-       g: () => Dm,
-       j: () => dm,
-       n: () => Rm,
-       r: () => hm,
-       v: () => xm,
-       w: () => Am,
-       y: () => Lm
+       d: () => Xm
```

#### 76. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1336-L1385` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1198) · [Before (L1336-L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1336-L1385)

```diff
-     const dm = 5;
- 
-     function xm(mm) {
-       return mm === dm
-     }
- 
-     function Am(mm) {
-       return [...mm.features]
-     }
-     const Dm = 262144,
-       Bm = 256,
-       Pm = 256;
- 
-     function Lm(mm) {
-       if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
-       const Hm = [];
- ... (34 more removed lines; see GitHub link above)
+     var am = Qm(54);
```

#### 77. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1388-L1391` → after: `L1201-L1207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1201-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1201-L1207) · [Before (L1388-L1391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1388-L1391)

```diff
-       const Hm = new TextEncoder;
-       let Um = 0;
-       for (const {
-           source: dm
+       const [xm, Qm] = (0, am.useReducer)((mm => mm + 1), 0);
+       (0, am.useEffect)((() => {
+         const xm = mm - performance.now();
+         if (0 === mm || xm <= 0) return;
+         const am = window.setTimeout(Qm, Math.ceil(xm));
+         return () => {
+           window.clearTimeout(am)
```

#### 78. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1393-L1401` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1209) · [Before (L1393-L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1393-L1401)

```diff
-         of mm) Um += Hm.encode(dm).byteLength;
-       return Um
-     }
- 
-     function am(mm) {
-       if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
-       if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
-       if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
-       return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
+       }), [mm, xm])
```

#### 79. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1403` → after: `L1211-L1220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1211-L1220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1211-L1220) · [Before (L1403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1403)

```diff
-     const km = /^(.*)\[rot\[([1-4])$/;
+   },
+   65843: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => gm,
+       i: () => Om,
+       k: () => nm,
+       m: () => am,
+       n: () => Xm
+     });
+     const am = "lobbyMapVote";
```

#### 80. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L1406-L1502` → after: `L1223-L1224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R1223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L1223-L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/145.js#L1223-L1224) · [Before (L1406-L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/145.js#L1406-L1502)

```diff
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const dm = new Map;
-       Hm.forEach(((mm, Hm) => {
-         let {
-           numAnimStates: Um,
-           animStartIdx: xm
-         } = mm;
-         for (let Am = 1; Am < Um; Am++) dm.set(xm + Am - 1, Hm)
-       }));
-       const xm = Object.entries(mm),
-         Am = new Map;
-       for (const [Rm, lm] of xm) {
-         const mm = km.exec(Rm);
-         "1" === mm?.[2] && Am.set(mm[1], lm + 1)
-       }
-       const Dm = mm => {
- ... (81 more removed lines; see GitHub link above)
+       const Qm = mm.reduce(((mm, xm) => mm + xm[5]), 0);
+       return 0 === Qm ? 0 === mm.length ? 0 : Math.round(100 / mm.length) : Math.round(mm[xm][5] / Qm * 100)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (90 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L2)

```diff
- export const ids = [146, 150];
+ export const ids = [146, 151];
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4` → after: `L4-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L4-L576) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L4)

```diff
-   39687: (mm, Hm, Um) => {
+   8720: (mm, xm, Qm) => {
+     var am = Qm(8728);
+ 
+     function Xm() {}
+ 
+     function Om() {}
+     Om.resetWarningCache = Xm, mm.exports = function() {
+       function mm(mm, xm, Qm, Xm, Om, nm) {
+         if (nm !== am) {
+           var gm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw gm.name = "Invariant Violation", gm
+         }
+       }
+ 
+       function xm() {
+         return mm
+ ... (557 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L7` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L579) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L7)

```diff
-       h: () => km
+       i: () => bm
```

#### 4. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L9-L17` → after: `L581-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L581-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L581-L589) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L9-L17)

```diff
-     var dm = Um(50),
-       xm = Um(1814),
-       Am = Um(1471),
-       Dm = Um(1957),
-       Bm = Um(7108),
-       Pm = Um(8701),
-       Lm = Um(1544),
-       Fm = Um(1585),
-       hm = Um(1361);
+     var am = Qm(54),
+       Xm = Qm(1805),
+       Om = Qm(1469),
+       nm = Qm(1949),
+       gm = Qm(7145),
+       Ym = Qm(8655),
+       cm = Qm(1523),
+       Km = Qm(1577),
+       ym = Qm(1375);
```

#### 5. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L29` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L601) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L29)

```diff
-       } = (0, Am.I)();
+       } = (0, Om.A)();
```

#### 6. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L32` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L604) · [Before (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L32)

```diff
-         children: [Hm && (0, hm.jsx)(Dm.e, {}), !Hm && 0 === Um.length && (0, hm.jsx)("div", {
+         children: [xm && (0, ym.jsx)(nm.c, {}), !xm && 0 === Qm.length && (0, ym.jsx)("div", {
```

#### 7. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L35` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L607) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L35)

```diff
-         }), !Hm && Um.map((mm => (0, hm.jsx)(Bm.e, {
+         }), !xm && Qm.map((mm => (0, ym.jsx)(gm.f, {
```

#### 8. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L64` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L636) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L64)

```diff
-       } = (0, Am.I)(), [Bm, am] = (0, dm.useState)(null);
+       } = (0, Om.A)(), [gm, Fm] = (0, am.useState)(null);
```

#### 9. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L68` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L640) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L68)

```diff
-           children: [(0, hm.jsx)(Fm.b, {
+           children: [(0, ym.jsx)(Km.c, {
```

#### 10. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L77` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L649) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L77)

```diff
-             }), (0, hm.jsx)(Lm.d, {
+             }), (0, ym.jsx)(cm.e, {
```

#### 11. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L90` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L662) · [Before (L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L90)

```diff
-         }), null !== Bm && (0, hm.jsx)(Pm.h, {
+         }), null !== gm && (0, ym.jsx)(Ym.g, {
```

#### 12. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L121` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L693) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L121)

```diff
-   8672: (mm, Hm, Um) => {
+   8632: (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L125` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L697) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L125)

```diff
-     var dm = Um(1319),
+     var am = Qm(1349),
```

#### 14. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L127-L133` → after: `L699-L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L699-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L699-L705) · [Before (L127-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L127-L133)

```diff
-       Am = Um(1844),
-       Dm = Um(1957),
-       Bm = Um(5891),
-       Pm = Um(843),
-       Lm = Um(5862),
-       Fm = Um(7144),
-       hm = Um(1361);
+       Om = Qm(1835),
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 15. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L141-L142` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L713-L714) · [Before (L141-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L141-L142)

```diff
-         bm = (0, Lm.g)(Hm, dm),
-         am = (0, Bm.e)(bm, {
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
```

#### 16. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L148` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L720) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L148)

```diff
-         children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
+         children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
```

#### 17. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L151` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L723) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L151)

```diff
-           className: xm()("SchematicImage", Fm.k, {
+           className: Xm()("SchematicImage", Km.j, {
```

#### 18. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L155` → after: `L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/146.js#L727) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/146.js#L155)

```diff
-           children: (0, hm.jsx)(Fm.e, {
+           children: (0, ym.jsx)(Km.c, {
```
