# Changed — Bundle Modifications Report (Part 097 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `97 / 182` (**338** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 096](part-096.md) · [Part 098 →](part-098.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 13. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L89-L94` → after: `L945-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR945) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L945-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L945-L962) · [Before (L89-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L89-L94)

```diff
-           if (vh._audioUnlocked) return;
-           null === (xh = vh._autoResume) || void 0 === xh || xh.call(vh);
-           const Vh = hh.createBufferSource();
-           Vh.buffer = bh, Vh.connect(hh.destination), Vh.start(0), hh.resume().catch((() => {})), Vh.onended = () => {
-             Vh.disconnect(0), vh._audioUnlocked = !0, Bh.abort();
-             for (const hh of vh._howls) hh._emit("unlock")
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

#### 14. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L97-L98` → after: `L996-L997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR996) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L996-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L996-L997) · [Before (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L97-L98)

```diff
-         Zh = () => {
-           Xh(), Vh()
+         onAfterRender(mm) {
+           Xm.onAfterRender(Qm, mm)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L100-L115` → after: `L999-L1007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR999) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L999-L1007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L999-L1007) · [Before (L100-L115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L100-L115)

```diff
-         Rh = bh => {
-           if (Xh(), "inTap" === xh) {
-             if ("running" === hh.state) return;
-             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), Vh()
-           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
-             xh = "inTap", Vh()
-           })))
-         };
-       for (const kh of ["touchstart", "touchend"]) document.addEventListener(kh, Zh, {
-         capture: !0,
-         signal: Bh.signal
-       });
-       for (const kh of Oh.b) document.addEventListener(kh, Rh, {
-         capture: !0,
-         signal: Bh.signal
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L117-L118` → after: `L1009-L1114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1009-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1009-L1114) · [Before (L117-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L117-L118)

```diff
-     let Kh = 0;
-     const mh = null === (xh = vh._autoSuspend) || void 0 === xh ? void 0 : xh.bind(Vh.Howler);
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

#### 17. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L121-L131` → after: `L1117-L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1117-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1117-L1121) · [Before (L121-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L121-L131)

```diff
-       Qh();
-       const {
-         ctx: hh,
-         masterGain: bh
-       } = vh;
-       return hh && bh ? {
-         ctx: hh,
-         destination: bh,
-         holdAwake: hh => {
-           var bh, Bh;
-           (Kh += hh ? 1 : -1, hh) ? null === (bh = vh._autoResume) || void 0 === bh || bh.call(vh): null === (Bh = vh._autoSuspend) || void 0 === Bh || Bh.call(vh)
+       let mm, xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm.h;
+       const Qm = new Fm(xm);
+       return {
+         onCreate(xm) {
+           mm = xm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L133-L144` → after: `L1123-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1123-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1123-L1127) · [Before (L133-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L133-L144)

```diff
-         sleep: () => {
-           var bh;
-           if (Kh > 0 || "suspending" === vh.state || "running" !== hh.state) return;
-           lh(), null === (bh = vh._autoSuspend) || void 0 === bh || bh.call(vh);
-           const Bh = vh._suspendTimer;
-           if (null === Bh || void 0 === Bh) return;
-           clearTimeout(Bh), vh._suspendTimer = null, vh.state = "suspending";
-           const xh = () => {
-             var hh, bh;
-             (vh.state = "suspended", vh._resumeAfterSuspend) && (delete vh._resumeAfterSuspend, null === (hh = vh._autoResume) || void 0 === hh || hh.call(vh), null === (bh = vh._autoSuspend) || void 0 === bh || bh.call(vh))
-           };
-           hh.suspend().then(xh, xh)
+         onReceivedMessageFromServer(xm, Xm) {
+           xm === am && Qm.Dy(mm, Xm)
+         },
+         Py() {
+           Qm.Py(mm)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L146-L147` → after: `L1129-L1132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1129-L1132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1129-L1132) · [Before (L146-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L146-L147)

```diff
-         wake: Ch
-       } : null
+         onClose() {
+           Qm.dispose()
+         }
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L150-L151` → after: `L1143-L1148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1143-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1143-L1148) · [Before (L150-L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L150-L151)

```diff
-     function lh() {
-       vh._suspendTimer && (clearTimeout(vh._suspendTimer), vh._suspendTimer = null)
+     function Xm(mm, xm, Qm) {
+       return {
+         at: mm,
+         colours: [xm, Qm],
+         alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L154-L158` → after: `L1154-L1233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1154-L1233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1154-L1233) · [Before (L154-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L154-L158)

```diff
-     function Ch() {
-       const hh = vh.ctx;
-       if (hh && "running" !== hh.state) {
-         if ("suspending" === vh.state) return vh._resumeAfterSuspend = !0, void hh.resume().catch((() => {}));
-         lh(), hh.resume().then(Yh, (() => {}))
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

#### 22. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L163` → after: `L1246-L1247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1246-L1247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1246-L1247) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L163)

```diff
-       "suspending" !== vh.state ? Yh() : vh._resumeAfterSuspend = !0
+       return "undefined" !== typeof window && (mm = (0, Xm.isMobile)(), xm = (0, am.d)(), mm && null !== xm && Om.has(xm));
+       var mm, xm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L166-L170` → after: `L1266-L1268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1266-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1266-L1268) · [Before (L166-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L166-L170)

```diff
-     function Yh() {
-       var hh;
-       vh.state = "running";
-       for (const bh of vh._howls) bh._emit("resume");
-       null === (hh = vh._autoSuspend) || void 0 === hh || hh.call(vh)
+     function gm(mm) {
+       const xm = am.k[mm];
+       return !!xm && mm !== am.d && !xm.model && !xm.ly && !1 !== xm.solid && !xm.pE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L173-L175` → after: `L1446-L1476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR1446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L1446-L1476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/134.js#L1446-L1476) · [Before (L173-L175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/134.js#L173-L175)

```diff
-     function Qh() {
-       var hh;
-       (vh.volume(), vh.ctx && vh.autoUnlock) && (null === (hh = vh._unlockAudio) || void 0 === hh || hh.call(vh))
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/135.js#L2)

```diff
- export const ids = [134, 135, 264];
+ export const ids = [135];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L4) · [Before (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L17)

```diff
-   14125: (hh, bh, Bh) => {
-     async function xh(hh) {
-       const bh = await fetch(hh, {
-         priority: "low"
-       });
-       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
-       const Bh = bh.body.getReader();
-       for (; !(await Bh.read()).done;);
-     }
-     Bh.d(bh, {
-       c: () => xh
-     })
-   },
-   8465: (hh, bh, Bh) => {
+   8598: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L28-L30` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L15-L17) · [Before (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/135.js#L28-L30)

```diff
-     var xh, Vh = Bh(8467),
-       kh = Bh(1123),
-       Oh = Bh(7675);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L36` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L23) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/135.js#L36)

```diff
-       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L48` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L35) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/135.js#L48)

```diff
-       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
+       Xm.gain.setValueAtTime(gm._muted ? 0 : null !== (mm = gm._volume) && void 0 !== mm ? mm : 1, am.currentTime), Xm.connect(am.destination), gm.ctx = am, gm.masterGain = Xm, null === (xm = gm._setup) || void 0 === xm || xm.call(gm)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L92` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L79) · [Before (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/135.js#L92)

```diff
-     }, (0, Oh.g)() && (vh._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L117` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L104) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/135.js#L117)

```diff
-           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L190` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/135.js#L177) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/135.js#L190)

```diff
-     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L2)

```diff
- export const ids = [134, 136, 137];
+ export const ids = [135, 136, 266];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L106` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L4) · [Before (L4-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L106)

```diff
-   39497: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       countDecodesAs: () => Wh,
-       decodedAudio: () => Th
-     });
-     var xh = Bh(6461),
-       Vh = Bh(1876),
-       kh = Bh(8465);
-     const Oh = kh.Howler,
-       vh = new Map;
-     let Zh = 0;
-     const Rh = {
-         song: 0,
-         sound: 0
-       },
-       nh = new WeakMap,
- ... (87 more removed lines; see GitHub link above)
+   14101: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L111` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L9) · [Before (L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L111)

```diff
-       if (!bh.ok) throw new Error(`Fetching ${hh} failed: HTTP ${bh.status}`);
+       if (!xm.ok) throw new Error(`Fetching ${mm} failed: HTTP ${xm.status}`);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L116` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L14) · [Before (L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L116)

```diff
-       c: () => xh
+       b: () => am
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L119` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L17) · [Before (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L119)

```diff
-   8465: (hh, bh, Bh) => {
+   8598: (mm, xm, Qm) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L130-L132` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L28-L30) · [Before (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L130-L132)

```diff
-     var xh, Vh = Bh(8467),
-       kh = Bh(1123),
-       Oh = Bh(7675);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L138` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L36) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L138)

```diff
-       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L150` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L48) · [Before (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L150)

```diff
-       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
+       Xm.gain.setValueAtTime(gm._muted ? 0 : null !== (mm = gm._volume) && void 0 !== mm ? mm : 1, am.currentTime), Xm.connect(am.destination), gm.ctx = am, gm.masterGain = Xm, null === (xm = gm._setup) || void 0 === xm || xm.call(gm)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L194` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L92) · [Before (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L194)

```diff
-     }, (0, Oh.g)() && (vh._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L219` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L117) · [Before (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L219)

```diff
-           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L292` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L190) · [Before (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L292)

```diff
-     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L296` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L194) · [Before (L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L296)

```diff
-   14156: (hh, bh, Bh) => {
+   14123: (mm, xm, Qm) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L303` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L201) · [Before (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L303)

```diff
-         Zh: Oh = () => !1
+         bQ: nm = () => !1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L317` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L215) · [Before (L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L317)

```diff
-       e: () => xh
+       d: () => am
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L320` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L218) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L320)

```diff
-   14167: (hh, bh, Bh) => {
+   14132: (mm, xm, Qm) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L322-L323` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L220) · [Before (L322-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L322-L323)

```diff
-       b: () => vh,
-       d: () => Oh,
+       e: () => gm,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L325` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L222-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L222-L223) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L325)

```diff
-       k: () => Vh
+       j: () => Om,
+       l: () => Xm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L378` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L276) · [Before (L378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L378)

```diff
-   39501: (hh, bh, Bh) => {
+   14127: (mm, xm, Qm) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L380` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L278-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L278-L280) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L380)

```diff
-       c: () => xh
+       d: () => em,
+       f: () => Fm,
+       h: () => bm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L382-L392` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L282-L284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L282-L284) · [Before (L382-L392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L382-L392)

```diff
-     const xh = new Set(["gunSemiAutomatic", "gunSubmachineGun", "gunShotgun", "gunRifle", "gunPistol", "gunMisc", "step", "dig", "randomItems", "randomExp", "randomCash", "randomFallsmall", "note", "rpg", "phoneAndMoney"])
-   },
-   14162: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Wh,
-       c: () => Th,
-       f: () => Hh
-     });
-     var xh = Bh(19),
-       Vh = Bh(1230),
-       kh = Bh(14167),
+     var am = Qm(16),
+       Xm = Qm(1238),
+       Om = Qm(14132),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L394` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R286) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L286) · [Before (L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L394)

```diff
-       vh = Bh(913);
+       gm = Qm(922);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L398` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L290) · [Before (L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L398)

```diff
-           (0, Vh.e)(bh(), (() => {
+           (0, Xm.b)(xm(), (() => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L402` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L294) · [Before (L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L402)

```diff
-         kh = Oh.i.subscribe("appManagerUpdated|gameState", (bh => {
+         Om = nm.k.subscribe("appManagerUpdated|gameState", (xm => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L412` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L304) · [Before (L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L412)

```diff
-             return (0, Vh.h)(Bh) || "inGame" === Bh && !hh.settled
+             return (0, Xm.d)(Qm) || "inGame" === Qm && !mm.settled
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L427` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L319) · [Before (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L427)

```diff
-           Oh.i.unsubscribe(kh)
+           nm.k.unsubscribe(Om)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L431-L433` → after: `L323-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R323) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L323-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L323-L325) · [Before (L431-L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L431-L433)

```diff
-     const Rh = () => xh.d.get("gameState"),
-       nh = Zh(kh.h, Rh, vh.h),
-       oh = Zh(kh.k, Rh, vh.h),
+     const cm = () => am.e.get("gameState"),
+       Km = Ym(Om.j, cm, gm.d),
+       ym = Ym(Om.l, cm, gm.d),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L438` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L330) · [Before (L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L438)

```diff
-   14142: (hh, bh, Bh) => {
+   14111: (mm, xm, Qm) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L440` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L332) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L440)

```diff
-       c: () => vh,
+       d: () => gm,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L443-L446` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L335-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L335-L338) · [Before (L443-L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L443-L446)

```diff
-     var xh = Bh(14148),
-       Vh = Bh(14125),
-       kh = Bh(8465),
-       Oh = Bh(14156);
+     var am = Qm(14117),
+       Xm = Qm(14101),
+       Om = Qm(8598),
+       nm = Qm(14123);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L459` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L351) · [Before (L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L459)

```diff
-           const Bh = vh((0, xh.r)(bh).src, hh.canPlay);
+           const Qm = gm((0, am.s)(xm).src, mm.canPlay);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L467` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L359) · [Before (L467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L467)

```diff
-         const [nh, oh] = null !== (vh = [...xh.b].find((hh => {
+         const [Km, ym] = null !== (gm = [...am.d].find((mm => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L470` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L362) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L470)

```diff
-         }))) && void 0 !== vh ? vh : [void 0, []];
+         }))) && void 0 !== gm ? gm : [void 0, []];
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L475` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L367) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L475)

```diff
-         Rh.length > 0 && (0, Oh.e)(Rh, hh)
+         cm.length > 0 && (0, nm.d)(cm, mm)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L478-L479` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L370-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L370-L371) · [Before (L478-L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L478-L479)

```diff
-       ...Bh(14162).b,
-       fetchFile: Vh.c,
+       ...Qm(14127).d,
+       fetchFile: Xm.b,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L483-L503` → after: `L375-L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L375-L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L375-L385) · [Before (L483-L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L483-L503)

```diff
-   39509: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => mh,
-       e: () => Xh,
-       h: () => fh
-     });
-     var xh = Bh(2275),
-       Vh = Bh(8465);
-     const kh = {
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

#### 36. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L508-L564` → after: `L389-L417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L389-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/136.js#L389-L417) · [Before (L508-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/136.js#L508-L564)

```diff
-       Th = !1,
-       Hh = !1;
- 
-     function th(hh) {
-       return Math.min(2e4, hh.sampleRate / 2)
-     }
- 
-     function fh(hh) {
-       Th = hh, Kh()
-     }
- 
-     function Xh(hh) {
-       hh !== Hh && (0, xh.m)("audio") && (0, xh.h)("audio", "lava: muffle " + (hh ? "on" : "off")), Hh = hh, Kh()
-     }
- 
-     function Kh() {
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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/137.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/137.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [134, 137];
+ export const ids = [135, 137, 138];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L4)

```diff
-   39497: (hh, bh, Bh) => {
+   39471: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L9-L11)

```diff
-     var xh = Bh(6461),
-       Vh = Bh(1876),
-       kh = Bh(8465);
+     var am = Qm(6644),
+       Xm = Qm(1117),
+       Om = Qm(8598);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L50)

```diff
-               Zh += kh - (null !== (xh = null === (Vh = vh.get(bh)) || void 0 === Vh ? void 0 : Vh.bytes) && void 0 !== xh ? xh : 0), vh.set(bh, {
+               Ym += Om - (null !== (am = null === (Xm = gm.get(xm)) || void 0 === Xm ? void 0 : Xm.bytes) && void 0 !== am ? am : 0), gm.set(xm, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L52)

```diff
-                 songBuffer: th(hh) ? Bh : null
+                 songBuffer: Vm(mm) ? Qm : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L67-L68` → after: `L67-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L67-L68) · [Before (L67-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L67-L68)

```diff
-       return "song" === nh.get(hh) && (0, Vh.k)("userAgentData" in navigator, navigator.userAgent)
-     }(0, xh.h)(Th);
+       return "song" === Km.get(mm) && (0, Xm.i)("userAgentData" in navigator, navigator.userAgent)
+     }(0, am.g)(Fm);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L106` → after: `L106-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L106-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L106-L119) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L106)

```diff
-   8465: (hh, bh, Bh) => {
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L117-L119` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L130-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L130-L132) · [Before (L117-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L117-L119)

```diff
-     var xh, Vh = Bh(8467),
-       kh = Bh(1123),
-       Oh = Bh(7675);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L125` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L138) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L125)

```diff
-       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L137` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L150) · [Before (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L137)

```diff
-       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
+       Xm.gain.setValueAtTime(gm._muted ? 0 : null !== (mm = gm._volume) && void 0 !== mm ? mm : 1, am.currentTime), Xm.connect(am.destination), gm.ctx = am, gm.masterGain = Xm, null === (xm = gm._setup) || void 0 === xm || xm.call(gm)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L181` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L194) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L181)

```diff
-     }, (0, Oh.g)() && (vh._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L206` → after: `L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L219) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L206)

```diff
-           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/137.js` (Changed code · before: `L279` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-12067c17c24192b5589ccdb33c3ffd2c08961153162e90a38cc3a7d98d7157d4) · [After (L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/137.js#L292) · [Before (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/137.js#L279)

```diff
-     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/138.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/138.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [134, 138];
+ export const ids = [135, 138];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L4)

```diff
-   42673: (hh, bh, Bh) => {
+   39471: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L6)

```diff
-       recoverAudio: () => vh
+       countDecodesAs: () => em,
+       decodedAudio: () => Fm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L8-L11` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L9-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L9-L32) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L8-L11)

```diff
-     var xh = Bh(1123),
-       Vh = Bh(8465),
-       kh = Bh(7675);
-     let Oh = null;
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L14-L31` → after: `L35-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L35-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L35-L103) · [Before (L14-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L14-L31)

```diff
-       var bh;
-       const Bh = Vh.howlerOutput.ctx;
-       if (!Bh) return;
-       if (null === (bh = Oh) || void 0 === bh || bh.abort(), Oh = null, "hidden" !== document.visibilityState && ("running" === Bh.state ? (0, Vh.howlerResumed)() : (0, Vh.resumeHowler)(), hh()), "running" === Bh.state) return;
-       const vh = new AbortController;
-       Oh = vh;
-       const Zh = hh => {
-         "running" !== Bh.state ? (0, xh.c)(hh.timeStamp, Vh.resumeHowler) : vh.abort()
-       };
-       for (const xh of kh.c) document.addEventListener(xh, Zh, {
-         capture: !0,
-         signal: vh.signal
-       });
-       Bh.addEventListener("statechange", (() => {
-         "running" === Bh.state && vh.abort()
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L34` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L106) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L34)

```diff
-   8465: (hh, bh, Bh) => {
+   8598: (mm, xm, Qm) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L45-L47` → after: `L117-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L117-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L117-L119) · [Before (L45-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L45-L47)

```diff
-     var xh, Vh = Bh(8467),
-       kh = Bh(1123),
-       Oh = Bh(7675);
+     var am, Xm = Qm(8603),
+       Om = Qm(1139),
+       nm = Qm(7856);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L53` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L125) · [Before (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L53)

```diff
-       if (vh.ctx || !vh.usingWebAudio || "undefined" === typeof AudioContext || !(0, Oh.g)()) return;
+       if (gm.ctx || !gm.usingWebAudio || "undefined" === typeof AudioContext || !(0, nm.h)()) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L65` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L137) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L65)

```diff
-       Vh.gain.setValueAtTime(vh._muted ? 0 : null !== (hh = vh._volume) && void 0 !== hh ? hh : 1, xh.currentTime), Vh.connect(xh.destination), vh.ctx = xh, vh.masterGain = Vh, null === (bh = vh._setup) || void 0 === bh || bh.call(vh)
+       Xm.gain.setValueAtTime(gm._muted ? 0 : null !== (mm = gm._volume) && void 0 !== mm ? mm : 1, am.currentTime), Xm.connect(am.destination), gm.ctx = am, gm.masterGain = Xm, null === (xm = gm._setup) || void 0 === xm || xm.call(gm)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L109` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L181) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L109)

```diff
-     }, (0, Oh.g)() && (vh._unlockAudio = () => {
+     }, (0, nm.h)() && (gm._unlockAudio = () => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L134` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L206) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L134)

```diff
-           } else "afterPaint" === xh && (xh = "queued", (0, kh.c)(bh.timeStamp, (() => {
+           } else "afterPaint" === am && (am = "queued", (0, Om.b)(xm.timeStamp, (() => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/138.js` (Changed code · before: `L207` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383adR279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-468f6c5b226b132ecfb5750921d44a837e8e49fd82f3b66158a1a840b45383ad) · [After (L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/138.js#L279) · [Before (L207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/138.js#L207)

```diff
-     mh && (vh._autoSuspend = () => Kh > 0 ? Vh.Howler : mh()), Promise.all([Bh.e(265), Bh.e(264)]).then((() => Bh(14119))).catch((hh => {
+     tm && (gm._autoSuspend = () => Pm > 0 ? Xm.Howler : tm()), Promise.all([Qm.e(267), Qm.e(266)]).then((() => Qm(14093))).catch((mm => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/139.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/139.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L2) · [Before (L3)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/139.js#L3)

```diff
- export const ids = [139];
+ export const ids = [135, 139];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L5-L9` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L4-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L4-L21) · [Before (L5-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/139.js#L5-L9)

```diff
-   8467: (hh, bh, Bh) => {
-     var xh;
-     ! function() {
-       var Vh = function() {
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L11-L163` → after: `L23-L106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L23-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L23-L106) · [Before (L11-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/139.js#L11-L163)

```diff
-       Vh.prototype = {
-         init: function() {
-           var hh = this || kh;
-           return hh._counter = 1e3, hh._html5AudioPool = [], hh.html5PoolSize = 10, hh._codecs = {}, hh._howls = [], hh._muted = !1, hh._volume = 1, hh._canPlayEvent = "canplaythrough", hh._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, h … [truncated]
-         },
-         volume: function(hh) {
-           var bh = this || kh;
-           if (hh = parseFloat(hh), bh.ctx || Th(), "undefined" !== typeof hh && hh >= 0 && hh <= 1) {
-             if (bh._volume = hh, bh._muted) return bh;
-             bh.usingWebAudio && bh.masterGain.gain.setValueAtTime(hh, kh.ctx.currentTime);
-             for (var Bh = 0; Bh < bh._howls.length; Bh++)
-               if (!bh._howls[Bh]._webAudio)
-                 for (var xh = bh._howls[Bh]._getSoundIds(), Vh = 0; Vh < xh.length; Vh++) {
-                   var Oh = bh._howls[Bh]._soundById(xh[Vh]);
-                   Oh && Oh._node && (Oh._node.volume = Oh._volume * hh)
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L165-L168` → after: `L108-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L108-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L108-L136) · [Before (L165-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/139.js#L165-L168)

```diff
-       };
-       var kh = new Vh,
-         Oh = function(hh) {
-           hh.src && 0 !== hh.src.length ? this.init(hh) : console.error("An array of source files must be passed with any new Howl.")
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L170-L266` → after: `L138-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L138-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L138-L172) · [Before (L170-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/139.js#L170-L266)

```diff
-       Oh.prototype = {
-         init: function(hh) {
-           var bh = this;
-           return kh.ctx || Th(), bh._autoplay = hh.autoplay || !1, bh._format = "string" !== typeof hh.format ? hh.format : [hh.format], bh._html5 = hh.html5 || !1, bh._muted = hh.mute || !1, bh._loop = hh.loop || !1, bh._pool = hh.pool || 5, bh._preload = "boolean" !== typeof hh … [truncated]
-             method: hh.xhr && hh.xhr.method ? hh.xhr.method : "GET",
-             headers: hh.xhr && hh.xhr.headers ? hh.xhr.headers : null,
-             withCredentials: !(!hh.xhr || !hh.xhr.withCredentials) && hh.xhr.withCredentials
-           }, bh._duration = 0, bh._state = "unloaded", bh._sounds = [], bh._endTimers = {}, bh._queue = [], bh._playLock = !1, bh._onend = hh.onend ? [{
-             fn: hh.onend
-           }] : [], bh._onfade = hh.onfade ? [{
-             fn: hh.onfade
-           }] : [], bh._onload = hh.onload ? [{
-             fn: hh.onload
-           }] : [], bh._onloaderror = hh.onloaderror ? [{
-             fn: hh.onloaderror
-           }] : [], bh._onplayerror = hh.onplayerror ? [{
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L268-L891` → after: `L174-L188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L174-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L174-L188) · [Before (L268-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/139.js#L268-L891)

```diff
-           if (!(Rh >= Th)) {
-             var th = vh._node;
-             if (Bh._webAudio) {
-               var fh = function() {
-                 Bh._playLock = !1, Hh(), Bh._refreshBuffer(vh);
-                 var hh = vh._muted || Bh._muted ? 0 : vh._volume;
-                 th.gain.setValueAtTime(hh, kh.ctx.currentTime), vh._playStart = kh.ctx.currentTime, "undefined" === typeof th.bufferSource.start ? vh._loop ? th.bufferSource.noteGrainOn(0, Rh, 86400) : th.bufferSource.noteGrainOn(0, Rh, nh) : vh._loop ? th.bufferSource.start(0, R … [truncated]
-                   Bh._emit("play", vh._id), Bh._loadQueue()
-                 }), 0)
-               };
-               "running" === kh.state && "interrupted" !== kh.ctx.state ? fh() : (Bh._playLock = !0, Bh.once("resume", fh), Bh._clearTimer(vh._id))
-             } else {
-               var Xh = function() {
-                 th.currentTime = Rh, th.muted = vh._muted || Bh._muted || kh._muted || th.muted, th.volume = vh._volume * kh.volume(), th.playbackRate = vh._rate;
-                 try {
-                   var xh = th.play();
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/139.js` (Changed code · before: `L893` → after: `L190-L209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226R190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-353b7d2bd7e50ec8c9af91304c649bb40cd2551e3c83add06de35daf1a810226) · [After (L190-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/139.js#L190-L209) · [Before (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/139.js#L893)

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

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/140.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/140.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L4-L214` → after: `L5-L163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L5-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L5-L163) · [Before (L4-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/140.js#L4-L214)

```diff
-   8484: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Wh
-     });
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(1835),
-       Oh = Bh(1937),
-       vh = Bh(5793),
-       Zh = Bh(810),
-       Rh = Bh(5768),
-       nh = Bh(7014),
-       oh = Bh(1364);
- 
-     function Wh(hh) {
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

#### 2. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L216-L280` → after: `L165-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L165-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L165-L782) · [Before (L216-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/140.js#L216-L280)

```diff
-       }), [Bh, ...bh]);
-       return [vh, (0, xh.useCallback)((hh => {
-         Zh((bh => "loaded" === bh.status ? {
-           status: "loaded",
-           data: hh(bh.data)
-         } : bh))
-       }), [])]
-     }
- 
-     function kh(hh, bh, Bh, xh) {
-       return Vh(hh, bh, Bh, xh)[0]
-     }
- 
-     function Oh() {
-       for (var hh = arguments.length, bh = new Array(hh), Bh = 0; Bh < hh; Bh++) bh[Bh] = arguments[Bh];
-       return bh.some((hh => "error" === hh.status)) ? "error" : bh.some((hh => "loading" === hh.status)) ? "loading" : "ready"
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L282-L285` → after: `L784-L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R784) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L784-L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L784-L789) · [Before (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/140.js#L282-L285)

```diff
-         for (let Zh = Vh.exec(hh); Zh; Zh = Vh.exec(hh)) {
-           const Bh = Wh(hh, bh, Zh.index) - Zh.index;
-           if (Zh[0] = Zh[0].slice(Bh), Zh.index += Bh, kh.push(Zh), !bh.global) break;
-           Vh.lastIndex = Oh(Zh)
+         for (var Om = am._getSoundIds(Qm), nm = 0; nm < Om.length; nm++) {
+           var gm = am._soundById(Om[nm]);
+           if (gm) {
+             if ("number" !== typeof mm) return gm._stereo;
+             gm._stereo = mm, gm._pos = [mm, 0, 0], gm._node && (gm._pannerAttr.panningModel = "equalpower", gm._panner && gm._panner.pan || xm(gm, Xm), "spatial" === Xm ? "undefined" !== typeof gm._panner.positionX ? (gm._panner.positionX.setValueAtTime(mm, Howler.ctx.currentTime … [truncated]
+           }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L288-L295` → after: `L792-L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L792-L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L792-L811) · [Before (L288-L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/140.js#L288-L295)

```diff
-       }(hh, bh, Bh.notAfter) : function(hh, bh, Bh) {
-         const xh = new RegExp(bh.source, `${bh.flags.replace(/[gy]/g,"")}g`),
-           Vh = [];
-         for (let kh = xh.exec(hh); kh; kh = xh.exec(hh))
-           if (!Bh || Bh(kh)) {
-             if (Vh.push(kh), !bh.global) break;
-             "" === kh[0] && (xh.lastIndex = Wh(hh, bh, xh.lastIndex))
-           } else xh.lastIndex = Wh(hh, bh, kh.index);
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L297-L505` → after: `L813-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L813-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L813-L891) · [Before (L297-L505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/140.js#L297-L505)

```diff
-       }(hh, bh, Bh)
-     }
- 
-     function nh(hh, bh, Bh, xh) {
-       let Vh = "",
-         kh = 0;
-       for (const Oh of Rh(hh, bh, Bh)) Vh += hh.slice(kh, Oh.index) + xh(Oh), kh = Oh.index + Oh[0].length;
-       return Vh + hh.slice(kh)
-     }
- 
-     function oh(hh, bh, Bh) {
-       const xh = [];
-       let Vh = 0;
-       for (const kh of Rh(hh, bh, Bh)) xh.push(hh.slice(Vh, kh.index)), Vh = kh.index + kh[0].length;
-       return [...xh, hh.slice(Vh)]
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

#### 6. `bundles/preprod.bloxd.io/chunks/js/140.js` (Changed code · before: `L507-L511` → after: `L893-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-4bd8ffad96d678ab956ef15f461b43bdbe23594ddaac4d6687e16395928f1fc1) · [After (L893-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/140.js#L893-L894) · [Before (L507-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/140.js#L507-L511)

```diff
-       return xh
-     }
-   },
-   10190: () => {},
-   8482: () => {}
+     }()
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/141.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/141.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417)

#### 1. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4-L11` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L4) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4-L11)

```diff
-   55325: hh => {
-     function bh(hh) {
-       var bh = new Error("Cannot find module '" + hh + "'");
-       throw bh.code = "MODULE_NOT_FOUND", bh
-     }
-     bh.keys = () => [], bh.resolve = bh, bh.id = 55325, hh.exports = bh
-   },
-   55390: (hh, bh, Bh) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L13-L14` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L6) · [Before (L13-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L13-L14)

```diff
-       c: () => xh,
-       d: () => Vh
+       c: () => em
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L16-L20` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L8-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L8-L48) · [Before (L16-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L16-L20)

```diff
-     const xh = "Sends one question to the AI",
-       Vh = {
-         title: xh,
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

#### 4. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L22` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L50) · [Before (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L22)

```diff
-   55300: (hh, bh, Bh) => {
+   10316: (mm, xm, Qm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L24` → after: `L52-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L52-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L52-L56) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L24)

```diff
-       c: () => xh
+       d: () => Vm,
+       h: () => ym,
+       j: () => bm,
+       l: () => Fm,
+       p: () => em
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L26-L2364` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L58-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L58-L67) · [Before (L26-L2364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L26-L2364)

```diff
-     const xh = String.raw`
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L2366-L3099` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L69-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L69-L71) · [Before (L2366-L3099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L2366-L3099)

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

#### 8. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3101-L3102` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L73-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L73-L78) · [Before (L3101-L3102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L3101-L3102)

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

#### 9. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3104` → after: `L80-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L80-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L80-L94) · [Before (L3104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L3104)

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

#### 10. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3106` → after: `L96-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L96-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L96-L139) · [Before (L3106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L3106)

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

#### 11. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3108` → after: `L141-L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L141-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L141-L145) · [Before (L3108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L3108)

```diff
- 	aimZoomFactor?: number
+     function gm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Qm = (0, Xm.s)((0, am.e)(mm), "monetise");
+       return xm ? `${Qm}&${Om}=${nm}` : Qm
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3110-L3119` → after: `L147-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L147-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L147-L162) · [Before (L3110-L3119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L3110-L3119)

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

#### 13. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3121-L3243` → after: `L164-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L164-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L164-L189) · [Before (L3121-L3243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L3121-L3243)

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

#### 14. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3245-L3247` → after: `L191-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L191-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L191-L223) · [Before (L3245-L3247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L3245-L3247)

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

#### 15. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L3249-L4191` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L225-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L225-L227) · [Before (L3249-L4191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L3249-L4191)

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

#### 16. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4193-L4454` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L229-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L229-L232) · [Before (L4193-L4454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4193-L4454)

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

#### 17. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4456` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L234) · [Before (L4456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4456)

```diff
-   8471: (hh, bh, Bh) => {
+   8612: (mm, xm, Qm) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4464` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L243) · [Before (L4464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4464)

```diff
-       i: () => Rh,
+       g: () => gm,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4467-L4469` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L246-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L246-L247) · [Before (L4467-L4469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4467-L4469)

```diff
-       o: () => Vh,
-       q: () => kh,
-       s: () => Oh,
+       r: () => Om,
+       t: () => nm,
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4471` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L249) · [Before (L4471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4471)

```diff
-       z: () => oh
+       x: () => ym
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4485` → after: `L263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L263) · [Before (L4485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4485)

```diff
-       return hh.index > 0 && new RegExp(`[${bh}]`).test(hh.input[hh.index - 1])
+       return mm.index > 0 && new RegExp(`[${xm}]`).test(mm.input[mm.index - 1])
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4493` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L271) · [Before (L4493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4493)

```diff
-           Vh = new RegExp(`[^${Bh}](?:${bh.source})`, `${xh}g`),
+           Xm = new RegExp(`[^${Qm}](?:${xm.source})`, `${am}g`),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4499` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L277) · [Before (L4499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4499)

```diff
-           vh = new RegExp(`(?:${bh.source})`, `${xh}y`).exec(hh);
+           gm = new RegExp(`(?:${xm.source})`, `${am}y`).exec(mm);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4511` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L289) · [Before (L4511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4511)

```diff
-         const xh = new RegExp(bh.source, `${bh.flags.replace(/[gy]/g,"")}g`),
+         const am = new RegExp(xm.source, `${xm.flags.replace(/[gy]/g,"")}g`),
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4538` → after: `L316-L439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L316-L439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L316-L439) · [Before (L4538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4538)

```diff
-       return Bh + (bh.unicode && (null !== (xh = hh.codePointAt(Bh)) && void 0 !== xh ? xh : 0) > 65535 ? 2 : 1)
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

#### 26. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4541` → after: `L442-L456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L442-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L442-L456) · [Before (L4541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4541)

```diff
-   55372: hh => {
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
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4543-L4544` → after: `L458-L507`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L458-L507)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L458-L507) · [Before (L4543-L4544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4543-L4544)

```diff
-       var bh = new Error("Cannot find module '" + hh + "'");
-       throw bh.code = "MODULE_NOT_FOUND", bh
+       return JSON.stringify([mm.game_category_id, mm.event_type, mm.event_value])
+     }
+ 
+     function Ym(mm, xm) {
+       const Qm = new Map,
+         am = new Map;
+       mm.forEach((mm => {
+         Qm.set(mm, 0), am.set(mm, [])
+       })), xm.forEach((mm => {
+         var xm, Xm;
+         Qm.set(mm.toKey, (null !== (xm = Qm.get(mm.toKey)) && void 0 !== xm ? xm : 0) + 1), null === (Xm = am.get(mm.fromKey)) || void 0 === Xm || Xm.push(mm.toKey)
+       }));
+       const Xm = mm.filter((mm => 0 === Qm.get(mm))),
+         Om = [];
+       for (let gm = 0; gm < Xm.length; gm++) {
+         var nm;
+ ... (34 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/141.js` (Changed code · before: `L4548-L4555` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-048fea25350bacb78e2191385bf0909695508a998d3d8bc9eef1dc268a1fa417) · [After (L510-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/141.js#L510-L511) · [Before (L4548-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/141.js#L4548-L4555)

```diff
-   55320: () => {},
-   55362: () => {},
-   55339: () => {},
-   55378: () => {},
-   55355: () => {},
-   55348: () => {},
-   55332: () => {},
-   55370: () => {}
+   10323: () => {},
+   8625: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/142.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/142.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088)

#### 1. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4) · [Before (L4-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L4-L17)

```diff
-   8484: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Wh
-     });
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(1835),
-       Oh = Bh(1937),
-       vh = Bh(5793),
-       Zh = Bh(810),
-       Rh = Bh(5768),
-       nh = Bh(7014),
-       oh = Bh(1364);
- 
+   55171: mm => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L19-L47` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L6-L7) · [Before (L19-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L19-L47)

```diff
-       let {
-         game: bh,
-         defer: Bh = !1
-       } = hh;
-       const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Wh = (0, Rh.e)(bh, xh),
-         Th = (0, vh.f)(Wh, {
-           defer: Bh
-         }),
-         Hh = void 0 !== Th.blurhash;
-       return (0, oh.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
-           loaderType: "Secondary"
-         }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
-           className: Vh()("SchematicImage", nh.e, {
- ... (13 more removed lines; see GitHub link above)
+       var xm = new Error("Cannot find module '" + mm + "'");
+       throw xm.code = "MODULE_NOT_FOUND", xm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L50-L52` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L11-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L11-L14) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L50-L52)

```diff
-   8480: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       default: () => Qh
+   55226: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am,
+       e: () => Xm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L54-L75` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L16-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L16-L35) · [Before (L54-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L54-L75)

```diff
-     Bh(8482);
-     var xh = Bh(52),
-       Vh = Bh(1326),
-       kh = Bh.n(Vh),
-       Oh = Bh(429),
-       vh = Bh(1305),
-       Zh = Bh(734),
-       Rh = Bh(1467),
-       nh = Bh(1388),
-       oh = Bh(1965),
-       Wh = Bh(8484),
-       Th = Bh(1924),
-       Hh = Bh(8489),
-       th = Bh(1937),
-       fh = Bh(1974),
-       Xh = Bh(3125),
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L77-L124` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L37-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L37-L41) · [Before (L77-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L77-L124)

```diff
-     function Yh() {
-       const {
-         t: hh
-       } = (0, Rh.D)(), bh = (0, fh.useNavigatePreserveSearch)(), Bh = (0, wh.o)(), Vh = (0, xh.useMemo)((() => [...mh.e].sort(((bh, xh) => {
-         var Vh, kh;
-         const Oh = (null !== (Vh = (0, wh.e)(xh, Bh)) && void 0 !== Vh ? Vh : 0) - (null !== (kh = (0, wh.e)(bh, Bh)) && void 0 !== kh ? kh : 0);
-         return 0 !== Oh ? Oh : (0, Ch.k)(bh, hh).localeCompare((0, Ch.k)(xh, hh))
-       }))), [Bh, hh]);
-       return (0, ih.jsxs)(ih.Fragment, {
-         children: [(0, ih.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, ih.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: hh("studio:firstPartyGames")
-           })
-         }), (0, ih.jsx)(Hh.b, {
- ... (32 more removed lines; see GitHub link above)
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L126-L238` → after: `L43-L4454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L43-L4454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L43-L4454) · [Before (L126-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L126-L238)

```diff
-     function Qh() {
-       const {
-         t: hh
-       } = (0, Rh.D)(), bh = (0, fh.useNavigatePreserveSearch)(), {
-         userContext: Bh,
-         isUserContextUpdating: Vh
-       } = (0, nh.e)(), {
-         isCreating: mh,
-         create: wh
-       } = (0, Xh.f)(), [Qh, Lh] = (0, xh.useState)(null), [ph, dh] = (0, xh.useState)(null), [Ih, Jh] = (0, xh.useState)(!1);
-       (0, xh.useEffect)((() => {
-         Vh || (Jh(!1), oh.c.getPublishedGamePreviews(Bh, {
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L240` → after: `L4456-L4461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4456-L4461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4456-L4461) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L240)

```diff
-   8498: (hh, bh, Bh) => {
+   8612: (mm, xm, Qm) => {
+     function am(mm) {
+       return {
+         notAfter: mm
+       }
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L243` → after: `L4465-L4471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4465-L4471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4465-L4471) · [Before (L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L243)

```diff
-       g: () => Rh
+       g: () => gm,
+       k: () => am,
+       n: () => Xm,
+       r: () => Om,
+       t: () => nm,
+       v: () => Km,
+       x: () => ym
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L245-L249` → after: `L4473-L4474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4473-L4474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4473-L4474) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L245-L249)

```diff
-     var xh = Bh(734),
-       Vh = Bh(1467),
-       kh = Bh(1815),
-       Oh = Bh(2007),
-       vh = Bh(1364);
+     const Xm = am("\\w$."),
+       Om = am("\\w.,");
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L252-L269` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4477) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4477) · [Before (L252-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L252-L269)

```diff
-       let {
-         ccu: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Vh.D)(), Oh = Bh("studio:liveCcu", {
-         players: (0, xh.B)(bh)
-       });
-       return (0, vh.jsx)(kh.f, {
-         tooltipInner: Oh,
-         hoverOnly: !0,
-         children: (0, vh.jsx)("span", {
-           className: "StudioTableThumbnailCcu SmallTextBold",
-           role: "img",
-           "aria-label": Oh,
-           children: (0, xh.B)(bh)
- ... (2 more removed lines; see GitHub link above)
+       return xm => Ym(xm, mm)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L273-L289` → after: `L4481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4481) · [Before (L273-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L273-L289)

```diff
-       let {
-         thumbnail: bh,
-         name: Bh,
-         ccu: xh = null
-       } = hh;
-       return (0, vh.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, vh.jsxs)("div", {
-           className: "StudioTableThumbnail",
-           children: [bh, null !== xh && (0, vh.jsx)(Zh, {
-             ccu: xh
-           })]
-         }), (0, vh.jsx)("span", {
-           className: "StudioTableGameName",
-           children: Bh
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return xm => !mm.test(xm.input.slice(0, xm.index))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L292-L300` → after: `L4484-L4485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4484-L4485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4484-L4485) · [Before (L292-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L292-L300)

```diff
-     function nh(hh) {
-       let {
-         game: bh
-       } = hh;
-       return (0, vh.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, Oh.h)(bh),
-         alt: ""
-       })
+     function Ym(mm, xm) {
+       return mm.index > 0 && new RegExp(`[${xm}]`).test(mm.input[mm.index - 1])
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L313-L335` → after: `L4543-L4544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4543) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4543-L4544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4543-L4544) · [Before (L313-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L313-L335)

```diff
-       let {
-         columns: bh,
-         rows: Bh,
-         getRowKey: Vh,
-         renderRow: vh,
-         className: Zh,
-         style: Rh
-       } = hh;
-       return (0, Oh.jsxs)("table", {
-         className: kh()("Table", Zh),
-         style: Rh,
-         children: [(0, Oh.jsx)("thead", {
-           children: (0, Oh.jsx)("tr", {
-             children: bh.map((hh => (0, Oh.jsx)("th", {
-               children: hh.header
-             }, hh.key)))
- ... (7 more removed lines; see GitHub link above)
+       var xm = new Error("Cannot find module '" + mm + "'");
+       throw xm.code = "MODULE_NOT_FOUND", xm
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/142.js` (Changed code · before: `L338` → after: `L4548-L4555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088R4548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9c6b6f0a693b775ce8579fc6bc0aa1484108c28d44e9d6ecd5c9138e628ae088) · [After (L4548-L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/142.js#L4548-L4555) · [Before (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/142.js#L338)

```diff
-   8482: () => {}
+   55167: () => {},
+   55205: () => {},
+   55184: () => {},
+   55215: () => {},
+   55198: () => {},
+   55193: () => {},
+   55177: () => {},
+   55211: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/143.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/143.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L4)

```diff
-   8484: (hh, bh, Bh) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L8)

```diff
-     var xh = Bh(1326),
+     var am = Qm(1349),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L11-L16` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L11-L16) · [Before (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L11-L16)

```diff
-       Oh = Bh(1937),
-       vh = Bh(5793),
-       Zh = Bh(810),
-       Rh = Bh(5768),
-       nh = Bh(7014),
-       oh = Bh(1364);
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L24-L25)

```diff
-         Wh = (0, Rh.e)(bh, xh),
-         Th = (0, vh.f)(Wh, {
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L34)

```diff
-           className: Vh()("SchematicImage", nh.e, {
+           className: Xm()("SchematicImage", Km.j, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L37-L38) · [Before (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L37-L38)

```diff
-           style: (0, nh.d)(Th),
-           children: (0, oh.jsx)(nh.b, {
+           style: (0, Km.g)(Fm),
+           children: (0, ym.jsx)(Km.c, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L43)

```diff
-           children: (0, oh.jsx)(kh.b, {
+           children: (0, ym.jsx)(Om.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L50) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L50)

```diff
-   10214: (hh, bh, Bh) => {
+   8616: (mm, xm, Qm) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L54-L56` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L54-L56) · [Before (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L54-L56)

```diff
-     Bh(8482);
-     var xh = Bh(52),
-       Vh = Bh(1326),
+     Qm(8625);
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L58-L79` → after: `L58-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L58-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L58-L67) · [Before (L58-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L58-L79)

```diff
-       Oh = Bh(429),
-       vh = Bh(10209),
-       Zh = Bh(1305),
-       Rh = Bh(734),
-       nh = Bh(1296),
-       oh = Bh(1467),
-       Wh = Bh(1965),
-       Th = Bh(7038),
-       Hh = Bh(1388),
-       th = Bh(8484),
-       fh = Bh(3306),
-       Xh = Bh(3651),
-       Kh = Bh(1924),
-       mh = Bh(7543),
-       wh = Bh(8489),
-       lh = Bh(1937),
- ... (6 more removed lines; see GitHub link above)
+       nm = Qm(454),
+       gm = Qm(1319),
+       Ym = Qm(715),
+       cm = Qm(1469),
+       Km = Qm(1394),
+       ym = Qm(1994),
+       em = Qm(8632),
+       Fm = Qm(1934),
+       bm = Qm(8636),
+       Vm = Qm(1949),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L81-L148` → after: `L69-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L69-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L69-L75) · [Before (L81-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L81-L148)

```diff
-       Ih = Bh(1364);
-     const Jh = [{
-         scope: "customGames",
-         title: "studio:leaderboardCustomGames"
-       }, {
-         scope: "allGames",
-         title: "studio:leaderboardAllGames"
-       }, {
-         scope: "dormantGames",
-         title: "studio:leaderboardDormantGames"
-       }],
-       Sh = 25,
-       ah = "scope",
-       Nh = "category",
-       gh = "customGames";
-     const Fh = {
- ... (52 more removed lines; see GitHub link above)
+       um = Qm(3213),
+       Pm = Qm(1835),
+       tm = Qm(1312),
+       Jm = Qm(5298),
+       Am = Qm(8645),
+       Zm = Qm(2033),
+       km = Qm(1375);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L154-L260` → after: `L80-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L80-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L80-L85) · [Before (L154-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L154-L260)

```diff
-       } = (0, oh.D)(), Vh = (0, Ch.useNavigatePreserveSearch)(), {
-         userContext: kh,
-         isUserContextUpdating: ph
-       } = (0, Hh.e)(), Fh = (0, Yh.o)(), [ch, Dh] = (0, ih.l)(), jh = (eh = ch.get(ah), Jh.some((hh => hh.scope === eh)) ? eh : gh);
-       var eh;
-       const Gh = function(hh) {
-           return Oh.nb.includes(hh) ? hh : null
-         }(ch.get(Nh)),
-         yh = (0, ih.f)(ch.get(ih.d)),
-         [Ph, rh] = (0, xh.useState)(null),
-         [Uh, Ah] = (0, xh.useState)(!1);
- 
-       function Mh(hh) {
-         Dh((bh => {
-           (0, ih.j)(bh, ah, hh.scope === gh ? null : hh.scope), (0, ih.j)(bh, Nh, hh.category), (0, ih.k)(bh, hh.page)
-         }))
- ... (91 more removed lines; see GitHub link above)
+       } = (0, cm.A)(), xm = (0, Dm.useNavigatePreserveSearch)(), Qm = (0, Jm.k)(), Xm = (0, am.useMemo)((() => [...tm.d].sort(((xm, am) => {
+         var Xm, Om;
+         const nm = (null !== (Xm = (0, Jm.b)(am, Qm)) && void 0 !== Xm ? Xm : 0) - (null !== (Om = (0, Jm.b)(xm, Qm)) && void 0 !== Om ? Om : 0);
+         return 0 !== nm ? nm : (0, Zm.q)(xm, mm).localeCompare((0, Zm.q)(am, mm))
+       }))), [Qm, mm]);
+       return (0, km.jsxs)(km.Fragment, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L265-L275` → after: `L90-L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L90-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L90-L119) · [Before (L265-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L265-L275)

```diff
-             children: Bh("studio:leaderboard")
-           })
-         }), (0, Ih.jsxs)("div", {
-           className: "StudioLeaderboardBanner",
-           children: [!hb && (0, Ih.jsx)("div", {
-             children: Bh("studio:leaderboardBanner")
-           }), hb && (0, Ih.jsx)("div", {
-             children: Bh("studio:leaderboardDormantBanner")
-           }), (0, Ih.jsx)("div", {
-             children: Bh("studio:leaderboardMetricsBanner", {
-               days: Oh.vb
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
+ ... (14 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L319` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L183) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L319)

```diff
-           children: Bh("studio:failedToLoadLeaderboard")
+           children: mm("studio:failedToLoadGames")
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L322-L360` → after: `L186-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L186-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L186-L208) · [Before (L322-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L322-L360)

```diff
-           children: Bh("studio:leaderboardEmpty")
-         }), !Vb && !Uh && !kb && (0, Ih.jsx)("div", {
-           className: "StudioLeaderboardTableScroll AnimFadeIn",
-           children: (0, Ih.jsx)(wh.b, {
-             className: "StudioTable",
-             columns: [{
-               key: "position",
-               header: "#"
-             }, {
-               key: "game",
-               header: Bh("general:game")
-             }, {
-               key: "owner",
-               header: Bh("general:owner")
-             }, ...null === Gh ? [{
-               key: "category",
- ... (23 more removed lines; see GitHub link above)
+           children: mm("studio:noGamesYet")
+         }), !hm && !sm && !Um && (0, km.jsx)(bm.c, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+             header: mm("general:game")
+           }, {
+             key: "status",
+             header: mm("general:status")
+           }, {
+             key: "ccu",
+             header: mm("studio:metricCcu")
+           }, {
+             key: "favourites",
+             header: mm("general:favourites")
+           }],
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L362-L363` → after: `L210-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L210-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L210-L212) · [Before (L362-L363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L362-L363)

```diff
-               onClick: bh => {
-                 null === bh.target.closest(`[${Xh.f}]`) && Vh(hh.url)
+               onClick: () => {
+                 var mm;
+                 mm = Qm.schematicId, xm((0, Zm.s)((0, gm.e)(mm)))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L365-L366` → after: `L214-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L214-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L214-L220) · [Before (L365-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L365-L366)

```diff
-               children: [(0, Ih.jsx)(sh, {
-                 position: hh.position
+               children: [(0, km.jsx)("td", {
+                 children: (0, km.jsx)(Am.f, {
+                   thumbnail: (0, km.jsx)(em.c, {
+                     game: Qm
+                   }),
+                   name: Qm.name
+                 })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L368-L371` → after: `L222-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L222-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L222-L227) · [Before (L368-L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L368-L371)

```diff
-                 children: (0, Ih.jsx)(Lh.g, {
-                   thumbnail: hh.thumbnail,
-                   name: hh.name,
-                   ccu: hb ? null : hh.ccu
+                 children: (0, km.jsx)("span", {
+                   className: Om()("StudioGameListStatusChip", {
+                     StudioGameListStatusChipPublished: "published" === am,
+                     StudioGameListStatusChipTakenDown: "takenDown" === am
+                   }),
+                   children: (0, Zm.c)(mm, am)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L388` → after: `L230-L232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L230-L232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L230-L232) · [Before (L388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L388)

```diff
-                 children: null !== hh.favourites ? (0, Rh.B)(hh.favourites) : "-"
+                 children: (0, Ym.E)(Qm.ccu)
+               }), (0, km.jsx)("td", {
+                 children: (0, Ym.E)(Qm.favourites)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L403` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L236) · [Before (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L403)

```diff
-         })]
+         }), Nm && (0, km.jsx)(om, {})]
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L407` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L240) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L407)

```diff
-   8498: (hh, bh, Bh) => {
+   8645: (mm, xm, Qm) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L409-L410` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L242-L243) · [Before (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L409-L410)

```diff
-       e: () => nh,
-       g: () => Rh
+       c: () => Km,
+       f: () => cm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L412-L416` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L245-L249) · [Before (L412-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L412-L416)

```diff
-     var xh = Bh(734),
-       Vh = Bh(1467),
-       kh = Bh(1815),
-       Oh = Bh(2007),
-       vh = Bh(1364);
+     var am = Qm(715),
+       Xm = Qm(1469),
+       Om = Qm(1809),
+       nm = Qm(2033),
+       gm = Qm(1375);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L424-L425` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L257-L258) · [Before (L424-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L424-L425)

```diff
-       } = (0, Vh.D)(), Oh = Bh("studio:liveCcu", {
-         players: (0, xh.B)(bh)
+       } = (0, Xm.A)(), nm = Qm("studio:liveCcu", {
+         players: (0, am.E)(xm)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L427` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L260) · [Before (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L427)

```diff
-       return (0, vh.jsx)(kh.f, {
+       return (0, gm.jsx)(Om.g, {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L434` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L267) · [Before (L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L434)

```diff
-           children: (0, xh.B)(bh)
+           children: (0, am.E)(xm)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L465` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L298) · [Before (L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L465)

```diff
-         src: (0, Oh.h)(bh),
+         src: (0, nm.o)(xm),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L470` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L303) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L470)

```diff
-   10216: (hh, bh, Bh) => {
+   8636: (mm, xm, Qm) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L472-L474` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L305) · [Before (L472-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L472-L474)

```diff
-       c: () => oh,
-       f: () => nh,
-       h: () => Rh
+       c: () => gm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L476-L551` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L307-L308) · [Before (L476-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L476-L551)

```diff
-     var xh = Bh(10209),
-       Vh = Bh(734),
-       kh = Bh(1467),
-       Oh = Bh(4803),
-       vh = Bh(1815),
-       Zh = Bh(1364);
- 
-     function Rh(hh) {
-       const bh = (0, xh.b)(hh);
-       return 0 === bh ? (0, Vh.B)(Math.round(hh)) : hh.toLocaleString(void 0, {
-         minimumFractionDigits: bh,
-         maximumFractionDigits: bh
-       })
-     }
-     const nh = [{
-       id: "superGems",
- ... (60 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L553` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L310) · [Before (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L553)

```diff
-       Oh = Bh(1364);
+       nm = Qm(1375);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/143.js` (Changed code · before: `L581-L612` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-efd2e2e16efafa5ca5aaefba82f0283fe73b632b8b4e590dc7c560f68cc40dc2) · [After (L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/143.js#L338) · [Before (L581-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/143.js#L581-L612)

```diff
-   10209: (hh, bh, Bh) => {
-     function xh(hh) {
-       return Math.round(10 * hh) >= 1e3 ? 0 : Math.round(100 * hh) < 100 ? 2 : 1
-     }
- 
-     function Vh(hh) {
-       const {
-         earningsPerPlayer_total: bh,
-         earningsPerPlayer_superGems: Bh,
-         earningsPerPlayer_memberCores: xh
-       } = hh;
-       return void 0 === bh || void 0 === Bh || void 0 === xh ? null : {
-         total: bh,
-         superGems: Bh,
-         memberCores: xh
-       }
- ... (16 more removed lines; see GitHub link above)
+   8625: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L4)

```diff
-   8484: (hh, bh, Bh) => {
+   8632: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L8) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L8)

```diff
-     var xh = Bh(1326),
+     var am = Qm(1349),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L11-L16` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L11-L16) · [Before (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L11-L16)

```diff
-       Oh = Bh(1937),
-       vh = Bh(5793),
-       Zh = Bh(810),
-       Rh = Bh(5768),
-       nh = Bh(7014),
-       oh = Bh(1364);
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L24-L25)

```diff
-         Wh = (0, Rh.e)(bh, xh),
-         Th = (0, vh.f)(Wh, {
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L34) · [Before (L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L34)

```diff
-           className: Vh()("SchematicImage", nh.e, {
+           className: Xm()("SchematicImage", Km.j, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L37-L38` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L37-L38) · [Before (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L37-L38)

```diff
-           style: (0, nh.d)(Th),
-           children: (0, oh.jsx)(nh.b, {
+           style: (0, Km.g)(Fm),
+           children: (0, ym.jsx)(Km.c, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L43) · [Before (L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L43)

```diff
-           children: (0, oh.jsx)(kh.b, {
+           children: (0, ym.jsx)(Om.d, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L50-L52) · [Before (L50-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L50-L52)

```diff
-   39781: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Wh
+   10343: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => pm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L54-L55` → after: `L54-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L54-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L54-L56) · [Before (L54-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L54-L55)

```diff
-     var xh = Bh(1546),
-       Vh = Bh(1326),
+     Qm(8625);
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L57-L72` → after: `L58-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L58-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L58-L100) · [Before (L57-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L57-L72)

```diff
-       Oh = Bh(1950),
-       vh = Bh(1943),
-       Zh = Bh(2828),
-       Rh = Bh(2601),
-       nh = Bh(1364);
- 
-     function oh(hh) {
-       return Array.isArray(hh) ? hh.map((hh => "object" === typeof hh && "style" in hh && hh.style ? {
-         ...hh,
-         style: {
-           ...hh.style,
-           colour: void 0,
-           color: void 0
-         }
-       } : hh)) : hh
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

#### 11. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L77-L82` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L104) · [Before (L77-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L77-L82)

```diff
-         title: Vh,
-         buttonText: Wh,
-         onClick: Th,
-         analyticsClick: Hh,
-         touchPressOn: th,
-         compact: fh = !1
+         position: xm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L84-L87` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L106-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L106-L110) · [Before (L84-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L84-L87)

```diff
-       return (0, nh.jsxs)(xh.c, {
-         level: 2,
-         className: kh()("ShopHyperOffer", {
-           Compact: fh
+       const Qm = rm.b[xm];
+       return (0, sm.jsxs)("td", {
+         className: Om()("StudioLeaderboardPosition", {
+           StudioLeaderboardTopPosition: void 0 !== Qm,
+           [`StudioLeaderboardTopPosition${xm}`]: void 0 !== Qm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L89-L106` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L112-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L112-L116) · [Before (L89-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L89-L106)

```diff
-         "data-pad-focusable": !0,
-         ...(0, Oh.getAnalyticsClickAttributes)(Hh),
-         ...th ? (0, vh.f)(Th, th) : {
-           onClick: Th
-         },
-         children: [(0, nh.jsx)(Zh.e, {
-           className: "ShopHyperOfferLogo"
-         }), (0, nh.jsx)("div", {
-           className: "ShopHyperOfferTitle",
-           children: (0, nh.jsx)(Rh.c, {
-             text: null !== (bh = oh(Vh)) && void 0 !== bh ? bh : ""
-           })
-         }), !fh && void 0 !== Wh && (0, nh.jsx)("div", {
-           className: "ShopHyperOfferButton",
-           children: (0, nh.jsx)(Rh.c, {
-             text: null !== (Bh = oh(Wh)) && void 0 !== Bh ? Bh : ""
- ... (2 more removed lines; see GitHub link above)
+         children: [void 0 !== Qm && (0, sm.jsx)("img", {
+           className: "StudioLeaderboardPositionItem",
+           src: Qm,
+           alt: ""
+         }), xm]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L121-L126` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L122) · [Before (L121-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L121-L126)

```diff
-         columns: bh,
-         rows: Bh,
-         getRowKey: Vh,
-         renderRow: vh,
-         className: Zh,
-         style: Rh
+         discoverability: xm
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L128-L140` → after: `L124-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L124-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L124-L135) · [Before (L128-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L128-L140)

```diff
-       return (0, Oh.jsxs)("table", {
-         className: kh()("Table", Zh),
-         style: Rh,
-         children: [(0, Oh.jsx)("thead", {
-           children: (0, Oh.jsx)("tr", {
-             children: bh.map((hh => (0, Oh.jsx)("th", {
-               children: hh.header
-             }, hh.key)))
-           })
-         }), (0, Oh.jsx)("tbody", {
-           children: Bh.map(((hh, bh) => (0, Oh.jsx)(xh.Fragment, {
-             children: vh(hh, bh)
-           }, Vh(hh))))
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

#### 16. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L242-L244` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L142) · [Before (L242-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L242-L244)

```diff
-         place: bh,
-         hidden: Bh = !1,
-         children: xh
+         discoverability: xm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L246-L258` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L144-L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L144-L146) · [Before (L246-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L246-L258)

```diff
-       return "OverHotbar" !== bh ? (0, Oh.jsx)("div", {
-         className: Vh()("ClientGameCentreSlot", bh, {
-           Hidden: Bh
-         }),
-         children: xh
-       }) : (0, Oh.jsx)(kh.g, {
-         children: (0, Oh.jsx)("div", {
-           className: "ClientGameOverHotbar",
-           children: (0, Oh.jsx)("div", {
-             className: "ClientGameCentreSlot OverHotbar",
-             children: xh
-           })
-         })
+       return (0, sm.jsx)("td", {
+         className: "StudioLeaderboardEngagementScore",
+         children: void 0 !== (null === xm || void 0 === xm ? void 0 : xm.engagementScore) ? (0, cm.E)(Math.round(xm.engagementScore)) : "-"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L409` → after: `L154-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L154-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L154-L173) · [Before (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L409)

```diff
-       } = (0, Yh.D)(), [vh, Zh] = (0, xh.useState)(!1), [Rh, nh] = (0, xh.useState)(!1), oh = Vh && "open" === (null === hh || void 0 === hh ? void 0 : hh[0]) ? hh[1] : null, Wh = Vh && "pending" === (null === hh || void 0 === hh ? void 0 : hh[0]);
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

#### 19. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L411-L425` → after: `L175-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L175-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L175-L196) · [Before (L411-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L411-L425)

```diff
-         if (!Vh) return;
-         bh.showAddMap(!0);
-         const hh = setInterval((() => {
-           bh.showAddMap(!0)
-         }), Dh);
-         return () => {
-           clearInterval(hh), bh.showAddMap(!1)
-         }
-       }), [Vh, bh]), (0, xh.useEffect)((() => {
-         if (!Rh) return;
-         const hh = setTimeout((() => {
-           nh(!1)
-         }), Sh.d);
-         return () => {
-           clearTimeout(hh)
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

#### 20. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L427-L473` → after: `L198-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L198-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L198-L253) · [Before (L427-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L427-L473)

```diff
-       }), [Rh, hh]);
-       const Th = Wh || void 0 !== hh && null !== hh && "open" !== hh[0];
-       (0, xh.useEffect)((() => {
-         Th && Rh && nh(!1)
-       }), [Th, Rh]), (0, xh.useEffect)((() => {
-         null === oh && Zh(!1)
-       }), [oh]);
-       return {
-         maps: oh,
-         adding: Wh || Rh,
-         pickerOpen: vh && null !== oh,
-         pressAdd: () => {
-           (0, ah.h)({
-             id: "map_vote.add_map"
-           }), Zh(!0)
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

#### 21. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L475-L486` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L255-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L255-L258) · [Before (L475-L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L475-L486)

```diff
-         }
-       }
-     }
- 
-     function Ph(hh) {
-       let {
-         name: bh,
-         src: Bh
-       } = hh;
-       const {
-         t: xh
-       } = (0, Yh.D)();
+         }(Qx, wm, ax, (jm - 1) * fm, Qm) : [],
+         Ox = !Lm && null === qm,
+         nx = !Ox && !Lm && 0 === Xx.length,
+         gx = null !== (xm = null === qm || void 0 === qm ? void 0 : qm.totalPages) && void 0 !== xm ? xm : 1;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L488-L497` → after: `L260-L402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L260-L402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L260-L402) · [Before (L488-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L488-L497)

```diff
-         className: "MapAddConfirmCard",
-         children: [(0, ch.jsx)("img", {
-           alt: "",
-           src: Bh
-         }), (0, ch.jsx)("div", {
-           className: "MapAddConfirmName",
-           children: bh
-         }), (0, ch.jsx)("div", {
-           className: "MapAddConfirmText",
-           children: xh("mapPick:confirmText")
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

#### 23. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L504-L516` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L420) · [Before (L504-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L504-L516)

```diff
-         price: bh
-       } = hh;
-       return (0, ch.jsxs)("span", {
-         className: "MapAddPrice",
-         children: [(0, ch.jsx)(gh.n, {}), bh]
-       })
-     }
- 
-     function Uh(hh) {
-       let {
-         adding: bh,
-         price: Bh,
-         onOpen: xh
+         ccu: xm
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L520-L530` → after: `L424-L435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L424-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L424-L435) · [Before (L520-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L520-L530)

```diff
-       } = (0, Yh.D)();
-       return (0, ch.jsxs)("button", {
-         type: "button",
-         className: "MapAddHeaderButton",
-         disabled: bh,
-         ...(0, Qh.f)(xh, "pointerup"),
-         children: [(0, ch.jsx)(Zh.b, {
-           name: "plus"
-         }), Vh(bh ? "mapPick:adding" : "mapPick:addMapShort"), !bh && (0, ch.jsx)(rh, {
-           price: Bh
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

#### 25. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L536-L539` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L441-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L441-L443) · [Before (L536-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L536-L539)

```diff
-         maps: bh,
-         imageDir: Bh,
-         onPick: xh,
-         onBack: Vh
+         thumbnail: xm,
+         name: Qm,
+         ccu: am = null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L545` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L446) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L545)

```diff
-         className: "MapAddPicker",
+         className: "StudioTableGameCell",
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L547-L557` → after: `L448-L450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR448) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L448-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L448-L450) · [Before (L547-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L547-L557)

```diff
-           className: "MapVoteHeader MapAddPickerHeader",
-           children: [(0, ch.jsx)("span", {
-             className: "MapVoteTitle",
-             children: kh("mapPick:pickTitle")
-           }), (0, ch.jsxs)("button", {
-             type: "button",
-             className: "MapVoteHide",
-             ...(0, Qh.f)(Vh, "pointerup"),
-             children: [(0, ch.jsx)(Zh.b, {
-               name: "arrow-left"
-             }), kh("mapPick:back")]
+           className: "StudioTableThumbnail",
+           children: [xm, null !== am && (0, gm.jsx)(Ym, {
+             ccu: am
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L599` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L453) · [Before (L599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L599)

```diff
-           className: "MapAddPickerMapName",
+           className: "StudioTableGameName",
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L608` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L461) · [Before (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L608)

```diff
-         addedBy: Bh
+         game: xm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L610-L622` → after: `L463-L466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L463-L466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L463-L466) · [Before (L610-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L610-L622)

```diff
-       const {
-         t: xh
-       } = (0, Yh.D)(), Vh = null === (bh = (0, ih.m)("players").byId[Bh]) || void 0 === bh ? void 0 : bh.name, kh = Vh ? xh("mapPick:addedBy", {
-         player: (0, qh.f)(Vh, Fh.gameBridge.latest("hiddenPlayerNames"))
-       }) : xh("mapPick:addedTag");
-       return (0, ch.jsxs)("span", {
-         className: "MapVoteCardAdded",
-         children: [(0, ch.jsx)(Zh.b, {
-           name: "plus"
-         }), (0, ch.jsx)("span", {
-           className: "MapVoteCardAddedText",
-           children: kh
-         })]
+       return (0, gm.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, nm.o)(xm),
+         alt: ""
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L625-L632` → after: `L469-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L469-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L469-L481) · [Before (L625-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L625-L632)

```diff
-     var uh = Bh(66115);
-     const hb = "mapVoteStrip",
-       bb = 8;
- 
-     function Bb() {
-       const hh = (0, mh.u)();
-       return 1 === hh.length && hh[0] === hb && ((0, mh.y)(hb), !0)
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

#### 32. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L635-L800` → after: `L484-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L484-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L484-L487) · [Before (L635-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L635-L800)

```diff
-       var bh, Bh, Vh, Wh, Hh;
-       let {
-         maps: mh,
-         myVoteWeight: ih,
-         votes: dh,
-         imageDir: Ih,
-         mutationLabel: Jh,
-         className: Sh,
-         mapAdd: Nh
-       } = hh;
-       const {
-         t: gh
-       } = (0, Yh.D)(), Fh = ih > 1, qh = (0, nh.f)(), zh = !Fh && qh, [Dh, Ph] = (0, xh.useState)(null), rh = (0, Kh.i)(Lh.e, dh.getView()), {
-         isTouchScreen: Mh,
-         loadingOverlayVisible: Eh
-       } = (0, lh.m)(["isTouchScreen", "loadingOverlayVisible"]), bb = (0, Ch.n)().length > 0, xb = (0, uh.c)(Dh, Mh), kb = function() {
- ... (150 more removed lines; see GitHub link above)
+       const xm = (0, am.e)(mm);
+       return 0 === xm ? (0, Xm.E)(Math.round(mm)) : mm.toLocaleString(void 0, {
+         minimumFractionDigits: xm,
+         maximumFractionDigits: xm
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L806-L813` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L500) · [Before (L806-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L806-L813)

```diff
-         map: bh,
-         chance: Bh,
-         mine: Vh,
-         onVote: Oh,
-         showHeads: vh,
-         imageDir: Rh,
-         mutationLabel: nh,
-         addShown: oh
+         earnings: xm
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L817-L869` → after: `L504-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L504-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L504-L511) · [Before (L817-L869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L817-L869)

```diff
-       } = (0, Yh.D)(), [th, fh, Xh, , Kh, , , mh, wh, lh] = bh, [Ch, ih] = (0, xh.useState)(!1);
-       return (0, ch.jsxs)(Th.c, {
-         as: "button",
-         level: 2,
-         surface: "tint",
-         type: "button",
-         className: kh()("MapVoteCard", {
-           Mine: Vh
-         }),
-         "aria-pressed": Vh,
-         ...(0, Qh.f)((() => {
-           Vh || Oh(th)
-         }), "pointerup"),
-         children: [(0, ch.jsxs)("div", {
-           className: "MapVoteCardImage",
-           children: [null !== wh && (0, ch.jsx)(Wh.c, {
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

#### 35. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L871-L886` → after: `L513-L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L513-L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L513-L531) · [Before (L871-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L871-L886)

```diff
-           className: "MapVoteCardBar",
-           children: (0, ch.jsx)("i", {
-             style: {
-               width: `${Bh}%`
-             }
-           })
-         }), (0, ch.jsxs)("div", {
-           className: "MapVoteCardFooter",
-           children: [vh && (0, ch.jsx)(kb, {
-             voters: mh
-           }), (0, ch.jsx)("span", {
-             className: "MapVoteCardChance",
-             children: Hh("clientGameLobby:chance", {
-               percent: Bh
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

#### 36. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L890-L905` → after: `L535-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L535-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L535-L543) · [Before (L890-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L890-L905)

```diff
- 
-     function kb(hh) {
-       let {
-         voters: bh
-       } = hh;
-       const Bh = (0, ih.m)("players");
-       return (0, ch.jsx)("span", {
-         className: "MapVoteCardHeads",
-         children: bh.slice(0, bb).map((hh => {
-           var bh;
-           const xh = null === (bh = Bh.byId[hh]) || void 0 === bh ? void 0 : bh.cosmetics;
-           return xh && (0, ch.jsx)(Hh.e, {
-             cosmetics: xh
-           }, hh)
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

#### 37. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L908` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR546) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L546) · [Before (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L908)

```diff
-   66078: (hh, bh, Bh) => {
+   8636: (mm, xm, Qm) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L910-L912` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L548) · [Before (L910-L912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L910-L912)

```diff
-       g: () => Th,
-       c: () => th,
-       d: () => Hh
+       c: () => gm
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L914` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L550-L551)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L550-L551) · [Before (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L914)

```diff
-     var xh = Bh(1326),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L916-L971` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L553) · [Before (L916-L971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L916-L971)

```diff
-       kh = Bh(1835),
-       Oh = Bh(1546),
-       vh = Bh(1924),
-       Zh = Bh(7498),
-       Rh = Bh(8489),
-       nh = Bh(4905),
-       oh = Bh(66080),
-       Wh = Bh(1364);
- 
-     function Th(hh) {
-       let {
-         titleId: bh,
-         title: Bh,
-         meta: xh,
-         leading: Rh,
-         className: oh,
- ... (40 more removed lines; see GitHub link above)
+       nm = Qm(1375);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1016-L1020` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L564-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L564-L565) · [Before (L1016-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L1016-L1020)

```diff
-       return (0, Wh.jsxs)("tr", {
-         className: Vh()({
-           Mine: xh,
-           Dead: kh
-         }),
+       return (0, nm.jsxs)("table", {
+         className: Om()("Table", Ym),
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1022-L1033` → after: `L567-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L567-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L567-L571) · [Before (L1022-L1033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L1022-L1033)

```diff
-         children: [(0, Wh.jsx)("td", {
-           children: (0, Wh.jsxs)("span", {
-             className: "MatchBoardName",
-             children: [vh, (0, Wh.jsx)(oh.e, {
-               playerId: bh
-             }), (0, Wh.jsx)("span", {
-               className: "MatchBoardNameText",
-               children: Bh
-             }), Zh && (0, Wh.jsx)("small", {
-               className: "MatchBoardNote",
-               children: Zh
-             })]
+         children: [(0, nm.jsx)("thead", {
+           children: (0, nm.jsx)("tr", {
+             children: xm.map((mm => (0, nm.jsx)("th", {
+               children: mm.header
+             }, mm.key)))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1035-L1081` → after: `L573-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L573-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L573-L576) · [Before (L1035-L1081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L1035-L1081)

```diff
-         }), Oh.map(((hh, bh) => (0, Wh.jsx)("td", {
-           children: hh
-         }, bh)))]
-       })
-     }
-   },
-   66153: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Rh
-     });
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(1835),
-       Oh = Bh(1364);
-     const vh = 19,
-       Zh = 2 * Math.PI * vh;
- ... (31 more removed lines; see GitHub link above)
+         }), (0, nm.jsx)("tbody", {
+           children: Qm.map(((mm, xm) => (0, nm.jsx)(am.Fragment, {
+             children: gm(mm, xm)
+           }, Xm(mm))))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1086-L1095` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L581) · [Before (L1086-L1095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L1086-L1095)

```diff
-   66150: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Zh
-     });
-     var xh = Bh(1835),
-       Vh = Bh(1546),
-       kh = Bh(66153),
-       Oh = Bh(66080),
-       vh = Bh(1364);
- 
+   10335: (mm, xm, Qm) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1097-L1135` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L583) · [Before (L1097-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L1097-L1135)

```diff
-       let {
-         killerId: bh,
-         eyebrow: Bh,
-         title: Zh,
-         detail: Rh,
-         state: nh
-       } = hh;
-       return (0, vh.jsxs)(Vh.c, {
-         level: 3,
-         surface: "panel",
-         className: "MatchDeathKiller",
-         children: [null !== bh && (0, vh.jsx)("div", {
-           className: "MatchDeathHead",
-           children: (0, vh.jsx)(Oh.e, {
-             playerId: bh
-           })
- ... (23 more removed lines; see GitHub link above)
+       return Math.round(10 * mm) >= 1e3 ? 0 : Math.round(100 * mm) < 100 ? 2 : 1
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1146-L1152` → after: `L587-L596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L587-L596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L587-L596) · [Before (L1146-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L1146-L1152)

```diff
-       (0, xh.useEffect)((() => {
-         if (!hh) return;
-         const bh = (0, Vh.M)(Vh.H);
-         return () => {
-           bh(), (0, Vh.l)()
-         }
-       }), [hh])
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

#### 47. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1157-L1177` → after: `L599-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L599-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L599-L601) · [Before (L1157-L1177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L1157-L1177)

```diff
-       b: () => kh,
-       e: () => Oh
-     });
-     var xh = Bh(52);
-     const Vh = 3e3;
- 
-     function kh(hh, bh) {
-       return hh >= bh - Vh
-     }
- 
-     function Oh(hh, bh) {
-       var Bh;
-       const Vh = (0, xh.useRef)(performance.now()),
-         Oh = (0, xh.useRef)(bh);
-       !bh && Oh.current && (Vh.current = performance.now()), Oh.current = bh;
-       const vh = (0, xh.useRef)(null);
- ... (5 more removed lines; see GitHub link above)
+       e: () => am,
+       h: () => Xm
+     })
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1179-L1192` → after: `L603-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR603) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L603-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L603-L605) · [Before (L1179-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L1179-L1192)

```diff
-   66128: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => kh
-     });
-     var xh = Bh(66107);
-     const Vh = {
-       offsetVar: "--clientGameKillfeedOffset",
-       gapRem: .3,
-       find: () => document.querySelector(".InGameUi .Killfeed")
-     };
- 
-     function kh(hh, bh) {
-       (0, xh.e)(null === bh ? null : hh, bh, Vh)
-     }
+   8625: () => {},
+   10127: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1194-L1210` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L607-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L607-L608) · [Before (L1194-L1210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L1194-L1210)

```diff
-   66137: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Vh
-     });
-     var xh = Bh(52);
- 
-     function Vh(hh) {
-       const [bh, Bh] = (0, xh.useReducer)((hh => hh + 1), 0);
-       (0, xh.useEffect)((() => {
-         const bh = hh - performance.now();
-         if (0 === hh || bh <= 0) return;
-         const xh = window.setTimeout(Bh, Math.ceil(bh));
-         return () => {
-           window.clearTimeout(xh)
-         }
-       }), [hh, bh])
- ... (1 more removed lines; see GitHub link above)
+   10129: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L1212-L1228` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L610-L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/144.js#L610-L611) · [Before (L1212-L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/144.js#L1212-L1228)

```diff
-   66076: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => vh,
-       c: () => kh,
-       f: () => Oh,
-       i: () => xh,
-       k: () => Vh
-     });
-     const xh = "lobbyMapVote";
- 
-     function Vh(hh, bh) {
-       const Bh = hh.reduce(((hh, bh) => hh + bh[5]), 0);
-       return 0 === Bh ? 0 === hh.length ? 0 : Math.round(100 / hh.length) : Math.round(hh[bh][5] / Bh * 100)
-     }
-     const kh = "lobbyMapAdd",
-       Oh = "lobbyMapAddShown",
- ... (1 more removed lines; see GitHub link above)
+   10137: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L2)

```diff
- export const ids = [145, 150];
+ export const ids = [145];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L6)

```diff
-   39392: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       CreateCustomLobby: () => Sh
+   8632: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => em
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L8) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L8-L12)

```diff
-     var xh = Bh(1546),
-       Vh = (Bh(39396), Bh(8533)),
-       kh = Bh(52),
-       Oh = Bh(2240),
-       vh = Bh(1326),
+     var am = Qm(1349),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L32-L35` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L11-L16) · [Before (L32-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L32-L35)

```diff
-       ph = Bh(39413),
-       dh = Bh(39416),
-       Ih = Bh(1569),
-       Jh = Bh(1364);
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L40-L42` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L20-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L20-L21) · [Before (L40-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L40-L42)

```diff
-         gameNameWithVariation: ah,
-         close: Nh,
-         initialDefaultGamemode: gh
+         game: xm,
+         defer: Qm = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L44-L103` → after: `L23-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L23-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L23-L61) · [Before (L44-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L44-L103)

```diff
-       const {
-         t: Fh
-       } = (0, th.D)(), sh = (0, Xh.useNavigatePreserveSearch)(), [qh, zh] = (0, kh.useState)("Enter"), [ch, Dh] = (0, kh.useState)(""), jh = kh.useRef(null), eh = null === (bh = Ch.e[ah]) || void 0 === bh ? void 0 : bh.showWorldsInsteadOfCustomLobbies, Gh = eh ? 1 : null === (Bh  … [truncated]
-       gh || (gh = "classic_creative" === ah || "classic_creativeFlat" === ah ? "creative" : "classic" === ah ? "peaceful" : "survival");
-       const rh = {
-         baseOptions: {
-           gameNameWithVariation: eh ? "classic" : ah,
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

#### 7. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L105-L113` → after: `L63-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L63-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L63-L72) · [Before (L105-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L105-L113)

```diff
-       function bb(hh, bh) {
-         Ah({
-           ...Uh,
-           worldOptions: {
-             ...Uh.worldOptions,
-             [hh]: bh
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

#### 8. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L115-L185` → after: `L74-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L74-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L74-L92) · [Before (L115-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L115-L185)

```diff
-       function Bb(hh) {
-         Ah({
-           ...Uh,
-           mapOptions: {
-             ...Uh.mapOptions,
-             ...hh
-           }
-         })
-       }(0, kh.useEffect)((() => {
-         Wh.e.getNewStarterName().then((hh => {
-           Ah((bh => "" !== bh.baseOptions.name ? bh : {
-             ...bh,
-             baseOptions: {
-               ...bh.baseOptions,
-               name: hh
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

#### 9. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L187-L191` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L94-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L94-L97) · [Before (L187-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L187-L191)

```diff
-         Vb = "Enter" !== qh,
-         kb = (0, Jh.jsx)(lh.e, {
-           className: "NameInput",
-           label: "general:name",
-           disabled: "Enter" !== qh,
+         children: [(0, Km.jsx)(Ym.c, {
+           className: "ShopHyperOfferLogo"
+         }), (0, Km.jsx)("div", {
+           className: "ShopHyperOfferTitle",
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L193-L199` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L99) · [Before (L193-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L193-L199)

```diff
-             domRef: jh,
-             onValueChange: (hh, bh) => {
-               const Bh = (0, Yh._)(hh);
-               uh("name", Bh), jh.current.value = Bh
-             },
-             maxLength: Yh.z,
-             defaultValue: Uh.baseOptions.name
+             text: null !== (xm = ym(Xm)) && void 0 !== xm ? xm : ""
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L201-L448` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L101-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L101-L104) · [Before (L201-L448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L201-L448)

```diff
-         });
-       return (0, Jh.jsxs)("div", {
-         className: Zh()("CreateCustomLobby", {
-           CreateCustomLobbySuccess: "Success" === qh,
-           AdvancedMode: yh
-         }),
-         children: [(0, Jh.jsx)(Ih.e, {
-           children: Fh(eh ? "homePage:createWorld" : "homePage:createCustomLobby")
-         }), "Success" === qh && (0, Jh.jsxs)("div", {
-           className: "CreateCustomLobbySuccessOverlay",
-           children: [(0, Jh.jsxs)("div", {
-             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
-             children: [(0, Jh.jsx)(Lh.b, {
-               name: "check"
-             }), (0, Jh.jsx)(mh.d, {})]
-           }), (0, Jh.jsx)("div", {
- ... (232 more removed lines; see GitHub link above)
+         }), !Dm && void 0 !== em && (0, Km.jsx)("div", {
+           className: "ShopHyperOfferButton",
+           children: (0, Km.jsx)(cm.b, {
+             text: null !== (Qm = ym(em)) && void 0 !== Qm ? Qm : ""
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L491` → after: `L110-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L110-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L110-L231) · [Before (L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L491)

```diff
-   39416: (hh, bh, Bh) => {
+   8636: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => gm
+     });
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(1375);
+ 
+     function gm(mm) {
+       let {
+         columns: xm,
+         rows: Qm,
+         getRowKey: Xm,
+         renderRow: gm,
+         className: Ym,
+ ... (106 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L495` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L235) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L495)

```diff
-     var xh = Bh(1326),
+     var am = Qm(1349),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L497-L499` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L237-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L237-L238) · [Before (L497-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L497-L499)

```diff
-       kh = Bh(52),
-       Oh = Bh(2260),
-       vh = Bh(1364);
+       Om = Qm(42764),
+       nm = Qm(1375);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L503` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L242-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L242-L243) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L503)

```diff
-         locked: bh,
+         place: xm,
+         hidden: Qm = !1,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L506-L512` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L246-L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L246-L248) · [Before (L506-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L506-L512)

```diff
-       const xh = (0, kh.useRef)(null),
-         Zh = (0, Oh.k)(xh, "y");
-       return (0, vh.jsx)("div", {
-         ref: xh,
-         className: Vh()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: Zh.before,
-           CreateCustomLobbyBodyMoreBelow: Zh.after
+       return "OverHotbar" !== xm ? (0, nm.jsx)("div", {
+         className: Xm()("ClientGameCentreSlot", xm, {
+           Hidden: Qm
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L519` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L262) · [Before (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L519)

```diff
-   39404: (hh, bh, Bh) => {
+   65836: (mm, xm, Qm) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L521-L522` → after: `L264-L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L264-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L264-L346) · [Before (L521-L522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L521-L522)

```diff
-       e: () => Wh,
-       h: () => Hh
+       d: () => nm,
+       g: () => Ym
+     });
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
+ ... (67 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L524-L532` → after: `L348-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L348-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L348-L477) · [Before (L524-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L524-L532)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1804),
-       kh = Bh(1467),
-       Oh = Bh(1937),
-       vh = Bh(6975),
-       Zh = Bh(8513),
-       Rh = Bh(1546),
-       nh = Bh(1569),
-       oh = Bh(1364);
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(65843),
+       gm = Qm(42764),
+       Ym = Qm(1835),
+       cm = Qm(39758),
+       Km = Qm(2791),
+       ym = Qm(2781),
+       em = Qm(8632),
+       Fm = Qm(1523),
+       bm = Qm(3758),
+       Vm = Qm(2659),
+       Dm = Qm(7656),
+       um = Qm(6199),
+       Pm = Qm(1920),
+ ... (114 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L536-L540` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L481-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L481-L482) · [Before (L536-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L536-L540)

```diff
-         loading: bh,
-         schematics: Bh,
-         onSchematicPicked: xh,
-         selectedSchematicIdList: Vh = [],
-         disableAutoExport: Zh
+         name: xm,
+         src: Qm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L544` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L486) · [Before (L544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L544)

```diff
-       } = (0, kh.D)();
+       } = (0, om.A)();
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L546-L567` → after: `L488-L498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L488-L498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L488-L498) · [Before (L546-L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L546-L567)

```diff
-         className: "SchematicList",
-         children: [bh && (0, oh.jsx)(Oh.c, {}), !bh && 0 === Bh.length && (0, oh.jsx)("div", {
-           className: "NoSchematicsText",
-           children: Rh("worldBuilder:noSavedSchematic")
-         }), !bh && Bh.map((hh => (0, oh.jsx)(vh.g, {
-           source: {
-             type: "schematic",
-             schematic: hh
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
-             xh(hh)
-           },
-           isSelected: Vh.includes(hh.schematicId),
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
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L573-L575` → after: `L504-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L504-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L504-L516) · [Before (L573-L575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L573-L575)

```diff
-         ownedSchematics: bh,
-         currentWorldSchematicId: Bh,
-         onClose: Vh
+         price: xm
+       } = mm;
+       return (0, pm.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, pm.jsx)(Nm.l, {}), xm]
+       })
+     }
+ 
+     function Lm(mm) {
+       let {
+         adding: xm,
+         price: Qm,
+         onOpen: am
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L579` → after: `L520-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L520-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L520-L543) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L579)

```diff
-       } = (0, kh.D)(), [vh, Th] = (0, xh.useState)(null);
+       } = (0, om.A)();
+       return (0, pm.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: xm,
+         ...(0, Sm.e)(am, "pointerup"),
+         children: [(0, pm.jsx)(Ym.d, {
+           name: "plus"
+         }), Xm(xm ? "mapPick:adding" : "mapPick:addMapShort"), !xm && (0, pm.jsx)(zm, {
+           price: Qm
+         })]
+       })
+     }
+ 
+     function Cm(mm) {
+       let {
+ ... (8 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L581-L603` → after: `L545-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L545-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L545-L557) · [Before (L581-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L581-L603)

```diff
-         className: "SchematicListWindow",
-         children: [null === vh && (0, oh.jsxs)(oh.Fragment, {
-           children: [(0, oh.jsx)(nh.e, {
-             role: "heading",
-             "aria-level": 1,
-             children: Oh("worldBuilder:schematicList")
-           }), (0, oh.jsxs)("div", {
-             className: "SchematicPopupBody",
-             children: [(0, oh.jsx)("h2", {
-               className: "SchematicPopupSubtitle",
-               children: Oh("worldBuilder:clickSchematicForOptions")
-             }), (0, oh.jsx)(Rh.c, {
-               level: 2,
-               className: "SchematicPopupSchematicListContainer",
-               children: (0, oh.jsx)(Wh, {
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

#### 26. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L605-L613` → after: `L559-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L559-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L559-L570) · [Before (L605-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L605-L613)

```diff
-         }), null !== vh && (0, oh.jsx)(Zh.g, {
-           schematic: vh,
-           inSourceWorld: vh.schematicId === Bh,
-           onSchematicUpdate: hh => {
-             Th(hh)
-           },
-           onClose: () => {
-             Th(null), Vh()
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

#### 27. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L620-L622` → after: `L577-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L577-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L577-L579) · [Before (L620-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L620-L622)

```diff
-         ownedSchematics: bh,
-         currentWorldSchematicId: Bh,
-         onClose: xh
+         name: xm,
+         src: Qm,
+         onPick: Xm
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L624-L632` → after: `L581-L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L581-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L581-L601) · [Before (L624-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L624-L632)

```diff
-       Vh.NotificationProvider.showCustomPopup({
-         body: hh => (0, oh.jsx)(Th, {
-           ownedSchematics: bh,
-           currentWorldSchematicId: Bh,
-           onClose: hh
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: xh,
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

#### 29. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L652-L653` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L608) · [Before (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L652-L653)

```diff
-         game: bh,
-         defer: Bh = !1
+         addedBy: Qm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L655-L658` → after: `L610-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L610-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L610-L725) · [Before (L655-L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L655-L658)

```diff
-       const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Wh = (0, Rh.e)(bh, xh),
-         Th = (0, vh.f)(Wh, {
-           defer: Bh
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

#### 31. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L660-L667` → after: `L727-L736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L727-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L727-L736) · [Before (L660-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L660-L667)

```diff
-         Hh = void 0 !== Th.blurhash;
-       return (0, oh.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
-           loaderType: "Secondary"
-         }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
-           className: Vh()("SchematicImage", nh.e, {
-             SchematicImageFadeIn: Th.fadeIn && !Hh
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

#### 32. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L669-L678` → after: `L738-L800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R738) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L738-L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L738-L800) · [Before (L669-L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L669-L678)

```diff
-           style: (0, nh.d)(Th),
-           children: (0, oh.jsx)(nh.b, {
-             image: Th
-           })
-         }), Th.failed && (0, oh.jsx)("div", {
-           className: "SchematicImageError",
-           children: (0, oh.jsx)(kh.b, {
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

#### 33. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L702-L706` → after: `L806-L813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L806-L813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L806-L813) · [Before (L702-L706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L702-L706)

```diff
-         folderName: bh,
-         onTexturePackUpdated: Vh,
-         disabled: fh = !1,
-         maxFileSizeMb: Xh,
-         packOwner: Kh
+         map: xm,
+         chance: Qm,
+         mine: Xm,
+         onVote: nm,
+         showHeads: gm,
+         imageDir: cm,
+         mutationLabel: Km,
+         addShown: ym
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L710-L774` → after: `L817-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L817-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L817-L829) · [Before (L710-L774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L710-L774)

```diff
-       } = (0, Zh.D)(), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)([]), Lh = (0, xh.useRef)(null);
-       async function ph(hh) {
-         lh(!0), Qh([]), Lh.current = null;
-         try {
-           const {
-             texturePackJson: bh,
-             warnings: xh
-           } = await (0, Rh.r)(hh);
-           if ("customGame" === Kh && (0, nh.i)(bh)) return void ih(mh(nh.c));
-           if (void 0 !== Xh) {
-             const hh = JSON.stringify(bh).length / 1048576;
-             if (hh > Xh) return void ih(mh("customTexturePack:packTooBig", {
-               size: hh.toFixed(1),
-               max: Xh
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

#### 35. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L776-L790` → after: `L831-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L831-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L831-L848) · [Before (L776-L790)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L776-L790)

```diff
-           className: "CustomTextureWarning",
-           children: [mh("settingsMenu:customTextureWarning"), ".", (0, th.jsx)("br", {}), mh("settingsMenu:viewDocumentation"), ":", " ", (0, th.jsx)("a", {
-             href: "https://github.com/Bloxdy/texturePacks",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "github.com/Bloxdy/texturePacks"
-           })]
-         }), Ch && (0, th.jsxs)("div", {
-           className: "CustomTextureError",
-           children: [mh("general:error"), ": ", Ch]
-         }), Yh.length > 0 && (0, th.jsxs)("div", {
-           className: "CustomTexturePackWarnings",
-           children: [(0, th.jsx)("div", {
-             children: mh("customTexturePack:loadedWithSkips")
-           }), Yh.map((hh => (0, th.jsx)("div", {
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

#### 36. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L792-L802` → after: `L850-L856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L850-L856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L850-L856) · [Before (L792-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L792-L802)

```diff
-           }, hh)))]
-         }), (0, th.jsxs)("div", {
-           ...dh({
-             className: kh()("CustomTextureFolderUpload", {
-               ActiveDrag: Jh,
-               Disabled: fh
-             })
-           }),
-           children: [(0, th.jsx)("input", {
-             ...Ih({
-               webkitdirectory: "true"
+           }), !Xm && (0, pm.jsx)("span", {
+             className: "MapVoteCardVoteLabel",
+             children: bm("clientGameLobby:vote")
+           }), Xm && (0, pm.jsx)("span", {
+             className: "MapVoteCardCheck",
+             children: (0, pm.jsx)(Ym.d, {
+               name: "check"
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L804-L825` → after: `L858-L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R858) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L858-L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L858-L867) · [Before (L804-L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L804-L825)

```diff
-           }), wh && (0, th.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, th.jsx)(vh.c, {})
-           }), !wh && !Jh && bh && (0, th.jsxs)(th.Fragment, {
-             children: [(0, th.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, th.jsx)(oh.b, {
-                 name: "folder-image"
-               })
-             }), (0, th.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: bh
-             })]
-           }), !wh && (Jh || !bh) && (0, th.jsxs)(th.Fragment, {
-             children: [(0, th.jsx)("div", {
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

#### 38. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L827-L831` → after: `L869-L874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L869-L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L869-L874) · [Before (L827-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L827-L831)

```diff
-           }), !wh && (0, th.jsx)(Hh.d, {
-             disabled: fh,
-             openFolderPicker: Sh,
-             onFiles: hh => {
-               ph(hh)
+           })]
+         }), (0, pm.jsx)("div", {
+           className: "MapVoteCardBar",
+           children: (0, pm.jsx)("i", {
+             style: {
+               width: `${Qm}%`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L856-L858` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L893) · [Before (L856-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L856-L858)

```diff
-         disabled: bh,
-         openFolderPicker: Bh,
-         onFiles: Oh
+         voters: xm
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L860-L885` → after: `L895-L904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L895-L904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L895-L904) · [Before (L860-L885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L860-L885)

```diff
-       const {
-         t: nh
-       } = (0, kh.D)(), oh = (0, xh.useRef)(null);
-       return (0, Zh.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, Zh.jsx)("input", {
-           ref: oh,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(hh) {
-             const bh = Array.from(hh.target.files);
-             hh.target.value = "", Oh(bh)
-           }
-         }), Rh() && (0, Zh.jsx)(Vh.c, {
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

#### 41. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L889` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R908) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L908) · [Before (L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L889)

```diff
-   8594: (hh, bh, Bh) => {
+   65849: (mm, xm, Qm) => {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L894-L897` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L914) · [Before (L894-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L894-L897)

```diff
-     var xh = Bh(6658),
-       Vh = Bh(3065),
-       kh = Bh(52),
-       Oh = Bh(1326),
+     var am = Qm(1349),
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L899-L909` → after: `L916-L923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R916) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L916-L923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L916-L923) · [Before (L899-L909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L899-L909)

```diff
-       Zh = Bh(1546),
-       Rh = Bh(1937),
-       nh = Bh(6654),
-       oh = Bh(1804),
-       Wh = Bh(8599),
-       Th = Bh(8630),
-       Hh = Bh(1364);
- 
-     function th() {
-       var hh;
-       const [, bh] = (0, kh.useReducer)((hh => hh + 1), 0);
+       Om = Qm(1835),
+       nm = Qm(1523),
+       gm = Qm(1934),
+       Ym = Qm(7663),
+       cm = Qm(8636),
+       Km = Qm(5094),
+       ym = Qm(65855),
+       em = Qm(1375);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L911-L943` → after: `L925-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L925-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L925-L949) · [Before (L911-L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L911-L943)

```diff
-       function Bh(hh) {
-         nh.c.setFromJson(hh, "player");
-         const Bh = nh.c.saveTexturePack(),
-           xh = nh.c.toJson();
-         Bh.then((hh => {
-           hh && (0, Th.d)(xh)
-         })), bh()
-       }
-       async function Oh(hh) {
-         if (nh.c.getId() !== hh.metaData.id) {
-           if (nh.c.getId() === Vh.n.CUSTOM && nh.c.getFromFolderName()) {
-             const hh = oh.NotificationProvider.showPromptPopup({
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

#### 45. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L945-L953` → after: `L951-L967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L951-L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L951-L967) · [Before (L945-L953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L945-L953)

```diff
-               isSelected: hh === nh.c.getId(),
-               setSelected: Oh
-             }, hh)))
-           }), nh.c.getId() === Vh.n.CUSTOM && (0, Hh.jsx)(Wh.e, {
-             folderName: null !== (hh = nh.c.getFromFolderName()) && void 0 !== hh ? hh : null,
-             onTexturePackUpdated: function(hh) {
-               Bh(hh)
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

#### 46. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L961-L964` → after: `L975-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L975-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L975-L981) · [Before (L961-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L961-L964)

```diff
-         id: bh,
-         isSelected: Bh,
-         setSelected: Oh,
-         disabled: nh = !1
+         columns: xm,
+         teamStyle: Qm,
+         rows: am,
+         getRowKey: Om,
+         renderRow: gm,
+         className: Ym,
+         card: Km = !1
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L966-L981` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L983-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L983-L985) · [Before (L966-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L966-L981)

```diff
-       const [oh, Wh] = (0, kh.useState)(!0), [Th, th] = (0, kh.useState)(""), [fh, Xh] = (0, kh.useState)(""), [Kh, mh] = (0, kh.useState)(""), wh = (0, kh.useRef)({});
-       return (0, kh.useEffect)((() => {
-         (0, xh.o)(bh).then((hh => {
-           var bh;
-           hh && (wh.current = hh, Wh(!1), th(wh.current.metaData.name), Xh(wh.current.metaData.author), mh(null !== (bh = wh.current.metaData.previewImage) && void 0 !== bh ? bh : ""))
-         })).catch((hh => {
-           console.warn(`Failed to fetch texture pack ${bh}`, hh)
-         }))
-       }), [bh]), (0, Hh.jsxs)(Zh.c, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": nh || void 0,
-         className: vh()("TexturePack", {
-           Selected: Bh,
-           Custom: bh === Vh.n.CUSTOM,
-           Disabled: nh
+       const ym = (0, em.jsx)(cm.c, {
+         className: Xm()("MatchBoardTable", {
+           Team: void 0 !== Qm
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L983-L1000` → after: `L987-L1001`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L987-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L987-L1001) · [Before (L983-L1000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L983-L1000)

```diff
-         onClick: () => {
-           oh || nh || Oh(wh.current)
-         },
-         children: [(0, Hh.jsx)("div", {
-           className: "TexturePackBg",
-           style: {
-             backgroundImage: Kh ? `url(${Kh})` : void 0
-           }
-         }), oh && (0, Hh.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, Hh.jsx)(Rh.c, {})
-         }), !oh && Th && (0, Hh.jsx)("div", {
-           className: "TexturePackName",
-           children: Th
-         }), !oh && fh && (0, Hh.jsx)("div", {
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

#### 49. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1032-L1057` → after: `L1006-L1038`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1006-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1006-L1038) · [Before (L1032-L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1032-L1057)

```diff
-       return Vh.map((bh => bh(hh)))
-     }
-     const Rh = Vh.map((hh => new Set(xh.i.map(hh)).size));
- 
-     function nh(hh) {
-       const bh = Vh.map((bh => new Set(hh.map(bh)))),
-         Bh = bh.reduce(((hh, bh) => hh * bh.size), 1),
-         xh = bh.every(((hh, bh) => 1 === hh.size || hh.size === Rh[bh]));
-       if (Bh === hh.length && xh) return [Vh.filter(((hh, Bh) => 1 === bh[Bh].size)).map((bh => bh(hh[0])))];
-       let kh = null;
-       for (let Oh = 0; Oh < Vh.length; Oh++) {
-         if (1 === bh[Oh].size) continue;
-         const Bh = oh(hh, Vh[Oh]).flatMap(nh);
-         (null === kh || Bh.length < kh.length) && (kh = Bh)
-       }
-       return kh
- ... (10 more removed lines; see GitHub link above)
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

#### 50. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1060` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1041) · [Before (L1060)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1060)

```diff
-   39413: (hh, bh, Bh) => {
+   65933: (mm, xm, Qm) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1062-L1063` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1043) · [Before (L1062-L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1062-L1063)

```diff
-       b: () => nh,
-       f: () => oh
+       e: () => cm
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1065-L1066` → after: `L1045`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1045) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1045) · [Before (L1065-L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1065-L1066)

```diff
-     var xh = Bh(1546),
-       Vh = (Bh(52), Bh(1326)),
+     var am = Qm(1349),
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1068-L1071` → after: `L1047-L1050`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1047) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1047-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1047-L1050) · [Before (L1068-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1068-L1071)

```diff
-       Oh = Bh(8533),
-       vh = Bh(429),
-       Zh = Bh(1467),
-       Rh = Bh(1364);
+       Om = Qm(1835),
+       nm = Qm(1375);
+     const gm = 19,
+       Ym = 2 * Math.PI * gm;
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1075-L1078` → after: `L1054-L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1054-L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1054-L1057) · [Before (L1075-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1075-L1078)

```diff
-         value: bh,
-         onChange: Bh,
-         showAll: Vh,
-         disabled: nh = !1
+         secondsLeft: xm,
+         totalSeconds: Qm,
+         done: am,
+         className: cm
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1080-L1082` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1059) · [Before (L1080-L1082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1080-L1082)

```diff
-       const {
-         t: oh
-       } = (0, Zh.D)();
+       const Km = Qm > 0 ? Math.min(1, xm / Qm) : 0;
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1084-L1106` → after: `L1061-L1081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1061-L1081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1061-L1081) · [Before (L1084-L1106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1084-L1106)

```diff
-         className: kh()("BloxdForm GamemodeForm", {
-           BasicOptions: !Vh
-         }),
-         children: [(0, Rh.jsx)("div", {
-           className: "SectionTitle",
-           children: oh("classic:defaultGamemode")
-         }), (0, Rh.jsx)(xh.c, {
-           level: 2,
-           className: "SectionBody",
-           children: Oh.E.map((hh => Vh || (0, Oh.B)(hh) ? (0, Rh.jsx)("button", {
-             type: "button",
-             className: kh()("WorldGamemode", {
-               Selected: bh === hh
-             }),
-             disabled: nh,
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

#### 57. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1113-L1118` → after: `L1098-L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1098-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1098-L1102) · [Before (L1113-L1118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1113-L1118)

```diff
-         mapTypes: bh,
-         value: Bh,
-         onChange: Vh,
-         showAll: nh,
-         disabled: oh = !1,
-         children: Wh
+         killerId: xm,
+         eyebrow: Qm,
+         title: Ym,
+         detail: cm,
+         state: Km
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1120-L1147` → after: `L1104-L1134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1104-L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1104-L1134) · [Before (L1120-L1147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1120-L1147)

```diff
-       const {
-         t: Th
-       } = (0, Zh.D)();
-       return (0, Rh.jsxs)("div", {
-         className: kh()("BloxdForm MapTypeForm", {
-           BasicOptions: !nh
-         }),
-         children: [(0, Rh.jsx)("div", {
-           className: "SectionTitle",
-           children: Th("customLobby:mapType")
-         }), (0, Rh.jsx)(xh.c, {
-           level: 2,
-           className: "SectionBody",
-           children: bh.map((hh => nh || (0, Oh.C)(hh) ? (0, Rh.jsx)("button", {
-             type: "button",
-             className: kh()("MapType", {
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

#### 59. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1151` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1138) · [Before (L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1151)

```diff
-   8612: (hh, bh, Bh) => {
+   65924: (mm, xm, Qm) => {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1153-L1155` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1140) · [Before (L1153-L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1153-L1155)

```diff
-       e: () => xh.g,
-       i: () => Vh,
-       k: () => xh.n
+       e: () => Om
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1157-L1170` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1142-L1143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1142-L1143) · [Before (L1157-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1157-L1170)

```diff
-     var xh = Bh(8616);
-     const Vh = [!1, !0].flatMap((hh => ["terrain", "liquid", "model", "sky"].map((bh => ({
-       strict: hh,
-       program: bh
-     })))))
-   },
-   8634: (hh, bh, Bh) => {
-     function xh(hh, bh) {
-       return Oh(hh, bh)
-     }
- 
-     function Vh(hh, bh) {
-       return Oh(kh(hh), kh(bh))
-     }
+     var am = Qm(54),
+       Xm = Qm(5094);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1173-L1192` → after: `L1146-L1152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1146-L1152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1146-L1152) · [Before (L1173-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1173-L1192)

```diff
-       var bh, Bh, xh, Vh, kh;
-       return {
-         textureOverrides: null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {},
-         modelOverrides: null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {},
-         skyBoxes: null !== (xh = hh.skyBoxes) && void 0 !== xh ? xh : {},
-         customCss: null !== (Vh = hh.customCss) && void 0 !== Vh ? Vh : {
-           fontFaces: [],
-           classStyles: {}
-         },
-         animations: null !== (kh = hh.animations) && void 0 !== kh ? kh : {}
-       }
-     }
- 
-     function Oh(hh, bh) {
-       if (hh === bh) return !0;
-       if ("object" !== typeof hh || "object" !== typeof bh || null === hh || null === bh || Array.isArray(hh) !== Array.isArray(bh)) return !1;
- ... (4 more removed lines; see GitHub link above)
+       (0, am.useEffect)((() => {
+         if (!mm) return;
+         const xm = (0, Xm.K)(Xm.G);
+         return () => {
+           xm(), (0, Xm.p)()
+         }
+       }), [mm])
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1199` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1155) · [Before (L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1199)

```diff
-   8630: (hh, bh, Bh) => {
+   65916: (mm, xm, Qm) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1201` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1157) · [Before (L1201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1201)

```diff
-       d: () => Oh,
+       e: () => Om,
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1204-L1206` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1160-L1161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1160-L1161) · [Before (L1204-L1206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1204-L1206)

```diff
-     var xh = Bh(3065),
-       Vh = Bh(8634);
-     let kh = null;
+     var am = Qm(54);
+     const Xm = 3e3;
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1208-L1211` → after: `L1163-L1164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1163-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1163-L1164) · [Before (L1208-L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1208-L1211)

```diff
-     function Oh(hh) {
-       kh = {
-         pack: hh.metaData.id === xh.e ? null : hh
-       }
+     function Om(mm, xm) {
+       return mm >= xm - Xm
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1214-L1215` → after: `L1167-L1176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1167-L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1167-L1176) · [Before (L1214-L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1214-L1215)

```diff
-     function vh(hh) {
-       return !(null === kh || !(0, Vh.g)(kh.pack, hh)) && (kh = null, !0)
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

#### 68. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1218` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1179) · [Before (L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1218)

```diff
-   8533: (hh, bh, Bh) => {
+   65899: (mm, xm, Qm) => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1220-L1232` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1181) · [Before (L1220-L1232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1220-L1232)

```diff
-       B: () => Hh,
-       C: () => th,
-       D: () => kh,
-       E: () => vh,
-       H: () => Rh,
-       b: () => Oh,
-       f: () => Vh,
-       j: () => oh,
-       l: () => Wh,
-       p: () => fh,
-       q: () => Zh,
-       u: () => xh,
-       y: () => Th
+       d: () => Om
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1234-L1265` → after: `L1183-L1188`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1183-L1188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1183-L1188) · [Before (L1234-L1265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1234-L1265)

```diff
-     const xh = ["public", "unlisted", "private"],
-       Vh = {
-         public: "Public",
-         unlisted: "Unlisted",
-         private: "Private"
-       },
-       kh = 20,
-       Oh = {
-         adminLocked: "Lobby was locked by a Bloxd admin.",
-         banned: "Banned from lobby.",
-         private: "Lobby was locked by owner.",
-         notWhitelisted: "Only players on this world's whitelist can join."
-       },
-       vh = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
-       Zh = ["default", "customSchematic"],
-       Rh = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
- ... (16 more removed lines; see GitHub link above)
+     var am = Qm(65879);
+     const Xm = {
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1267-L1268` → after: `L1190-L1191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1190) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1190-L1191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1190-L1191) · [Before (L1267-L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1267-L1268)

```diff
-     function th(hh) {
-       return oh.includes(hh)
+     function Om(mm, xm) {
+       (0, am.c)(null === xm ? null : mm, xm, Xm)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1272-L1275` → after: `L1194-L1198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1194-L1198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1194-L1198) · [Before (L1272-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1272-L1275)

```diff
-   8573: (hh, bh, Bh) => {
-     var xh = Bh(8578);
- 
-     function Vh() {}
+   65911: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Xm
+     });
+     var am = Qm(54);
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1277-L1282` → after: `L1200-L1207`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1200-L1207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1200-L1207) · [Before (L1277-L1282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1277-L1282)

```diff
-     function kh() {}
-     kh.resetWarningCache = Vh, hh.exports = function() {
-       function hh(hh, bh, Bh, Vh, kh, Oh) {
-         if (Oh !== xh) {
-           var vh = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw vh.name = "Invariant Violation", vh
+     function Xm(mm) {
+       const [xm, Qm] = (0, am.useReducer)((mm => mm + 1), 0);
+       (0, am.useEffect)((() => {
+         const xm = mm - performance.now();
+         if (0 === mm || xm <= 0) return;
+         const am = window.setTimeout(Qm, Math.ceil(xm));
+         return () => {
+           window.clearTimeout(am)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1284-L1313` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1209) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1209) · [Before (L1284-L1313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1284-L1313)

```diff
-       }
- 
-       function bh() {
-         return hh
-       }
-       hh.isRequired = hh;
-       var Bh = {
-         array: hh,
-         bigint: hh,
-         bool: hh,
-         func: hh,
-         number: hh,
-         object: hh,
-         string: hh,
-         symbol: hh,
-         any: hh,
- ... (14 more removed lines; see GitHub link above)
+       }), [mm, xm])
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1316-L1323` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1212) · [Before (L1316-L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1316-L1323)

```diff
-   8568: (hh, bh, Bh) => {
-     hh.exports = Bh(8573)()
-   },
-   8578: hh => {
-     hh.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   39396: () => {},
-   8616: (hh, bh, Bh) => {
+   65843: (mm, xm, Qm) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1325-L1328` → after: `L1214-L1215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1214-L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1214-L1215) · [Before (L1325-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1325-L1328)

```diff
-       b: () => vh,
-       d: () => Oh,
-       g: () => xh,
-       h: () => th,
+       e: () => gm,
+       i: () => Om,
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1330-L1334` → after: `L1217-L1218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1217-L1218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1217-L1218) · [Before (L1330-L1334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1330-L1334)

```diff
-       n: () => Vh,
-       o: () => kh,
-       s: () => Rh,
-       t: () => nh,
-       x: () => Wh
+       m: () => am,
+       n: () => Xm
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1336-L1403` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1220) · [Before (L1336-L1403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1336-L1403)

```diff
-     const xh = 5;
- 
-     function Vh(hh) {
-       return hh === xh
-     }
- 
-     function kh(hh) {
-       return [...hh.features]
-     }
-     const Oh = 262144,
-       vh = 256,
-       Zh = 256;
- 
-     function Rh(hh) {
-       if ("object" !== typeof hh || null === hh || Array.isArray(hh)) return "The pack has no files.";
-       const bh = [];
- ... (52 more removed lines; see GitHub link above)
+     const am = "lobbyMapVote";
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1406-L1502` → after: `L1223-L1224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1223-L1224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/145.js#L1223-L1224) · [Before (L1406-L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/145.js#L1406-L1502)

```diff
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const xh = new Map;
-       bh.forEach(((hh, bh) => {
-         let {
-           numAnimStates: Bh,
-           animStartIdx: Vh
-         } = hh;
-         for (let kh = 1; kh < Bh; kh++) xh.set(Vh + kh - 1, bh)
-       }));
-       const Vh = Object.entries(hh),
-         kh = new Map;
-       for (const [th, fh] of Vh) {
-         const hh = Hh.exec(th);
-         "1" === hh?.[2] && kh.set(hh[1], fh + 1)
-       }
-       const Oh = hh => {
- ... (81 more removed lines; see GitHub link above)
+       const Qm = mm.reduce(((mm, xm) => mm + xm[5]), 0);
+       return 0 === Qm ? 0 === mm.length ? 0 : Math.round(100 / mm.length) : Math.round(mm[xm][5] / Qm * 100)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (90 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L2)

```diff
- export const ids = [146, 150];
+ export const ids = [146, 151];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L4` → after: `L4-L576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L4-L576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L4-L576) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L4)

```diff
-   39404: (hh, bh, Bh) => {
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

#### 3. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L7` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR579) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L579) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L7)

```diff
-       h: () => Hh
+       i: () => bm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L9-L17` → after: `L581-L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L581-L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L581-L589) · [Before (L9-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L9-L17)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1804),
-       kh = Bh(1467),
-       Oh = Bh(1937),
-       vh = Bh(6975),
-       Zh = Bh(8513),
-       Rh = Bh(1546),
-       nh = Bh(1569),
-       oh = Bh(1364);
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

#### 5. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L29` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L601) · [Before (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L29)

```diff
-       } = (0, kh.D)();
+       } = (0, Om.A)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L35` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L607) · [Before (L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L35)

```diff
-         }), !bh && Bh.map((hh => (0, oh.jsx)(vh.g, {
+         }), !xm && Qm.map((mm => (0, ym.jsx)(gm.f, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L64` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L636)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L636) · [Before (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L64)

```diff
-       } = (0, kh.D)(), [vh, Th] = (0, xh.useState)(null);
+       } = (0, Om.A)(), [gm, Fm] = (0, am.useState)(null);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L68` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR640) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L640) · [Before (L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L68)

```diff
-           children: [(0, oh.jsx)(nh.e, {
+           children: [(0, ym.jsx)(Km.c, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L77` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L649) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L77)

```diff
-             }), (0, oh.jsx)(Rh.c, {
+             }), (0, ym.jsx)(cm.e, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L121` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L693) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L121)

```diff
-   8484: (hh, bh, Bh) => {
+   8632: (mm, xm, Qm) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L125` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L697) · [Before (L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L125)

```diff
-     var xh = Bh(1326),
+     var am = Qm(1349),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L128-L133` → after: `L700-L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L700-L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L700-L705) · [Before (L128-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L128-L133)

```diff
-       Oh = Bh(1937),
-       vh = Bh(5793),
-       Zh = Bh(810),
-       Rh = Bh(5768),
-       nh = Bh(7014),
-       oh = Bh(1364);
+       nm = Qm(1949),
+       gm = Qm(6055),
+       Ym = Qm(822),
+       cm = Qm(6025),
+       Km = Qm(7164),
+       ym = Qm(1375);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L141-L142` → after: `L713-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L713-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L713-L714) · [Before (L141-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L141-L142)

```diff
-         Wh = (0, Rh.e)(bh, xh),
-         Th = (0, vh.f)(Wh, {
+         em = (0, cm.f)(xm, am),
+         Fm = (0, gm.c)(em, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L151` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L723) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L151)

```diff
-           className: Vh()("SchematicImage", nh.e, {
+           className: Xm()("SchematicImage", Km.j, {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L154-L155` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L726-L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L726-L727) · [Before (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L154-L155)

```diff
-           style: (0, nh.d)(Th),
-           children: (0, oh.jsx)(nh.b, {
+           style: (0, Km.g)(Fm),
+           children: (0, ym.jsx)(Km.c, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L160` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L732) · [Before (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L160)

```diff
-           children: (0, oh.jsx)(kh.b, {
+           children: (0, ym.jsx)(Om.d, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L167` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L739) · [Before (L167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L167)

```diff
-   8599: (hh, bh, Bh) => {
+   8744: (mm, xm, Qm) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L169` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L741) · [Before (L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L169)

```diff
-       e: () => fh
+       c: () => Dm
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L171-L172` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L743-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L743-L744) · [Before (L171-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L171-L172)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1326),
+     var am = Qm(54),
+       Xm = Qm(1349),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L174-L178` → after: `L746-L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L746-L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L746-L750) · [Before (L174-L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L174-L178)

```diff
-       Oh = Bh(8563),
-       vh = Bh(1937),
-       Zh = Bh(1467),
-       Rh = Bh(6658),
-       nh = Bh(6811),
+       nm = Qm(8710),
+       gm = Qm(1949),
+       Ym = Qm(1469),
+       cm = Qm(6807),
+       Km = Qm(6967),
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L180-L183` → after: `L752-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L752-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L752-L755) · [Before (L180-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L180-L183)

```diff
-       Wh = Bh(6666),
-       Th = Bh(8606),
-       Hh = Bh(8624),
-       th = Bh(1364);
+       em = Qm(6811),
+       Fm = Qm(8750),
+       bm = Qm(8767),
+       Vm = Qm(1375);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L195` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L767) · [Before (L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L195)

```diff
-       } = (0, Zh.D)(), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)([]), Lh = (0, xh.useRef)(null);
+       } = (0, Ym.A)(), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(null), [om, Sm] = (0, am.useState)([]), Tm = (0, am.useRef)(null);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L202-L203` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L774-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L774-L775) · [Before (L202-L203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L202-L203)

```diff
-           } = await (0, Rh.r)(hh);
-           if ("customGame" === Kh && (0, nh.i)(bh)) return void ih(mh(nh.c));
+           } = await (0, cm.o)(mm);
+           if ("customGame" === Pm && (0, Km.l)(xm)) return void km(tm(Km.c));
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L217` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L789) · [Before (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L217)

```diff
-             return (0, Th.e)(mh, bh, Bh)
+             return (0, Fm.i)(tm, xm, Qm)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L222` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L794) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L222)

```diff
-               xh && Bh.e(301).then((() => Bh(40019))).then((Bh => {
+               am && Qm.e(303).then((() => Qm(39997))).then((Qm => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L238` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L810) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L238)

```diff
-           if (bh instanceof Wh.e) {
+           if (xm instanceof em.c) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L240` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L812) · [Before (L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L240)

```diff
-             ih((0, Th.e)(mh, hh, bh.params))
+             km((0, Fm.i)(tm, mm, xm.params))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L251` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L823) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L251)

```diff
-       } = (0, Oh.b)({
+       } = (0, nm.c)({
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L295` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L867) · [Before (L295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L295)

```diff
-               children: (0, th.jsx)(oh.b, {
+               children: (0, Vm.jsx)(ym.d, {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L305` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L877) · [Before (L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L305)

```diff
-               children: (0, th.jsx)(oh.b, {
+               children: (0, Vm.jsx)(ym.d, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L312` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L884) · [Before (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L312)

```diff
-           }), !wh && (0, th.jsx)(Hh.d, {
+           }), !Jm && (0, Vm.jsx)(bm.c, {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L323` → after: `L895`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR895) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L895) · [Before (L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L323)

```diff
-   8624: (hh, bh, Bh) => {
+   8767: (mm, xm, Qm) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L325` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L897) · [Before (L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L325)

```diff
-       d: () => nh,
+       c: () => Km,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L328-L333` → after: `L900-L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR900) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L900-L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L900-L905) · [Before (L328-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L328-L333)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1924),
-       kh = Bh(1467),
-       Oh = Bh(87),
-       vh = Bh(6586),
-       Zh = Bh(1364);
+     var am = Qm(54),
+       Xm = Qm(1934),
+       Om = Qm(1469),
+       nm = Qm(89),
+       gm = Qm(6744),
+       Ym = Qm(1375);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L347` → after: `L919`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L919)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L919) · [Before (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L347)

```diff
-       } = (0, kh.D)(), oh = (0, xh.useRef)(null);
+       } = (0, Om.A)(), ym = (0, am.useRef)(null);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L360` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L932) · [Before (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L360)

```diff
-         }), Rh() && (0, Zh.jsx)(Vh.c, {
+         }), cm() && (0, Ym.jsx)(Xm.f, {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L364` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L936) · [Before (L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L364)

```diff
-         }), (0, Zh.jsx)(Vh.c, {
+         }), (0, Ym.jsx)(Xm.f, {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L367` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L939) · [Before (L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L367)

```diff
-             (0, vh.g)(oh.current)
+             (0, gm.i)(ym.current)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L374` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L946) · [Before (L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L374)

```diff
-   8594: (hh, bh, Bh) => {
+   8736: (mm, xm, Qm) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L376-L377` → after: `L948-L949`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L948-L949)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L948-L949) · [Before (L376-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L376-L377)

```diff
-       c: () => th,
-       g: () => fh
+       e: () => Vm,
+       f: () => Dm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L379-L382` → after: `L951-L954`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L951-L954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/146.js#L951-L954) · [Before (L379-L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/146.js#L379-L382)

```diff
-     var xh = Bh(6658),
-       Vh = Bh(3065),
-       kh = Bh(52),
-       Oh = Bh(1326),
+     var am = Qm(6807),
+       Xm = Qm(3154),
+       Om = Qm(54),
+       nm = Qm(1349),
```
