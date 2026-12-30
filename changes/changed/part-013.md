# Changed — Bundle Modifications Report (Part 013 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `13 / 182` (**309** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/171.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/171.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d)

#### 1. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L1071` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/171.js#L4) · [Before (L4-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/171.js#L4-L1071)

```diff
-   11200: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Bm,
-       c: () => Pm
-     });
-     var dm = Um(1777),
-       xm = Um(92);
-     const Am = "AW-16469618203",
-       Dm = !(0, xm.isMobileApp)() && !dm.c;
- 
-     function Bm() {
-       Dm && window.gtag("config", Am)
-     }
- 
-     function Pm() {
-       Dm && (window.gtag ? window.gtag("event", "conversion", {
- ... (1052 more removed lines; see GitHub link above)
+   10187: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/171.js` (Changed code · before: `L1075-L1128` → after: `L8-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029dR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b3005d5ca932c01313de5e6fac035aa6a83c10558d082733c202108217f9029d) · [After (L8-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/171.js#L8-L184) · [Before (L1075-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/171.js#L1075-L1128)

```diff
-     var dm = Um(1607);
- 
-     function xm(mm) {
-       const Hm = Math.round(performance.now());
-       if ("finish" === mm.step) {
-         const {
-           tookMs: Um,
-           ...xm
-         } = mm;
-         (0, dm.logClientMeasurement)("wasm_load_ahead", {
-           ms: Hm,
-           took: Math.round(Um)
-         }, xm)
-       } else(0, dm.logClientMeasurement)("wasm_load_ahead", {
-         ms: Hm
-       }, mm)
- ... (38 more removed lines; see GitHub link above)
+     const am = {
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+ ... (161 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/172.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/172.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413)

#### 1. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L4)

```diff
-   10306: (mm, Hm, Um) => {
+   11204: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L7) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L8)

```diff
-       f: () => Am
+       h: () => Ym
```

#### 3. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L10-L14` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L9-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L9-L15) · [Before (L10-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L10-L14)

```diff
-     var dm = Um(1120);
-     class xm extends Error {
-       constructor(mm) {
-         super("The game server didn't answer in time"), this.leg = mm, this.name = "SeatRequestTimedOut"
-       }
+     var am = Qm(1770),
+       Xm = Qm(89);
+     const Om = "AW-16469618203",
+       nm = !(0, Xm.isMobileApp)() && !am.b;
+ 
+     function gm() {
+       nm && window.gtag("config", Om)
```

#### 4. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L16-L64` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L17-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L17-L21) · [Before (L16-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L16-L64)

```diff
-     const Am = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
-       add() {
-         this.count++;
-         for (const mm of this.waiting) mm()
-       }
-       remove() {
-         this.count--
- ... (33 more removed lines; see GitHub link above)
+ 
+     function Ym() {
+       nm && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Om}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 5. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L67` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L24) · [Before (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L67)

```diff
-   42595: (mm, Hm, Um) => {
+   42624: (mm, xm, Qm) => {
```

#### 6. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L69` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L26) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L69)

```diff
-       c: () => Am,
+       b: () => Om,
```

#### 7. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L71-L74` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L28) · [Before (L71-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L71-L74)

```diff
-       e: () => Bm,
-       f: () => Dm,
-       h: () => Lm,
-       k: () => Fm
+       h: () => gm
```

#### 8. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L76-L86` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L30-L31) · [Before (L76-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L76-L86)

```diff
-     var dm = Um(911);
-     const xm = 32 * Um(42335).e,
-       Am = 6144,
-       Dm = 4608,
-       Bm = 512,
-       Pm = function() {
-         const mm = bm(dm.h.maxChunkHorizAddDistance + 1, dm.h.maxChunkVertAddDistance + 1);
-         let Hm = mm;
-         for (; hm(Hm) < mm;) Hm++;
-         return Hm
-       }();
+     let am = !1;
+     const Xm = [];
```

#### 9. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L88-L89` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L33-L34) · [Before (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L88-L89)

```diff
-     function Lm(mm) {
-       return Math.floor(xm * mm / Am)
+     function Om() {
+       return am
```

#### 10. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L93-L101` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L38-L41) · [Before (L93-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L93-L101)

```diff
-       const Hm = hm(mm);
-       let Um = dm.h.maxChunkHorizAddDistance,
-         xm = dm.h.maxChunkVertAddDistance;
-       if (bm(Um + 1, xm + 1) <= Hm) return null;
-       for (; bm(Um + 1, xm + 1) > Hm && (Um > 0 || xm > 0);) Um > xm ? Um-- : xm--;
-       return {
-         horizontal: Um,
-         vertical: xm
-       }
+       if (am === mm) return !1;
+       am = mm;
+       for (const xm of Xm) xm();
+       return !0
```

#### 11. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L105` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L45) · [Before (L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L105)

```diff
-       return mm - Math.floor(mm / 6)
+       Xm.push(mm)
```

#### 12. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L108-L115` → after: `L56-L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L56-L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L56-L62) · [Before (L108-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L108-L115)

```diff
-     function bm(mm, Hm) {
-       const Um = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Hm >= 2 && mm >= 2.5,
-         dm = Math.max(mm, Hm);
-       let xm = 0;
-       for (let Am = -dm; Am <= dm; Am++)
-         for (let Dm = -dm; Dm <= dm; Dm++)
-           for (let Bm = -dm; Bm <= dm; Bm++) am(mm, Hm, Am, Um && 1 === Math.abs(Dm) ? 0 : Dm, Bm) && xm++;
-       return xm
+     function Om(mm) {
+       Xm++;
+       const xm = (0, am.e)(),
+         Qm = () => {
+           xm(), Xm--
+         };
+       return mm.then(Qm, Qm), mm
```

#### 13. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L118-L120` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L65-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L65-L66) · [Before (L118-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L118-L120)

```diff
-     function am(mm, Hm, Um, dm, xm) {
-       const Am = Um * Um + xm * xm;
-       return mm === Hm ? Am + dm * dm <= mm * mm : mm > Hm ? Math.abs(dm) <= Hm && Am + dm * dm <= mm * mm : Am <= mm * mm && Am + dm * dm <= Hm * Hm
+     function nm() {
+       return Xm > 0
```

#### 14. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L123` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L69) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L123)

```diff
-   42611: (mm, Hm, Um) => {
+   42577: (mm, xm, Qm) => {
```

#### 15. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L125-L129` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L71-L72) · [Before (L125-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L125-L129)

```diff
-       e: () => Xm,
-       g: () => Km,
-       h: () => sm,
-       i: () => qm,
-       o: () => am
+       d: () => nm,
+       f: () => Om
```

#### 16. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L131-L139` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L74) · [Before (L131-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L131-L139)

```diff
-     var dm = Um(42335),
-       xm = Um(42595);
-     const Am = 64 * dm.b,
-       Dm = 40 * dm.e,
-       Bm = 36 * dm.e,
-       Pm = 20 * dm.e,
-       Lm = 2 * dm.e,
-       Fm = 5 * dm.e,
-       hm = 3 * dm.e;
+     const am = 2;
```

#### 17. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L142` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L77-L78) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L142)

```diff
-       return "footprint" !== mm && "gcPressure" !== mm
+       var xm;
+       return !0 !== (null === mm || void 0 === mm ? void 0 : mm.saveData) && !/2g$/.test(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.effectiveType) && void 0 !== xm ? xm : "")
```

#### 18. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L145-L146` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L81-L82) · [Before (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L145-L146)

```diff
-     function am(mm) {
-       return bm(mm) ? "wasm memory was refused" : "gcPressure" === mm ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+     function Om() {
+       return Xm(navigator.connection)
```

#### 19. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L155-L156` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L86-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L86-L88) · [Before (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L155-L156)

```diff
-       const Hm = Im + (0, xm.h)(mm) + mm * Nm;
-       return Math.ceil((2 * lm + Hm) / Am) * Am
+       return function(mm, xm, Qm) {
+         return void 0 !== mm && Xm(mm) && "cellular" !== mm.type && (Qm || void 0 !== xm && xm > 0 && xm <= am)
+       }(navigator.connection, navigator.hardwareConcurrency, mm)
```

#### 20. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L158` → after: `L90-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L90-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L90-L144) · [Before (L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L158)

```diff
-     sm(xm.c), dm.e, dm.e, dm.e, dm.e, dm.e;
+   },
+   42569: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       loadCharacterCustomisationUI: () => Bx,
+       loadCharacterPreview: () => px,
+       loadGameAheadOfCode: () => Ex,
+       matchmakeAndPlay: () => Wx,
+       matchmakeForAhead: () => gx,
+       setUpGame: () => lx
+     });
+     var am = Qm(1497),
+       Xm = Qm(433),
+       Om = Qm(16),
+       nm = Qm(7876),
+       gm = Qm(42577),
+       Ym = Qm(978),
+ ... (39 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L160-L161` → after: `L146-L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L146-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L146-L165) · [Before (L160-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L160-L161)

```diff
-         targetBytes: Dm,
-         leastBytes: Pm
+         timeout: {
+           ok: "retry_ok:timeout",
+           failed: "retry_failed:timeout",
+           unreadable: "retry_skipped_flag_unreadable:timeout"
+         },
+         network: {
+           ok: "retry_ok:network",
+           failed: "retry_failed:network",
+           unreadable: "retry_skipped_flag_unreadable:network"
+         },
+         matchmake: {
+           ok: "retry_ok:matchmake",
+           failed: "retry_failed:matchmake",
+           unreadable: "retry_skipped_flag_unreadable:matchmake"
+         },
+         place_gone: {
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L163-L166` → after: `L167-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L167-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L167-L225) · [Before (L163-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L163-L166)

```diff
-       Mm = {
-         targetBytes: Bm,
-         leastBytes: Pm
-       };
+       Rm = new Set([...Im.b, "seat_timeout"]);
+ 
+     function Hm(mm, xm) {
+       if (!mm.isError() || xm.direct || xm.review) return null;
+       const {
+         code: Qm,
+         debugResult: am
+       } = mm.asError(), {
+         bQ: Om,
+         gameRefused: nm,
+         rematch: gm,
+         gameServerUnreachable: Ym,
+         joinFailure: cm,
+         error: Km
+       } = am;
+       return !0 === Om || !0 === nm || !0 === gm ? null : Qm === Xm.k.REQUEST_TO_MATCHMAKING ? (0, Lm.f)(Km) && !xm.updateRejoin && !0 !== am.serverWaitEnded ? "matchmake" : null : Qm !== Xm.k.CONNECT_TO_GAME_SERVER || void 0 === cm ? null : "refused" === cm.at ? cm.code === Wm.c … [truncated]
+ ... (43 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L169` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L228) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L169)

```diff
-       return mm >= xm.c ? pm : Mm
+       null !== mm && Im.c.afterAliasJoinLeft(performance.now() - mm)
```

#### 24. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L173-L174` → after: `L231-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L231-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L231-L235) · [Before (L173-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L173-L174)

```diff
-     function qm(mm, Hm, Um) {
-       return mm + Hm + Qm > Um
+     function ax() {
+       return am.b.errorWithCode("Left the game while it loaded", Xm.k.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         bQ: !0
+       })
```

#### 25. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L176-L180` → after: `L237-L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L237-L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L237-L309) · [Before (L176-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L176-L180)

```diff
-     const cm = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? mm => {
-         requestIdleCallback(mm)
-       } : null
+ 
+     function Xx(mm, xm, Qm, am, Xm) {
+       const Om = Ox(mm);
+       !(0, Jm.F)(Om) && (0, pm.g)() && Um.b.getLobbyKnownPlayers(Qm, xm, Om).then((mm => {
+         !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)(mm.knownPlayers, Xm)
+       })).catch((mm => {
+         console.warn("Couldn't read the lobby's friends and network players", mm), !0 !== (null === am || void 0 === am ? void 0 : am.aborted) && (0, pm.k)([], Xm)
+       }))
+     }
+ 
+     function Ox(mm) {
+       return mm instanceof Am.f ? mm.getLobbyName() : mm
+     }
+     setTimeout((() => {
+       window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
+     }), 3e3);
+ ... (57 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L182-L195` → after: `L311-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L311-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L311-L361) · [Before (L182-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L182-L195)

```diff
-     class Xm {
-       constructor(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cm;
-         this.memory = mm, this.readPeakStoredChunks = Hm, this.onError = Um, this.clock = dm, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.shedUntilBallast = !1, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(mm, Hm, Um) {
-         this.shedding = {
-           shed: mm,
-           report: Hm,
-           readDistanceInUse: Um
-         }
+     var vx = Qm(2724),
+       cx = Qm(2282),
+       Kx = Qm(6102);
+ 
+     function yx(mm) {
+       const xm = document.activeElement;
+       "click" === mm.type && 0 === mm.detail || (0, cx.u)(mm) || "inGame" !== Om.e.get("gameState") || xm instanceof HTMLElement && xm.matches("button, [role=button], [role=switch], [role=checkbox]") && !xm.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg … [truncated]
+         var mm;
+         if (document.activeElement !== xm) return;
+         const Qm = xm.closest(".GameBackgroundScreen");
+         if (null === Qm) return void xm.blur();
+         const am = null !== (mm = (0, Kx.i)(xm, "y", Qm)) && void 0 !== mm ? mm : Qm,
+           Xm = am.hasAttribute("tabindex");
+         Xm || (am.tabIndex = -1), am.style.outline = "none";
+         const Om = mm => {
+           " " === mm.key && mm.target === am && mm.preventDefault()
+ ... (35 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L197-L198` → after: `L363-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L363-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L363-L648) · [Before (L197-L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L197-L198)

```diff
-       setShedUntilBallast() {
-         this.shedUntilBallast = !0
+     }
+ 
+     function dx() {
+       return new Promise((mm => {
+         (0, tx.u)(mm)
+       }))
+     }
+ 
+     function sx() {
+       (0, nm.b)() || (0, Sx.loadWasmPlayAhead)().catch((mm => {
+         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", mm)
+       }))
+     }
+ 
+     function Gx(mm) {
+       (0, ox.e)(), Tx || (0, Zx.d)({
+ ... (270 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L200-L201` → after: `L650-L669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L650-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L650-L669) · [Before (L200-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L200-L201)

```diff
-       get shedCount() {
-         return this.sheds
+     }((async function(mm, xm) {
+       let {
+         place: Qm,
+         userContext: Om,
+         direct: nm,
+         matchedAt: gm,
+         rematch: Ym
+       } = mm;
+       const cm = nm ? 1 / 0 : gm;
+       let Km;
+       try {
+         Km = await (0, Sx.loadWasmPlay)()
+       } catch (ym) {
+         return console.error("The wasm client did not load:", ym), (0, hm.r)({
+           websocketUrl: null
+         }), am.b.errorWithCode(String(ym), Xm.k.CONNECT_TO_GAME_SERVER, {
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L203-L204` → after: `L671-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L671-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L671-L725) · [Before (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L203-L204)

```diff
-       shedDistanceInUse() {
-         return this.distanceInUse
+       return Km.playWasmGame({
+         userContext: Om,
+         place: Qm,
+         matchedAt: cm,
+         rematch: Ym
+       }, xm)
+     }));
+ 
+     function Wx() {
+       return (0, Sx.loadWasmPlay)().catch((() => {})), ix(...arguments)
+     }
+   },
+   10254: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => bm,
+       c: () => Jm,
+ ... (39 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L206-L207` → after: `L727-L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L727-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L727-L731) · [Before (L206-L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L206-L207)

```diff
-       setFootprint(mm) {
-         this.footprint = mm
+     }
+     async function tm(mm) {
+       if (!mm.ok) {
+         const xm = await mm.text().catch((() => ""));
+         return 403 === mm.status && xm === am.e ? "ipv6Refused" : "other"
```

#### 31. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L209-L214` → after: `L733-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L733-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L733-L738) · [Before (L209-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L209-L214)

```diff
-       setGcPressure(mm) {
-         this.gcPressure = {
-           highEpisode: mm,
-           shedEpisode: null,
-           nextAt: null
-         }
+       const xm = await mm.json().catch((() => null));
+       return "object" === typeof xm && null !== xm && Number.isFinite(xm.version) ? "ours" : "other"
+     }
+     const Jm = new class {
+       constructor(mm) {
+         this.deps = mm, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
```

#### 32. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L216-L219` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L740-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L740-L741) · [Before (L216-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L216-L219)

```diff
-       setCeiling(mm) {
-         this.ceilingBytes = mm, this.call((() => {
-           this.memory.setCeiling(mm)
-         }), void 0)
+       hostFor(mm) {
+         return (0, am.p)(mm) && this.holdsAlias() ? (0, am.h)(mm) : mm
```

#### 33. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L221-L223` → after: `L743-L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L743-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L743-L747) · [Before (L221-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L221-L223)

```diff
-       ceilingMayRefuse(mm, Hm) {
-         var Um;
-         return qm(this.memory.memoryBytes(), mm, null !== (Um = this.ceilingBytes) && void 0 !== Um ? Um : Hm)
+       async afterJoinFailed(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         if (!this.deps.enabled) return null;
+         const Xm = um(mm);
+         return (0, am.n)(Xm) ? await this.afterAliasJoinFailed(Xm, xm, Qm) : void 0 !== xm.gameServerUnreachable && this.checksJoinsTo(Xm) && this.settle(await this.check(Xm)) ? "reroute" : null
```

#### 34. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L225` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L749) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L225)

```diff
-       reserveAtJoin(mm) {
+       afterAttemptFailed(mm, xm) {
```

#### 35. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L227-L228` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L751) · [Before (L227-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L227-L228)

```diff
-           targetBytes: Hm,
-           leastBytes: Um
+           joinFailure: Qm
```

#### 36. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L230-L286` → after: `L753-L770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L753-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L753-L770) · [Before (L230-L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L230-L286)

```diff
-         const dm = this.memory.memoryBytes(),
-           xm = dm + Um,
-           Am = Math.max(Hm + (this.ballastOn() ? Fm : 0), xm),
-           Dm = this.call((() => this.memory.reserveUpFront(Am) ? "target" : Am > xm && this.memory.reserveUpFront(xm) ? "least" : "none"), "none");
-         if (this.stopped) return !1;
-         if ("target" !== Dm) {
-           const mm = "least" === Dm ? `took ${xm} bytes instead` : "frames grow it in steps";
-           console.warn(`[bloxd-wasm-client] wasm memory: the join's reserve to ${Am} bytes was refused at ${dm} bytes; ${mm}`)
-         }
-         return this.joinReserveTaken = Dm, this.takePressure(), this.takeBallast(this.clock.now()), this.refreshStats(), "target" !== Dm && this.shedFor("joinReserve"), "none" !== Dm
-       }
-       afterFrame() {
-         if (this.stopped) return;
-         const mm = this.clock.now(),
-           Hm = null !== this.stepsHeldUntil && mm >= this.stepsHeldUntil;
-         if (Hm && (this.stepsHeldUntil = null), this.takePressure() && null === this.stepsHeldUntil && !this.stepsRefused && this.shedFor("allocation"), this.stopped) return;
- ... (41 more removed lines; see GitHub link above)
+         this.deps.enabled && void 0 !== Qm && "refused" !== Qm.at && (0, am.p)(um(mm)) && this.deps.report("game_server_route", `direct_join_failed:${Qm.at}`, Qm.code)
+       }
+       async afterEarlySilence(mm, xm) {
+         const Qm = um(mm),
+           Xm = this.stored();
+         if ((0, am.n)(Qm) && "cloudflare" === (null === Xm || void 0 === Xm ? void 0 : Xm.route) && Xm.until - this.deps.now() <= Fm && this.deps.storage.removeItem(Vm), !this.deps.enabled || !(0, am.p)(Qm)) return null;
+         const Om = (0, am.h)(Qm),
+           nm = this.probeHost(Om, 4e3);
+         if (await this.deps.silenceSwitchOff()) return null;
+         const {
+           answer: gm
+         } = await nm;
+         return "ours" !== gm ? "none" === gm ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", xm), Dm(mm, Om))
+       }
+       afterCarried(mm) {
+         this.deps.report("game_server_route", "early_silence_carried", mm), "cloudflare" !== this.heldRoute() && this.store({
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L289-L291` → after: `L773-L774`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L773-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L773-L774) · [Before (L289-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L289-L291)

```diff
-       workerGone(mm) {
-         const Hm = this.workers.get(mm);
-         Hm && (Hm.gone = !0)
+       holdsAlias() {
+         return this.deps.enabled && "cloudflare" === this.heldRoute()
```

#### 38. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L293-L331` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L776-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L776-L777) · [Before (L293-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L293-L331)

```diff
-       details() {
-         var mm, Hm;
-         const Um = this.memory.memoryBytes(),
-           xm = {
-             wasmMemoryNow: `${(0,dm.h)(Um)} MiB`,
-             wasmMemoryMiB: String(Math.floor(Um / dm.e))
-           };
-         null !== this.joinReserveTaken && (xm.wasmMemoryJoinReserve = this.joinReserveTaken), this.sheds > 0 && (xm.wasmMemoryShed = `${this.sheds}, chunk cap ${this.shedCap}`);
-         const Am = this.main;
-         if (Am) {
-           xm.wasmMemoryMain = tm(Am);
-           const mm = Math.max(0, Am.peakLiveBytes - this.ballastPeakBytes),
-             Hm = 0 === this.peakStoredChunks ? "-" : (mm / this.peakStoredChunks / dm.b).toFixed(1);
-           xm.wasmMemoryChunks = `peak stored ${this.peakStoredChunks}, peak live per stored chunk ${Hm} KiB`
-         }
-         for (const [dm, {
- ... (23 more removed lines; see GitHub link above)
+       aliasFailurePending() {
+         return null !== this.aliasFailedAt
```

#### 39. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L333-L340` → after: `L779-L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L779-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L779-L787) · [Before (L333-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L333-L340)

```diff
-       workersMemoryBytes() {
-         let mm = 0;
-         for (const {
-             stats: Hm,
-             gone: Um
-           }
-           of this.workers.values()) mm += Um ? 0 : Hm.memoryBytes;
-         return mm
+       hasAutoRetry() {
+         return this.autoRetriesLeft > 0
+       }
+       takeAutoRetry() {
+         return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
+       }
+       async waitToRetry(mm) {
+         const xm = 1e3 + 2e3 * this.deps.random();
+         return await this.deps.sleep(xm, mm).then((() => !0), (() => !1))
```

#### 40. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L342-L343` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L789-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L789-L790) · [Before (L342-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L342-L343)

```diff
-       checkFootprint() {
-         null === this.footprint || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil || this.footprint.takeShed() && this.shedFor("footprint")
+       afterAutoRetryJoined(mm) {
+         this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", mm)
```

#### 41. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L345-L351` → after: `L792-L798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L792-L798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L792-L798) · [Before (L345-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L345-L351)

```diff
-       checkGcPressure(mm) {
-         const Hm = this.gcPressure;
-         if (null === Hm) return;
-         if (null !== Hm.nextAt || "undefined" !== typeof document && document.hidden || (Hm.nextAt = mm + 6e4), null === Hm.nextAt || mm < Hm.nextAt) return;
-         if (this.stopped || null === this.shedding || this.stepsRefused || null !== this.stepsHeldUntil) return;
-         const Um = Hm.highEpisode();
-         null !== Um && Um !== Hm.shedEpisode && (Hm.shedEpisode = Um, Hm.nextAt = mm + 3e4, this.shedFor("gcPressure"))
+       afterAutoRetryFailed(mm) {
+         if (!this.deps.enabled) return;
+         if (null === mm) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
+         const {
+           joinFailure: xm
+         } = mm;
+         void 0 === xm ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === xm.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", xm.code) : this.deps.report("game_server_route", `cf_retry_failed:${xm.at}`, xm.code)
```

#### 42. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L353-L354` → after: `L800-L803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R800) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L800-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L800-L803) · [Before (L353-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L353-L354)

```diff
-       step() {
-         this.reserveStep(Lm, !0) || (null === this.shedding ? this.stopSteps("a step ahead was refused (the ceiling, or the browser)") : this.shedFor("step"))
+       afterMatchmade(mm) {
+         if (!this.deps.enabled || null === this.aliasFailedAt) return;
+         const xm = (0, am.n)(um(mm));
+         this.deps.report("game_server_route", xm ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
```

#### 43. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L356-L357` → after: `L805-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L805-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L805-L810) · [Before (L356-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L356-L357)

```diff
-       reserveStep(mm, Hm) {
-         return this.pendingSince = null, this.call((() => this.memory.reserveAhead(mm)), Hm)
+       async checkStalledJoin(mm, xm, Qm) {
+         const am = um(mm);
+         if (!this.deps.enabled || !this.checksJoinsTo(am) || !await this.deps.seatLegs.whenSlow(xm)) return null;
+         const Xm = this.deps.seatLegs.answered,
+           Om = await this.check(am);
+         return Qm() ? this.settle(Om) ? "blocked" : "reported" : "blocked" !== Om.outcome || xm.aborted || this.deps.seatLegs.answered !== Xm ? null : (this.settle(Om), "blocked")
```

#### 44. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L359-L360` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L812-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L812-L813) · [Before (L359-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L359-L360)

```diff
-       ballastOn() {
-         return null !== this.shedding
+       afterAliasJoinLeft(mm) {
+         this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", mm)
```

#### 45. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L362-L366` → after: `L815-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L815-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L815-L829) · [Before (L362-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L362-L366)

```diff
-       takeBallast(mm) {
-         if (!this.ballastOn() || null === this.joinReserveTaken) return null;
-         this.ballastCheckAt = mm + 1e3;
-         const Hm = this.call((() => this.memory.takeBallast()), 0);
-         return this.ballastPeakBytes = Math.max(this.ballastPeakBytes, Hm), Hm
+       afterJoined(mm) {
+         if (!this.deps.enabled) return;
+         this.aliasFailedAt = null;
+         const xm = um(mm),
+           Qm = (0, am.n)(xm);
+         if (!Qm && !(0, am.p)(xm)) return;
+         Qm && this.deps.report("game_server_route", "cf_join", 0);
+         const Xm = Qm || this.deps.random() < .01,
+           Om = this.deps.sampledPage && !this.directRttTimed;
+         if (!Xm && !Om) return;
+         this.directRttTimed = !0;
+         const nm = Qm ? (0, am.k)(xm) : xm;
+         this.deps.delay(2e4).then((async () => {
+           await this.reportRtt(nm, "direct", "direct_failed"), Xm && await this.reportRtt((0, am.h)(nm), "cf", "cf_failed")
+         }))
```

#### 46. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L368-L370` → after: `L831-L840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L831-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L831-L840) · [Before (L368-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L368-L370)

```diff
-       stepForBallast(mm) {
-         const Hm = this.reserveStep(hm, !1);
-         this.stopped || (Hm ? 0 !== this.takeBallast(mm) || this.stopped || this.shedFor("allocation") : this.shedFor("step"))
+       async afterAliasJoinFailed(mm, xm, Qm) {
+         var am;
+         let {
+           gameServerUnreachable: Xm,
+           joinFailure: Om
+         } = xm;
+         return void 0 === Om ? null : "refused" === Om.at ? (this.deps.report("game_server_route", "cf_join_refused", Om.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Om.at}`, Om.code), null !== Qm && this.deps.report("game_server_route", "cf_failed_sinc … [truncated]
+           route: "direct",
+           until: this.deps.now() + 36e5
+         }), null))
```

#### 47. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L372-L373` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L842-L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L842-L843) · [Before (L372-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L372-L373)

```diff
-       takePressure() {
-         return this.ballastOn() && this.call((() => this.memory.takePressure()), !1)
+       checksJoinsTo(mm) {
+         return (0, am.p)(mm) && "direct" !== this.heldRoute()
```

#### 48. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L375-L376` → after: `L845-L853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R845) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L845-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L845-L853) · [Before (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L375-L376)

```diff
-       stopSteps(mm) {
-         this.stepsRefused = !0, console.warn(`[bloxd-wasm-client] wasm memory: ${mm}: frames grow on demand from here`)
+       settle(mm) {
+         let {
+           outcome: xm,
+           cfMs: Qm
+         } = mm;
+         return this.deps.report("game_server_route", xm, Qm), "blocked" === xm && (this.store({
+           route: "cloudflare",
+           until: this.deps.now() + 1728e5
+         }), !0)
```

#### 49. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L378` → after: `L855-L860`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R855) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L855-L860)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L855-L860) · [Before (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L378)

```diff
-       shedFor(mm) {
+       async check(mm) {
+         const xm = this.probeHost((0, am.h)(mm));
+         if ("none" !== (await this.probeHost(mm)).answer) return {
+           outcome: "direct_reachable",
+           cfMs: 0
+         };
```

#### 50. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L380-L396` → after: `L862-L873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L862-L873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L862-L873) · [Before (L380-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L380-L396)

```diff
-           shedding: Hm
-         } = this;
-         if (null === Hm) return;
-         this.pendingSince = null;
-         const Um = this.call((() => Hm.shed(mm)), null);
-         if (this.stopped) return;
-         if (null === Um) return void(bm(mm) && this.stopSteps("nothing is left to shed"));
-         this.sheds++, this.shedCap = Um, this.stepsHeldUntil = this.clock.now() + 5e3, this.refreshStats();
-         const dm = "gcPressure" === mm ? ++this.gcSheds : this.sheds - this.gcSheds;
-         Hm.report(mm, dm, this.details())
-       }
-       call(mm, Hm) {
-         if (this.stopped) return Hm;
-         try {
-           return mm()
-         } catch (Um) {
- ... (1 more removed lines; see GitHub link above)
+           answer: Qm,
+           ms: Xm
+         } = await xm;
+         return "ours" !== Qm && "ipv6Refused" !== Qm ? {
+           outcome: "cf_unreachable",
+           cfMs: 0
+         } : "none" !== (await this.probeHost(mm)).answer ? {
+           outcome: "direct_reachable",
+           cfMs: Xm
+         } : {
+           outcome: "ipv6Refused" === Qm ? "blocked_ipv6" : "blocked",
+           cfMs: Xm
```

#### 51. `bundles/bloxd.io/chunks/js/172.js` (Changed code · before: `L402-L403` → after: `L1127-L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413R1127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-36df7c4e627761732ed8aa013e529446018ca6f1188d8d9b5c2143fcdd504413) · [After (L1127-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/172.js#L1127-L1128) · [Before (L402-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/172.js#L402-L403)

```diff
-       const Hm = (mm, Hm) => `${mm}/${(0,dm.h)(Hm)}`;
-       return `memory ${(0,dm.h)(mm.memoryBytes)} live ${(0,dm.h)(mm.liveBytes)} peak ${(0,dm.h)(mm.peakLiveBytes)} unused ${(0,dm.h)(mm.unusedBytes)} ceiling ${(0,dm.h)(mm.ceilingBytes)} MiB; grows upFront ${Hm(mm.grows.upFront,mm.grownBytes.upFront)} ahead ${Hm(mm.grows.ahead,mm … [truncated]
+       var xm, Qm;
+       return null !== (xm = null === (Qm = (0, am.j)(mm)) || void 0 === Qm ? void 0 : Qm.defaultListedVariation) && void 0 !== xm ? xm : mm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/173.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/173.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e)

#### 1. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L4-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L4-L8) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L4-L6)

```diff
-   43778: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       getShaderKitDownloads: () => Fm
+   10258: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm,
+       h: () => Xm,
+       i: () => Om
```

#### 2. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L20` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L10-L13) · [Before (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L8-L20)

```diff
-     var dm = Um(10316);
-     const xm = "low high ultra".split(" ");
- 
-     function Am(mm, Hm) {
-       var Um, dm;
-       const xm = null !== (Um = null === (dm = /^\/\/ ?(.*)$/m.exec(Hm)) || void 0 === dm ? void 0 : dm[1]) && void 0 !== Um ? Um : "";
-       return {
-         name: mm,
-         fileName: mm,
-         detail: /^[^.]*\.?/.exec(xm)[0],
-         blob: () => new Blob([Hm], {
-           type: "text/plain"
-         })
+     var am = Qm(1123);
+     class Xm extends Error {
+       constructor(mm) {
+         super("The game server didn't answer in time"), this.leg = mm, this.name = "SeatRequestTimedOut"
```

#### 3. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L23-L26` → after: `L16-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L16-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L16-L64) · [Before (L23-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L23-L26)

```diff
- 
-     function Dm(mm) {
-       const Hm = xm.indexOf(mm.fileName.replace(/^preset_|\.zip$/g, ""));
-       return -1 === Hm ? xm.length : Hm
+     const Om = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const mm of this.waiting) mm()
+       }
+       remove() {
+         this.count--
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L29-L30` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L88-L89) · [Before (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L29-L30)

```diff
-     function Bm(mm, Hm) {
-       return mm.name.localeCompare(Hm.name)
+     function cm(mm) {
+       return Math.floor(Xm * mm / Om)
```

#### 5. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L34-L72` → after: `L93-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L93-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L93-L97) · [Before (L34-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L34-L72)

```diff
-       const Hm = new Map,
-         Um = [];
-       for (const [dm, Dm] of mm) {
-         var xm;
-         const mm = dm.indexOf("/");
-         if (-1 === mm) {
-           dm.endsWith(".wgsl") && Um.push(Am(dm, Dm));
-           continue
-         }
-         const Bm = dm.slice(0, mm),
-           Pm = null !== (xm = Hm.get(Bm)) && void 0 !== xm ? xm : new Map;
-         Pm.set(dm.slice(mm + 1), Dm), Hm.set(Bm, Pm)
-       }
-       const Pm = [...Hm].map((mm => {
-           let [Hm, Um] = mm;
-           return function(mm, Hm) {
- ... (23 more removed lines; see GitHub link above)
+       const xm = ym(mm);
+       let Qm = am.g.maxChunkHorizAddDistance,
+         Xm = am.g.maxChunkVertAddDistance;
+       if (em(Qm + 1, Xm + 1) <= xm) return null;
+       for (; em(Qm + 1, Xm + 1) > xm && (Qm > 0 || Xm > 0);) Qm > Xm ? Qm-- : Xm--;
```

#### 6. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L74-L76` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L99-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L99-L100) · [Before (L74-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L74-L76)

```diff
-         packs: Pm.filter((mm => !Lm(mm))).sort(((mm, Hm) => Fm(Hm) - Fm(mm) || Bm(mm, Hm))),
-         presets: Pm.filter(Lm).sort(((mm, Hm) => Dm(mm) - Dm(Hm) || Bm(mm, Hm))),
-         apiFiles: Um
+         horizontal: Qm,
+         vertical: Xm
```

#### 7. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L81-L82` → after: `L104-L120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L104-L120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L104-L120) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L81-L82)

```diff
-     function Fm() {
-       return Pm(new Map(Lm.keys().filter((mm => mm.startsWith("./"))).sort().map((mm => [mm.slice(2), Lm(mm)]))))
+     function ym(mm) {
+       return mm - Math.floor(mm / 6)
+     }
+ 
+     function em(mm, xm) {
+       const Qm = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && xm >= 2 && mm >= 2.5,
+         am = Math.max(mm, xm);
+       let Xm = 0;
+       for (let Om = -am; Om <= am; Om++)
+         for (let nm = -am; nm <= am; nm++)
+           for (let gm = -am; gm <= am; gm++) Fm(mm, xm, Om, Qm && 1 === Math.abs(nm) ? 0 : nm, gm) && Xm++;
+       return Xm
+     }
+ 
+     function Fm(mm, xm, Qm, am, Xm) {
+       const Om = Qm * Qm + Xm * Xm;
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L85` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L123) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L85)

```diff
-   10316: (mm, Hm, Um) => {
+   42221: (mm, xm, Qm) => {
```

#### 9. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L87` → after: `L125-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L125-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L125-L129) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L87)

```diff
-       d: () => Am
+       b: () => Tm,
+       e: () => Zm,
+       g: () => tm,
+       j: () => om,
+       l: () => Fm
```

#### 10. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L89-L95` → after: `L131-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L131-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L131-L139) · [Before (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L89-L95)

```diff
-     const dm = Array.from({
-       length: 256
-     }, ((mm, Hm) => {
-       let Um = Hm;
-       for (let dm = 0; dm < 8; dm++) Um = 1 & Um ? 3988292384 ^ Um >>> 1 : Um >>> 1;
-       return Um >>> 0
-     }));
+     var am = Qm(41929),
+       Xm = Qm(42212);
+     const Om = 64 * am.d,
+       nm = 40 * am.h,
+       gm = 36 * am.h,
+       Ym = 20 * am.h,
+       cm = 2 * am.h,
+       Km = 5 * am.h,
+       ym = 3 * am.h;
```

#### 11. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L98-L100` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L142) · [Before (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L98-L100)

```diff
-       let Hm = 4294967295;
-       for (const Um of mm) Hm = dm[255 & (Hm ^ Um)] ^ Hm >>> 8;
-       return (4294967295 ^ Hm) >>> 0
+       return "footprint" !== mm && "gcPressure" !== mm
```

#### 12. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L104-L129` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L146) · [Before (L104-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L104-L129)

```diff
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
-       const Um = new TextEncoder,
-         dm = {
-           time: (Am = Hm).getHours() << 11 | Am.getMinutes() << 5 | Math.floor(Am.getSeconds() / 2),
-           date: Math.max(1980, Am.getFullYear()) - 1980 << 9 | Am.getMonth() + 1 << 5 | Am.getDate()
-         };
-       var Am;
-       const Dm = [],
-         Bm = [];
-       let Pm = 0;
-       for (const am of mm) {
-         const mm = Um.encode(am.name),
-           Hm = Um.encode(am.text),
-           Am = xm(Hm),
-           Lm = new DataView(new ArrayBuffer(30));
-         Lm.setUint32(0, 67324752, !0), Lm.setUint16(4, 20, !0), Lm.setUint16(6, 2048, !0), Lm.setUint16(8, 0, !0), Lm.setUint16(10, dm.time, !0), Lm.setUint16(12, dm.date, !0), Lm.setUint32(14, Am, !0), Lm.setUint32(18, Hm.length, !0), Lm.setUint32(22, Hm.length, !0), Lm.setUint1 … [truncated]
- ... (10 more removed lines; see GitHub link above)
+       return em(mm) ? "wasm memory was refused" : "gcPressure" === mm ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 13. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L131-L181` → after: `L148-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L148-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L148-L152) · [Before (L131-L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L131-L181)

```diff
-   },
-   43786: (mm, Hm, Um) => {
-     var dm = {
-       "./bloxd-api.wgsl": 8499,
-       "./clouds/clouds.wgsl": 43788,
-       "./clouds/pack.json": 43797,
-       "./clouds/pack.wgsl": 43806,
-       "./crack/pack.json": 43814,
-       "./crack/pack.wgsl": 43821,
-       "./default/pack.json": 43829,
-       "./default/pack.wgsl": 8515,
-       "./dissolve/pack.json": 43835,
-       "./dissolve/pack.wgsl": 43840,
-       "./invert/pack.json": 43843,
-       "./invert/pack.wgsl": 43846,
-       "./preset_high/clouds.wgsl": 43854,
- ... (35 more removed lines; see GitHub link above)
+     const bm = 2 * am.h,
+       Vm = 4 * am.h,
+       Dm = 35 * am.h + bm + Vm,
+       um = 6.5 * am.h,
+       Pm = 132.5 * am.d;
```

#### 14. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L184-L185` → after: `L155-L156`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L155-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L155-L156) · [Before (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L184-L185)

```diff
-       var Hm = Am(mm);
-       return Um(Hm)
+       const xm = um + (0, Xm.m)(mm) + mm * Pm;
+       return Math.ceil((2 * Dm + xm) / Om) * Om
```

#### 15. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L189-L191` → after: `L169-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR169) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L169-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L169-L397) · [Before (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L189-L191)

```diff
-       if (!Um.o(dm, mm)) {
-         var Hm = new Error("Cannot find module '" + mm + "'");
-         throw Hm.code = "MODULE_NOT_FOUND", Hm
+       return mm >= Xm.e ? Jm : Am
+     }
+     const km = 2 * Om;
+ 
+     function om(mm, xm, Qm) {
+       return mm + xm + km > Qm
+     }
+     const Sm = {
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? mm => {
+         requestIdleCallback(mm)
+       } : null
+     };
+     class Tm {
+       constructor(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sm;
+ ... (213 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/173.js` (Changed code · before: `L195-L329` → after: `L400-L404`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72eR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-622ce619832d82e681b3c664ebebea3b5035d593cfd10caf82418822ee06b72e) · [After (L400-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/173.js#L400-L404) · [Before (L195-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/173.js#L195-L329)

```diff
-     xm.keys = function() {
-       return Object.keys(dm)
-     }, xm.resolve = Am, mm.exports = xm, xm.id = 43786
-   },
-   43788: mm => {
-     mm.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
-   },
-   43797: mm => {
-     mm.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
-   },
-   43806: mm => {
-     mm.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
-   },
-   43814: mm => {
-     mm.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
-   },
- ... (119 more removed lines; see GitHub link above)
+ 
+     function rm(mm) {
+       const xm = (mm, xm) => `${mm}/${(0,am.l)(xm)}`;
+       return `memory ${(0,am.l)(mm.memoryBytes)} live ${(0,am.l)(mm.liveBytes)} peak ${(0,am.l)(mm.peakLiveBytes)} unused ${(0,am.l)(mm.unusedBytes)} ceiling ${(0,am.l)(mm.ceilingBytes)} MiB; grows upFront ${xm(mm.grows.upFront,mm.grownBytes.upFront)} ahead ${xm(mm.grows.ahead,mm … [truncated]
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/174.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/174.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045)

#### 1. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L4-L64` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L4-L6) · [Before (L4-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L4-L64)

```diff
-   43124: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Pm,
-       f: () => Rm,
-       h: () => Fm,
-       j: () => Bm,
-       l: () => hm,
-       p: () => km,
-       r: () => Dm,
-       v: () => am
-     });
-     var dm = Um(7555);
-     let xm = !1;
-     const Am = new Set;
- 
-     function Dm(mm) {
- ... (45 more removed lines; see GitHub link above)
+   43437: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       getShaderKitDownloads: () => Km
```

#### 2. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L66-L82` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L8-L9) · [Before (L66-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L66-L82)

```diff
-     var dm = Um(2678);
-     const xm = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       Am = mm => "string" === typeof mm.icon && "" !== mm.icon && "string" === typeof mm.keycode && xm.test(mm.keycode),
-       Dm = mm => "Space" === mm ? "_" : dm.e[mm]
-   },
-   43050: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Am,
-       f: () => Dm,
-       g: () => Bm
-     });
-     let dm = !1;
-     const xm = [];
- 
-     function Am() {
-       return dm
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(10268);
+     const Xm = "low high ultra".split(" ");
```

#### 3. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L84-L130` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L11-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L11-L19) · [Before (L84-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L84-L130)

```diff
-     function Dm(mm) {
-       if (dm === mm) return !1;
-       dm = mm;
-       for (const Hm of xm) Hm();
-       return !0
-     }
- 
-     function Bm(mm) {
-       xm.push(mm)
-     }
-   },
-   43638: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm
-     });
-     class dm {
- ... (31 more removed lines; see GitHub link above)
+     function Om(mm, xm) {
+       var Qm, am;
+       const Xm = null !== (Qm = null === (am = /^\/\/ ?(.*)$/m.exec(xm)) || void 0 === am ? void 0 : am[1]) && void 0 !== Qm ? Qm : "";
+       return {
+         name: mm,
+         fileName: mm,
+         detail: /^[^.]*\.?/.exec(Xm)[0],
+         blob: () => new Blob([xm], {
+           type: "text/plain"
```

#### 4. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L142` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L25-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L25-L26) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L142)

```diff
-       return mm < 15 ? "<15" : mm < 30 ? "15-30" : mm < 50 ? "30-50" : "50+"
+       const xm = Xm.indexOf(mm.fileName.replace(/^preset_|\.zip$/g, ""));
+       return -1 === xm ? Xm.length : xm
```

#### 5. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L145-L146` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L29-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L29-L30) · [Before (L145-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L145-L146)

```diff
-     function Am(mm) {
-       return Math.round(10 * mm) / 10
+     function gm(mm, xm) {
+       return mm.name.localeCompare(xm.name)
```

#### 6. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L156-L164` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L34-L36) · [Before (L156-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L156-L164)

```diff
-       if ("error" === mm.type) {
-         const {
-           error: Hm,
-           filename: Um
-         } = mm;
-         return Hm instanceof Error && (Um.startsWith(window.location.origin) || Um.startsWith("wasm://"))
-       }
-       const Hm = mm.reason;
-       if (Hm instanceof Error) {
+       const xm = new Map,
+         Qm = [];
+       for (const [am, nm] of mm) {
```

#### 7. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L166-L313` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L38-L41) · [Before (L166-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L166-L313)

```diff
-         const mm = `${Hm.name}: ${Hm.message}`;
-         return !(0, dm.s)(null !== (Um = Hm.stack) && void 0 !== Um ? Um : "") && !(0, dm.l)(mm) && !(0, dm.o)(mm)
-       }
-       return "string" === typeof Hm && !(0, dm.l)(Hm)
-     }
-   },
-   43619: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => Cm
-     });
-     var dm = Um(14),
-       xm = Um(2727),
-       Am = Um(43050),
-       Dm = Um(17),
-       Bm = Um(2179),
-       Pm = Um(43625),
- ... (132 more removed lines; see GitHub link above)
+         const mm = am.indexOf("/");
+         if (-1 === mm) {
+           am.endsWith(".wgsl") && Qm.push(Om(am, nm));
+           continue
```

#### 8. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L315-L370` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L43-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L43-L67) · [Before (L315-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L315-L370)

```diff
-         for (const [dm, xm] of Km) {
-           const mm = (0, Im.d)(xm);
-           0 !== (this.gameButtons & dm) && 0 === this.held[mm] && this.press(mm, this.mouseShortcut, Um)
-         }
-         this.updateActionBits(Um)
-       }
-       releaseAll() {
-         this.pointersDown.clear();
-         const mm = this.source.now();
-         let Hm = !1;
-         for (let Um = 0; this.heldCount > 0 && Um < this.held.length; Um++) Hm = this.release(Um, mm) || Hm;
-         this.mouseButtons = 0, this.gameButtons = 0, Hm && this.updateActionBits(mm)
-       }
-       press(mm, Hm, Um) {
-         const dm = this.source.isInPlay(),
-           xm = dm ? this.getKeyTable() : null,
- ... (40 more removed lines; see GitHub link above)
+         const gm = am.slice(0, mm),
+           Ym = null !== (Xm = xm.get(gm)) && void 0 !== Xm ? Xm : new Map;
+         Ym.set(am.slice(mm + 1), nm), xm.set(gm, Ym)
+       }
+       const Ym = [...xm].map((mm => {
+           let [xm, Qm] = mm;
+           return function(mm, xm) {
+             var Qm;
+             const Xm = xm.get("pack.json");
+             return {
+               name: Xm && null !== (Qm = JSON.parse(Xm).name) && void 0 !== Qm ? Qm : mm,
+               fileName: `${mm}.zip`,
+               detail: [...xm.keys()].join(", "),
+               blob: () => {
+                 const Qm = (0, am.c)([...xm].map((xm => {
+                   let [Qm, am] = xm;
+ ... (9 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L372-L383` → after: `L69-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L69-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L69-L76) · [Before (L372-L383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L372-L383)

```diff
-           }
-           return {
-             bound: Um,
-             actionBits: dm
-           }
-         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
-       }
-       updateTyping(mm) {
-         this.typingTarget = mm, this.setTyping(this.source.isTyping(mm))
-       }
-       setTyping(mm) {
-         mm && !this.typing ? (this.typing = !0, this.releaseAll()) : !mm && this.typing && this.playStateChanged(), this.typing = mm
+           }(xm, Qm)
+         })),
+         cm = mm => /^preset_/.test(mm.fileName),
+         Km = mm => Number(/^default\.zip$/.test(mm.fileName));
+       return {
+         packs: Ym.filter((mm => !cm(mm))).sort(((mm, xm) => Km(xm) - Km(mm) || gm(mm, xm))),
+         presets: Ym.filter(cm).sort(((mm, xm) => nm(mm) - nm(xm) || gm(mm, xm))),
+         apiFiles: Qm
```

#### 10. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L412-L429` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L82) · [Before (L412-L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L412-L429)

```diff
-       return null === jm && "0" !== String(Rm.f.getItem(Xm)) && (jm = new Qm({
-         isInPlay: () => "inGame" === dm.d.get("gameState") && !(0, Bm.o)() && !(0, Am.c)() && !(0, am.e)(),
-         isTyping: Lm.f,
-         getBindings: () => ({
-           ...km.A,
-           customButtons: Zm(),
-           pageKeys: (0, Pm.f)()
-         }),
-         ignoredActions: tm,
-         onBindingsChanged: mm => {
-           Dm.l.subscribe("customBindingsChanged", mm), xm.c.subscribe("customButtons", mm), xm.c.subscribeReset(mm), (0, Pm.h)(mm)
-         },
-         onPlayStateChanged: mm => {
-           (0, Lm.j)(mm), (0, Am.g)(mm), (0, Bm.C)(mm), Dm.l.subscribe("appManagerUpdated|gameState", mm)
-         },
-         isOnGame: mm => mm instanceof Element && (0, hm.q)(mm) && !(0, bm.k)(mm),
- ... (2 more removed lines; see GitHub link above)
+       return Ym(new Map(cm.keys().filter((mm => mm.startsWith("./"))).sort().map((mm => [mm.slice(2), cm(mm)]))))
```

#### 11. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L432` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L85) · [Before (L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L432)

```diff
-   43625: (mm, Hm, Um) => {
+   10268: (mm, xm, Qm) => {
```

#### 12. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L434-L436` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L87) · [Before (L434-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L434-L436)

```diff
-       d: () => Dm,
-       f: () => Bm,
-       h: () => Pm
+       c: () => Om
```

#### 13. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L438-L443` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L89-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L89-L95) · [Before (L438-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L438-L443)

```diff
-     const dm = new Map,
-       xm = [];
- 
-     function Am() {
-       for (const mm of xm) mm()
-     }
+     const am = Array.from({
+       length: 256
+     }, ((mm, xm) => {
+       let Qm = xm;
+       for (let am = 0; am < 8; am++) Qm = 1 & Qm ? 3988292384 ^ Qm >>> 1 : Qm >>> 1;
+       return Qm >>> 0
+     }));
```

#### 14. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L446-L454` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L98-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L98-L100) · [Before (L446-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L446-L454)

```diff
-       var Hm;
-       return dm.set(mm, (null !== (Hm = dm.get(mm)) && void 0 !== Hm ? Hm : 0) + 1), Am(), () => {
-         const Hm = dm.get(mm) - 1;
-         0 === Hm ? dm.delete(mm) : dm.set(mm, Hm), Am()
-       }
-     }
- 
-     function Bm() {
-       return [...dm.keys()]
+       let xm = 4294967295;
+       for (const Qm of mm) xm = am[255 & (xm ^ Qm)] ^ xm >>> 8;
+       return (4294967295 ^ xm) >>> 0
```

#### 15. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L458` → after: `L104-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L104-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L104-L129) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L458)

```diff
-       xm.push(mm)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Date;
+       const Qm = new TextEncoder,
+         am = {
+           time: (Om = xm).getHours() << 11 | Om.getMinutes() << 5 | Math.floor(Om.getSeconds() / 2),
+           date: Math.max(1980, Om.getFullYear()) - 1980 << 9 | Om.getMonth() + 1 << 5 | Om.getDate()
+         };
+       var Om;
+       const nm = [],
+         gm = [];
+       let Ym = 0;
+       for (const Fm of mm) {
+         const mm = Qm.encode(Fm.name),
+           xm = Qm.encode(Fm.text),
+           Om = Xm(xm),
+           cm = new DataView(new ArrayBuffer(30));
+         cm.setUint32(0, 67324752, !0), cm.setUint16(4, 20, !0), cm.setUint16(6, 2048, !0), cm.setUint16(8, 0, !0), cm.setUint16(10, am.time, !0), cm.setUint16(12, am.date, !0), cm.setUint32(14, Om, !0), cm.setUint32(18, xm.length, !0), cm.setUint32(22, xm.length, !0), cm.setUint1 … [truncated]
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L461-L476` → after: `L132-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L132-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L132-L180) · [Before (L461-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L461-L476)

```diff
-   43633: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Rm,
-       g: () => lm,
-       i: () => Im,
-       j: () => Fm,
-       m: () => km,
-       p: () => bm,
-       r: () => Lm,
-       s: () => am,
-       t: () => hm
-     });
-     var dm = Um(42335);
-     const xm = {
-       memoryBytes: () => 0,
-       busy: () => !1
+   43444: (mm, xm, Qm) => {
+     var am = {
+       "./bloxd-api.wgsl": 8479,
+       "./clouds/clouds.wgsl": 43448,
+       "./clouds/pack.json": 43456,
+       "./clouds/pack.wgsl": 43463,
+       "./crack/pack.json": 43465,
+       "./crack/pack.wgsl": 43474,
+       "./default/pack.json": 43481,
+       "./default/pack.wgsl": 8485,
+       "./dissolve/pack.json": 43488,
+       "./dissolve/pack.wgsl": 43495,
+       "./invert/pack.json": 43499,
+       "./invert/pack.wgsl": 43501,
+       "./preset_high/clouds.wgsl": 43507,
+       "./preset_high/common.wgsl": 43514,
+ ... (33 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L484-L488` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L184-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L184-L185) · [Before (L484-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L484-L488)

```diff
-       Am = mm
-     }
- 
-     function Fm() {
-       return Am
+       var xm = Om(mm);
+       return Qm(xm)
```

#### 18. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L492-L516` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L189-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L189-L191) · [Before (L492-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L492-L516)

```diff
-       Dm = mm, Pm = null === mm ? xm : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm
-     }
- 
-     function bm() {
-       return Dm
-     }
- 
-     function am(mm) {
-       Bm = mm
-     }
- 
-     function km() {
-       return Bm
-     }
- 
-     function Rm() {
- ... (9 more removed lines; see GitHub link above)
+       if (!Qm.o(am, mm)) {
+         var xm = new Error("Cannot find module '" + mm + "'");
+         throw xm.code = "MODULE_NOT_FOUND", xm
```

#### 19. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L519-L523` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L195-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L195-L197) · [Before (L519-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L519-L523)

```diff
- 
-     function Im() {
-       var mm, Hm;
-       return lm(null !== (mm = null === (Hm = Dm) || void 0 === Hm ? void 0 : Hm.recorder.current) && void 0 !== mm ? mm : null, Pm.busy(), Pm.memoryBytes())
-     }
+     Xm.keys = function() {
+       return Object.keys(am)
+     }, Xm.resolve = Om, mm.exports = Xm, Xm.id = 43444
```

#### 20. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L525-L536` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L199-L200) · [Before (L525-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L525-L536)

```diff
-   42335: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm,
-       e: () => xm,
-       h: () => Am
-     });
-     const dm = 1024,
-       xm = 1024 * dm;
- 
-     function Am(mm) {
-       return (mm / xm).toFixed(1)
-     }
+   43448: mm => {
+     mm.exports = "// The clouds pack.wgsl's switches choose between: a flat layer, two layers,\n// or two joined by their sides into blocks, with smooth edges or not.\n\n// Where the sky's walks skip clear sky (skipShare), the cloud texture holds\n// each texel's density less CLO … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L538-L558` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L202-L203) · [Before (L538-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L538-L558)

```diff
-   10343: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm,
-       e: () => Am,
-       g: () => xm,
-       j: () => Dm,
-       n: () => Pm,
-       p: () => Bm
-     });
-     const dm = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       xm = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       Am = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       Dm = 3;
- 
-     function Bm(mm) {
-       return void 0 === mm ? -1 : xm.indexOf(mm)
- ... (5 more removed lines; see GitHub link above)
+   43456: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Clouds", "author": "Bloxd" }\n'
```

#### 22. `bundles/bloxd.io/chunks/js/174.js` (Changed code · before: `L560-L589` → after: `L205-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045R205) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4c12ecf992196efdcbe099d6d335b39aed39cf31d042be3663744bf8db380045) · [After (L205-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/174.js#L205-L329) · [Before (L560-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/174.js#L560-L589)

```diff
-   10353: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm,
-       d: () => Am,
-       e: () => Bm,
-       g: () => Lm
-     });
-     const dm = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((mm => `Key${mm}`)), ...Array.from({
-         length: 10
-       }, ((mm, Hm) => `Digit${Hm}`)), ...Array.from({
-         length: 12
-       }, ((mm, Hm) => `F${Hm+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((mm, Hm) => `Numpad${Hm}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       xm = new Map(dm.map(((mm, Hm) => [mm, Hm])));
- 
- ... (14 more removed lines; see GitHub link above)
+   43463: mm => {
+     mm.exports = "// Clouds drift across the sky, and water can reflect them. The switches\n// choose how they look; clouds.wgsl draws them.\n\n// Switches: put // before one to turn it off, or remove it to turn it on.\n#define SKY_CLOUDS                        // Clouds in the s … [truncated]
+   },
+   43465: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Crack", "author": "Bloxd" }\n'
+   },
+   43474: mm => {
+     mm.exports = "// Blocks randomly crack along edges in textures, mostly near the camera.\n\nconst MIN_DARKEN = 0.2;     // The least a block's cracks darken; 0 is none.\nconst MAX_DARKEN = 0.8;     // The most a block's cracks darken; 1 is black.\nconst MIN_THRESHOLD = 0.01; / … [truncated]
+   },
+   43481: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Default", "author": "Bloxd" }\n'
+   },
+   43488: mm => {
+     mm.exports = '{ "apiVersion": 5, "name": "Dissolve", "author": "Bloxd" }\n'
+   },
+   43495: mm => {
+ ... (109 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/175.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/175.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9)

#### 1. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L4-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L4-L13) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L4-L6)

```diff
-   44643: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => sH
+   42728: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => Ym,
+       d: () => Vm,
+       g: () => Km,
+       i: () => gm,
+       m: () => ym,
+       n: () => bm,
+       p: () => nm,
+       t: () => Fm
```

#### 2. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L8-L59` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L15-L17) · [Before (L8-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L8-L59)

```diff
-     Um(8670), Um(10367), Um(10376);
-     var dm = Um(50),
-       xm = Um(1471),
-       Am = Um(8595),
-       Dm = Um(1844),
-       Bm = Um(1957),
-       Pm = Um(1997),
-       Lm = Um(1946),
-       Fm = Um(2028),
-       hm = Um(10395),
-       bm = Um(10400),
-       am = Um(7965),
-       km = Um(10429),
-       Rm = Um(1544),
-       lm = Um(1820),
-       Im = Um(1376),
- ... (36 more removed lines; see GitHub link above)
+     var am = Qm(1557);
+     let Xm = !1;
+     const Om = new Set;
```

#### 3. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L62-L77` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L20-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L20-L23) · [Before (L62-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L62-L77)

```diff
-       let {
-         names: Hm,
-         assets: Um,
-         picked: dm,
-         onPick: xm
-       } = mm;
-       const Am = (0, qm.e)();
-       return (0, tm.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (Am ? Hm : Hm.slice(0, jm)).map((mm => (0, tm.jsx)(Zm, {
-           name: mm,
-           assets: Um,
-           picked: mm === dm,
-           onPick: xm
-         }, mm)))
-       })
+       if (mm !== Xm) {
+         Xm = mm;
+         for (const mm of Om) mm()
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L81-L128` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L27-L29) · [Before (L81-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L81-L128)

```diff
-       let {
-         picked: Hm,
-         assets: Um,
-         onPick: Am
-       } = mm;
-       const {
-         t: Dm
-       } = (0, xm.I)(), [Bm, Pm] = (0, dm.useState)((() => (0, Mm.m)(Hm) ? "symbols" : "items")), [Lm, Fm] = (0, dm.useState)(""), hm = (0, Xm.l)(Lm), bm = "" !== hm, {
-         shown: am,
-         total: km
-       } = (0, dm.useMemo)((() => (0, Xm.d)(Bm, hm)), [Bm, hm]), Rm = (0, dm.useMemo)((() => [{
-         value: "items",
-         label: Dm("creatorMonetise:iconKind_items")
-       }, {
-         value: "symbols",
-         label: Dm("creatorMonetise:iconKind_symbols")
- ... (32 more removed lines; see GitHub link above)
+       return Om.add(mm), () => {
+         Om.delete(mm)
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L137-L166` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L32-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L32-L33) · [Before (L137-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L137-L166)

```diff
-     function Sm(mm) {
-       let {
-         code: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)(), [Am, Bm] = (0, em.k)(), Pm = (0, dm.useRef)(null), Lm = Um(Am ? "general:copied" : "general:copy");
-       return (0, tm.jsxs)("div", {
-         className: "CodeSnippet",
-         children: [(0, tm.jsx)("pre", {
-           ref: Pm,
-           className: "CodeSnippetText",
-           children: Hm
-         }), (0, tm.jsx)("button", {
-           type: "button",
-           className: pm()("CodeSnippetCopy", {
- ... (14 more removed lines; see GitHub link above)
+     function Ym() {
+       return Xm
```

#### 6. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L168-L180` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L35) · [Before (L168-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L168-L180)

```diff
-     var rm = Um(10369);
-     const gm = {
-       product: {
-         promptMethod: "api.promptProductPurchase",
-         callback: "onPlayerProductPurchased = (playerId, productId, promptId, isTest) => {",
-         idParam: "productId"
-       },
-       membership: {
-         promptMethod: "api.promptMembershipPurchase",
-         callback: "onPlayerMembershipChanged = (playerId, membershipId, isActive, isTest) => {",
-         idParam: "membershipId"
-       }
-     };
+     const cm = new Set;
```

#### 7. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L182-L189` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L37-L38) · [Before (L182-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L182-L189)

```diff
-     function ym(mm, Hm, Um) {
-       const dm = JSON.stringify(Hm),
-         {
-           promptMethod: xm,
-           callback: Am,
-           idParam: Dm
-         } = gm[mm];
-       return [`// ${Um.prompt}`, `// ${xm}(playerId, ${dm})`, "", Am, `\tif (${Dm} === ${dm}) {`, `\t\t// ${Um.grant}`, "\t}", "}"].join("\n")
+     function Km() {
+       for (const mm of cm) mm()
```

#### 8. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L193-L218` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L42-L44) · [Before (L193-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L193-L218)

```diff
-       let {
-         kind: Hm,
-         sku: Um
-       } = mm;
-       const {
-         t: dm
-       } = (0, xm.I)();
-       return (0, tm.jsxs)(tm.Fragment, {
-         children: [(0, tm.jsx)(Sm, {
-           code: ym(Hm, Um, {
-             prompt: dm(`creatorMonetise:codePrompt_${Hm}`),
-             grant: dm(`creatorMonetise:codeGrant_${Hm}`)
-           })
-         }), (0, tm.jsxs)("a", {
-           className: "StudioMonetiseLink StudioMonetiseArrowLink",
-           href: rm.j,
- ... (10 more removed lines; see GitHub link above)
+       return cm.add(mm), () => {
+         cm.delete(mm)
+       }
```

#### 9. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L220-L221` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L46) · [Before (L220-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L220-L221)

```diff
-     var Vm = Um(10682),
-       Wm = Um(10639);
+     let em = null;
```

#### 10. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L224-L356` → after: `L49-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L49-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L49-L88) · [Before (L224-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L224-L356)

```diff
-       let {
-         kind: Hm,
-         product: Um,
-         statusAction: Am,
-         form: Bm,
-         assets: Pm,
-         skuFollowsName: Fm,
-         iconFollowsName: hm,
-         showCode: bm,
-         problemOf: am,
-         update: Rm,
-         showProblem: lm,
-         onSkuTyped: Im,
-         onPickIcon: Nm
-       } = mm;
-       const {
- ... (117 more removed lines; see GitHub link above)
+       em = mm
+     }
+ 
+     function bm() {
+       null !== em ? em() : console.warn("Chat button tapped with no chat box mounted")
+     }
+ 
+     function Vm() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
+       return Xm || (0, am.g)(mm)
+     }
+   },
+   13519: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => nm,
+       f: () => Om
+ ... (24 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L360-L390` → after: `L92-L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L92-L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L92-L130) · [Before (L360-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L360-L390)

```diff
-       let {
-         kind: Hm,
-         price: Um,
-         locked: dm,
-         problem: Am,
-         onChange: Dm,
-         onBlur: Bm
-       } = mm;
-       const {
-         t: Pm
-       } = (0, xm.I)();
-       return (0, tm.jsx)(zm.c, {
-         label: Pm(`creatorMonetise:priceLabel_${Hm}`),
-         caption: Pm(dm ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${Hm}`, om.h),
-         problem: Am,
-         children: (0, tm.jsxs)("div", {
- ... (15 more removed lines; see GitHub link above)
+       Xm.push(mm)
+     }
+   },
+   43283: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+     });
+     class am {
+       constructor(mm) {
+         this.events = mm, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
+       }
+       addSample(mm, xm) {
+         if (null === mm) return this.recent.length = 0, void this.endEpisode(xm);
+         if (this.sampleSum += mm, this.sampleCount++, this.recent.push(mm), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, mm), this.episode.sum += mm, this.episode.count++), this.recent.length < 5) ret … [truncated]
+         const Qm = function(mm) {
+           let xm = 0;
+ ... (23 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L392` → after: `L132-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L132-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L132-L146) · [Before (L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L392)

```diff
-       })
+       }
+       getTags() {
+         return null === this.minWindowAvg ? null : {
+           fps_min_bucket: Xm(this.minWindowAvg),
+           fps_avg_bucket: Xm(this.sampleSum / this.sampleCount)
+         }
+       }
+     }
+ 
+     function Xm(mm) {
+       return mm < 15 ? "<15" : mm < 30 ? "15-30" : mm < 50 ? "30-50" : "50+"
+     }
+ 
+     function Om(mm) {
+       return Math.round(10 * mm) / 10
```

#### 13. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L394-L396` → after: `L148-L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L148-L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L148-L153) · [Before (L394-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L394-L396)

```diff
-     var Gm = Um(10654),
-       wm = Um(10622),
-       Ym = Um(10412);
+   },
+   43254: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(1629);
```

#### 14. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L399-L414` → after: `L156-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R156) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L156-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L156-L218) · [Before (L399-L414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L399-L414)

```diff
-       let {
-         kind: Hm,
-         game: Um,
-         product: Am,
-         assets: Dm,
-         onSaved: Bm,
-         close: Pm
-       } = mm;
-       const {
-         t: Fm
-       } = (0, xm.I)(), {
-         userContext: hm
-       } = (0, Im.e)(), bm = null === Am, [am, km] = (0, dm.useState)((() => null === Am ? (0, om.x)(Hm) : (0, om.d)(Am))), [Rm, sm] = (0, dm.useState)(new Set), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(!1), [qm, cm] = (0, dm.useState)(!1), [jm, Zm] = (0, dm.us … [truncated]
-       (0, dm.useEffect)((() => {
-         if (bm) return (0, Nm.e)((() => {
-           (0, Xm.h)()
+       if ("error" === mm.type) {
+         const {
+           error: xm,
+           filename: Qm
+         } = mm;
+         return xm instanceof Error && (Qm.startsWith(window.location.origin) || Qm.startsWith("wasm://"))
+       }
+       const xm = mm.reason;
+       if (xm instanceof Error) {
+         var Qm;
+         const mm = `${xm.name}: ${xm.message}`;
+         return !(0, am.m)(null !== (Qm = xm.stack) && void 0 !== Qm ? Qm : "") && !(0, am.g)(mm) && !(0, am.j)(mm)
+       }
+       return "string" === typeof xm && !(0, am.g)(xm)
+     }
+   },
+ ... (47 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L416-L499` → after: `L220-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L220-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L220-L246) · [Before (L416-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L416-L499)

```diff
-       }), [bm]);
-       const Tm = (0, om.i)(Hm, am, bm ? Um.products : null),
-         em = Object.keys(Tm).length > 0,
-         Sm = (0, om.u)(Am, am),
-         rm = mm => {
-           um(null), km((Hm => ({
-             ...Hm,
-             ...mm
-           })))
-         },
-         gm = mm => {
-           Bm(mm), Pm()
-         },
-         ym = mm => {
-           zm(!0), um(null), (0, Ym.D)(hm, {
-             schematicId: Um.schematicId,
- ... (68 more removed lines; see GitHub link above)
+       }
+       onKey(mm) {
+         return Sm(this.keyListeners, mm)
+       }
+       onUnboundKey(mm) {
+         return this.onKey(((xm, Qm, am, Xm, Om, nm) => {
+           Qm && Xm && !am && mm(xm, nm)
+         }))
+       }
+       onActions(mm) {
+         return Sm(this.actionsListeners, mm)
+       }
+       onPointerLock(mm) {
+         return Sm(this.pointerLockListeners, mm)
+       }
+       getActionBits() {
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L501-L511` → after: `L248-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L248-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L248-L264) · [Before (L501-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L501-L511)

```diff
-       }) : (0, tm.jsxs)(lm.k, {
-         close: Pm,
-         className: "CreatorProductEditor",
-         title: Km ? "creatorMonetise:iconTitle" : mH,
-         padStartsOn: "content",
-         confirm: Km ? void 0 : {
-           text: "creatorMonetise:sendForReview",
-           disabled: Sm || Cm,
-           loading: Cm,
-           onClick: () => {
-             em ? sm(new Set(Object.keys(Tm))) : ym((0, om.m)(am))
+         return !1
+       }
+       listen(mm, xm) {
+         this.doc = xm, this.typingTarget = xm.activeElement, this.typing = this.source.isTyping(xm.activeElement), this.pointerLocked = null !== xm.pointerLockElement;
+         const Qm = {
+           capture: !0,
+           passive: !0
+         };
+         mm.addEventListener("keydown", (mm => {
+           this.updateTyping(om(mm)), mm.isComposing || this.typing || this.keyDown(mm.code, mm.altKey || mm.ctrlKey || mm.metaKey)
+         }), Qm), mm.addEventListener("keyup", (mm => {
+           this.typing || ("MetaLeft" === mm.code || "MetaRight" === mm.code ? this.releaseAll() : this.keyUp((0, um.e)(mm.code)))
+         }), Qm);
+         const am = mm => {
+           if ("pointerdown" === mm.type ? this.pointersDown.set(mm.pointerId, this.source.now()) : "pointerup" === mm.type && this.pointersDown.delete(mm.pointerId), "mouse" === mm.pointerType && mm.isTrusted) {
+             const xm = ("pointerdown" === mm.type || 0 !== this.gameButtons) && this.source.isOnGame(om(mm));
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L513-L517` → after: `L266-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L266-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L266-L282) · [Before (L513-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L513-L517)

```diff
-         },
-         cancel: Km ? {
-           text: "general:back",
-           onClick: () => {
-             Qm(!1)
+         };
+         mm.addEventListener("pointerdown", am, Qm), mm.addEventListener("pointermove", am, Qm), mm.addEventListener("pointerup", am, Qm), mm.addEventListener("pointercancel", (mm => {
+           this.pointersDown.delete(mm.pointerId)
+         }), Qm), mm.addEventListener("focusin", (mm => {
+           this.updateTyping(om(mm))
+         }), Qm), mm.addEventListener("focusout", (mm => {
+           this.updateTyping(mm.relatedTarget)
+         }), Qm), mm.addEventListener("blur", (xm => {
+           xm.target === mm && this.releaseAll()
+         }), Qm), xm.addEventListener("visibilitychange", (() => {
+           xm.hidden && this.releaseAll()
+         })), xm.addEventListener("pointerlockchange", (() => {
+           const mm = null !== xm.pointerLockElement;
+           if (mm !== this.pointerLocked) {
+             this.pointerLocked = mm;
+             const xm = this.source.now();
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L519-L530` → after: `L284-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L284-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L284-L371) · [Before (L519-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L519-L530)

```diff
-         } : {
-           text: "general:cancel",
-           onClick: Pm
-         },
-         footer: fm,
-         children: [Km && (0, tm.jsx)(nm, {
-           picked: am.icon,
-           assets: Dm,
-           onPick: mm => {
-             rm({
-               icon: mm
-             }), cm(!0), Qm(!1)
+         }))
+       }
+       keyDown(mm, xm) {
+         const Qm = (0, um.e)(mm);
+         if (0 === this.held[Qm]) {
+           const mm = this.source.now();
+           this.press(Qm, xm, mm) && this.updateActionBits(mm)
+         }
+       }
+       keyUp(mm) {
+         const xm = this.source.now();
+         this.release(mm, xm) && this.updateActionBits(xm)
+       }
+       setMouseButtons(mm, xm, Qm) {
+         const am = mm ^ this.mouseButtons;
+         if (0 === am) return;
+ ... (72 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L532-L554` → after: `L373-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L373-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L373-L375) · [Before (L532-L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L532-L554)

```diff
-         }), !Km && (0, tm.jsx)(Om, {
-           kind: Hm,
-           product: Am,
-           statusAction: im,
-           form: am,
-           assets: Dm,
-           skuFollowsName: bm && !pm,
-           iconFollowsName: bm && !qm,
-           showCode: void 0 === Tm.sku,
-           problemOf: mm => {
-             if ((null === Jm || void 0 === Jm ? void 0 : Jm.field) === mm) return Fm(Jm.key, om.h);
-             const Hm = Rm.has(mm) ? Tm[mm] : void 0;
-             return void 0 === Hm ? null : Fm(Hm, om.h)
-           },
-           update: rm,
-           showProblem: mm => {
- ... (7 more removed lines; see GitHub link above)
+           return {
+             bound: Qm,
+             actionBits: am
```

#### 20. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L556-L557` → after: `L377-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L377-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L377-L389) · [Before (L556-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L556-L557)

```diff
-         })]
-       })
+         }(this.source.getBindings(), this.source.ignoredActions), this.keyTable
+       }
+       updateTyping(mm) {
+         this.typingTarget = mm, this.setTyping(this.source.isTyping(mm))
+       }
+       setTyping(mm) {
+         mm && !this.typing ? (this.typing = !0, this.releaseAll()) : !mm && this.typing && this.playStateChanged(), this.typing = mm
+       }
+       emit(mm, xm, Qm, am, Xm, Om) {
+         const nm = um.d[mm];
+         this.lastRecordMs = Math.max(this.lastRecordMs, Om);
+         for (const gm of this.keyListeners) gm(nm, xm, Qm, am, Xm, Om)
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L564-L590` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L393-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L393-L394) · [Before (L564-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L564-L590)

```diff
-       let {
-         ZC: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)(), dm = (0, mH.k)();
-       return (0, tm.jsxs)(Rm.d, {
-         level: 2,
-         surface: "card",
-         className: "CreatorProductEmpty",
-         children: [(0, tm.jsx)("ol", {
-           className: "CreatorProductEmptySteps",
-           children: UH.map(((mm, Hm) => (0, tm.jsxs)("li", {
-             children: [(0, tm.jsx)("span", {
-               className: "CreatorProductEmptyStepNumber",
-               children: Hm + 1
- ... (11 more removed lines; see GitHub link above)
+       var xm;
+       return null !== (xm = mm.composedPath()[0]) && void 0 !== xm ? xm : mm.target
```

#### 22. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L593` → after: `L397-L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L397-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L397-L406) · [Before (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L593)

```diff
-     function xH(mm) {
+     function Sm(mm, xm) {
+       return mm.push(xm), () => {
+         const Qm = mm.indexOf(xm); - 1 !== Qm && mm.splice(Qm, 1)
+       }
+     }
+     const Tm = "replayInput",
+       rm = new Set([...bm.D, ...bm.j].filter((mm => "replayViewerOpen" !== mm && "toggleFreeCam" !== mm)));
+     let dm = null;
+ 
+     function sm() {
```

#### 23. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L595-L669` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L408) · [Before (L595-L669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L595-L669)

```diff
-       let {
-         kind: Um,
-         game: Am,
-         countBySku: Bm,
-         assets: Pm,
-         canEdit: Fm,
-         isDeveloper: hm,
-         onProduct: bm,
-         onDeleted: am
-       } = mm;
-       const {
-         t: Rm
-       } = (0, xm.I)(), lm = (0, mH.k)(), [Im, Nm] = (0, dm.useState)(void 0), sm = (0, dm.useMemo)((() => (0, wm.y)(Am.products.filter((mm => mm.kind === Um)))), [Am.products, Um]), pm = sm.filter((mm => "approved" === mm.status || "pendingReview" === mm.status)).length >= km.l[U … [truncated]
-         Nm(mm)
-       }), []), Qm = (0, dm.useCallback)((() => {
-         Nm(null)
- ... (59 more removed lines; see GitHub link above)
+       return (null !== (mm = Xm.d.get("customButtons")) && void 0 !== mm ? mm : []).filter(Km.f).map((mm => mm.keycode))
```

#### 24. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L695-L707` → after: `L411-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L411-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L411-L418) · [Before (L695-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L695-L707)

```diff
-     function FH(mm) {
-       let {
-         label: Hm,
-         icon: Um,
-         value: dm,
-         lead: xm
-       } = mm;
-       return (0, tm.jsxs)(Rm.d, {
-         level: 2,
-         surface: "card",
-         as: "li",
-         className: pm()("StudioMonetiseSalesStat", {
-           StudioMonetiseSalesStatLead: xm
+     function Gm() {
+       return null === dm && "0" !== String(Vm.f.getItem(Tm)) && (dm = new km({
+         isInPlay: () => "inGame" === am.e.get("gameState") && !(0, gm.s)() && !(0, Om.b)() && !(0, Fm.e)(),
+         isTyping: cm.d,
+         getBindings: () => ({
+           ...bm.t,
+           customButtons: sm(),
+           pageKeys: (0, Ym.e)()
```

#### 25. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L709-L716` → after: `L420-L442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L420-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L420-L442) · [Before (L709-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L709-L716)

```diff
-         children: [(0, tm.jsxs)("span", {
-           className: "StudioMonetiseSalesStatLabel",
-           children: [Um, Hm]
-         }), (0, tm.jsx)("span", {
-           className: "StudioMonetiseSalesStatValue",
-           children: dm
-         })]
-       })
+         ignoredActions: rm,
+         onBindingsChanged: mm => {
+           nm.k.subscribe("customBindingsChanged", mm), Xm.d.subscribe("customButtons", mm), Xm.d.subscribeReset(mm), (0, Ym.f)(mm)
+         },
+         onPlayStateChanged: mm => {
+           (0, cm.i)(mm), (0, Om.h)(mm), (0, gm.E)(mm), nm.k.subscribe("appManagerUpdated|gameState", mm)
+         },
+         isOnGame: mm => mm instanceof Element && (0, ym.q)(mm) && !(0, em.g)(mm),
+         now: Dm.b
+       }), dm.listen(window, document)), dm
+     }
+   },
+   43266: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => nm,
+       e: () => gm,
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L720-L781` → after: `L446-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L446-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L446-L450) · [Before (L720-L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L720-L781)

```diff
-       let {
-         state: Hm,
-         hasApproved: Um,
-         earnings: dm
-       } = mm;
-       const {
-         t: Am
-       } = (0, xm.I)(), Bm = "loaded" === Hm.status && (Hm.data.superGems > 0 || Hm.data.bySku.length > 0);
-       return Um || Bm || "error" === Hm.status ? (0, tm.jsxs)("section", {
-         className: "StudioMonetiseSection StudioMonetiseSales",
-         children: [(0, tm.jsxs)("h2", {
-           className: "StudioMonetiseSectionTitle",
-           children: [(0, tm.jsx)(Dm.d, {
-             name: "coins"
-           }), Am("creatorMonetise:salesTitle")]
-         }), (0, tm.jsx)("ul", {
- ... (46 more removed lines; see GitHub link above)
+       var xm;
+       return am.set(mm, (null !== (xm = am.get(mm)) && void 0 !== xm ? xm : 0) + 1), Om(), () => {
+         const xm = am.get(mm) - 1;
+         0 === xm ? am.delete(mm) : am.set(mm, xm), Om()
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L785-L819` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L453-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L453-L454) · [Before (L785-L819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L785-L819)

```diff
-     function aH(mm) {
-       let {
-         status: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)(), [Am, Bm] = (0, dm.useState)(!1), Pm = (0, mH.k)(), bm = (0, am.w)(Hm, !Pm).canAccept, km = (0, tm.jsxs)(tm.Fragment, {
-         children: [(0, tm.jsx)(Dm.d, {
-           name: am.t.icon
-         }), Um(am.t.labelKey)]
-       });
-       return (0, tm.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, tm.jsx)("p", {
-           children: Um(null !== Hm.agreement ? "creatorMonetise:reacceptLine" : am.t.lineKey)
-         }), bm && (0, tm.jsx)(Lm.h, {
- ... (19 more removed lines; see GitHub link above)
+     function gm() {
+       return [...am.keys()]
```

#### 28. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L823-L899` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L458) · [Before (L823-L899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L823-L899)

```diff
-       let {
-         schematicId: Hm,
-         gameName: Um,
-         published: Pm,
-         earnings: Lm,
-         isOwner: Fm,
-         isDeveloper: hm,
-         load: bm
-       } = mm;
-       const {
-         t: am
-       } = (0, xm.I)(), {
-         state: km,
-         onProduct: Rm,
-         onDeleted: lm
-       } = bm, Im = (0, Ym.N)(Hm), Nm = (0, dm.useMemo)((() => "loaded" === Im.status ? new Map(Im.data.bySku.map((mm => {
- ... (61 more removed lines; see GitHub link above)
+       Xm.push(mm)
```

#### 29. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L903-L915` → after: `L485-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L485-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L485-L489) · [Before (L903-L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L903-L915)

```diff
-       let {
-         ownerDbId: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, xm.I)();
-       return (0, tm.jsxs)(Pm.LinkPreserveSearch, {
-         className: "StudioMonetiseLink StudioMonetiseArrowLink",
-         to: (0, rm.e)(Hm),
-         children: [Um("creatorMonetise:creatorDashboard"), (0, tm.jsx)(Dm.d, {
-           name: "arrow-right"
-         })]
-       })
+       Om = mm
+     }
+ 
+     function Km() {
+       return Om
```

#### 30. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L919-L922` → after: `L493-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L493-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L493-L497) · [Before (L919-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L919-L922)

```diff
-       return (0, tm.jsx)(kH, {
-         ...mm,
-         load: (0, Ym.F)(mm.schematicId)
-       })
+       nm = mm, Ym = null === mm ? Xm : arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xm
+     }
+ 
+     function em() {
+       return nm
```

#### 31. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L926-L962` → after: `L501-L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L501-L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L501-L510) · [Before (L926-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L926-L962)

```diff
-       let {
-         isDeveloper: Hm,
-         viewed: Um,
-         ...dm
-       } = mm;
-       const {
-         t: Am
-       } = (0, xm.I)(), Dm = (0, am.y)(null === Um || void 0 === Um ? void 0 : Um.owner, {
-         refresh: !0
-       });
-       if ("loading" === Dm.kind) return (0, tm.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, tm.jsx)(Bm.e, {})
-       });
-       if ("error" === Dm.kind) return (0, tm.jsx)("div", {
-         className: "StudioPageMessage",
- ... (21 more removed lines; see GitHub link above)
+       gm = mm
+     }
+ 
+     function bm() {
+       return gm
+     }
+ 
+     function Vm() {
+       var mm, xm;
+       return !0 === (null === (mm = nm) || void 0 === mm || null === (xm = mm.currentViewer) || void 0 === xm ? void 0 : xm.inPlayback)
```

#### 32. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L966-L988` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L540) · [Before (L966-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L966-L988)

```diff
-       let {
-         onOwnerKnown: Hm,
-         ...Um
-       } = mm;
-       const {
-         t: Am
-       } = (0, xm.I)(), Dm = (0, Ym.F)(Um.schematicId), Pm = "loaded" === Dm.state.status ? Dm.state.data.ownerDbId : null;
-       return (0, dm.useEffect)((() => {
-         null !== Pm && (null === Hm || void 0 === Hm || Hm(Pm))
-       }), [Pm, Hm]), "loading" === Dm.state.status ? (0, tm.jsx)("div", {
-         className: "StudioPageLoader",
-         children: (0, tm.jsx)(Bm.e, {})
-       }) : "error" === Dm.state.status ? (0, tm.jsx)("div", {
-         className: "StudioPageMessage",
-         children: Am("creatorMonetise:productsFailed")
-       }) : (0, tm.jsx)(IH, {
- ... (7 more removed lines; see GitHub link above)
+       return (mm / Xm).toFixed(1)
```

#### 33. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L992-L1012` → after: `L558-L562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L558-L562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L558-L562) · [Before (L992-L1012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L992-L1012)

```diff
-       let {
-         isOwner: Hm,
-         isDeveloper: Um,
-         onOwnerKnown: dm,
-         ...xm
-       } = mm;
-       const Am = (0, mH.k)();
-       return (0, tm.jsxs)("div", {
-         className: "StudioMonetise StudioGameMonetise",
-         children: [Am && (0, tm.jsx)(NH, {
-           ...xm,
-           onOwnerKnown: dm
-         }), !Am && Hm && (0, tm.jsx)(IH, {
-           ...xm,
-           isDeveloper: Um
-         }), !Am && !Hm && (0, tm.jsx)(lH, {
- ... (5 more removed lines; see GitHub link above)
+       return void 0 === mm ? -1 : Xm.indexOf(mm)
+     }
+ 
+     function Ym(mm, xm) {
+       return gm(xm) > gm(mm) ? xm : mm
```

#### 34. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1015` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L565) · [Before (L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L1015)

```diff
-   10385: (mm, Hm, Um) => {
+   10308: (mm, xm, Qm) => {
```

#### 35. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1019` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L570) · [Before (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L1019)

```diff
-       h: () => Lm
+       g: () => cm
```

#### 36. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1021-L1026` → after: `L572-L585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L572-L585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L572-L585) · [Before (L1021-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L1021-L1026)

```diff
-     var dm = Um(10380),
-       xm = Um(780),
-       Am = Um(1471),
-       Dm = Um(4911),
-       Bm = Um(1822),
-       Pm = Um(1361);
+     const am = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((mm => `Key${mm}`)), ...Array.from({
+         length: 10
+       }, ((mm, xm) => `Digit${xm}`)), ...Array.from({
+         length: 12
+       }, ((mm, xm) => `F${xm+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
+         length: 10
+       }, ((mm, xm) => `Numpad${xm}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
+       Xm = new Map(am.map(((mm, xm) => [mm, xm])));
+ 
+     function Om(mm) {
+       var xm;
+       return null !== (xm = Xm.get(mm)) && void 0 !== xm ? xm : 0
+     }
+     const nm = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
```

#### 37. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1029-L1033` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L588) · [Before (L1029-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L1029-L1033)

```diff
-       const Hm = (0, dm.d)(mm);
-       return 0 === Hm ? (0, xm.K)(Math.round(mm)) : mm.toLocaleString(void 0, {
-         minimumFractionDigits: Hm,
-         maximumFractionDigits: Hm
-       })
+       return /^Key[A-Z]$/.test(mm) ? "letter" : /^(Digit|Numpad)\d$/.test(mm) ? "digit" : nm.has(mm) ? "symbol" : null
```

#### 38. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1035-L1041` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L590) · [Before (L1035-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L1035-L1041)

```diff
-     const Fm = [{
-       id: "superGems",
-       icon: (0, Pm.jsx)(Dm.g, {})
-     }, {
-       id: "memberCores",
-       icon: (0, Pm.jsx)(Dm.c, {})
-     }];
+     const Ym = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"];
```

#### 39. `bundles/bloxd.io/chunks/js/175.js` (Changed code · before: `L1044-L1078` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-adef86f9a6c464bd5fed4ef050cfbf53ce99ac797392be16bf7ef131b776a8a9) · [After (L593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/175.js#L593) · [Before (L1044-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/175.js#L1044-L1078)

```diff
-       let {
-         earnings: Hm
-       } = mm;
-       const {
-         t: Um
-       } = (0, Am.I)();
-       return null === Hm ? (0, Pm.jsx)("td", {
-         children: "-"
-       }) : (0, Pm.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, Pm.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: Lm(Hm.total)
-         }), (0, Pm.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: Fm.map((mm => {
- ... (19 more removed lines; see GitHub link above)
+       return 1 << Ym.indexOf(mm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/176.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/176.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c)

#### 1. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L4)

```diff
-   55749: (mm, Hm, Um) => {
+   44286: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L6)

```diff
-       onCreatorPurchaseGameMessage: () => EH
+       default: () => Px
```

#### 3. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L8-L21` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L8-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L8-L25) · [Before (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L8-L21)

```diff
-     var dm = Um(2704),
-       xm = Um(43067),
-       Am = Um(1814),
-       Dm = Um(1972),
-       Bm = Um(5626),
-       Pm = Um(4052),
-       Lm = Um(6234);
-     Um(5400);
-     var Fm = Um(2803),
-       hm = Um(1471),
-       bm = Um(5352),
-       am = Um(4911),
-       km = Um(50),
-       Rm = Um(1319),
+     Qm(8625), Qm(10323), Qm(10329);
+     var am = Qm(54),
+       Xm = Qm(1469),
+       Om = Qm(8555),
+       nm = Qm(1835),
+       gm = Qm(1949),
+       Ym = Qm(2007),
+       cm = Qm(1934),
+       Km = Qm(2033),
+       ym = Qm(10361),
+       em = Qm(10365),
+       Fm = Qm(7984),
+       bm = Qm(10392),
+       Vm = Qm(1523),
+       Dm = Qm(1807),
+       um = Qm(1394),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L23-L58` → after: `L27-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L27-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L27-L52) · [Before (L23-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L23-L58)

```diff
-       Im = Um(1946);
-     class Nm {
-       constructor(mm, Hm) {
-         this.delayMs = mm, this.now = Hm, this.readyAt = null, this.pressStartedAt = null
-       }
-       open() {
-         this.readyAt = this.now() + this.delayMs
-       }
-       isReady() {
-         return null !== this.readyAt && this.now() >= this.readyAt
-       }
-       pressStarted() {
-         this.pressStartedAt = this.now()
-       }
-       takeClick() {
-         const mm = this.pressStartedAt;
- ... (20 more removed lines; see GitHub link above)
+       Am = Qm(10417),
+       Zm = Qm(5911),
+       km = Qm(2307),
+       om = Qm(7848),
+       Sm = Qm(10645),
+       Tm = Qm(10408),
+       rm = Qm(1375);
+     const dm = 40,
+       sm = (0, am.memo)((function(mm) {
+         let {
+           name: xm,
+           assets: Qm,
+           picked: am,
+           onPick: Xm
+         } = mm;
+         const Om = (0, Am.h)(xm) ? (0, Tm.h)(xm) : xm;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L60-L67` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L54-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L54-L59) · [Before (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L60-L67)

```diff
-           onKeyDownCapture: Hm => {
-             if ("Enter" === Hm.key || " " === Hm.key) return Hm.repeat || !mm.isReady() ? (Hm.preventDefault(), void Hm.stopPropagation()) : void mm.pressStarted()
-           }
-         }
-       }
-     }
-     var pm = Um(1361);
-     const Mm = 2100;
+           children: (0, rm.jsx)(Sm.e, {
+             name: xm,
+             assets: Qm
+           })
+         })
+       }));
```

#### 6. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L71-L75` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L63-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L63-L66) · [Before (L71-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L71-L75)

```diff
-         disabled: Hm = !1,
-         loading: Um = !1,
-         onBuy: dm,
-         analyticsClick: xm,
-         children: Am
+         names: xm,
+         assets: Qm,
+         picked: am,
+         onPick: Xm
```

#### 7. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L77-L99` → after: `L68-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L68-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L68-L76) · [Before (L77-L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L77-L99)

```diff
-       const [Bm] = (0, km.useState)((() => new Nm(Mm, (() => performance.now())))), {
-         ready: Pm,
-         wrapperProps: Lm
-       } = sm(Bm);
-       return (0, pm.jsxs)("div", {
-         className: lm()("CreatorPurchaseBuy", {
-           CreatorPurchaseBuyFilling: !Pm
-         }),
-         ...Lm,
-         children: [(0, pm.jsx)(Im.h, {
-           disabled: Hm,
-           loading: Um,
-           padDefaultFocus: !0,
-           onClick: () => {
-             Bm.takeClick() && null === document.pointerLockElement && (xm && (0, Dm.reportAnalyticsClick)(xm), dm())
-           },
- ... (7 more removed lines; see GitHub link above)
+       const Om = (0, om.e)();
+       return (0, rm.jsx)("div", {
+         className: "CreatorProductIconGrid",
+         children: (Om ? xm : xm.slice(0, dm)).map((mm => (0, rm.jsx)(sm, {
+           name: mm,
+           assets: Qm,
+           picked: mm === am,
+           onPick: Xm
+         }, mm)))
```

#### 8. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L115-L116` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L82-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L82-L84) · [Before (L115-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L115-L116)

```diff
-         title: Hm,
-         aside: Um
+         picked: xm,
+         assets: Qm,
+         onPick: Om
```

#### 9. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L118-L123` → after: `L86-L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L86-L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L86-L127) · [Before (L118-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L118-L123)

```diff
-       return (0, pm.jsxs)(Zm.b, {
-         className: "CreatorPurchaseHeader",
-         children: [(0, pm.jsx)("span", {
-           className: "CreatorPurchaseTitle",
-           children: Hm
-         }), Um]
+       const {
+         t: nm
+       } = (0, Xm.A)(), [gm, Ym] = (0, am.useState)((() => (0, Am.h)(xm) ? "symbols" : "items")), [cm, Km] = (0, am.useState)(""), ym = (0, Tm.j)(cm), em = "" !== ym, {
+         shown: Fm,
+         total: bm
+       } = (0, am.useMemo)((() => (0, Tm.c)(gm, ym)), [gm, ym]), Vm = (0, am.useMemo)((() => [{
+         value: "items",
+         label: nm("creatorMonetise:iconKind_items")
+       }, {
+         value: "symbols",
+         label: nm("creatorMonetise:iconKind_symbols")
+       }]), [nm]);
+       return (0, rm.jsxs)("div", {
+         className: "CreatorProductIconPicker",
+         children: [(0, rm.jsx)(km.b, {
+           className: "CreatorProductIconSearch",
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L129` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR139) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L139) · [Before (L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L129)

```diff
-         kind: Hm
+         code: xm
```

#### 11. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L133` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L143) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L133)

```diff
-       } = (0, hm.I)();
+       } = (0, Xm.A)(), [Om, gm] = (0, Em.m)(), Ym = (0, am.useRef)(null), cm = Qm(Om ? "general:copied" : "general:copy");
```

#### 12. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L135-L139` → after: `L145-L164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L145-L164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L145-L164) · [Before (L135-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L135-L139)

```diff
-         className: "CreatorPurchaseTestNotice",
-         children: [(0, pm.jsx)("div", {
-           children: Um("creatorPurchase:testFree")
-         }), "membership" === Hm && (0, pm.jsx)("div", {
-           children: Um("creatorPurchase:testMembershipEnds")
+         className: "CodeSnippet",
+         children: [(0, rm.jsx)("pre", {
+           ref: Ym,
+           className: "CodeSnippetText",
+           children: xm
+         }), (0, rm.jsx)("button", {
+           type: "button",
+           className: Jm()("CodeSnippetCopy", {
+             CodeSnippetCopied: Om
+           }),
+           title: cm,
+           "aria-label": cm,
+           onClick: () => {
+             (0, Im.i)(xm).then(gm, (mm => {
+               console.error("Failed to copy a code snippet", mm), document.getSelection().selectAllChildren(Ym.current)
+             }))
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L146-L147` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L194-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L194-L195) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L146-L147)

```diff
-         icon: Hm,
-         className: Um
+         kind: xm,
+         sku: Qm
```

#### 14. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L149-L155` → after: `L197-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR197) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L197-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L197-L216) · [Before (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L149-L155)

```diff
-       return (0, pm.jsxs)("div", {
-         className: Um,
-         children: [(0, jm.m)(Hm) && (0, pm.jsx)(Cm.d, {
-           name: Hm
-         }), !(0, jm.m)(Hm) && (0, pm.jsx)(nm.c, {
-           itemName: Hm,
-           amount: 0
+       const {
+         t: am
+       } = (0, Xm.A)();
+       return (0, rm.jsxs)(rm.Fragment, {
+         children: [(0, rm.jsx)(Bm, {
+           code: Mm(xm, Qm, {
+             prompt: am(`creatorMonetise:codePrompt_${xm}`),
+             grant: am(`creatorMonetise:codeGrant_${xm}`)
+           })
+         }), (0, rm.jsxs)("a", {
+           className: "StudioMonetiseLink StudioMonetiseArrowLink",
+           href: pm.j,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           onClick: mm => {
+             (0, wm.d)(mm, `${Nm.c}${pm.j}`)
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L162-L163` → after: `L225-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L225-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L225-L237) · [Before (L162-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L162-L163)

```diff
-         prompt: Hm,
-         price: Um
+         kind: xm,
+         product: Qm,
+         statusAction: Om,
+         form: gm,
+         assets: Ym,
+         skuFollowsName: Km,
+         iconFollowsName: ym,
+         showCode: em,
+         problemOf: Fm,
+         update: Vm,
+         showProblem: Dm,
+         onSkuTyped: um,
+         onPickIcon: Pm
```

#### 16. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L166-L171` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L243-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L243-L246) · [Before (L166-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L166-L171)

```diff
-         className: lm()("PremiumCurrencyPurchaseCard", {
-           CreatorPurchaseCardPriced: Boolean(Um)
-         }),
-         children: [(0, pm.jsx)(um, {
-           icon: Hm.icon,
-           className: "PremiumCurrencyPurchaseIcon CreatorPurchaseIcon"
+         className: "CreatorProductEditorForm",
+         children: [null !== Qm && (0, rm.jsx)(Wm.i, {
+           product: Qm,
+           action: Om
```

#### 17. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L173-L178` → after: `L248-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L248-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L248-L347) · [Before (L173-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L173-L178)

```diff
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, pm.jsx)("b", {
-             children: Hm.name
-           }), "" !== Hm.description && (0, pm.jsx)("span", {
-             className: "CreatorPurchaseDescription",
-             children: Hm.description
+           className: "CreatorProductEditorTop",
+           "data-pad-initial-area": !0,
+           children: [(0, rm.jsxs)(cm._, {
+             className: "CreatorProductEditorIcon",
+             ariaLabel: tm("creatorMonetise:iconChange"),
+             onClick: Pm,
+             children: [(0, rm.jsx)(Sm.e, {
+               name: gm.icon,
+               assets: Ym
+             }), (0, rm.jsx)("span", {
+               className: "CreatorProductEditorIconLabel",
+               children: (0, rm.jsx)(nm.d, {
+                 name: "pen"
+               })
+             })]
+           }), (0, rm.jsx)(Um.g, {
+ ... (84 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L180` → after: `L349-L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L349-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L349-L355) · [Before (L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L180)

```diff
-         }), Um]
+         }), em && (0, rm.jsx)(Um.g, {
+           label: tm("creatorMonetise:codeLabel"),
+           children: (0, rm.jsx)(im, {
+             kind: xm,
+             sku: gm.sku
+           })
+         })]
```

#### 19. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L186-L187` → after: `L361-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L361-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L361-L366) · [Before (L186-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L186-L187)

```diff
-         hint: Hm,
-         label: Um
+         kind: xm,
+         price: Qm,
+         locked: am,
+         problem: Om,
+         onChange: nm,
+         onBlur: gm
```

#### 20. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L189-L197` → after: `L368-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L368-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L368-L391) · [Before (L189-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L189-L197)

```diff
-       return (0, pm.jsxs)(pm.Fragment, {
-         children: [(0, pm.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: Hm
-         }), (0, pm.jsx)(Im.h, {
-           loading: !0,
-           className: "CreatorPurchaseWait",
-           children: Um
-         })]
+       const {
+         t: Ym
+       } = (0, Xm.A)();
+       return (0, rm.jsx)(Um.g, {
+         label: Ym(`creatorMonetise:priceLabel_${xm}`),
+         caption: Ym(am ? "creatorMonetise:membershipPriceLocked" : `creatorMonetise:priceHint_${xm}`, hm.d),
+         problem: Om,
+         children: (0, rm.jsxs)("div", {
+           className: "CreatorProductEditorPrice",
+           children: [(0, rm.jsx)(jm.b, {
+             kind: xm
+           }), am && (0, rm.jsx)("div", {
+             className: "CreatorProductEditorPriceLocked",
+             children: Qm
+           }), !am && (0, rm.jsx)(km.b, {
+             className: "CreatorProductEditorInput",
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L203-L204` → after: `L400-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L400-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L400-L405) · [Before (L203-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L203-L204)

```diff
-         messageKey: Hm,
-         onRetry: Um
+         kind: xm,
+         game: Qm,
+         product: Om,
+         assets: nm,
+         onSaved: gm,
+         close: Ym
```

#### 22. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L206-L219` → after: `L407-L556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L407-L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L407-L556) · [Before (L206-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L206-L219)

```diff
-       return (0, pm.jsx)(Xm.d, {
-         messageKey: Hm,
-         retry: Um,
-         unwrapped: !0,
-         noticeClassName: "CreatorPurchaseNotice",
-         buttonClassName: "CreatorPurchaseRetry",
-         padDefaultFocus: !0
-       })
-     }
- 
-     function rm() {
-       return (0, pm.jsx)("div", {
-         className: "CreatorPurchaseBundlesLoading",
-         children: (0, pm.jsx)(om.e, {})
+       const {
+         t: Km
+       } = (0, Xm.A)(), {
+         userContext: ym
+       } = (0, um.d)(), em = null === Om, [Fm, bm] = (0, am.useState)((() => null === Om ? (0, hm.v)(xm) : (0, hm.c)(Om))), [Vm, tm] = (0, am.useState)(new Set), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(!1), [om, Sm] = (0, am.useState)(!1), [dm, sm] = (0, am.us … [truncated]
+       (0, am.useEffect)((() => {
+         if (em) return (0, Pm.d)((() => {
+           (0, Tm.e)()
+         }))
+       }), [em]);
+       const Im = (0, hm.g)(xm, Fm, em ? Qm.products : null),
+         Em = Object.keys(Im).length > 0,
+         Bm = (0, hm.q)(Om, Fm),
+         pm = mm => {
+           wm(null), bm((xm => ({
+             ...xm,
+ ... (134 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L225-L229` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L565) · [Before (L225-L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L225-L229)

```diff
-         ending: {
-           messageKey: Hm,
-           tone: Um
-         },
-         item: dm
+         hG: xm
```

#### 24. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L233-L240` → after: `L569-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L569-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L569-L589) · [Before (L233-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L233-L240)

```diff
-       } = (0, hm.I)();
-       return (0, pm.jsx)("div", {
-         className: lm()("CreatorPurchaseNotice", {
-           CreatorPurchaseFailed: "failed" === Um
-         }),
-         children: xm(Hm, {
-           item: dm
-         })
+       } = (0, Xm.A)(), am = (0, mx.p)();
+       return (0, rm.jsxs)(Vm.e, {
+         level: 2,
+         surface: "card",
+         className: "CreatorProductEmpty",
+         children: [(0, rm.jsx)("ol", {
+           className: "CreatorProductEmptySteps",
+           children: Qx.map(((mm, xm) => (0, rm.jsxs)("li", {
+             children: [(0, rm.jsx)("span", {
+               className: "CreatorProductEmptyStepNumber",
+               children: xm + 1
+             }), Qm(`creatorMonetise:${mm}`)]
+           }, mm)))
+         }), (0, rm.jsxs)(cm.l, {
+           className: "CreatorProductEmptyAdd",
+           disabled: am,
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L247-L251` → after: `L596-L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L596-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L596-L603) · [Before (L247-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L247-L251)

```diff
-         shortBy: Um,
-         source: dm,
-         onPaid: xm,
-         onLogIn: Am,
-         onOpenStore: Dm
+         kind: Qm,
+         game: Om,
+         countBySku: gm,
+         assets: Ym,
+         canEdit: Km,
+         isDeveloper: ym,
+         onProduct: em,
+         onDeleted: Fm
```

#### 26. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L255-L276` → after: `L607-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L607-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L607-L648) · [Before (L255-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L255-L276)

```diff
-       } = (0, hm.I)(), {
-         bundles: Pm,
-         loadFailed: Lm,
-         retry: Fm,
-         purchaseUnderWay: bm,
-         notice: Rm,
-         buyBundle: Im
-       } = (0, Qm.e)(Um, Am, {
-         tagsShown: !1
-       }), [Nm, sm] = (0, km.useState)(null);
-       if (Lm) return (0, pm.jsx)(Sm, {
-         messageKey: "homePage:premiumCurrencyBundlesUnavailable",
-         onRetry: Fm
-       });
-       if (!Pm) return (0, pm.jsx)(rm, {});
-       const {
- ... (6 more removed lines; see GitHub link above)
+       } = (0, Xm.A)(), Dm = (0, mx.p)(), [um, Pm] = (0, am.useState)(void 0), tm = (0, am.useMemo)((() => (0, Cm.D)(Om.products.filter((mm => mm.kind === Qm)))), [Om.products, Qm]), Jm = tm.filter((mm => "approved" === mm.status || "pendingReview" === mm.status)).length >= bm.q[Q … [truncated]
+         Pm(mm)
+       }), []), km = (0, am.useCallback)((() => {
+         Pm(null)
+       }), []), om = (0, am.useCallback)((() => {
+         Pm(void 0)
+       }), []), Sm = void 0 === um || null === um ? null : null !== (xm = tm.find((mm => mm.sku === um))) && void 0 !== xm ? xm : null;
+       return (0, rm.jsxs)("section", {
+         className: "StudioMonetiseSection",
+         children: [(0, rm.jsxs)("div", {
+           className: "CreatorProductListHead",
+           children: [(0, rm.jsxs)("div", {
+             className: "CreatorProductListTitle",
+             children: [(0, rm.jsxs)("h2", {
+               className: "StudioMonetiseSectionTitle",
+               children: [(0, rm.jsx)(jm.b, {
+ ... (26 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L278-L301` → after: `L650-L658`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L650-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L650-L658) · [Before (L278-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L278-L301)

```diff
-             const Hm = mm === Zm;
-             return (0, pm.jsxs)("button", {
-               type: "button",
-               className: lm()("CreatorPurchaseBundle", {
-                 Selected: Hm
-               }),
-               "aria-pressed": Hm,
-               disabled: bm,
-               onClick: () => {
-                 sm(mm.sku)
-               },
-               children: [(0, pm.jsxs)("span", {
-                 className: "CreatorPurchaseBundleGems",
-                 children: [(0, pm.jsx)(am.d, {
-                   amount: mm.amount,
-                   className: "CreatorPurchaseBundleAmount"
- ... (8 more removed lines; see GitHub link above)
+             var xm;
+             return (0, rm.jsx)(xx.b, {
+               product: mm,
+               count: null === gm ? null : null !== (xm = gm.get(mm.sku)) && void 0 !== xm ? xm : 0,
+               assets: Ym,
+               isDeveloper: ym,
+               onEdit: Km ? Zm : void 0,
+               onProduct: em,
+               onDeleted: Fm
```

#### 28. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L304-L328` → after: `L661-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L661-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L661-L667) · [Before (L304-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L304-L328)

```diff
-         }), jm && Cm > 0 && (0, pm.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: Bm("creatorPurchase:leftOver", {
-             amount: Cm.toLocaleString()
-           })
-         }), !jm && (0, pm.jsx)(tm.b, {
-           className: "CreatorPurchaseMoreGems",
-           onClick: Dm,
-           children: Bm("creatorPurchase:getMoreGems")
-         }), (0, pm.jsx)(Xm.b, {
-           notice: Rm,
-           className: "CreatorPurchaseNotice"
-         }), (0, pm.jsx)(Km, {
-           loading: bm,
-           analyticsClick: {
-             id: "creator_purchase.bundle_suggestion",
- ... (9 more removed lines; see GitHub link above)
+         }), void 0 !== um && (null === um || null !== Sm) && (0, rm.jsx)(Hm, {
+           kind: Qm,
+           game: Om,
+           product: Sm,
+           assets: Ym,
+           onSaved: em,
+           close: om
```

#### 29. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L332-L333` → after: `L671-L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L671-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L671-L693) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L332-L333)

```diff
-     var Em = Um(3135),
-       Vm = Um(40141);
+     var Ox = Qm(454),
+       nx = Qm(4998),
+       gx = Qm(10351);
+     const Yx = [{
+         id: "superGems",
+         icon: (0, rm.jsx)(nx.l, {}),
+         lead: !0
+       }, {
+         id: "members",
+         icon: (0, rm.jsx)(nm.d, {
+           name: "user-group"
+         })
+       }, {
+         id: "coresDelegated",
+         icon: (0, rm.jsx)(nx.g, {})
+       }],
+ ... (7 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L337-L345` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L697-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L697-L700) · [Before (L337-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L337-L345)

```diff
-         prompt: Hm,
-         buy: Um,
-         store: dm,
-         data: xm,
-         spendable: Am,
-         shortOutcome: Dm,
-         endings: Bm,
-         gaveUp: Pm,
-         onShort: Lm
+         label: xm,
+         icon: Qm,
+         value: am,
+         lead: Xm
```

#### 31. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L347-L349` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L702-L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L702-L707) · [Before (L347-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L347-L349)

```diff
-       const Fm = (0, Em.b)(),
-         [hm, bm] = (0, km.useState)({
-           kind: "choose"
+       return (0, rm.jsxs)(Vm.e, {
+         level: 2,
+         surface: "card",
+         as: "li",
+         className: Jm()("StudioMonetiseSalesStat", {
+           StudioMonetiseSalesStatLead: Xm
```

#### 32. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L351-L434` → after: `L709-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L709-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L709-L716) · [Before (L351-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L351-L434)

```diff
-         am = (0, km.useCallback)((() => {
-           (async () => {
-             let mm;
-             bm({
-               kind: "buying"
-             });
-             try {
-               mm = await Um(Hm.price)
-             } catch (xm) {
-               console.error("Creator purchase: sending failed", Hm.sku, xm), mm = "failed"
-             }
-             if ("purchased" !== mm) {
-               if (Fm.current) mm === Dm ? (await Lm(), Fm.current && bm({
-                 kind: "choose"
-               })) : bm({
-                 kind: "ended",
- ... (68 more removed lines; see GitHub link above)
+         children: [(0, rm.jsxs)("span", {
+           className: "StudioMonetiseSalesStatLabel",
+           children: [Qm, xm]
+         }), (0, rm.jsx)("span", {
+           className: "StudioMonetiseSalesStatValue",
+           children: am
+         })]
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L440-L443` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L721-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L721-L723) · [Before (L440-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L440-L443)

```diff
-         prompt: dm,
-         buy: xm,
-         onLogIn: Am,
-         onOpenStore: Dm
+         state: xm,
+         hasApproved: Qm,
+         earnings: am
```

#### 34. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L447-L494` → after: `L727-L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L727-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L727-L772) · [Before (L447-L494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L447-L494)

```diff
-       } = (0, hm.I)(), Pm = (0, Fm.usePurchasesAllowed)(), Lm = (0, bm.usePremiumCurrencyWalletState)(), km = null !== (Hm = null === (Um = Lm.data) || void 0 === Um ? void 0 : Um.balance) && void 0 !== Hm ? Hm : null, Rm = Om(bm.premiumCurrencyWalletStore, {
-         skip: dm.isTest
-       }), {
-         step: lm,
-         purchase: Im,
-         onPaid: Nm
-       } = Wm({
-         prompt: dm,
-         buy: xm,
-         store: bm.premiumCurrencyWalletStore,
-         data: Lm.data,
-         spendable: mm => mm.balance,
-         shortOutcome: "notEnough",
-         endings: fm,
-         gaveUp: Gm,
-         onShort: wm
- ... (32 more removed lines; see GitHub link above)
+       } = (0, Xm.A)(), gm = "loaded" === xm.status && (xm.data.superGems > 0 || xm.data.bySku.length > 0);
+       return Qm || gm || "error" === xm.status ? (0, rm.jsxs)("section", {
+         className: "StudioMonetiseSection StudioMonetiseSales",
+         children: [(0, rm.jsxs)("h2", {
+           className: "StudioMonetiseSectionTitle",
+           children: [(0, rm.jsx)(nm.d, {
+             name: "coins"
+           }), Om("creatorMonetise:salesTitle")]
+         }), (0, rm.jsx)("ul", {
+           className: "StudioMonetiseSalesStats",
+           children: Yx.map((mm => {
+             let {
+               id: Qm,
+               icon: am,
+               lead: Xm
+             } = mm;
+ ... (30 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L503-L517` → after: `L775-L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L775-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L775-L778) · [Before (L503-L517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L503-L517)

```diff
-         }), cm && (0, pm.jsx)(Km, {
-           disabled: Mm,
-           loading: Mm,
-           analyticsClick: {
-             id: "creator_purchase.confirm",
-             value: dm.sku
-           },
-           onBuy: Im,
-           children: (0, pm.jsxs)("span", {
-             className: "PremiumCurrencyPurchaseBuy",
-             children: [Bm("general:buy"), (0, pm.jsx)("span", {
-               children: "\xb7"
-             }), (0, pm.jsx)(am.d, {
-               amount: dm.price
-             })]
+         }), null === am && (0, rm.jsx)("p", {
+           className: "StudioMonetiseSalesNote",
+           children: Om("creatorMonetise:earningsPerPlayerNone", {
+             days: Ox.qb
```

#### 36. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L528-L529` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L781) · [Before (L528-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L528-L529)

```diff
-       });
-       var tm
+       }) : null
```

#### 37. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L531-L547` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L783) · [Before (L531-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L531-L547)

```diff
-     var im = Um(2829),
-       mH = Um(10725),
-       HH = Um(3393),
-       UH = Um(6299),
-       dH = Um(10775),
-       xH = Um(2838),
-       AH = Um(3338),
-       DH = Um(10792),
-       BH = Um(151),
-       PH = Um(5790),
-       LH = Um(5815),
-       FH = Um(10733),
-       hH = Um(10738),
-       bH = Um(10740),
-       aH = Um(4875),
-       kH = Um(6017),
- ... (1 more removed lines; see GitHub link above)
+     const yx = [];
```

#### 38. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L551-L559` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR787) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L787) · [Before (L551-L559)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L551-L559)

```diff
-         item: Hm,
-         coresNeeded: Um,
-         sku: dm,
-         upgrading: xm,
-         heldPlan: Am,
-         noPlan: Dm,
-         tooFewSold: Bm,
-         onPaid: Pm,
-         onLogIn: Lm
+         status: xm
```

#### 39. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L563-L577` → after: `L791-L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L791-L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L791-L794) · [Before (L563-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L563-L577)

```diff
-       } = (0, hm.I)(), {
-         plans: bm,
-         loadFailed: am,
-         retry: km,
-         purchaseUnderWay: Rm,
-         subscribeHeld: lm,
-         notice: Im,
-         subscribePlan: Nm,
-         changePlan: sm
-       } = (0, hH.c)(Lm, {
-         inPopup: !0
-       }), Mm = (0, bH.g)(FH.p, null !== Am), Qm = null !== Mm.subscription && Mm.subscription.info.currentPeriodEnd <= Date.now();
-       if (am) return (0, pm.jsx)(Sm, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: km
+       } = (0, Xm.A)(), [Om, gm] = (0, am.useState)(!1), Ym = (0, mx.p)(), em = (0, Fm.q)(xm, !Ym).canAccept, bm = (0, rm.jsxs)(rm.Fragment, {
+         children: [(0, rm.jsx)(nm.d, {
+           name: Fm.o.icon
+         }), Qm(Fm.o.labelKey)]
```

#### 40. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L579-L604` → after: `L796-L802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L796-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L796-L802) · [Before (L579-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L579-L604)

```diff
-       if (null === bm || Mm.loading) return (0, pm.jsx)(rm, {});
-       if (null !== Am && Qm) return Am;
-       const qm = null === xm ? (0, FH.r)(bm, Um) : (0, FH.r)((0, FH.h)(bm, xm.from.levels), xm.cores);
-       if (null === qm) return 0 === bm.length ? Dm : Bm;
-       const cm = (0, PH.e)(Fm, qm.pkg, "long"),
-         tm = 1 === Um;
-       let jm = "creatorPurchase:planNeedsBigger";
-       return qm.cores === Um && (jm = tm ? "creatorPurchase:planNeeds_one" : "creatorPurchase:planNeeds_other"), (0, pm.jsxs)(pm.Fragment, {
-         children: [null === xm && (0, pm.jsx)("div", {
-           className: "CreatorPurchaseHint",
-           children: Fm(jm, {
-             item: Hm,
-             count: Um,
-             cores: qm.cores,
-             price: cm,
-             lock: (0, BH.T)(im.i)
- ... (10 more removed lines; see GitHub link above)
+       return (0, rm.jsxs)("div", {
+         className: "StudioGameMonetiseEnable",
+         children: [(0, rm.jsx)("p", {
+           children: Qm(null !== xm.agreement ? "creatorMonetise:reacceptLine" : Fm.o.lineKey)
+         }), em && (0, rm.jsx)(cm.l, {
+           onClick: () => {
+             gm(!0)
```

#### 41. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L606-L613` → after: `L804-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L804-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L804-L813) · [Before (L606-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L606-L613)

```diff
-           onBuy: () => {
-             !async function() {
-               const mm = function(mm) {
-                   return `creatorMembership:${mm}`
-                 }(dm),
-                 Hm = await (null === xm ? Nm(qm, mm) : sm(xm.from, qm, mm));
-               "completed" === (null === Hm || void 0 === Hm ? void 0 : Hm.kind) && Pm()
-             }()
+           children: bm
+         }), !em && !Ym && (0, rm.jsx)(cm.l, {
+           to: Km.z.monetise,
+           children: bm
+         }), Ym && (0, rm.jsx)(cm.l, {
+           disabled: !0,
+           children: bm
+         }), Om && (0, rm.jsx)(ym.b, {
+           close: () => {
+             gm(!1)
```

#### 42. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L615-L617` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR815) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L815-L817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L815-L817) · [Before (L615-L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L615-L617)

```diff
-           children: Fm(null === xm ? "creatorPurchase:subscribe" : "creatorPurchase:upgrade")
-         }), (0, RH.d)() && (0, pm.jsx)(RH.c, {
-           pkg: qm.pkg
+           mode: {
+             kind: "accept"
+           }
```

#### 43. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L625-L628` → after: `L824-L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L824-L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L824-L830) · [Before (L625-L628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L625-L628)

```diff
-         cores: dm,
-         appStorePlanChange: xm,
-         tooFewSold: Am,
-         ...Dm
+         schematicId: xm,
+         gameName: Qm,
+         published: Ym,
+         earnings: cm,
+         isOwner: Km,
+         isDeveloper: ym,
+         load: em
```

#### 44. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L630-L636` → after: `L832-L852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR832) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L832-L852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L832-L852) · [Before (L630-L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L630-L636)

```diff
-       const Bm = (0, bH.g)(FH.p, !0),
-         Pm = (0, hH.h)(Bm),
-         Lm = null !== (Hm = null === (Um = Bm.subscription) || void 0 === Um ? void 0 : Um.storePage) && void 0 !== Hm ? Hm : null;
-       if (Bm.loading) return (0, pm.jsx)(rm, {});
-       if (Bm.loadFailed && !Bm.loaded) return (0, pm.jsx)(Sm, {
-         messageKey: "creatorPurchase:planLoadFailed",
-         onRetry: Bm.reload
+       const {
+         t: Fm
+       } = (0, Xm.A)(), {
+         state: bm,
+         onProduct: Vm,
+         onDeleted: Dm
+       } = em, um = (0, Rm.L)(xm), Pm = (0, am.useMemo)((() => "loaded" === um.status ? new Map(um.data.bySku.map((mm => {
+         let {
+           sku: xm,
+           count: Qm
+         } = mm;
+         return [xm, Qm]
+       }))) : null), [um]), tm = (0, Om.d)(), Jm = "loaded" === bm.status ? bm.data.products : yx, Am = (0, am.useMemo)((() => ({
+         schematicId: xm,
+         name: Qm,
+         published: Ym,
+ ... (5 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L638-L654` → after: `L854-L898`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L854-L898)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L854-L898) · [Before (L638-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L638-L654)

```diff
-       if (null === Pm) {
-         const mm = xm && (0, RH.d)() && "appStore" === (null === Lm || void 0 === Lm ? void 0 : Lm.store) ? Lm.url : null;
-         return null === mm ? Dm.noPlan : (0, pm.jsx)(NH, {
-           url: mm,
-           cores: dm,
-           sku: Dm.sku,
-           tooFewSold: Am
-         })
-       }
-       return (0, pm.jsx)(lH, {
-         ...Dm,
-         upgrading: {
-           from: Pm,
-           cores: dm
-         },
-         heldPlan: null,
- ... (1 more removed lines; see GitHub link above)
+       if ("error" === bm.status) return (0, rm.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Fm("creatorMonetise:productsFailed")
+       });
+       const Zm = Jm.some((mm => "approved" === mm.status)),
+         km = ym && !Km && Jm.some((mm => (0, Cm.n)(mm)));
+       return (0, rm.jsxs)(rm.Fragment, {
+         children: [km && (0, rm.jsx)("div", {
+           className: "StudioMonetiseDevNote SmallTextLight",
+           children: Fm("creatorMonetise:devOnly")
+         }), Zm && !Ym && (0, rm.jsxs)("div", {
+           className: "StudioMonetiseNotice",
+           children: [(0, rm.jsx)(nm.d, {
+             name: "lock"
+           }), Fm("creatorMonetise:gameUnpublished")]
+         }), (0, rm.jsx)(Kx, {
+ ... (29 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L660-L663` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR904) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L904) · [Before (L660-L663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L660-L663)

```diff
-         url: Hm,
-         cores: Um,
-         sku: dm,
-         tooFewSold: xm
+         ownerDbId: xm
```

#### 47. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L667-L688` → after: `L908-L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L908-L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L908-L914) · [Before (L667-L688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L667-L688)

```diff
-       } = (0, hm.I)(), {
-         plans: Dm,
-         loadFailed: Pm,
-         retry: Lm
-       } = (0, hH.c)(Bm.e, {
-         inPopup: !0
-       });
-       return Pm ? (0, pm.jsx)(Sm, {
-         messageKey: "memberCores:plansLoadFailed",
-         onRetry: Lm
-       }) : null === Dm ? (0, pm.jsx)(rm, {}) : null === (0, FH.r)(Dm, Um) ? xm : (0, pm.jsx)(Im.X, {
-         className: "CreatorPurchaseMemberCores",
-         analyticsClick: {
-           id: "creator_purchase.store_plan_page",
-           value: dm
-         },
- ... (6 more removed lines; see GitHub link above)
+       } = (0, Xm.A)();
+       return (0, rm.jsxs)(Ym.LinkPreserveSearch, {
+         className: "StudioMonetiseLink StudioMonetiseArrowLink",
+         to: (0, pm.c)(xm),
+         children: [Qm("creatorMonetise:creatorDashboard"), (0, rm.jsx)(nm.d, {
+           name: "arrow-right"
+         })]
```

#### 48. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L712-L725` → after: `L919-L921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L919-L921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L919-L921) · [Before (L712-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L712-L725)

```diff
-       let {
-         shortfall: Hm,
-         plural: Um
-       } = mm;
-       const {
-         t: dm,
-         selectedLanguage: xm
-       } = (0, hm.I)(), Am = pH.freeFrom[Um];
-       return (0, pm.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: dm(Am, {
-           memberships: (0, DH.d)(xm.code, Am, Hm.toEnd),
-           date: (0, dH.e)(xm.code, Am, Hm.until)
-         })
+       return (0, rm.jsx)(Fx, {
+         ...mm,
+         load: (0, Rm.H)(mm.schematicId)
```

#### 49. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L731-L737` → after: `L927-L929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L927-L929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L927-L929) · [Before (L731-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L731-L737)

```diff
-         shortfall: Hm,
-         price: Um,
-         item: dm,
-         sku: xm,
-         onOpenMemberCores: Am,
-         onPaid: Dm,
-         onLogIn: Bm
+         isDeveloper: xm,
+         viewed: Qm,
+         ...am
```

#### 50. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L741-L779` → after: `L933-L934`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L933-L934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L933-L934) · [Before (L741-L779)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L741-L779)

```diff
-       } = (0, hm.I)(), Lm = (0, Fm.useMemberCorePlansSold)(), bm = 1 === Hm.shortBy ? "one" : "other", am = pH["ownTooFew" === Hm.kind ? "more" : "free"][bm], km = (0, pm.jsx)("div", {
-         className: "CreatorPurchaseShort SmallTextBold",
-         children: Pm(am, {
-           count: Hm.shortBy
-         })
-       }), Rm = (0, pm.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Pm("creatorPurchase:coresNotSoldHere")
-       }), lm = Lm && (0, sH.f)(Hm), Nm = mm => (0, pm.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Pm("creatorPurchase:noPlanGivesCores", {
-           cores: String(mm)
-         })
-       }), sm = (0, pm.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: Pm("creatorPurchase:coresRanOutHint")
- ... (23 more removed lines; see GitHub link above)
+       } = (0, Xm.A)(), nm = (0, Fm.s)(null === Qm || void 0 === Qm ? void 0 : Qm.owner, {
+         refresh: !0
```

#### 51. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L781-L809` → after: `L936-L960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L936-L960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L936-L960) · [Before (L781-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L781-L809)

```diff
-       return (0, sH.k)(Hm, Lm) ? (0, pm.jsx)(lH, {
-         item: dm,
-         coresNeeded: Um,
-         sku: xm,
-         upgrading: null,
-         heldPlan: (0, pm.jsxs)(pm.Fragment, {
-           children: [km, sm, Km]
-         }),
-         noPlan: (0, pm.jsxs)(pm.Fragment, {
-           children: [km, Rm]
-         }),
-         tooFewSold: (0, pm.jsxs)(pm.Fragment, {
-           children: [km, Nm(Um)]
-         }),
-         onPaid: Dm,
-         onLogIn: Bm
- ... (13 more removed lines; see GitHub link above)
+       if ("loading" === nm.kind) return (0, rm.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, rm.jsx)(gm.c, {})
+       });
+       if ("error" === nm.kind) return (0, rm.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Om("creatorMonetise:failedToLoad")
+       });
+       const {
+         tab: Ym
+       } = nm.status;
+       return (0, rm.jsxs)(rm.Fragment, {
+         children: ["monetiseManage" === Ym && void 0 === Qm && (0, rm.jsx)(Vx, {
+           ...am,
+           isOwner: !0,
+           isDeveloper: xm
+ ... (9 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L846-L880` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L967) · [Before (L846-L880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L846-L880)

```diff
-         price: Hm,
-         item: Um
-       } = mm;
-       const {
-         t: dm,
-         selectedLanguage: xm
-       } = (0, hm.I)(), Am = (0, UH.d)(6e4), Dm = 1 === Hm ? "creatorPurchase:coresStay_one" : "creatorPurchase:coresStay_other";
-       return (0, pm.jsx)("div", {
-         className: "CreatorPurchaseHint",
-         children: dm(Dm, {
-           count: Hm,
-           item: Um,
-           date: (0, dH.e)(xm.code, Dm, Am + im.i)
-         })
-       })
-     }
- ... (19 more removed lines; see GitHub link above)
+         onOwnerKnown: xm,
```

#### 53. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L922-L1005` → after: `L972-L987`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR972) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L972-L987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L972-L987) · [Before (L922-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L922-L1005)

```diff
-       } = (0, hm.I)(), Pm = (0, HH.f)(mH.d, !1), {
-         reading: Lm,
-         read: Fm
-       } = Om(mH.d, {
-         skip: dm.isTest,
-         watch: vH
-       }), bm = (0, km.useCallback)((() => {
-         Fm()
-       }), [Fm]), {
-         step: Rm,
-         purchase: lm,
-         onPaid: Im
-       } = Wm({
-         prompt: dm,
-         buy: xm,
-         store: mH.d,
- ... (68 more removed lines; see GitHub link above)
+       } = (0, Xm.A)(), nm = (0, Rm.H)(Qm.schematicId), Ym = "loaded" === nm.state.status ? nm.state.data.ownerDbId : null;
+       return (0, am.useEffect)((() => {
+         null !== Ym && (null === xm || void 0 === xm || xm(Ym))
+       }), [Ym, xm]), "loading" === nm.state.status ? (0, rm.jsx)("div", {
+         className: "StudioPageLoader",
+         children: (0, rm.jsx)(gm.c, {})
+       }) : "error" === nm.state.status ? (0, rm.jsx)("div", {
+         className: "StudioPageMessage",
+         children: Om("creatorMonetise:productsFailed")
+       }) : (0, rm.jsx)(Dx, {
+         ...Qm,
+         isDeveloper: !1,
+         viewed: {
+           owner: nm.state.data.ownerDbId,
+           load: nm
+         }
```

#### 54. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1125-L1127` → after: `L993-L996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L993-L996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L993-L996) · [Before (L1125-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L1125-L1127)

```diff
-         prompt: Hm,
-         gate: Um,
-         close: dm
+         isOwner: xm,
+         isDeveloper: Qm,
+         onOwnerKnown: am,
+         ...Xm
```

#### 55. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1129-L1133` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L998) · [Before (L1129-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L1129-L1133)

```diff
-       const {
-         t: xm
-       } = (0, hm.I)(), {
-         wrapperProps: Am
-       } = sm(Um);
+       const Om = (0, mx.p)();
```

#### 56. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1135-L1198` → after: `L1000-L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1000-L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1000-L1010) · [Before (L1135-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L1135-L1198)

```diff
-         className: "CreatorPurchaseSuccess",
-         style: {
-           "--okDelay": `${CH}ms`
-         },
-         children: [(0, pm.jsx)(zm, {
-           title: xm("creatorPurchase:got", {
-             item: Hm.name
-           }),
-           aside: Hm.isTest && (0, pm.jsx)("span", {
-             className: "CreatorPurchaseTestBadge",
-             children: xm("creatorPurchase:testBadge")
-           })
-         }), (0, pm.jsxs)("div", {
-           className: "CreatorPurchaseSuccessBody",
-           children: [(0, pm.jsxs)("div", {
-             className: "CreatorPurchaseSuccessStage",
- ... (48 more removed lines; see GitHub link above)
+         className: "StudioMonetise StudioGameMonetise",
+         children: [Om && (0, rm.jsx)(ux, {
+           ...Xm,
+           onOwnerKnown: am
+         }), !Om && xm && (0, rm.jsx)(Dx, {
+           ...Xm,
+           isDeveloper: Qm
+         }), !Om && !xm && (0, rm.jsx)(Vx, {
+           ...Xm,
+           isOwner: !1,
+           isDeveloper: Qm
```

#### 57. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1495-L1646` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1015) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1015) · [Before (L1495-L1646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L1495-L1646)

```diff
-   10775: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => xm
-     });
-     var dm = Um(1471);
- 
-     function xm(mm, Hm, Um) {
-       return (0, dm.h)(mm, Hm, function(mm) {
-         return 6e4 * Math.ceil(mm / 6e4)
-       }(Um), {
-         month: "short",
-         day: "numeric"
-       })
-     }
-   },
-   10792: (mm, Hm, Um) => {
- ... (136 more removed lines; see GitHub link above)
+   10351: (mm, xm, Qm) => {
```

#### 58. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1650` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1019) · [Before (L1650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L1650)

```diff
-       h: () => bm
+       i: () => cm
```

#### 59. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1652-L1662` → after: `L1021-L1026`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1021) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1021-L1026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1021-L1026) · [Before (L1652-L1662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L1652-L1662)

```diff
-     var dm = Um(50),
-       xm = Um(2838),
-       Am = Um(5787),
-       Dm = Um(2803),
-       Bm = Um(10725),
-       Pm = Um(10733),
-       Lm = Um(6012);
- 
-     function Fm(mm) {
-       return null !== mm && mm.info.store === (0, Dm.getBillingStore)()
-     }
+     var am = Qm(10335),
+       Xm = Qm(715),
+       Om = Qm(1469),
+       nm = Qm(4998),
+       gm = Qm(1809),
+       Ym = Qm(1375);
```

#### 60. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1665-L1693` → after: `L1029-L1033`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1029) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1029-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1029-L1033) · [Before (L1665-L1693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L1665-L1693)

```diff
-       return (0, dm.useMemo)((() => null === mm ? [] : (0, Pm.e)(mm)), [mm])
-     }
- 
-     function bm(mm) {
-       let {
-         subscription: Hm,
-         reload: Um
-       } = mm;
-       const dm = hm(Fm(Hm) && (0, Dm.storeChangesPlansHere)() ? Hm.actions.changeTo : null);
-       return null === Hm || 0 === dm.length ? null : {
-         subscription: Hm,
-         levels: dm,
-         reload: Um
-       }
-     }
- 
- ... (13 more removed lines; see GitHub link above)
+       const xm = (0, am.e)(mm);
+       return 0 === xm ? (0, Xm.E)(Math.round(mm)) : mm.toLocaleString(void 0, {
+         minimumFractionDigits: xm,
+         maximumFractionDigits: xm
+       })
```

#### 61. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1695-L1701` → after: `L1035-L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1035-L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1035-L1041) · [Before (L1695-L1701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L1695-L1701)

```diff
-     const km = {
-       placementId: xm.R,
-       plan: {
-         item: xm.R
-       },
-       loadPreview: null
-     };
+     const Km = [{
+       id: "superGems",
+       icon: (0, Ym.jsx)(nm.l, {})
+     }, {
+       id: "memberCores",
+       icon: (0, Ym.jsx)(nm.g, {})
+     }];
```

#### 62. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1705-L1766` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1045) · [Before (L1705-L1766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L1705-L1766)

```diff
-         inPopup: Hm = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       const Um = (0, Dm.useMemberCorePlansSold)(),
-         {
-           offer: Fm,
-           purchaseUnderWay: hm,
-           notice: bm,
-           subscribeHeld: am,
-           mountedRef: Rm,
-           checkOut: lm,
-           retry: Im
-         } = (0, Lm.e)(km, mm),
-         [Nm, sm] = (0, dm.useState)(!1);
-       let pm = null;
-       async function Mm(mm) {
-         if (!(0, Am.d)() || Hm) return !0;
- ... (46 more removed lines; see GitHub link above)
+         earnings: xm
```

#### 63. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1783-L1803` → after: `L1048-L1075`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1048-L1075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1048-L1075) · [Before (L1783-L1803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L1783-L1803)

```diff
-         userContext: xm
-       } = (0, Bm.e)(), Nm = (0, Lm.usePurchasesAllowed)(), sm = Hm && Nm, pm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.placementId) && void 0 !== Um ? Um : null, Mm = (0, dm.useRef)(mm);
-       Mm.current = mm;
-       const [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)(!1), [Xm, tm] = (0, dm.useState)(!1), [jm, Zm] = (0, dm.useState)(null), [Cm, nm] = (0, dm.useState)(0);
-       (0, dm.useEffect)((() => {
-         if (!sm) return;
-         let mm = !1;
-         const Hm = () => {
-           (async function(mm) {
-             var Hm, Um;
-             const [dm, xm] = await Promise.all([(0, Rm.getBillingClient)().getSubscriptions(), null === mm ? [] : (0, km.l)(mm.placementId)]), Am = void 0 === (null === mm || void 0 === mm ? void 0 : mm.renewalPlacementIdOf) ? void 0 : lm(dm, mm.entitlementId), Dm = void 0 === Am … [truncated]
-             return [dm, null === Dm ? xm : await (0, km.l)(Dm)]
-           })(Mm.current).then((Hm => {
-             let [Um, dm] = Hm;
-             mm || (Qm({
-               for: xm,
- ... (5 more removed lines; see GitHub link above)
+         t: Qm
+       } = (0, Om.A)();
+       return null === xm ? (0, Ym.jsx)("td", {
+         children: "-"
+       }) : (0, Ym.jsxs)("td", {
+         className: "StudioLeaderboardEarnings",
+         children: [(0, Ym.jsx)("div", {
+           className: "StudioLeaderboardEarningsTotal",
+           children: cm(xm.total)
+         }), (0, Ym.jsx)("div", {
+           className: "StudioLeaderboardEarningsParts",
+           children: Km.map((mm => {
+             let {
+               id: am,
+               icon: Xm
+             } = mm;
+ ... (12 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/176.js` (Changed code · before: `L1805-L2147` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5cR1077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8c148b4df888762ad7d07d78e8f871ae294f09ab4a9b0fc0c56cbac8ee6a4c5c) · [After (L1077-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/176.js#L1077-L1078) · [Before (L1805-L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/176.js#L1805-L2147)

```diff
-         };
-         Hm();
-         const Um = Pm.d.addRefetchListener("billing", Hm);
-         return () => {
-           mm = !0, Um()
-         }
-       }), [sm, xm, pm, Cm]);
-       const om = sm && null !== mm && null !== Km && Km.for === xm,
-         zm = om ? function(mm, Hm, Um, dm) {
-           var xm, Bm;
-           const Pm = (0, am.b)(mm.customerInfo, Hm, dm),
-             Fm = null === Pm ? void 0 : lm(mm, Hm);
-           if (null === Pm || void 0 === Fm) return null;
-           const [bm, km] = Fm, Rm = (0, Lm.getBillingStore)(), Nm = (0, Lm.getBillingSurface)(), sm = Im(km), pm = km.store === Rm && null !== (xm = Um.find((mm => mm.productId === sm))) && void 0 !== xm ? xm : null;
-           return {
-             key: bm,
- ... (327 more removed lines; see GitHub link above)
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/177.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/177.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046)

#### 1. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L4)

```diff
-   44035: (mm, Hm, Um) => {
+   55472: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L6-L8)

```diff
-       emptyColumnHeight: () => sm,
-       loadHeatmapSchematic: () => pm,
-       readSchematicBlocks: () => Mm
+       onCreatorPurchaseGameMessage: () => ix
```

#### 3. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L10` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L8-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L8-L21) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L10)

```diff
-     var dm = Um(4223),
+     var am = Qm(2695),
+       Xm = Qm(42654),
+       Om = Qm(1805),
+       nm = Qm(1969),
+       gm = Qm(5811),
+       Ym = Qm(4068),
+       cm = Qm(6334);
+     Qm(5567);
+     var Km = Qm(2798),
+       ym = Qm(1469),
+       em = Qm(5522),
+       Fm = Qm(4998),
+       bm = Qm(54),
+       Vm = Qm(1349),
```

#### 4. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L12-L19` → after: `L23-L1015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L23-L1015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L23-L1015) · [Before (L12-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L12-L19)

```diff
-       Am = Um(4191),
-       Dm = Um(44039),
-       Bm = Um(911),
-       Pm = Um(10466),
-       Lm = Um(44052);
-     const Fm = [{
-         name: "x",
-         type: "int"
+       um = Qm(1934);
+     class Pm {
+       constructor(mm, xm) {
+         this.delayMs = mm, this.now = xm, this.readyAt = null, this.pressStartedAt = null
+       }
+       open() {
+         this.readyAt = this.now() + this.delayMs
+       }
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
+       }
+       pressStarted() {
+         this.pressStartedAt = this.now()
+       }
+       takeClick() {
+         const mm = this.pressStartedAt;
+ ... (977 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L21-L22` → after: `L1017-L1022`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1017) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1017-L1022)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1017-L1022) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L21-L22)

```diff
-         name: "y",
-         type: "int"
+         angle: 180,
+         reach: 1.1,
+         delayMs: 0,
+         colour: 1,
+         size: 1.2,
+         spin: -540
```

#### 6. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L24-L29` → after: `L1024-L1029`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1024-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1024-L1029) · [Before (L24-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L24-L29)

```diff
-         name: "z",
-         type: "int"
-       }],
-       hm = [{
-         name: "name",
-         type: "string"
+         angle: -15,
+         reach: .8,
+         delayMs: 30,
+         colour: 2,
+         size: .8,
+         spin: -360
```

#### 7. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L31-L35` → after: `L1031-L1036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1031-L1036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1031-L1036) · [Before (L31-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L31-L35)

```diff
-         name: "startOffset",
-         type: {
-           type: "record",
-           fields: Fm
-         }
+         angle: -165,
+         reach: .8,
+         delayMs: 30,
+         colour: 3,
+         size: .8,
+         spin: 360
```

#### 8. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L37-L41` → after: `L1038-L1099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1038) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1038-L1099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1038-L1099) · [Before (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L37-L41)

```diff
-         name: "dimensions",
-         type: {
-           type: "record",
-           fields: Fm
-         }
+         angle: 15,
+         reach: .95,
+         delayMs: 60,
+         colour: 4,
+         size: 1,
+         spin: 450
+       }, {
+         angle: 165,
+         reach: .95,
+         delayMs: 60,
+         colour: 0,
+         size: 1,
+         spin: -450
+       }, {
+         angle: -30,
+         reach: 1,
+ ... (46 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L43-L51` → after: `L1101-L1242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1101-L1242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1101-L1242) · [Before (L43-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L43-L51)

```diff
-         name: "chunkData",
-         type: {
-           type: "array",
-           items: {
-             type: "record",
-             fields: [...Fm, {
-               name: "rle",
-               type: "bytes"
-             }]
+         angle: 125,
+         reach: .6,
+         delayMs: 40,
+         colour: 4,
+         size: 1.1,
+         spin: -360
+       }, {
+         angle: -90,
+         reach: .5,
+         delayMs: 120,
+         colour: 3,
+         size: 1,
+         spin: 600
+       }, {
+         angle: 90,
+         reach: .5,
+ ... (126 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L54-L70` → after: `L1245-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1245-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1245-L1268) · [Before (L54-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L54-L70)

```diff
-       }],
-       bm = xm().Type.forSchema({
-         type: "record",
-         fields: hm
-       }),
-       am = xm().Type.forSchema({
-         type: "record",
-         fields: [...hm, {
-           name: "blockData",
-           type: {
-             type: "array",
-             items: {
-               type: "record",
-               fields: [...Fm, {
-                 name: "data",
-                 type: "bytes"
- ... (1 more removed lines; see GitHub link above)
+       }
+       const bm = Om.NotificationProvider.showCustomPopup({
+         body: xm => {
+           Xm = xm;
+           const Qm = () => {
+             xm(), (0, gm.c)()
+           };
+           return "membership" === mm.kind ? (0, Jm.jsx)(rx, {
+             prompt: mm.prompt,
+             buy: Fm(mm.buy),
+             onOpenMemberCores: () => {
+               xm(), (0, cm.b)(mm.prompt)
+             },
+             onLogIn: Qm,
+             onClose: xm
+           }) : (0, Jm.jsx)(Rm, {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L72-L89` → after: `L1270-L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1270-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1270-L1276) · [Before (L72-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L72-L89)

```diff
-           }
-         }, {
-           name: "pasteOffset",
-           type: {
-             type: "record",
-             fields: Fm
-           }
-         }]
-       }),
-       km = 2,
-       Rm = 6,
-       lm = 16,
-       Im = 4096,
-       Nm = Bm.h.Bb,
-       sm = -2147483648;
-     async function pm(mm) {
- ... (2 more removed lines; see GitHub link above)
+           })
+         },
+         middleScreenPopupClassName: "PremiumCurrencyPurchasePopup",
+         dismiss: em,
+         onExitButton: em,
+         unlockPointerKey: "CreatorPurchase"
+       });
```

#### 12. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L91-L92` → after: `L1278-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1278-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1278-L1286) · [Before (L91-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L91-L92)

```diff
-         surface: Um.surface,
-         topDown: Qm(Um.columnTops)
+         result: bm.getResult().then((() => (Qm || xm.isHeld || (0, nm.reportAnalyticsClick)({
+           id: "creator_purchase.decline",
+           value: xm.sku
+         }), Qm ? "purchased" : "declined"))),
+         showSuccess: ym,
+         close: () => {
+           var mm;
+           bm.tearDownNotification(), null === (mm = Km) || void 0 === mm || mm()
+         }
```

#### 13. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L95-L106` → after: `L1289-L1330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1289-L1330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1289-L1330) · [Before (L95-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L95-L106)

```diff
-     async function Mm(mm, Hm) {
-       var Um;
-       if (mm.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const dm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength).getUint32(0, !0);
-       if (dm > Rm) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const xm = (dm >= km ? am : bm).decode(Am.fh.from(mm.subarray(4)), 0).value;
-       if (!xm) throw new Error("The file isn't a schematic.");
-       if (0 === xm.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const Bm = null !== (Um = xm.pasteOffset) && void 0 !== Um ? Um : {
-           x: 0,
-           y: 0,
-           z: 0
+     const Nx = 24e4;
+     let wx = null;
+ 
+     function Ix(mm, xm) {
+       const Qm = mm.waitingBuy;
+       mm.waitingBuy = null, null === Qm || void 0 === Qm || Qm.settle(xm)
+     }
+ 
+     function Ex(mm, xm) {
+       am.gameBridge.send("answerCreatorPurchase", {
+         XY: mm,
+         accepted: !0,
+         OY: xm
+       })
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L108-L118` → after: `L1332-L1352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1332-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1332-L1352) · [Before (L108-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L108-L118)

```diff
-         Pm = [Bm.x, Bm.y, Bm.z].map((mm => Math.floor(mm / Nm))),
-         Lm = xm.chunkData.map((mm => ({
-           x: mm.x + Pm[0],
-           y: mm.y + Pm[1],
-           z: mm.z + Pm[2],
-           rle: mm.rle
-         }))),
-         Fm = new Map;
-       for (const [Am, bm] of Lm.entries()) {
-         const mm = new Uint16Array(Nm ** 3);
-         Dm.decode(bm.rle, mm), Fm.set(`${bm.x},${bm.y},${bm.z}`, mm), Am % lm === lm - 1 && await qm()
+         am = mm => Qm => function(mm, xm, Qm) {
+           return new Promise((am => {
+             const Xm = setTimeout((() => {
+               console.warn(`Creator purchase: no answer to Buy on prompt ${mm.XY}`), Ix(mm, "failed")
+             }), Nx);
+             mm.waitingBuy = {
+               OY: xm,
+               settle: mm => {
+                 clearTimeout(Xm), am(Qm(mm))
+               }
+             }, Ex(mm.XY, xm)
+           }))
+         }(xm, Qm, mm);
+       return "product" === mm.cpProductKind ? {
+         kind: "product",
+         prompt: Qm,
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L120-L129` → after: `L1354-L1402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1354-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1354-L1402) · [Before (L120-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L120-L129)

```diff
-       const hm = (mm, Hm, Um) => mm * Nm * Nm + Hm * Nm + Um,
-         Im = (mm, Hm, Um) => {
-           var dm, xm;
-           const Am = Math.floor(mm / Nm),
-             Dm = Math.floor(Hm / Nm),
-             Bm = Math.floor(Um / Nm);
-           return null !== (dm = null === (xm = Fm.get(`${Am},${Dm},${Bm}`)) || void 0 === xm ? void 0 : xm[hm(mm - Am * Nm, Hm - Dm * Nm, Um - Bm * Nm)]) && void 0 !== dm ? dm : 0
-         },
-         pm = new Map,
-         Mm = [],
+     }
+ 
+     function ix(mm) {
+       const xm = mm;
+       "prompt" === xm.cpMsg ? function(mm) {
+         var xm;
+         if ((null === (xm = wx) || void 0 === xm ? void 0 : xm.XY) === mm.cpPromptId) return void(wx.declined ? Bx(wx.XY) : null !== wx.waitingBuy && Ex(wx.XY, wx.waitingBuy.OY));
+         const Qm = {
+             XY: mm.cpPromptId,
+             close: () => {},
+             showSuccess: () => {},
+             ended: !1,
+             declined: !1,
+             waitingBuy: null
+           },
+           am = Ux(Mx(mm, Qm));
+ ... (33 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L132-L157` → after: `L1421-L1422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1421) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1421-L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1421-L1422) · [Before (L132-L157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L132-L157)

```diff
-         const mm = Fm.get(`${Dm.x},${Dm.y},${Dm.z}`),
-           Um = [Dm.x * Nm, Dm.y * Nm, Dm.z * Nm],
-           dm = (Hm, dm, xm) => Hm < 0 || dm < 0 || xm < 0 || Hm >= Nm || dm >= Nm || xm >= Nm ? Im(Um[0] + Hm, Um[1] + dm, Um[2] + xm) : mm[hm(Hm, dm, xm)],
-           xm = `${Dm.x},${Dm.z}`;
-         let Bm = pm.get(xm);
-         void 0 === Bm && (Bm = {
-           chunkX: Dm.x,
-           chunkZ: Dm.z,
-           heights: new Int32Array(Nm * Nm).fill(sm),
-           colours: new Uint8Array(Nm * Nm * 3)
-         }, pm.set(xm, Bm));
-         for (let Am = 0; Am < Nm; Am++)
-           for (let xm = 0; xm < Nm; xm++)
-             for (let Dm = 0; Dm < Nm; Dm++) {
-               const Pm = mm[hm(Am, xm, Dm)];
-               if (0 === Pm) continue;
- ... (10 more removed lines; see GitHub link above)
+         if (em >= nm) break;
+         ym.push(Dm), em += Dm.cores, Fm = am
```

#### 17. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L159-L167` → after: `L1424-L1431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1424-L1431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1424-L1431) · [Before (L159-L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L159-L167)

```diff
-       if (0 === Mm.length) throw new Error("The schematic has no blocks in it.");
-       return {
-         name: xm.name,
-         surface: {
-           positions: Int32Array.from(Mm),
-           colours: Uint8Array.from(Qm),
-           count: Mm.length / 3
-         },
-         columnTops: [...pm.values()]
+       const bm = ym[ym.length - 1],
+         Vm = Ym.findLast(((mm, xm) => xm > Fm && em - bm.cores + mm.cores >= nm));
+       return void 0 !== Vm && (ym[ym.length - 1] = Vm), {
+         shortBy: Xm,
+         kind: "locked",
+         until: Km,
+         toEnd: ym,
+         upgradeTo: Om
```

#### 18. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L172-L174` → after: `L1440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1440) · [Before (L172-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L172-L174)

```diff
-       if (0 === mm) return !0;
-       const Hm = Pm.k[mm];
-       return void 0 === Hm || Hm.zb || Hm.transTex || !1 === Hm.solid
+       return "ownTooFew" === mm.kind && 0 === mm.owned && mm.delegated > 0
```

#### 19. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L178-L208` → after: `L1458-L1490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1458-L1490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1458-L1490) · [Before (L178-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L178-L208)

```diff
-       let Hm = 1 / 0,
-         Um = -1 / 0,
-         dm = 1 / 0,
-         xm = -1 / 0;
-       for (const {
-           chunkX: km,
-           chunkZ: Rm,
-           heights: lm
-         }
-         of mm) lm.forEach(((mm, Am) => {
-         if (mm === sm) return;
-         const Dm = km * Nm + Am % Nm,
-           Bm = Rm * Nm + Math.floor(Am / Nm);
-         Hm = Math.min(Hm, Dm), Um = Math.max(Um, Dm), dm = Math.min(dm, Bm), xm = Math.max(xm, Bm)
-       }));
-       const Am = Um - Hm + 1,
- ... (15 more removed lines; see GitHub link above)
+       let {
+         waiting: xm,
+         store: Qm,
+         data: nm,
+         arrived: gm,
+         onArrived: Ym,
+         onGaveUp: cm
+       } = mm;
+       const Km = (0, am.useRef)({
+         arrived: gm,
+         onArrived: Ym,
+         onGaveUp: cm
+       });
+       Km.current = {
+         arrived: gm,
+         onArrived: Ym,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L210-L222` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1492) · [Before (L210-L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L210-L222)

```diff
-         of mm) lm.forEach(((mm, Hm) => {
-         const xm = km * Nm + Hm % Nm,
-           Am = Rm * Nm + Math.floor(Hm / Nm),
-           Dm = Math.floor((Am - dm) / Bm) * Pm + Math.floor((Um - xm) / Bm);
-         mm === sm || mm <= am[Dm] || (am[Dm] = mm, bm.data.set(Im.subarray(3 * Hm, 3 * Hm + 3), 4 * Dm), bm.data[4 * Dm + 3] = 255)
-       }));
-       return hm.putImageData(bm, 0, 0), {
-         maxX: Um,
-         minZ: dm,
-         width: Pm * Bm,
-         depth: Lm * Bm,
-         canvas: Fm
-       }
+       }), [xm, Qm])
```

#### 21. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L225-L228` → after: `L1501-L1507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1501-L1507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1501-L1507) · [Before (L225-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L225-L228)

```diff
-     function qm() {
-       return new Promise((mm => {
-         setTimeout(mm, 0)
-       }))
+     function Xm(mm, xm, Qm) {
+       return (0, am.f)(mm, xm, function(mm) {
+         return 6e4 * Math.ceil(mm / 6e4)
+       }(Qm), {
+         month: "short",
+         day: "numeric"
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L231` → after: `L1510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1510) · [Before (L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L231)

```diff
-   44052: (mm, Hm, Um) => {
+   10770: (mm, xm, Qm) => {
```

#### 23. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L233` → after: `L1512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1512) · [Before (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L233)

```diff
-       b: () => xm
+       c: () => Xm
```

#### 24. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L235-L240` → after: `L1514-L1530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1514-L1530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1514-L1530) · [Before (L235-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L235-L240)

```diff
-     var dm = Um(44058);
-     async function xm() {
-       const {
-         averageColors: mm
-       } = await Um.e(9).then((() => Um(40298)));
-       return new dm.c(mm)
+     var am = Qm(1469);
+ 
+     function Xm(mm, xm, Qm) {
+       const Xm = (0, am.n)(mm, xm),
+         Om = Qm.map((mm => {
+           let {
+             membershipName: xm,
+             game: Qm
+           } = mm;
+           return null === Qm ? xm : (0, am.u)(Xm, "memberCores:membershipInGame", {
+             membership: xm,
+             game: Qm.name
+           })
+         }));
+       return new Intl.ListFormat(Xm, {
+         type: "conjunction"
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L243` → after: `L1533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1533) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L243)

```diff
-   44058: (mm, Hm, Um) => {
+   10707: (mm, xm, Qm) => {
```

#### 26. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L248-L257` → after: `L1539-L1550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1539-L1550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1539-L1550) · [Before (L248-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L248-L257)

```diff
-     var dm = Um(10466);
-     const xm = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       Am = [150, 150, 150],
-       Dm = -2147483648;
-     class Bm {
-       constructor(mm) {
-         this.averages = mm, this.byId = new Map
+     var am = Qm(54),
+       Xm = Qm(3370),
+       Om = Qm(1994),
+       nm = Qm(2177),
+       gm = Qm(1394),
+       Ym = Qm(1397);
+     class cm extends Xm.b {
+       constructor() {
+         super("MemberCore delegations", ((mm, xm) => Om.b.makeSocialApiRequest("/social/membercores/mine", mm, {}, {
+           retries: xm ? 0 : 1,
+           minTimeout: 3e3
+         })))
```

#### 27. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L259-L267` → after: `L1552-L1553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1552-L1553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1552-L1553) · [Before (L259-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L259-L267)

```diff
-       get(mm) {
-         var Hm, Um, Dm, Bm, Pm;
-         const Lm = this.byId.get(mm);
-         if (void 0 !== Lm) return Lm;
-         const Fm = null !== (Hm = null === (Um = dm.k[mm]) || void 0 === Um ? void 0 : Um.name) && void 0 !== Hm ? Hm : "",
-           hm = Fm.split("|")[0],
-           bm = null !== (Dm = this.averages[Fm]) && void 0 !== Dm ? Dm : this.averages[hm],
-           am = null !== (Bm = null !== (Pm = null === bm || void 0 === bm ? void 0 : bm[0]) && void 0 !== Pm ? Pm : xm[hm]) && void 0 !== Bm ? Bm : 0 === (null === bm || void 0 === bm ? void 0 : bm.length) ? null : Am;
-         return this.byId.set(mm, am), am
+       refetchWhileShown() {
+         return this.watchAccount(), this.refreshOnPush(nm.d, "memberships")
```

#### 28. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L269-L272` → after: `L1555-L1560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1555-L1560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1555-L1560) · [Before (L269-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L269-L272)

```diff
-       getDrawnIds() {
-         const mm = new Uint8Array(65536);
-         for (let Hm = 1; Hm < 65536; Hm++) void 0 !== dm.k[Hm] && null !== this.get(Hm) && (mm[Hm] = 1);
-         return mm
+       async end(mm) {
+         const xm = {
+             delegationId: mm
+           },
+           Qm = await this.send("/social/membercores/end", xm);
+         return "ended" === Qm.outcome && this.refresh(), Qm
```

#### 29. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L274-L280` → after: `L1562-L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1562-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1562-L1585) · [Before (L274-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L274-L280)

```diff
-       drawPixel(mm, Hm, Um, dm, xm, Am) {
-         const Bm = function(mm, Hm, Um) {
-             const dm = mm - Hm + (mm - Um);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * dm))
-           }(dm, xm === Dm ? dm : xm, Am === Dm ? dm : Am),
-           Pm = this.get(Um);
-         mm[Hm] = Pm[0] * Bm, mm[Hm + 1] = Pm[1] * Bm, mm[Hm + 2] = Pm[2] * Bm, mm[Hm + 3] = 255
+       async endLockNow(mm) {
+         const xm = {
+           delegationId: mm
+         };
+         await this.send("/social/membercores/end-lock-now", xm), this.refresh()
+       }
+       async send(mm, xm) {
+         return await Om.b.makeSocialApiRequest(mm, await Ym.userContextManager.getCurrentUserContext(), xm, {
+           retries: 0,
+           minTimeout: 3e3
+         })
+       }
+     }
+     const Km = new cm;
+ 
+     function ym() {
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L284` → after: `L1593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1593) · [Before (L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L284)

```diff
-   10594: (mm, Hm, Um) => {
+   10712: (mm, xm, Qm) => {
```

#### 31. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L287` → after: `L1596-L1600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1596-L1600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1596-L1600) · [Before (L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L287)

```diff
-       e: () => Am
+       f: () => cm,
+       h: () => nm,
+       j: () => Km,
+       n: () => gm,
+       r: () => Om
```

#### 32. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L289-L291` → after: `L1602-L1644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1602-L1644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1602-L1644) · [Before (L289-L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L289-L291)

```diff
-     var dm = Um(10508);
-     const xm = "Air",
-       Am = new dm.h(xm, 0, "", (0, dm.t)(""))
+     var am = Qm(2833),
+       Xm = Qm(10716);
+ 
+     function Om(mm, xm) {
+       var Qm;
+       return null !== (Qm = mm.find((mm => mm.cores >= xm))) && void 0 !== Qm ? Qm : null
+     }
+ 
+     function nm(mm) {
+       return mm.flatMap((mm => {
+         const xm = (0, am.M)(mm.productId);
+         return null === xm ? (console.warn(`Billing: the MemberCores placement sells ${mm.productId}, which is no MemberCore plan`), []) : [{
+           cores: xm,
+           pkg: mm
+         }]
+       })).sort(((mm, xm) => mm.cores - xm.cores))
+ ... (27 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L293-L294` → after: `L1646-L1666`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1646-L1666)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1646-L1666) · [Before (L293-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L293-L294)

```diff
-   44039: (mm, Hm, Um) => {
-     var dm = Um(44047);
+   10719: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Vm,
+       f: () => Fm,
+       h: () => em
+     });
+     var am = Qm(54),
+       Xm = Qm(2833),
+       Om = Qm(5937),
+       nm = Qm(2798),
+       gm = Qm(10707),
+       Ym = Qm(10712),
+       cm = Qm(6155);
+ 
+     function Km(mm) {
+       return null !== mm && mm.info.store === (0, nm.getBillingStore)()
+ ... (5 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L297-L299` → after: `L1669-L1677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1669-L1677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1669-L1677) · [Before (L297-L299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L297-L299)

```diff
-       for (var Hm, Um, xm = 0, Am = mm.length, Dm = 0; Dm < mm.length;) {
-         for (Hm = mm[Dm], Um = 0; Dm < Am && mm[Dm] === Hm;) ++Dm, ++Um;
-         xm += dm.log2(Um) / 7 | 0, xm += dm.log2(Hm >>> 0) / 7 | 0, xm += 2
+       let {
+         subscription: xm,
+         reload: Qm
+       } = mm;
+       const am = ym(Km(xm) && (0, nm.storeChangesPlansHere)() ? xm.actions.changeTo : null);
+       return null === xm || 0 === am.length ? null : {
+         subscription: xm,
+         levels: am,
+         reload: Qm
```

#### 35. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L303-L311` → after: `L1680-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1680-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1680-L1692) · [Before (L303-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L303-L311)

```diff
-     Hm.size = xm, Hm.encode = function(mm, Hm) {
-       Hm || (Hm = new Uint8Array(xm(mm)));
-       for (var Um, dm, Am = 0, Dm = Hm.length, Bm = 0; Bm < mm.length;) {
-         for (Um = mm[Bm], dm = 0; Bm < mm.length && mm[Bm] === Um;) ++Bm, ++dm;
-         for (; Am < Dm && dm >= 128;) Hm[Am++] = 128 + (127 & dm), dm >>>= 7;
-         if (Am >= Dm) throw new Error("RLE buffer overflow");
-         for (Hm[Am++] = dm, Um >>>= 0; Am < Dm && Um >= 128;) Hm[Am++] = 128 + (127 & Um), Um >>>= 7;
-         if (Am >= Dm) throw new Error("RLE buffer overflow");
-         Hm[Am++] = Um
+ 
+     function Fm(mm) {
+       let {
+         subscription: xm
+       } = mm;
+       const Qm = Km(xm),
+         am = ym(Qm ? xm.actions.changeAtRenewalTo : null),
+         Om = Qm ? xm.info.pendingProductId : null,
+         nm = null === Om ? null : (0, Xm.M)(Om);
+       return null === xm || 0 === am.length && null === nm ? null : {
+         subscription: xm,
+         levels: am,
+         movingTo: nm
```

#### 36. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L313-L321` → after: `L1694-L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1694-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1694-L1889) · [Before (L313-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L313-L321)

```diff
-       return Hm
-     }, Hm.decode = function(mm, Hm) {
-       for (var Um, dm, xm, Am, Dm = Hm.length, Bm = mm.length, Pm = 0, Lm = 0; Lm < Bm;) {
-         for (Um = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) Um += (127 & mm[Lm++]) << dm, dm += 7;
-         if (Um += mm[Lm++] << dm, Lm >= Bm) throw new Error("RLE buffer underrun");
-         if (Pm + Um > Dm) throw new Error("Chunk buffer overflow");
-         for (xm = 0, dm = 0; Lm < Bm && mm[Lm] >= 128;) xm += (127 & mm[Lm++]) << dm, dm += 7;
-         if (Lm >= Bm) throw new Error("RLE buffer underrun");
-         for (xm += mm[Lm++] << dm, Am = 0; Am < Um; ++Am) Hm[Pm++] = xm
+     }
+     const bm = {
+       placementId: Xm.O,
+       plan: {
+         item: Xm.O
+       },
+       loadPreview: null
+     };
+ 
+     function Vm(mm) {
+       let {
+         inPopup: xm = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const Qm = (0, nm.useMemberCorePlansSold)(),
+         {
+           offer: Km,
+ ... (180 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L326-L342` → after: `L1923-L2126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R1923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L1923-L2126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L1923-L2126) · [Before (L326-L342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L326-L342)

```diff
-   44047: (mm, Hm) => {
-     function Um(mm) {
-       var Hm = 32;
-       return (mm &= -mm) && Hm--, 65535 & mm && (Hm -= 16), 16711935 & mm && (Hm -= 8), 252645135 & mm && (Hm -= 4), 858993459 & mm && (Hm -= 2), 1431655765 & mm && (Hm -= 1), Hm
-     }
-     Hm.INT_BITS = 32, Hm.INT_MAX = 2147483647, Hm.INT_MIN = -1 << 31, Hm.sign = function(mm) {
-       return (mm > 0) - (mm < 0)
-     }, Hm.abs = function(mm) {
-       var Hm = mm >> 31;
-       return (mm ^ Hm) - Hm
-     }, Hm.min = function(mm, Hm) {
-       return Hm ^ (mm ^ Hm) & -(mm < Hm)
-     }, Hm.max = function(mm, Hm) {
-       return mm ^ (mm ^ Hm) & -(mm < Hm)
-     }, Hm.isPow2 = function(mm) {
-       return !(mm & mm - 1) && !!mm
- ... (1 more removed lines; see GitHub link above)
+   10594: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     const am = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+ ... (188 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L344-L363` → after: `L2128-L2145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R2128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L2128-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L2128-L2145) · [Before (L344-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L344-L363)

```diff
-       return Hm = (mm > 65535) << 4, Hm |= Um = ((mm >>>= Hm) > 255) << 3, Hm |= Um = ((mm >>>= Um) > 15) << 2, (Hm |= Um = ((mm >>>= Um) > 3) << 1) | (mm >>>= Um) >> 1
-     }, Hm.log10 = function(mm) {
-       return mm >= 1e9 ? 9 : mm >= 1e8 ? 8 : mm >= 1e7 ? 7 : mm >= 1e6 ? 6 : mm >= 1e5 ? 5 : mm >= 1e4 ? 4 : mm >= 1e3 ? 3 : mm >= 100 ? 2 : mm >= 10 ? 1 : 0
-     }, Hm.popCount = function(mm) {
-       return 16843009 * ((mm = (858993459 & (mm -= mm >>> 1 & 1431655765)) + (mm >>> 2 & 858993459)) + (mm >>> 4) & 252645135) >>> 24
-     }, Hm.countTrailingZeros = Um, Hm.nextPow2 = function(mm) {
-       return mm += 0 === mm, --mm, mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) + 1
-     }, Hm.prevPow2 = function(mm) {
-       return mm |= mm >>> 1, mm |= mm >>> 2, mm |= mm >>> 4, mm |= mm >>> 8, (mm |= mm >>> 16) - (mm >>> 1)
-     }, Hm.parity = function(mm) {
-       return mm ^= mm >>> 16, mm ^= mm >>> 8, mm ^= mm >>> 4, 27030 >>> (mm &= 15) & 1
-     };
-     var dm = new Array(256);
-     ! function(mm) {
-       for (var Hm = 0; Hm < 256; ++Hm) {
-         var Um = Hm,
- ... (4 more removed lines; see GitHub link above)
+       return ("GrayscaleArmour" === (null === (xm = (0, nm.b)(Xm.f, mm)) || void 0 === xm ? void 0 : xm.type) || Object.hasOwn(Om.e, mm)) && null !== (Qm = (0, Om.f)(mm)) && void 0 !== Qm ? Qm : null
+     }
+   },
+   10716: (mm, xm, Qm) => {
+     function am(mm, xm) {
+       let Qm = function(mm) {
+         let xm = 0;
+         for (const {
+             cores: Qm
+           }
+           of mm) xm += Qm;
+         return xm
+       }(mm);
+       const am = [],
+         Xm = [...mm].sort(((mm, xm) => xm.startedAt - mm.startedAt));
+       for (const Om of Xm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/177.js` (Changed code · before: `L365-L377` → after: `L2147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046R2147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-b271fbc9f6b1513a283e375cb16f622d1bdf5779aea066241f83b117cf0fa046) · [After (L2147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/177.js#L2147) · [Before (L365-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/177.js#L365-L377)

```diff
-     }(dm), Hm.reverse = function(mm) {
-       return dm[255 & mm] << 24 | dm[mm >>> 8 & 255] << 16 | dm[mm >>> 16 & 255] << 8 | dm[mm >>> 24 & 255]
-     }, Hm.interleave2 = function(mm, Hm) {
-       return (mm = 1431655765 & ((mm = 858993459 & ((mm = 252645135 & ((mm = 16711935 & ((mm &= 65535) | mm << 8)) | mm << 4)) | mm << 2)) | mm << 1)) | (Hm = 1431655765 & ((Hm = 858993459 & ((Hm = 252645135 & ((Hm = 16711935 & ((Hm &= 65535) | Hm << 8)) | Hm << 4)) | Hm << 2)) | … [truncated]
-     }, Hm.deinterleave2 = function(mm, Hm) {
-       return (mm = 65535 & ((mm = 16711935 & ((mm = 252645135 & ((mm = 858993459 & ((mm = mm >>> Hm & 1431655765) | mm >>> 1)) | mm >>> 2)) | mm >>> 4)) | mm >>> 16)) << 16 >> 16
-     }, Hm.interleave3 = function(mm, Hm, Um) {
-       return mm = 1227133513 & ((mm = 3272356035 & ((mm = 251719695 & ((mm = 4278190335 & ((mm &= 1023) | mm << 16)) | mm << 8)) | mm << 4)) | mm << 2), (mm |= (Hm = 1227133513 & ((Hm = 3272356035 & ((Hm = 251719695 & ((Hm = 4278190335 & ((Hm &= 1023) | Hm << 16)) | Hm << 8)) | H … [truncated]
-     }, Hm.deinterleave3 = function(mm, Hm) {
-       return (mm = 1023 & ((mm = 4278190335 & ((mm = 251719695 & ((mm = 3272356035 & ((mm = mm >>> Hm & 1227133513) | mm >>> 2)) | mm >>> 4)) | mm >>> 8)) | mm >>> 16)) << 22 >> 22
-     }, Hm.nextCombination = function(mm) {
-       var Hm = mm | mm - 1;
-       return Hm + 1 | (~Hm & -~Hm) - 1 >>> Um(mm) + 1
+       return am
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/178.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/178.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2)

#### 1. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L4` → after: `L4-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L4-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/178.js#L4-L91) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/178.js#L4)

```diff
-   44663: (mm, Hm, Um) => {
+   43708: (mm, xm, Qm) => {
+     var am = Qm(43712);
+ 
+     function Xm(mm) {
+       for (var xm, Qm, Xm = 0, Om = mm.length, nm = 0; nm < mm.length;) {
+         for (xm = mm[nm], Qm = 0; nm < Om && mm[nm] === xm;) ++nm, ++Qm;
+         Xm += am.log2(Qm) / 7 | 0, Xm += am.log2(xm >>> 0) / 7 | 0, Xm += 2
+       }
+       return Xm
+     }
+     xm.size = Xm, xm.encode = function(mm, xm) {
+       xm || (xm = new Uint8Array(Xm(mm)));
+       for (var Qm, am, Om = 0, nm = xm.length, gm = 0; gm < mm.length;) {
+         for (Qm = mm[gm], am = 0; gm < mm.length && mm[gm] === Qm;) ++gm, ++am;
+         for (; Om < nm && am >= 128;) xm[Om++] = 128 + (127 & am), am >>>= 7;
+         if (Om >= nm) throw new Error("RLE buffer overflow");
+ ... (72 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L6-L8` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L93-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/178.js#L93-L95) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/178.js#L6-L8)

```diff
-       FORMER_BLOCK_IMAGE_NAMES: () => dm,
-       textureAnimationData: () => xm.s,
-       textureNameToIndex: () => xm.w
+       emptyColumnHeight: () => tm,
+       loadHeatmapSchematic: () => Jm,
+       readSchematicBlocks: () => Am
```

#### 3. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L10-L13` → after: `L97-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L97-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/178.js#L97-L318) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/178.js#L10-L13)

```diff
-     const dm = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((mm => [mm, `${mm}_block`])));
-     var xm = Um(10466)
-   },
-   10594: (mm, Hm, Um) => {
+     var am = Qm(4231),
+       Xm = Qm.n(am),
+       Om = Qm(4201),
+       nm = Qm(43708),
+       gm = Qm(898),
+       Ym = Qm(10442),
+       cm = Qm(43718);
+     const Km = [{
+         name: "x",
+         type: "int"
+       }, {
+         name: "y",
+         type: "int"
+       }, {
+         name: "z",
+         type: "int"
+ ... (206 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L18` → after: `L322-L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L322-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/178.js#L322-L376) · [Before (L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/178.js#L18)

```diff
-     var dm = Um(10508);
+     var am = Qm(43721);
+     async function Xm() {
+       const {
+         averageColors: mm
+       } = await Qm.e(9).then((() => Qm(40004)));
+       return new am.e(mm)
+     }
+   },
+   43721: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => gm,
+       f: () => nm
+     });
+     var am = Qm(10442);
+     const Xm = {
+         Water: [63, 118, 228],
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/178.js` (Changed code · before: `L20` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-6bc1aa205d3d3dd6a9e024347e87a87d4a25fd54c829d61c91aa2424714adca2) · [After (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/178.js#L378) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/178.js#L20)

```diff
-       Am = new dm.h(xm, 0, "", (0, dm.t)(""))
+       Om = new am.g(Xm, 0, "", (0, am.n)(""))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/179.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/179.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14)

#### 1. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/179.js#L4)

```diff
-   43769: (mm, Hm, Um) => {
+   44299: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L6-L11` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L6-L8) · [Before (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/179.js#L6-L11)

```diff
-       getBlockFaces: () => bm,
-       getBlockTextureUrl: () => am,
-       getIngameIconUrl: () => lm,
-       getItemIconUrl: () => Rm,
-       getItemTextureUrl: () => km,
-       getParticleTextureUrl: () => Im
+       FORMER_BLOCK_IMAGE_NAMES: () => am,
+       textureAnimationData: () => Xm.n,
+       textureNameToIndex: () => Xm.q
```

#### 3. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L13-L81` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L10-L11) · [Before (L13-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/179.js#L13-L81)

```diff
-     var dm = Um(10554),
-       xm = Um(10461),
-       Am = Um(14275),
-       Dm = Um(6750);
-     const Bm = new Set,
-       Pm = new Set;
-     let Lm = null;
- 
-     function Fm(mm) {
-       Bm.has(mm) || (Bm.add(mm), Pm.add(mm), Lm ??= setTimeout((() => {
-         console.warn(`Default textures: no default texture for ${Pm.size} names`, [...Pm]), Pm.clear(), Lm = null
-       }), 1e3))
-     }
- 
-     function hm(mm, Hm) {
-       try {
- ... (53 more removed lines; see GitHub link above)
+     const am = new Map(["graphite", "football", "torch", "torch_blue", "torch_cyan", "torch_green", "torch_orange", "torch_purple", "torch_red"].map((mm => [mm, `${mm}_block`])));
+     var Xm = Qm(10442)
```

#### 4. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L83` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L13) · [Before (L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/179.js#L83)

```diff
-   10612: (mm, Hm, Um) => {
+   10575: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L85` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L15-L16) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/179.js#L85)

```diff
-       b: () => dm
+       e: () => Xm,
+       i: () => Om
```

#### 6. `bundles/bloxd.io/chunks/js/179.js` (Changed code · before: `L87-L245` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-55f4afcf67b65d3b1ac820de967ccc00c1d05782f3c6726efe4b88007bd9af14) · [After (L18-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/179.js#L18-L20) · [Before (L87-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/179.js#L87-L245)

```diff
-     const dm = {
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
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
- ... (143 more removed lines; see GitHub link above)
+     var am = Qm(10480);
+     const Xm = "Air",
+       Om = new am.g(Xm, 0, "", (0, am.n)(""))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/180.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/180.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19)

#### 1. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L4` → after: `L4-L83`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L4-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/180.js#L4-L83) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/180.js#L4)

```diff
-   43162: (mm, Hm, Um) => {
+   43434: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       getBlockFaces: () => em,
+       getBlockTextureUrl: () => Fm,
+       getIngameIconUrl: () => Dm,
+       getItemIconUrl: () => Vm,
+       getItemTextureUrl: () => bm,
+       getParticleTextureUrl: () => um
+     });
+     var am = Qm(10523),
+       Xm = Qm(10439),
+       Om = Qm(14164),
+       nm = Qm(6807);
+     const gm = new Set,
+       Ym = new Set;
+     let cm = null;
+ ... (64 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L6-L201` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/180.js#L85) · [Before (L6-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/180.js#L6-L201)

```diff
-       b: () => lm,
-       c: () => Nm,
-       d: () => am,
-       f: () => pm,
-       j: () => bm,
-       m: () => sm,
-       p: () => Im
-     });
-     var dm = Um(40010),
-       xm = Um(5e3),
-       Am = Um(5002),
-       Dm = Um(13587),
-       Bm = Um(1934),
-       Pm = Um(7287),
-       Lm = Um(50),
-       Fm = Um(65),
- ... (180 more removed lines; see GitHub link above)
+       c: () => am
```

#### 3. `bundles/bloxd.io/chunks/js/180.js` (Changed code · before: `L204-L228` → after: `L88-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19R88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-fb7eea56a73180ce206bfc3d3a5cd93b8ddc523ef12613bfa792ee8b6cd65b19) · [After (L88-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/180.js#L88-L243) · [Before (L204-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/180.js#L204-L228)

```diff
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       xm = 12,
-       Am = {
-         x0: 0,
-         y0: 0,
-         x1: 1,
-         y1: 1
-       },
-       Dm = .45;
- 
-     function Bm(mm, Hm, Um) {
-       return Math.min(Um, Math.max(Hm, mm))
-     }
- ... (9 more removed lines; see GitHub link above)
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+ ... (140 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/181.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/181.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8)

#### 1. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L4)

```diff
-   10713: (mm, Hm, Um) => {
+   42764: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L6-L12) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L6-L7)

```diff
-       d: () => Bm,
-       f: () => Pm
+       b: () => Dm,
+       c: () => Pm,
+       f: () => Fm,
+       h: () => Jm,
+       i: () => em,
+       l: () => tm,
+       o: () => um
```

#### 3. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L9-L12` → after: `L14-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L14-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L14-L29) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L9-L12)

```diff
-     var dm = Um(5682),
-       xm = Um(4815),
-       Am = Um(5878),
-       Dm = Um(1361);
+     var am = Qm(39728),
+       Xm = Qm(5094),
+       Om = Qm(5102),
+       nm = Qm(13482),
+       gm = Qm(1920),
+       Ym = Qm(7331),
+       cm = Qm(54),
+       Km = Qm(63),
+       ym = Qm(1375);
+ 
+     function em() {
+       var mm;
+       return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
+         children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
+       })
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L16` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L34) · [Before (L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L16)

```diff
-         item: Hm
+         show: Qm
```

#### 5. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L18-L42` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L36-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L36-L44) · [Before (L18-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L18-L42)

```diff
-       if ("giftVoucher" === Hm.kind) {
-         const mm = (0, dm.c)(Hm.pack);
-         return null === mm ? null : (0, Dm.jsx)("img", {
-           className: "MetaInventoryItemArtPicture",
-           src: mm,
-           alt: "",
-           draggable: !1
-         })
-       }
-       const Um = function(mm) {
-         switch (mm.kind) {
-           case "xpBoost":
-             return {
-               kind: "xpBoost", multiplier: mm.multiplier
-             };
-           case "gameGold":
- ... (9 more removed lines; see GitHub link above)
+       (0, gm.h)(Xm.f, (0, Xm.D)());
+       const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
+       return (0, cm.useEffect)((() => {
+         var mm;
+         Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
+       }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
+         showing: Qm,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Ym || void 0 === Ym ? void 0 : Ym.content
```

#### 6. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L46-L66` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L49-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L49-L51) · [Before (L46-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L46-L66)

```diff
-     function Pm(mm, Hm) {
-       switch (mm.kind) {
-         case "giftVoucher":
-           return {
-             title: (0, xm.i)(mm.pack), detail: Hm("metaInventory:voucherDetail")
-           };
-         case "xpBoost":
-           return {
-             title: Hm("metaInventory:xpBoostTitle", {
-               multiplier: mm.multiplier
-             }), detail: Hm("metaInventory:xpBoostDetail", {
-               minutes: mm.minutes
-             })
-           };
-         case "gameGold":
-           return {
- ... (5 more removed lines; see GitHub link above)
+     function Vm(mm) {
+       let xm = bm.get(mm);
+       return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
```

#### 7. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L104-L105` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L56) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L104-L105)

```diff
-         item: Hm,
-         close: Um
+         placement: xm = "bottom"
```

#### 8. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L107-L232` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L58-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L58-L64) · [Before (L107-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L107-L232)

```diff
-       const {
-         t: dm
-       } = (0, Lm.I)(), {
-         userContext: xm
-       } = (0, lm.e)(), {
-         friends: Am
-       } = (0, sm.l)(), Bm = (0, Dm.useMemo)((() => (0, sm.f)(Am).slice(0, 5)), [Am]), [Pm, bm] = (0, Dm.useState)(""), [am, Rm] = (0, Dm.useState)(null), [Im, pm] = (0, Dm.useState)(null), Cm = (0, Dm.useRef)(null), nm = (0, Xm.i)(), {
-         suggestions: om,
-         loaded: zm
-       } = (0, Xm.j)({
-         selfName: xm.getPlayerName(),
-         max: nm ? void 0 : 0
-       }), [Jm, um] = (0, Dm.useState)(null), {
-         showPicker: Tm,
-         showChooseFriendLink: em,
-         typeNameInstead: Sm,
- ... (110 more removed lines; see GitHub link above)
+       const Qm = (0, cm.useRef)(null);
+       return (0, cm.useLayoutEffect)((() => Vm(xm).claim(Qm.current)), [xm]), (0, ym.jsx)("div", {
+         ref: Qm,
+         id: `clientGameHud-${xm}`,
+         style: {
+           display: "contents"
+         }
```

#### 9. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L237-L244` → after: `L68-L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R68) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L68-L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L68-L91) · [Before (L237-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L237-L244)

```diff
-     function om(mm, Hm, Um) {
-       if (null === mm.expiresAt) return Hm("metaInventory:noExpiry");
-       if (mm.expiresAt <= Um) return Hm("metaInventory:expired");
-       const dm = (0, nm.c)(Math.ceil((mm.expiresAt - Um) / 6e4));
-       return "blockPass" === mm.source ? Hm("metaInventory:expiresWithSeason", {
-         time: dm
-       }) : Hm("metaInventory:expiresIn", {
-         time: dm
+     function um(mm) {
+       return (0, Ym.d)(Vm(mm))
+     }
+ 
+     function Pm(mm) {
+       let {
+         children: xm,
+         placement: Qm = "bottom"
+       } = mm;
+       const am = um(Qm);
+       return am ? (0, Km.createPortal)(xm, am) : null
+     }
+     const tm = new Ym.b;
+ 
+     function Jm() {
+       const mm = (0, Ym.d)(tm);
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L247` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L94-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L94-L100) · [Before (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L247)

```diff
-     var zm = Um(10716);
+   },
+   39728: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(7666),
+       Xm = Qm(7656);
```

#### 11. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L251-L253` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L104-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L104-L109) · [Before (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L251-L253)

```diff
-         item: Hm,
-         busy: Um,
-         onAct: dm
+         children: xm,
+         showing: Qm,
+         globallyUniqueKey: Om,
+         alwaysMountChildren: nm = !1,
+         doGameplayStartStopOnShow: gm = !0,
+         keepsMovement: Ym = !1
```

#### 12. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L255-L276` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L111) · [Before (L255-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L255-L276)

```diff
-       const {
-         t: xm
-       } = (0, Lm.I)(), Am = () => {
-         dm(Hm)
-       };
-       switch (Hm.kind) {
-         case "xpBoost":
-           return (0, Zm.jsx)(km.h, {
-             className: "MetaInventoryItemAction",
-             disabled: Um,
-             onClick: Am,
-             children: xm("metaInventory:use")
-           });
-         case "giftVoucher":
-         case "gameGold":
-           return (0, Zm.jsx)(km.d, {
- ... (6 more removed lines; see GitHub link above)
+       return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
```

#### 13. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L278` → after: `L113-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L113-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L113-L140) · [Before (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L278)

```diff
-     const um = new Set;
+   },
+   13482: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Om,
+       i: () => Xm
+     });
+     let am = null;
+     const Xm = function(mm) {
+         const xm = {
+           cycle: mm,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return am = xm, () => {
+           am === xm && (am = null)
+         }
+       },
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L282-L285` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L144-L146) · [Before (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L282-L285)

```diff
-         stack: Hm,
-         busy: Um,
-         newIds: dm,
-         onAct: xm
+         zoom: xm,
+         zoomInLabel: Qm,
+         zoomOutLabel: nm
```

#### 15. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L296-L316` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L149-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L149-L155) · [Before (L296-L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L296-L316)

```diff
-         className: "MetaInventoryItem",
-         "data-click-sound": "on",
-         onClick: Rm,
-         children: [hm && (0, Zm.jsx)("span", {
-           className: "MetaInventoryItemNew",
-           children: Am("metaInventory:new")
-         }), (0, Zm.jsxs)("div", {
-           className: "MetaInventoryItemArt",
-           children: [(0, Zm.jsx)(tm.d, {
-             item: Fm
-           }), Hm.items.length > 1 && (0, Zm.jsxs)("span", {
-             className: "MetaInventoryItemCount SmallTextBold",
-             children: ["\xd7", Hm.items.length]
-           })]
-         }), (0, Zm.jsxs)("div", {
-           ...(0, km.gb)(),
- ... (5 more removed lines; see GitHub link above)
+         className: "ClientGameMapZoomControls",
+         children: [(0, Xm.jsx)("button", {
+           type: "button",
+           "aria-label": Qm,
+           disabled: xm.view.zoom >= am.e,
+           onClick: () => {
+             xm.zoomBy(Om)
```

#### 16. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L318-L332` → after: `L157-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L157-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L157-L163) · [Before (L318-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L318-L332)

```diff
-           children: [(0, Zm.jsx)("div", {
-             className: "MetaInventoryItemTitle",
-             children: bm
-           }), (0, Zm.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: am
-           }), Bm && (0, Zm.jsx)("div", {
-             className: "MetaInventoryItemDetail",
-             children: om(Fm, Am, Date.now())
-           })]
-         }), (0, Zm.jsx)("div", {
-           className: "MetaInventoryItemActionSlot",
-           "data-click-sound": "off",
-           onClick: mm => {
-             mm.stopPropagation()
+           children: "+"
+         }), (0, Xm.jsx)("button", {
+           type: "button",
+           "aria-label": nm,
+           disabled: xm.view.zoom <= 1,
+           onClick: () => {
+             xm.zoomBy(1 / Om)
```

#### 17. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L334-L338` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L165) · [Before (L334-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L334-L338)

```diff
-           children: (0, Zm.jsx)(Jm, {
-             item: Fm,
-             busy: Um,
-             onAct: xm
-           })
+           children: "\u2212"
```

#### 18. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L345` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L278) · [Before (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L345)

```diff
-         boost: Hm
+         icon: xm
```

#### 19. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L347-L349` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L280-L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L280-L282) · [Before (L347-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L347-L349)

```diff
-       const {
-         t: Um
-       } = (0, Lm.I)();
+       const Qm = (0, am.useCallback)((mm => {
+         null === mm || void 0 === mm || mm.replaceChildren((0, Xm.c)(xm))
+       }), [xm]);
```

#### 20. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L351-L355` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L284-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L284-L285) · [Before (L351-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L351-L355)

```diff
-         className: "MetaInventorySectionNote",
-         children: Um("metaInventory:running", {
-           multiplier: Hm.multiplier,
-           minutes: Math.max(1, Math.ceil(Hm.endsInMs / 6e4))
-         })
+         className: "SkyblockMapIconSlot",
+         ref: Qm
```

#### 21. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L360-L382` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L406) · [Before (L360-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L360-L382)

```diff
-       let {
-         title: Hm,
-         stacks: Um,
-         busy: dm,
-         newIds: xm,
-         onAct: Am,
-         note: Dm
-       } = mm;
-       return 0 === Um.length ? null : (0, Zm.jsxs)("section", {
-         className: "MetaInventorySection",
-         children: [(0, Zm.jsxs)("h2", {
-           className: "MetaInventorySectionTitle SmallTextBold",
-           children: [Hm, Dm]
-         }), (0, Zm.jsx)("div", {
-           className: "MetaInventoryGrid",
-           children: Um.map((mm => (0, Zm.jsx)(Tm, {
- ... (7 more removed lines; see GitHub link above)
+       return Object.hasOwn(Jm, mm) || mm.startsWith("npc_")
```

#### 22. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L385` → after: `L409-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L409-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L409-L426) · [Before (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L385)

```diff
-     function rm() {
+     function km(mm) {
+       var xm;
+       const Qm = null !== (xm = Jm[mm]) && void 0 !== xm ? xm : mm.startsWith("npc_") ? nm : bm;
+       if ("portal" !== mm) return Am(Qm, "SkyblockMapIcon");
+       const am = document.createElement("span");
+       am.className = "SkyblockMapIcon Portal";
+       const Xm = document.createElement("span");
+       return Xm.className = "SkyblockMapIconTint", Xm.style.maskImage = Xm.style.webkitMaskImage = `url("${ym}")`, am.append(Am(Qm, "SkyblockMapIconLayer"), Xm, Am(ym, "SkyblockMapIconLayer SkyblockMapIconShade")), am
+     }
+   },
+   66282: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Om
+     });
+     var am = Qm(6390),
+       Xm = Qm(1469);
+ ... (2 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L388-L399` → after: `L429-L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L429-L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L429-L460) · [Before (L388-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L388-L399)

```diff
-       } = (0, Lm.I)(), Hm = (0, am.useNavigatePreserveSearch)(), {
-         userContext: Um,
-         isUserContextUpdating: dm
-       } = (0, lm.e)(), Nm = (0, jm.B)(Um), sm = (0, jm.l)(), [Mm, Km] = (0, Dm.useState)(!1), Qm = (0, Rm.h)(), qm = (0, jm.t)();
-       (0, Dm.useEffect)((() => {
-         qm && Hm((0, Bm.h)({
-           name: Um.getPlayerName()
-         }), {
-           replace: !0
-         })
-       }), [qm, Hm, Um]);
-       const [cm, Xm] = (0, Dm.useState)(null);
+       } = (0, Xm.A)();
+       (0, am.b)(15e3, Qm);
+       const nm = Math.ceil((xm - Date.now()) / 6e4);
+       return nm <= 0 ? Om(mm.rotatesSoon) : nm < 60 ? Om(mm.rotatesMinutes, {
+         minutes: String(nm)
+       }) : Om(mm.rotatesHours, {
+         hours: String(Math.floor(nm / 60)),
+         minutes: String(nm % 60)
+       })
+     }
+   },
+   66215: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Xm
+     });
+     var am = Qm(14117);
+ ... (16 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L401` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L462)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L462) · [Before (L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L401)

```diff
-         Xm(null)
+         cm(Xm.f)
```

#### 25. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L403-L452` → after: `L464-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L464-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L464-L471) · [Before (L403-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L403-L452)

```diff
-         if (null === Nm || null !== cm) return;
-         const mm = Nm.items.filter((mm => mm.isNew));
-         Xm(mm.length < Nm.items.length ? new Set(mm.map((mm => mm.id))) : um), (0, jm.j)(Um, !0)
-       }), [Nm, cm, Um]);
-       const tm = async mm => {
-         if ("giftVoucher" !== mm.kind) {
-           if (Km(!0), "xpBoost" === mm.kind) {
-             const Hm = await (0, jm.s)(Um, mm.id);
-             Fm.h.showMessage("used" === Hm ? {
-               translationKey: "metaInventory:boostOn",
-               params: {
-                 minutes: String(mm.minutes)
-               }
-             } : {
-               translationKey: `metaInventory:useError_${Hm}`
-             })
- ... (34 more removed lines; see GitHub link above)
+         const Qm = mm.current;
+         if (!xm || !Qm) return;
+         const am = () => (0, Xm.j)(Qm.clientWidth, Qm.clientHeight, gm),
+           Ym = mm => {
+             const xm = Qm.getBoundingClientRect();
+             return {
+               x: (mm.clientX - xm.left) / xm.width,
+               y: (mm.clientY - xm.top) / xm.height
```

#### 26. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L454-L519` → after: `L473-L527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L473-L527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L473-L527) · [Before (L454-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L454-L519)

```diff
-           })
-         }), (0, Zm.jsx)("div", {
-           className: "MetaInventoryPageHeader",
-           children: (0, Zm.jsx)(km.b, {
-             onClick: Qm,
-             children: mm("general:back")
-           })
-         }), (0, Zm.jsxs)("div", {
-           className: "MetaInventoryPageBody",
-           children: [(0, Zm.jsxs)("h1", {
-             className: "MetaInventoryPageTitle FullyFancyText",
-             children: [(0, Zm.jsx)(Im.d, {}), mm("metaInventory:title")]
-           }), Tm && (0, Zm.jsx)("div", {
-             className: "MetaInventoryPageMessage",
-             children: (0, Zm.jsx)(bm.e, {})
-           }), null === Nm && !Tm && (0, Zm.jsxs)("div", {
- ... (50 more removed lines; see GitHub link above)
+           },
+           Km = new Map;
+         let ym = {
+             x: 0,
+             y: 0
+           },
+           em = !1,
+           Fm = 0;
+         const bm = mm => {
+             mm.preventDefault();
+             const xm = mm.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * mm.deltaY : mm.deltaY,
+               Qm = Ym(mm);
+             cm((mm => (0, Xm.t)(mm, Math.exp(-xm * nm), Qm.x, Qm.y, am())))
+           },
+           Vm = mm => {
+             "mouse" === mm.pointerType && 0 !== mm.button || (Km.set(mm.pointerId, Ym(mm)), 1 === Km.size && (ym = {
+ ... (39 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L522` → after: `L530-L716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L530-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L530-L716) · [Before (L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L522)

```diff
-   10716: (mm, Hm, Um) => {
+   10667: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Xm,
+       f: () => nm
+     });
+     const am = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+ ... (171 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L524-L530` → after: `L718-L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R718) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L718-L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L718-L737) · [Before (L524-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L524-L530)

```diff
-       switch (mm.kind) {
-         case "giftVoucher":
-           return `voucher:${mm.pack}`;
-         case "xpBoost":
-           return `boost:${mm.multiplier}:${mm.minutes}`;
-         case "gameGold":
-           return `gold:${mm.currency}:${mm.amount}`
+       let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof mm) {
+         if (!Number.isFinite(mm)) return "0";
+         if (Math.abs(mm) < 100) {
+           const xm = mm < 0 ? "-" : "",
+             Qm = Math.abs(mm);
+           return Qm >= 10 ? `${xm}${Qm.toFixed(1).replace(/\.0$/,"")}` : `${xm}${Qm.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         xm = BigInt(Math.floor(mm))
+       } else xm = mm;
+       const Xm = xm < 0n ? -xm : xm,
+         Om = xm < 0n ? "-" : "",
+         nm = Xm.toString();
+       if (nm.length <= Qm) return `${Om}${nm}`;
+       const gm = 3 * Math.floor((nm.length - 1) / 3);
+       if (gm < 3) return `${Om}${nm}`;
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L535-L548` → after: `L763-L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L763-L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L763-L767) · [Before (L535-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L535-L548)

```diff
-       const Hm = new Map;
-       for (const xm of mm) {
-         var Um;
-         const mm = dm(xm);
-         Hm.set(mm, [...null !== (Um = Hm.get(mm)) && void 0 !== Um ? Um : [], xm])
-       }
-       return [...Hm.entries()].map((mm => {
-         let [Hm, Um] = mm;
-         return {
-           key: Hm,
-           items: [...Um].sort(((mm, Hm) => {
-             var Um, dm;
-             return (null !== (Um = mm.expiresAt) && void 0 !== Um ? Um : 1 / 0) - (null !== (dm = Hm.expiresAt) && void 0 !== dm ? dm : 1 / 0) || mm.createdAt - Hm.createdAt
-           }))
+       const xm = Math.abs(mm),
+         Qm = mm < 0 ? "-" : "";
+       for (const {
+           threshold: am,
+           suffix: Xm
```

#### 30. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L550` → after: `L769-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L769-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L769-L775) · [Before (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L550)

```diff
-       }))
+         of Om)
+         if (xm >= am) {
+           const mm = xm / am;
+           if (mm >= 1e3) return `${Qm}${xm.toExponential(2).replace("e+","e")}`;
+           let Om;
+           return Om = mm >= 100 ? Math.floor(mm).toString() : mm >= 10 ? mm.toFixed(1).replace(/\.0$/, "") : mm.toFixed(2).replace(/\.?0+$/, ""), `${Qm}${Om}${Xm}`
+         } return `${Qm}${xm}`
```

#### 31. `bundles/bloxd.io/chunks/js/181.js` (Changed code · before: `L556` → after: `L778-L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8R778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-9be19687e43bb3312c90ac8329f5355ee1692afa2d47ac4ae9893b7e604f9bd8) · [After (L778-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/181.js#L778-L807) · [Before (L556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/181.js#L556)

```diff
-   10705: () => {}
+   23153: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   25198: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   27611: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   29312: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   31002: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   31011: mm => {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/182.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/182.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa)

#### 1. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L4)

```diff
-   10713: (mm, Hm, Um) => {
+   10691: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L7) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L7)

```diff
-       f: () => Pm
+       e: () => Ym
```

#### 3. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L9-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L9-L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L9-L12)

```diff
-     var dm = Um(5682),
-       xm = Um(4815),
-       Am = Um(5878),
-       Dm = Um(1361);
+     var am = Qm(5862),
+       Xm = Qm(4893),
+       Om = Qm(6041),
+       nm = Qm(1375);
```

#### 4. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L19) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L19)

```diff
-         const mm = (0, dm.c)(Hm.pack);
+         const mm = (0, am.b)(xm.pack);
```

#### 5. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L41) · [Before (L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L41)

```diff
-       return null === Um ? null : (0, Dm.jsx)(Am.c, {
+       return null === Qm ? null : (0, nm.jsx)(Om.d, {
```

#### 6. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L50)

```diff
-             title: (0, xm.i)(mm.pack), detail: Hm("metaInventory:voucherDetail")
+             title: (0, Xm.k)(mm.pack), detail: xm("metaInventory:voucherDetail")
```

#### 7. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L69-L105` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L69-L71) · [Before (L69-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L69-L105)

```diff
-   10716: (mm, Hm, Um) => {
-     function dm(mm) {
-       switch (mm.kind) {
-         case "giftVoucher":
-           return `voucher:${mm.pack}`;
-         case "xpBoost":
-           return `boost:${mm.multiplier}:${mm.minutes}`;
-         case "gameGold":
-           return `gold:${mm.currency}:${mm.amount}`
-       }
-     }
- 
-     function xm(mm) {
-       const Hm = new Map;
-       for (const xm of mm) {
-         var Um;
- ... (21 more removed lines; see GitHub link above)
+   10675: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => pm
```

#### 8. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L107-L116` → after: `L73-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L73-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L73-L100) · [Before (L107-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L107-L116)

```diff
-     var dm = Um(50),
-       xm = Um(1533),
-       Am = Um(1471),
-       Dm = Um(92),
-       Bm = Um(39733),
-       Pm = Um(1376),
-       Lm = Um(1946),
-       Fm = Um(2317),
-       hm = Um(1844),
-       bm = Um(1361);
+     Qm(10682);
+     var am = Qm(1349),
+       Xm = Qm.n(am),
+       Om = Qm(7907),
+       nm = Qm(54),
+       gm = Qm(727),
+       Ym = Qm(7912),
+       cm = Qm(1469),
+       Km = Qm(2196),
+       ym = Qm(1835),
+       em = Qm(1949),
+       Fm = Qm(2007),
+       bm = Qm(1934),
+       Vm = Qm(7978),
+       Dm = Qm(1394),
+       um = Qm(7333),
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L121-L123` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L104-L105) · [Before (L121-L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L121-L123)

```diff
-         onRenamed: Um,
-         passEscape: am = !1,
-         autoFocus: km = !1
+         item: xm,
+         close: Qm
```

#### 10. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L127` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L109) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L127)

```diff
-       } = (0, Am.I)(), {
+       } = (0, cm.A)(), {
```

#### 11. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L129-L163` → after: `L111-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L111-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L111-L192) · [Before (L129-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L129-L163)

```diff
-       } = (0, Pm.e)(), [Im, Nm] = (0, dm.useState)(null !== (Hm = lm.getPlayerName()) && void 0 !== Hm ? Hm : ""), [sm, pm] = (0, dm.useState)(null), [Mm, Km] = (0, dm.useState)(!1), Qm = (0, dm.useRef)(null), qm = (0, dm.useRef)(Um);
-       qm.current = Um;
-       const cm = (0, dm.useRef)(!0);
- 
-       function Xm(mm) {
-         mm !== Im && ((0, xm.m)(mm) ? (mm = (0, xm.p)(mm), pm(Rm("homePage:nameCharacters"))) : pm(null), Qm.current && (Qm.current.value = mm), Nm(mm))
-       }
-       return (0, dm.useEffect)((() => (cm.current = !0, () => {
-         cm.current = !1
-       })), []), (0, dm.useEffect)((() => {
-         var mm;
-         Nm(null !== (mm = lm.getPlayerName()) && void 0 !== mm ? mm : "")
-       }), [lm]), (0, dm.useEffect)((() => {
-         const mm = Qm.current;
-         km && mm && (mm.focus(), mm.setSelectionRange(mm.value.length, mm.value.length))
-       }), []), (0, bm.jsxs)(bm.Fragment, {
- ... (19 more removed lines; see GitHub link above)
+       } = (0, Dm.d)(), {
+         friends: Om
+       } = (0, tm.i)(), gm = (0, nm.useMemo)((() => (0, tm.e)(Om).slice(0, 5)), [Om]), [Ym, em] = (0, nm.useState)(""), [Fm, Vm] = (0, nm.useState)(null), [um, Jm] = (0, nm.useState)(null), Gm = (0, nm.useRef)(null), fm = (0, Tm.j)(), {
+         suggestions: hm,
+         loaded: Um
+       } = (0, Tm.l)({
+         selfName: Xm.getPlayerName(),
+         max: fm ? void 0 : 0
+       }), [Nm, wm] = (0, nm.useState)(null), {
+         showPicker: Im,
+         showChooseFriendLink: Em,
+         typeNameInstead: Bm,
+         chooseFriendInstead: pm
+       } = (0, Tm.f)({
+         pickerOn: fm,
+         suggestions: hm,
+ ... (66 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L165` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L194) · [Before (L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L165)

```diff
-                 Xm((0, xm.f)())
+                 lm(mm.name)
```

#### 13. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L167-L177` → after: `L196-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L196-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L196-L216) · [Before (L167-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L167-L177)

```diff
-               children: (0, bm.jsx)(hm.d, {
-                 name: "dice",
-                 className: "ChooseRandomNameIcon"
-               })
-             }), !Dm.featureFlags.canChangeName && (0, bm.jsx)("div", {
-               className: "EnterName NoInput",
-               children: (0, xm.c)(Im, !Dm.featureFlags.canSeeRealPlayerNames)
-             })]
-           }), (0, bm.jsx)(Lm.d, {
-             className: "ChooseNameButton",
-             disabled: Mm || Im === lm.getPlayerName(),
+               children: am("metaInventory:gift")
+             })
+           }, mm.name)))
+         }), !Im && (0, sm.jsxs)("div", {
+           className: "MetaInventoryGiftPopupName",
+           children: [(0, sm.jsx)(om.b, {
+             className: "MetaInventoryGiftPopupInput",
+             domRef: Gm,
+             placeholderText: am("metaInventory:giftSearch"),
+             maxLength: Pm.g,
+             ariaLabel: am("metaInventory:giftSearch"),
+             stopPropagation: !0,
+             onValueChange: mm => {
+               em(mm)
+             },
+             onEnter: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L179-L187` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L218) · [Before (L179-L187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L179-L187)

```diff
-               Im.length < xm.i ? pm(Rm("homePage:changeNameMinLengthError", {
-                 length: xm.i
-               })) : Im.length > xm.h ? pm(Rm("homePage:changeNameMaxLengthError", {
-                 length: xm.h
-               })) : (Km(!0), pm(null), (0, Bm.j)(lm, Im).then((mm => {
-                 var Hm;
-                 "changed" === mm.outcome && (null === (Hm = qm.current) || void 0 === Hm || Hm.call(qm, mm.name));
-                 cm.current && (Km(!1), "taken" === mm.outcome ? pm(Rm("homePage:nameTaken")) : "refused" === mm.outcome ? pm(mm.message) : "failed" === mm.outcome && pm(Rm((0, Bm.h)(mm.failure))))
-               })))
+               lm(Ym)
```

#### 15. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L189` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L220) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L189)

```diff
-             children: Rm("general:choose")
+             children: am("metaInventory:gift")
```

#### 16. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L191-L289` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L222-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L222-L231) · [Before (L191-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L191-L289)

```diff
-         }), sm && (0, bm.jsx)("div", {
-           className: "ChooseAccNameError",
-           children: sm
-         })]
-       })
-     }
-   },
-   39741: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => hm,
-       f: () => Fm
-     });
-     var dm = Um(1471),
-       xm = Um(92),
-       Am = Um(7861),
-       Dm = Um(1376),
- ... (83 more removed lines; see GitHub link above)
+         }), Em && (0, sm.jsx)(Sm.d, {
+           disabled: null !== Fm,
+           onClick: () => {
+             em(""), Jm(null), pm()
+           }
+         }), null !== um && (0, sm.jsxs)("div", {
+           className: "MetaInventoryGiftPopupError SmallTextBold",
+           children: [(0, sm.jsx)(ym.d, {
+             name: "triangle-exclamation"
+           }), " ", um]
```

#### 17. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L293-L296` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L235) · [Before (L293-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L293-L296)

```diff
-     var Zm = Um(10938),
-       Cm = Um(7657),
-       nm = Um(1988),
-       om = Um(10817);
+     var fm = Qm(6017);
```

#### 18. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L299-L347` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L238-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L238-L244) · [Before (L299-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L299-L347)

```diff
-       return nm.d.setProfileVisibility(mm, Hm, Um)
-     }
-     var Jm = Um(10812),
-       um = Um(2746),
-       Tm = Um(7189),
-       em = Um(92),
-       Sm = Um(7679),
-       rm = Um(39730);
- 
-     function gm(mm) {
-       let {
-         player: Hm,
-         isEditing: Um,
-         onEdit: dm,
-         onClose: xm,
-         onRenamed: Am
- ... (33 more removed lines; see GitHub link above)
+       if (null === mm.expiresAt) return xm("metaInventory:noExpiry");
+       if (mm.expiresAt <= Qm) return xm("metaInventory:expired");
+       const am = (0, fm.c)(Math.ceil((mm.expiresAt - Qm) / 6e4));
+       return "blockPass" === mm.source ? xm("metaInventory:expiresWithSeason", {
+         time: am
+       }) : xm("metaInventory:expiresIn", {
+         time: am
```

#### 19. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L350-L354` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L247) · [Before (L350-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L350-L354)

```diff
-     var ym = Um(1321),
-       Em = Um(4824),
-       Vm = Um(39739),
-       Wm = Um(2202);
-     const Om = 3e3;
+     var Um = Qm(10693);
```

#### 20. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L358-L361` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L251-L253) · [Before (L358-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L358-L361)

```diff
-         previewRef: Hm,
-         isProfileLoading: Um,
-         isPageReady: xm,
-         onClosed: Am
+         item: xm,
+         busy: Qm,
+         onAct: am
```

#### 21. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L365-L373` → after: `L257-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L257-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L257-L274) · [Before (L365-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L365-L373)

```diff
-       } = (0, qm.I)(), {
-         userContext: Bm
-       } = (0, am.e)(), Pm = (0, ym.h)(), Lm = (0, dm.useRef)(null);
-       (0, dm.useEffect)((() => {
-         var mm;
-         const Um = Lm.current;
-         !Pm && Um && (Lm.current = null, null !== (mm = Hm.current) && void 0 !== mm && mm.isReady() && Hm.current.setAllCosmetics(Bm.getPlayerCosmetics()), Um.whenSaved().then((mm => {
-           "saved" === mm ? Am() : "failed" === mm && Wm.h.showMessage({
-             translationKey: "homePage:saveOutfitFailed"
+       } = (0, cm.A)(), Om = () => {
+         am(xm)
+       };
+       switch (xm.kind) {
+         case "xpBoost":
+           return (0, sm.jsx)(bm.l, {
+             className: "MetaInventoryItemAction",
+             disabled: Qm,
+             onClick: Om,
+             children: Xm("metaInventory:use")
+           });
+         case "giftVoucher":
+         case "gameGold":
+           return (0, sm.jsx)(bm.f, {
+             className: "MetaInventoryItemAction",
+             disabled: Qm,
+ ... (2 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L375-L403` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L276) · [Before (L375-L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L375-L403)

```diff
-         })))
-       }), [Pm]);
-       const Fm = () => {
-           Lm.current = (0, Vm.e)(), (0, Em.d)("profile")
-         },
-         hm = (0, dm.useRef)(null);
-       return (0, dm.useEffect)((() => {
-         Pm && (hm.current = null)
-       }), [Pm]), (0, dm.useEffect)((() => {
-         if (!xm || null === hm.current) return;
-         const mm = setTimeout((() => {
-           var mm;
-           const Hm = performance.now() - (null !== (mm = hm.current) && void 0 !== mm ? mm : -1 / 0);
-           hm.current = null, Hm <= Om && Fm()
-         }), 0);
-         return () => {
- ... (13 more removed lines; see GitHub link above)
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L405-L408` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L278) · [Before (L405-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L405-L408)

```diff
-     var Gm = Um(2951),
-       wm = Um(3076),
-       Ym = Um(39741),
-       im = Um(1544);
+     const wm = new Set;
```

#### 24. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L412` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L282-L285) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L412)

```diff
-         mode: Hm
+         stack: xm,
+         busy: Qm,
+         newIds: am,
+         onAct: Xm
```

#### 25. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L416-L423` → after: `L289-L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L289-L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L289-L303) · [Before (L416-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L416-L423)

```diff
-       } = (0, qm.I)(), [xm, Am] = (0, dm.useState)(!1);
-       return "prominent" === Hm ? (0, tm.jsxs)(im.d, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
-         className: "PlayerProfileLogin PlayerProfileLoginProminent",
-         children: [(0, tm.jsxs)("div", {
-           className: "PlayerProfileLoginHeadline",
+       } = (0, cm.A)(), [gm, Ym] = (0, nm.useState)(!1), [Km] = xm.items, ym = xm.items.some((mm => am.has(mm.id))), {
+         title: em,
+         detail: Fm
+       } = (0, rm.e)(Km, Om), Vm = () => {
+         Ym((mm => !mm))
+       };
+       return (0, sm.jsxs)("div", {
+         className: "MetaInventoryItem",
+         "data-click-sound": "on",
+         onClick: Vm,
+         children: [ym && (0, sm.jsx)("span", {
+           className: "MetaInventoryItemNew",
+           children: Om("metaInventory:new")
+         }), (0, sm.jsxs)("div", {
+           className: "MetaInventoryItemArt",
```

#### 26. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L425-L581` → after: `L305-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L305-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L305-L308) · [Before (L425-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L425-L581)

```diff
-             name: "triangle-exclamation",
-             className: "PlayerProfileLoginHeadlineIcon"
-           }), Um("socialBar:logInToSaveProgress")]
-         }), (0, tm.jsx)("div", {
-           className: "PlayerProfileLoginBody SmallTextLight",
-           children: Um("savePrompt:popupBodyNoMinutes")
-         }), (0, tm.jsx)(wm.d, {
-           showProgressUpdateMessage: !0
-         }), (0, tm.jsx)(Ym.c, {
-           className: "PlayerProfileLoginSignOut"
-         })]
-       }) : (0, tm.jsxs)("div", {
-         className: "PlayerProfileLogin PlayerProfileLoginQuiet",
-         children: [(0, tm.jsxs)(im.d, {
-           as: "button",
-           level: 3,
- ... (141 more removed lines; see GitHub link above)
+             item: Km
+           }), xm.items.length > 1 && (0, sm.jsxs)("span", {
+             className: "MetaInventoryItemCount SmallTextBold",
+             children: ["\xd7", xm.items.length]
```

#### 27. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L601` → after: `L311-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L311-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L311-L317) · [Before (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L601)

```diff
-           className: "PlayerProfileStatText",
+           ...(0, bm.ib)(),
+           "data-pad-focusable": !0,
+           "aria-expanded": gm,
+           className: "MetaInventoryItemText",
+           onClick: mm => {
+             mm.stopPropagation(), Vm()
+           },
```

#### 28. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L603` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L319) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L603)

```diff
-             className: "PlayerProfileStatLabel SmallTextLight",
+             className: "MetaInventoryItemTitle",
```

#### 29. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L606` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L322) · [Before (L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L606)

```diff
-             className: "PlayerProfileStatValue",
+             className: "MetaInventoryItemDetail",
```

#### 30. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L617` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L345) · [Before (L617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L617)

```diff
-         profile: Um
+         boost: xm
```

#### 31. `bundles/bloxd.io/chunks/js/182.js` (Changed code · before: `L620-L627` → after: `L348-L354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3faR348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb422f90e3b05bc580d919d0382f20ff925140e0bc74002c045f3431b9ac3fa) · [After (L348-L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/182.js#L348-L354) · [Before (L620-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/182.js#L620-L627)

```diff
-         t: dm,
-         selectedLanguage: xm
-       } = (0, qm.I)();
-       let Am = dm("homePage:profileUnknown");
-       if (Um.lastOnline) {
-         const mm = (0, qm.s)(xm.code, "homePage:profileTimeAgo");
-         Am = dm("homePage:profileTimeAgo", {
-           time: (0, BH.O)(mm, Um.lastOnline, Date.now())
+         t: Qm
+       } = (0, cm.A)();
+       return (0, sm.jsx)("span", {
+         className: "MetaInventorySectionNote",
+         children: Qm("metaInventory:running", {
+           multiplier: xm.multiplier,
+           minutes: Math.max(1, Math.ceil(xm.endsInMs / 6e4))
```
