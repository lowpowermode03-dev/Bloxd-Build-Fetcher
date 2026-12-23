# Changed — Bundle Modifications Report (Part 031 / 199)

- **Updated at**: `2026-12-24T02:02 JST`
- **Part**: `31 / 199` (**372** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (72s1ex.6adffc56 → teh2lt.de3f7299 · continued)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 12. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L161-L165` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L239) · [Before (L161-L165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L161-L165)

```diff
-         gift: LI,
-         preview: eI,
-         analyticsValue: AI,
-         onReplay: XI,
-         onClose: aI
+         bought: FV
```

#### 13. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L169-L642` → after: `L243-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L243-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L243-L254) · [Before (L169-L642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L169-L642)

```diff
-       } = (0, KI.C)(), {
-         gameState: uI
-       } = (0, SI.n)(["gameState"]), HI = !eI && LI.items.cosmeticPacks.length > 0 && !(0, SI.i)(uI);
-       return (0, hI.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [eI && (0, hI.jsxs)(yI.f, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: XI,
-           children: [(0, hI.jsx)(TI.d, {
-             name: "rotate-right"
-           }), " ", GI("giftOpening:replay")]
-         }), HI && (0, hI.jsx)(yI.f, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
-           touchPressOn: "pointerup",
- ... (458 more removed lines; see GitHub link above)
+       } = (0, fV.D)(), [RV, eV] = (0, kV.useState)("load"), [oV, OV] = (0, kV.useState)(null), [tV, TV] = (0, kV.useState)(!1), [cV] = (0, kV.useState)(KV.e), HV = (0, kV.useRef)(null), nV = (0, kV.useRef)(null), xV = (0, kV.useRef)(RV);
+       xV.current = RV;
+       const sV = null !== (GV = PV[FV.tier]) && void 0 !== GV ? GV : PV[0],
+         NV = MV.c[FV.tier],
+         zV = FV.bonus > 0 && null !== FV.bonusTrack,
+         [bV, hV] = (0, kV.useState)(cV);
+       (0, LV.e)(bV ? "unseen" : null), (0, kV.useEffect)((() => {
+         const VV = setTimeout((() => {
+           hV(!0)
+         }), rV + 100);
+         return () => {
+           clearTimeout(VV)
```

#### 14. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L644-L702` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L256-L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L256-L259) · [Before (L644-L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L644-L702)

```diff
-         LI.closePath(), LI.fill()
-       }))
-     }
- 
-     function tI(II, LI) {
-       return YI(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, LI, ((LI, eI) => {
-         const AI = LI.createRadialGradient(eI / 2, eI / 2, 0, eI / 2, eI / 2, eI / 2);
-         AI.addColorStop(0, "rgba(255,255,255,1)"), AI.addColorStop(.25, II), AI.addColorStop(1, "rgba(0,0,0,0)"), LI.fillStyle = AI, LI.fillRect(0, 0, eI, eI)
-       }))
-     }
-     const gI = {
-       classic: II => [rI("#e63946", II), rI("#ffffff", II), rI("#ffd166", II), rI("#2a9d8f", II), qI("#ffd166", II, 14)],
-       blocks: II => [RI("#6abe30", "#8a5a33", II), RI("#8a5a33", "#6d4426", II), RI("#9da3a6", "#7b8083", II), RI("#7ff3f0", "#3fb7c0", II)],
-       sweater: II => [tI("#ffffff", II, 18), tI("#dff3ff", II, 12), qI("#ffffff", II, 12)],
-       festive: II => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((LI => function(II, LI) {
-         return YI(26, LI, ((LI, eI) => {
- ... (43 more removed lines; see GitHub link above)
+       }), []);
+       const QV = !cV && void 0 !== FV.heldInWallet,
+         VG = (0, kV.useRef)(null),
+         [GG, FG] = (0, kV.useState)(!1);
```

#### 15. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L704-L840` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L261) · [Before (L704-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L704-L840)

```diff
-     function kI(II) {
-       return II[Math.floor(Math.random() * II.length)]
-     }
-     class oI {
-       constructor(II, LI) {
-         var eI, AI, XI;
-         this.canvas = II, this.options = LI, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const LI = Math.min(II - this.lastAt, 50);
-           this.lastAt = II, this.spawnLingering(LI), this.step(LI), this.draw();
-           const eI = II < this.embersUntil || II < this.rainUntil;
-           this.frame = this.particles.length > 0 || eI ? requestAnimationFrame(this.gy) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = II.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, LI.phone ? 1.5 : 2), this.sprites = (eI = LI.wrap, AI = xI[LI.tier], XI = this.scale, {
-           burst: gI[eI](XI),
-           spark: tI(AI, XI),
-           rain: [qI("#ffc83d", XI, 16), rI("#ffc83d", XI), rI("#fff1b8", XI)]
-         }), this.resize()
- ... (121 more removed lines; see GitHub link above)
+       function kG() {
```

#### 16. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L842-L864` → after: `L263-L279`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L263-L279)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L263-L279) · [Before (L842-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L842-L864)

```diff
-         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (II = this.context) || void 0 === II || II.clearRect(0, 0, this.canvas.width, this.canvas.height)
-       }
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
-       }
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.gy), this.canvas.style.visibility = "visible")
-       }
-       step(II) {
-         const LI = II / 1e3;
-         let eI = 0;
-         for (const AI of this.particles)
-           if (AI.ageMs += II, !(AI.ageMs >= AI.lifeMs)) {
-             if ("converge" === AI.motion) {
-               const II = AI.ageMs / AI.lifeMs,
-                 LI = II * II * II;
- ... (7 more removed lines; see GitHub link above)
+         let GV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if ("show" !== xV.current) return;
+         const FV = QV ? function() {
+           for (const VV of gV.f.getLandings(gV.d))
+             if (AV(VV)) return VV;
+           return null
+         }() : null;
+         if (QV && null === FV && null === VG.current && !GV) return TV(!0), void setTimeout((() => {
+           fG.current(!0)
+         }));
+         const kV = null !== FV && void 0 !== FV ? FV : QV ? VG.current : null,
+           iV = null === (VV = HV.current) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
+         null !== kV && void 0 !== iV ? (FG(null === FV), OV({
+           landing: kV,
+           fromX: iV.left + iV.width / 2,
+           fromY: iV.top + iV.height / 2
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L894-L959` → after: `L282-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L282-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L282-L293) · [Before (L894-L959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L894-L959)

```diff
-     function KL(II) {
-       let {
-         request: LI
-       } = II;
-       const {
-         t: eI
-       } = (0, KI.C)(), {
-         userContext: XI
-       } = (0, JI.d)(), {
-         gift: pI,
-         preview: CI
-       } = LI, {
-         isTouchScreen: wI
-       } = (0, SI.n)(["isTouchScreen"]), mI = function(II) {
-         var LI;
-         const eI = QI.h.find((LI => LI.id === II));
- ... (50 more removed lines; see GitHub link above)
+       function iG() {
+         const VV = nV.current;
+         "fly" === xV.current ? (0, jV.f)(FV) : "show" === xV.current && null !== VV && performance.now() - VV >= JV && kG()
+       }
+       const lG = (0, kV.useRef)(iG);
+       lG.current = iG;
+       const fG = (0, kV.useRef)(kG);
+       fG.current = kG, (0, kV.useEffect)((() => {
+         const VV = document.activeElement;
+         VV instanceof HTMLElement && !VV.matches("input, textarea, [contenteditable]") && VV.blur();
+         const GV = VV => {
+           (EV.has(VV.key) || "Tab" === VV.key) && (VV.preventDefault(), VV.stopImmediatePropagation(), EV.has(VV.key) && !VV.repeat && lG.current())
```

#### 18. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L961-L964` → after: `L295-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L295-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L295-L312) · [Before (L961-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L961-L964)

```diff
-       (0, BI.f)("paused"), (0, AI.useEffect)((() => {
-         const II = setTimeout((() => {
-           PI(!0)
-         }), aL);
+         return window.addEventListener("keydown", GV, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("keydown", GV, {
+             capture: !0
+           })
+         }
+       }), []);
+       const [KG, yG] = (0, kV.useState)(!1);
+       (0, kV.useEffect)((() => {
+         let VV = !0;
+         const GV = () => {
+             VV && yG(!0)
+           },
+           FV = setTimeout(GV, UV),
+           kV = HV.current;
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L966` → after: `L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L314) · [Before (L966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L966)

```diff
-           clearTimeout(II)
+           VV = !1, clearTimeout(FV)
```

#### 20. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L969-L1004` → after: `L317-L335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L317-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L317-L335) · [Before (L969-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L969-L1004)

```diff
-         const II = (0, XL.e)(),
-           eI = KL.canvas.current,
-           AI = eI && !II ? new oI(eI, {
-             wrap: mI,
-             tier: UI,
-             phone: wI
-           }) : null,
-           XI = () => {
-             null === AI || void 0 === AI || AI.resize()
-           };
-         window.addEventListener("resize", XI),
-           function(II) {
-             for (const LI of ["wobble", "pop", "sparkle", "sting"]) lI.soundManager.preload(MI(LI, II))
-           }(UI), ZI("arrive");
-         const aI = new jI({
-           box: KL.box.current,
- ... (20 more removed lines; see GitHub link above)
+         KG && bV && eV((VV => "load" === VV ? "show" : VV))
+       }), [KG, bV]), (0, kV.useEffect)((() => {
+         if ("show" === RV) {
+           nV.current = performance.now();
+           const VV = [setTimeout((() => {
+             qV(sV.sting, .7)
+           }), uV), setTimeout((() => {
+             qV("exp_collect", .4)
+           }), ZV), setTimeout((() => {
+             TV(!0)
+           }), vV), setTimeout((() => {
+             zV && qV("harp_pling", .35)
+           }), WV), setTimeout((() => {
+             QV && fG.current()
+           }), mV), setTimeout((() => {
+             eV("exit")
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1019-L1038` → after: `L338-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L338-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L338-L350) · [Before (L1019-L1038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1019-L1038)

```diff
-       }), [VI]);
-       const SL = () => {
-           (0, dI.e)(LI)
-         },
-         fL = () => {
-           var II;
-           CI || (0, fI.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${DI}:${NI}`
-           }), null === (II = kI.current) || void 0 === II || II.skip()
-         },
-         GL = rI || gI,
-         uL = "arrive" === NI || "wait" === NI || "charge" === NI,
-         yL = "charge" === NI || "reveal" === NI || "card" === NI || "wait" === NI && GL,
-         TL = {
-           "--gift-tier": xI[UI]
- ... (4 more removed lines; see GitHub link above)
+         if ("exit" === RV) {
+           const VV = setTimeout((() => {
+             (0, jV.f)(FV)
+           }), cV ? 0 : DV);
+           return () => {
+             clearTimeout(VV)
+           }
+         }
+       }), [RV, sV, zV, FV, cV, QV]);
+       const IG = FV.amount + FV.bonus;
+       return (0, YV.jsx)(IV.d, {
+         className: "GemsBoughtScreen",
+         close: iG,
```

#### 22. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1041` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L353) · [Before (L1041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1041)

```diff
-         globallyUniqueKey: "giftOpening",
+         globallyUniqueKey: "gemsBought",
```

#### 23. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1044-L1046` → after: `L357-L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L357-L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L357-L369) · [Before (L1044-L1046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1044-L1046)

```diff
-           className: aI()("GiftOpening", `GiftOpeningTier${UI}`, `GiftOpeningPhase_${NI}`),
-           style: TL,
-           ref: KL.shake,
+           className: lV()("GemsBought", `GemsBought_${RV}`, `GemsBought_tier${FV.tier}`, {
+             GemsBoughtBig: sV.big,
+             GemsBoughtOwnWallet: GG
+           }),
+           style: {
+             "--reachScale": sV.reach,
+             "--stampFrom": sV.stampFrom
+           },
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-label": iV("gemsBought:label", {
+             amount: IG.toLocaleString()
+           }),
```

#### 24. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1048-L1050` → after: `L371-L374`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L371-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L371-L374) · [Before (L1048-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1048-L1050)

```diff
-             className: "GiftOpeningBackdrop"
-           }), (0, hI.jsx)("div", {
-             className: "GiftOpeningRays"
+             className: "GemsBoughtBackdrop",
+             onAnimationEnd: VV => {
+               VV.target === VV.currentTarget && hV(!0)
+             }
```

#### 25. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1052` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L376) · [Before (L1052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1052)

```diff
-             className: "GiftOpeningStage",
+             className: "GemsBoughtStage",
```

#### 26. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1054-L1093` → after: `L378-L398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R378) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L378-L398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L378-L398) · [Before (L1054-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1054-L1093)

```diff
-               className: "GiftOpeningBeam",
-               ref: KL.beam
-             }), (0, hI.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: KL.character,
-               children: [(0, hI.jsx)(vI.c, {
-                 ref: bI,
-                 framing: "store",
-                 owner: "other",
-                 turntableFromYaw: uL ? null : GI.b.store.yaw,
-                 onReady: () => {
-                   var II, LI;
-                   null === (II = bI.current) || void 0 === II || II.resetCamera(), null === (LI = bI.current) || void 0 === LI || LI.setAllCosmetics(OI.cosmetics)
-                 },
-                 onDrawn: () => {
-                   RI(!0)
- ... (24 more removed lines; see GitHub link above)
+               className: "GemsBoughtRays"
+             }), (0, YV.jsx)("div", {
+               className: "GemsBoughtGlow"
+             }), (0, YV.jsx)("div", {
+               className: "GemsBoughtRing"
+             }), sV.big && (0, YV.jsx)("div", {
+               className: "GemsBoughtRing GemsBoughtRingSecond"
+             }), (0, YV.jsx)("div", {
+               className: "GemsBoughtShards",
+               children: SV.slice(0, sV.shards).map(((VV, GV) => {
+                 let [FV, kV] = VV;
+                 return (0, YV.jsx)("div", {
+                   className: "GemsBoughtShard",
+                   style: {
+                     "--angle": `${FV}deg`,
+                     "--reach": kV,
+ ... (5 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1095-L1096` → after: `L400-L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L400-L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L400-L407) · [Before (L1095-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1095-L1096)

```diff
-               className: "GiftOpeningRing",
-               ref: KL.ring
+               className: "GemsBoughtPileDrop",
+               children: (0, YV.jsx)("img", {
+                 ref: HV,
+                 className: "GemsBoughtPile",
+                 src: NV,
+                 alt: "",
+                 draggable: !1
+               })
```

#### 28. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1098-L1105` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L409-L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L409-L410) · [Before (L1098-L1105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1098-L1105)

```diff
-           }), (0, hI.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: KL.canvas
-           }), (0, hI.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: KL.flash
-           }), uL && (0, hI.jsxs)("div", {
-             className: "GiftOpeningTitle",
+           }), (0, YV.jsxs)("div", {
+             className: "GemsBoughtText",
```

#### 29. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1107-L1109` → after: `L412-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L412-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L412-L432) · [Before (L1107-L1109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1107-L1109)

```diff
-               className: "SmallTextBold",
-               children: eI("giftOpening:sentYou", {
-                 name: pI.senderName
+               className: "GemsBoughtTitle SmallTextBold",
+               children: iV("gemsBought:title")
+             }), (0, YV.jsxs)("div", {
+               className: "GemsBoughtAmount",
+               children: [(0, YV.jsx)("div", {
+                 className: "GemsBoughtAmountFlash"
+               }), (0, YV.jsx)(dV.l, {}), (0, YV.jsx)("span", {
+                 children: FV.amount.toLocaleString()
+               })]
+             }), (0, YV.jsx)("div", {
+               className: "GemsBoughtName SmallTextBold",
+               children: iV("gemsBought:superGems")
+             }), zV && (0, YV.jsx)("div", {
+               className: "GemsBoughtBonus",
+               children: (0, YV.jsx)(XV.e, {
+                 track: FV.bonusTrack,
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1112` → after: `L440-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L440-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L440-L447) · [Before (L1112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1112)

```diff
-               gift: pI
+               flight: oV,
+               count: sV.walletGems,
+               total: IG,
+               endAfterMs: GG ? CV : void 0,
+               takeHeld: () => (0, jV.G)(FV),
+               onDone: () => {
+                 GG ? eV("exit") : (0, jV.f)(FV)
+               }
```

#### 31. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1114-L1120` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L449) · [Before (L1114-L1120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1114-L1120)

```diff
-           }), "wait" === NI && GL && (0, hI.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: eI("giftOpening:tapToOpen")
-           }), (0, hI.jsx)(sI, {
-             gift: pI,
-             shown: "card" === NI || "done" === NI
-           }), "done" !== NI && (0, hI.jsx)("button", {
+           }), (0, YV.jsx)("button", {
```

#### 32. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1122` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L451) · [Before (L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1122)

```diff
-             className: "GiftOpeningTap",
+             className: "GemsBoughtTap",
```

#### 33. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1124-L1142` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L453-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L453-L454) · [Before (L1124-L1142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1124-L1142)

```diff
-             "aria-label": eI("giftOpening:tapToOpen"),
-             onClick: () => {
-               var II;
-               ("wait" !== NI || GL) && (null === (II = kI.current) || void 0 === II || II.tap())
-             }
-           }), yL && (0, hI.jsxs)(yI.g, {
-             className: "GiftOpeningSkip",
-             onClick: fL,
-             children: [eI("giftOpening:skip"), " ", (0, hI.jsx)(TI.d, {
-               name: "arrow-right"
-             })]
-           }), "done" === NI && (0, hI.jsx)(FI, {
-             gift: pI,
-             preview: CI,
-             analyticsValue: DI,
-             onReplay: () => {
- ... (3 more removed lines; see GitHub link above)
+             "aria-label": iV("gemsBought:tapToContinue"),
+             onClick: iG
```

#### 34. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1148` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L460) · [Before (L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1148)

```diff
-   38881: (II, LI, eI) => {
+   38965: (VV, GV, FV) => {
```

#### 35. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1153-L1164` → after: `L465-L476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L465-L476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L465-L476) · [Before (L1153-L1164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1153-L1164)

```diff
-     var AI = eI(13280),
-       XI = eI(7735),
-       aI = eI(13274),
-       KI = eI(38887),
-       SI = eI(38941),
-       fI = eI(29),
-       GI = eI(26),
-       uI = eI(38895),
-       yI = eI(38901),
-       TI = eI(38909),
-       HI = eI(38925),
-       vI = eI(38933);
+     var kV = FV(13507),
+       iV = FV(7941),
+       lV = FV(13505),
+       fV = FV(38968),
+       KV = FV(39006),
+       yV = FV(27),
+       IV = FV(21),
+       dV = FV(38974),
+       XV = FV(38976),
+       MV = FV(38978),
+       LV = FV(38986),
+       jV = FV(39001);
```

#### 36. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1174-L1175` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L486-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L486-L487) · [Before (L1174-L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1174-L1175)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new SI.g, this._volumeMultiplier.setMultiplierType("globalVolume", LI), this._howl = (0, KI.countDecodesAs)(new XI.Howl({
-           src: [...(0, AI.u)(II).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
+           src: [...(0, kV.v)(VV).src],
```

#### 37. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1180-L1181` → after: `L492-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L492-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L492-L493) · [Before (L1180-L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1180-L1181)

```diff
-         const II = this._howl.play(aI.c);
-         (0, aI.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), II);
+         const VV = this._howl.play(lV.d);
+         (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
```

#### 38. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1197` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L509) · [Before (L1197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1197)

```diff
-             const AI = GI.e.get("soundOnFromAd") ? eI : 0,
+             const kV = IV.e.get("soundOnFromAd") ? FV : 0,
```

#### 39. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1199` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R511) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L511) · [Before (L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1199)

```diff
-             return XI && (0, aI.d)(XI, Math.min(1, AI * this._volumeMultiplier.getTotalMultipliedVal()), II), LI
+             return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
```

#### 40. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1211` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L523) · [Before (L1211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1211)

```diff
-         (0, aI.f)(this._howl, (() => {
+         (0, lV.g)(this._howl, (() => {
```

#### 41. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1230-L1231` → after: `L542-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L542-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L542-L543) · [Before (L1230-L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1230-L1231)

```diff
-         const LI = (0, AI.o)(II) ? [II] : (0, AI.v)(II);
-         if (0 === LI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
+         const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
+         if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
```

#### 42. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1235` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L547) · [Before (L1235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1235)

```diff
-         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI.g;
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
```

#### 43. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1241` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L553) · [Before (L1241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1241)

```diff
-           VL: () => AI !== this.idlePreloadGeneration,
+           uG: () => kV !== this.idlePreloadGeneration,
```

#### 44. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1256` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L568) · [Before (L1256)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1256)

```diff
-         for (const KI of null !== (aI = (0, AI.r)(LI)) && void 0 !== aI ? aI : []) {
+         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
```

#### 45. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1268` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L580) · [Before (L1268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1268)

```diff
-         (0, vI.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 46. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L1271` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/276.js#L583) · [Before (L1271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/276.js#L1271)

```diff
-         for (const [II, LI] of Object.entries(this.stereoSounds)) !uI.d.has((0, AI.i)(II)) && LI.loaded() && (LI.unloadOnceIdle(), delete this.stereoSounds[II])
+         for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [275, 277];
+ export const ids = [277];
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L1336` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L4) · [Before (L4-L1336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L4-L1336)

```diff
-   42029: (II, LI, eI) => {
-     eI.r(LI), eI.d(LI, {
-       openTeamRace: () => wL,
-       showTeamRaceResult: () => mL
-     });
-     eI(4599), eI(39364), eI(39366);
-     var AI = eI(1309),
-       XI = eI.n(AI),
-       aI = eI(73),
-       KI = eI(1438),
-       SI = eI(1736),
-       fI = eI(5034),
-       GI = eI(38881),
-       uI = eI(38864),
-       yI = eI(4473),
-       TI = eI(4014),
- ... (1317 more removed lines; see GitHub link above)
+   38965: (VV, GV, FV) => {
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1341-L1352` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L9-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L9-L20) · [Before (L1341-L1352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1341-L1352)

```diff
-     var AI = eI(13280),
-       XI = eI(7735),
-       aI = eI(13274),
-       KI = eI(38887),
-       SI = eI(38941),
-       fI = eI(29),
-       GI = eI(26),
-       uI = eI(38895),
-       yI = eI(38901),
-       TI = eI(38909),
-       HI = eI(38925),
-       vI = eI(38933);
+     var kV = FV(13507),
+       iV = FV(7941),
+       lV = FV(13505),
+       fV = FV(38968),
+       KV = FV(39006),
+       yV = FV(27),
+       IV = FV(21),
+       dV = FV(38974),
+       XV = FV(38976),
+       MV = FV(38978),
+       LV = FV(38986),
+       jV = FV(39001);
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1362-L1363` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L30-L31) · [Before (L1362-L1363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1362-L1363)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new SI.g, this._volumeMultiplier.setMultiplierType("globalVolume", LI), this._howl = (0, KI.countDecodesAs)(new XI.Howl({
-           src: [...(0, AI.u)(II).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new KV.e, this._volumeMultiplier.setMultiplierType("globalVolume", GV), this._howl = (0, fV.countDecodesAs)(new iV.Howl({
+           src: [...(0, kV.v)(VV).src],
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1368-L1369` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L36-L37) · [Before (L1368-L1369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1368-L1369)

```diff
-         const II = this._howl.play(aI.c);
-         (0, aI.d)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), II);
+         const VV = this._howl.play(lV.d);
+         (0, lV.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), VV);
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1385` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L53)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L53) · [Before (L1385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1385)

```diff
-             const AI = GI.e.get("soundOnFromAd") ? eI : 0,
+             const kV = IV.e.get("soundOnFromAd") ? FV : 0,
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1387` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L55) · [Before (L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1387)

```diff
-             return XI && (0, aI.d)(XI, Math.min(1, AI * this._volumeMultiplier.getTotalMultipliedVal()), II), LI
+             return iV && (0, lV.f)(iV, Math.min(1, kV * this._volumeMultiplier.getTotalMultipliedVal()), VV), GV
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1399` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L67) · [Before (L1399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1399)

```diff
-         (0, aI.f)(this._howl, (() => {
+         (0, lV.g)(this._howl, (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1418-L1419` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L86-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L86-L87) · [Before (L1418-L1419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1418-L1419)

```diff
-         const LI = (0, AI.o)(II) ? [II] : (0, AI.v)(II);
-         if (0 === LI.length) throw new Error(`Invalid sound name ${II} (no sound has it or starts with it)`);
+         const GV = (0, kV.n)(VV) ? [VV] : (0, kV.y)(VV);
+         if (0 === GV.length) throw new Error(`Invalid sound name ${VV} (no sound has it or starts with it)`);
```

#### 10. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1423` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L91) · [Before (L1423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1423)

```diff
-         let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI.g;
+         let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MV.c;
```

#### 11. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1429` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L97) · [Before (L1429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1429)

```diff
-           VL: () => AI !== this.idlePreloadGeneration,
+           uG: () => kV !== this.idlePreloadGeneration,
```

#### 12. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1444` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L112) · [Before (L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1444)

```diff
-         for (const KI of null !== (aI = (0, AI.r)(LI)) && void 0 !== aI ? aI : []) {
+         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
```

#### 13. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1456` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L124) · [Before (L1456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1456)

```diff
-         (0, vI.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+         (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
```

#### 14. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1459` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/277.js#L127) · [Before (L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/277.js#L1459)

```diff
-         for (const [II, LI] of Object.entries(this.stereoSounds)) !uI.d.has((0, AI.i)(II)) && LI.loaded() && (LI.unloadOnceIdle(), delete this.stereoSounds[II])
+         for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278];
+ export const ids = [277, 278];
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L4-L6)

```diff
-   38943: (II, LI, eI) => {
-     eI.d(LI, {
-       encode: () => NI
+   42021: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       GiftOpening: () => fG
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L11` → after: `L8-L206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L8-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L8-L206) · [Before (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L8-L11)

```diff
-     var AI = (II => (II[II.Border = -1] = "Border", II[II.Data = 0] = "Data", II[II.Function = 1] = "Function", II[II.Position = 2] = "Position", II[II.Timing = 3] = "Timing", II[II.Alignment = 4] = "Alignment", II))(AI || {});
-     const XI = [1, 0],
-       aI = [2, 3],
-       KI = [3, 2],
+     var kV = FV(76),
+       iV = FV(1414),
+       lV = FV.n(iV),
+       fV = FV(1565),
+       KV = FV(21),
+       yV = FV(1996),
+       IV = FV(4554),
+       dV = FV(7017),
+       XV = FV(1979),
+       MV = FV(1897),
+       LV = FV(4260),
+       jV = FV(4544),
+       RV = FV(4254),
+       eV = FV(1472),
+       gV = FV(6095),
+       YV = FV(1444);
+ ... (183 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L13-L16` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L208-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L208-L210) · [Before (L13-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L13-L16)

```diff
-         L: [0, 1],
-         M: XI,
-         Q: aI,
-         H: KI
+         wobble: "chestClose",
+         pop: "chestOpen",
+         sparkle: "exp_collect"
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L18-L34` → after: `L212-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L212-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L212-L231) · [Before (L18-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L18-L34)

```diff
-       fI = /^\d*$/,
-       GI = /^[A-Z0-9 $%*+./:-]*$/,
-       uI = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
-       yI = 1,
-       TI = 40,
-       HI = [
-         [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
-         [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
-         [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
-         [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
-       ],
-       vI = [
-         [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
-         [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
-         [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
-         [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
- ... (1 more removed lines; see GitHub link above)
+       CV = {
+         wobble: .55,
+         pop: .8,
+         sparkle: .4,
+         sting: .7
+       };
+ 
+     function UV(VV, GV) {
+       return "sting" === VV ? mV[GV] : DV[VV]
+     }
+ 
+     function JV(VV, GV) {
+       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         BV.soundManager.play(UV(VV, GV), CV[VV]).rate(Math.pow(2, 2 * FV / 12))
+       } catch (kV) {
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L36-L94` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L233-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L233-L234) · [Before (L36-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L36-L94)

```diff
-       constructor(II, LI, eI, AI) {
-         if (this.version = II, this.ecc = LI, II < yI || II > TI) throw new RangeError("Version value out of range");
-         if (AI < -1 || AI > 7) throw new RangeError("Mask value out of range");
-         this.size = 4 * II + 17;
-         const XI = Array.from({
-           length: this.size
-         }).fill(!1);
-         for (let KI = 0; KI < this.size; KI++) this.modules.push(XI.slice()), this.types.push(XI.map((() => 0)));
-         this.drawFunctionPatterns();
-         const aI = this.addEccAndInterleave(eI);
-         if (this.drawCodewords(aI), -1 === AI) {
-           let II = 1e9;
-           for (let LI = 0; LI < 8; LI++) {
-             this.applyMask(LI), this.drawFormatBits(LI);
-             const eI = this.getPenaltyScore();
-             eI < II && (AI = LI, II = eI), this.applyMask(LI)
- ... (43 more removed lines; see GitHub link above)
+       constructor(VV, GV) {
+         this.parts = VV, this.options = GV, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L96-L103` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L236-L237) · [Before (L96-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L96-L103)

```diff
-       drawFinderPattern(II, LI) {
-         for (let eI = -4; eI <= 4; eI++)
-           for (let XI = -4; XI <= 4; XI++) {
-             const aI = Math.max(Math.abs(XI), Math.abs(eI)),
-               KI = II + XI,
-               SI = LI + eI;
-             KI >= 0 && KI < this.size && SI >= 0 && SI < this.size && this.setFunctionModule(KI, SI, 2 !== aI && 4 !== aI, AI.Position)
-           }
+       setPhase(VV) {
+         this.phase = VV, this.options.onPhase(VV)
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L105-L145` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L239-L240) · [Before (L105-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L105-L145)

```diff
-       drawAlignmentPattern(II, LI) {
-         for (let eI = -2; eI <= 2; eI++)
-           for (let XI = -2; XI <= 2; XI++) this.setFunctionModule(II + XI, LI + eI, 1 !== Math.max(Math.abs(XI), Math.abs(eI)), AI.Alignment)
-       }
-       setFunctionModule(II, LI, eI) {
-         let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AI.Function;
-         this.modules[LI][II] = eI, this.types[LI][II] = XI
-       }
-       addEccAndInterleave(II) {
-         const LI = this.version,
-           eI = this.ecc;
-         if (II.length !== DI(LI, eI)) throw new RangeError("Invalid argument");
-         const AI = vI[eI[0]][LI],
-           XI = HI[eI[0]][LI],
-           aI = Math.floor(nI(LI) / 8),
-           KI = AI - aI % AI,
- ... (25 more removed lines; see GitHub link above)
+       at(VV, GV) {
+         this.timers.push(setTimeout(GV, VV))
```

#### 9. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L147-L158` → after: `L242-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L242-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L242-L246) · [Before (L147-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L147-L158)

```diff
-       drawCodewords(II) {
-         if (II.length !== Math.floor(nI(this.version) / 8)) throw new RangeError("Invalid argument");
-         let LI = 0;
-         for (let eI = this.size - 1; eI >= 1; eI -= 2) {
-           6 === eI && (eI = 5);
-           for (let AI = 0; AI < this.size; AI++)
-             for (let XI = 0; XI < 2; XI++) {
-               const aI = eI - XI,
-                 KI = 0 === (eI + 1 & 2) ? this.size - 1 - AI : AI;
-               !this.types[KI][aI] && LI < 8 * II.length && (this.modules[KI][aI] = BI(II[LI >>> 3], 7 - (7 & LI)), LI++)
-             }
-         }
+       animate(VV, GV, FV) {
+         this.animations.push(VV.animate(GV, {
+           fill: "forwards",
+           ...FV
+         }))
```

#### 10. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L160-L193` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L248-L249) · [Before (L160-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L160-L193)

```diff
-       applyMask(II) {
-         if (II < 0 || II > 7) throw new RangeError("Mask value out of range");
-         for (let LI = 0; LI < this.size; LI++)
-           for (let eI = 0; eI < this.size; eI++) {
-             let AI;
-             switch (II) {
-               case 0:
-                 AI = (eI + LI) % 2 === 0;
-                 break;
-               case 1:
-                 AI = LI % 2 === 0;
-                 break;
-               case 2:
-                 AI = eI % 3 === 0;
-                 break;
-               case 3:
- ... (18 more removed lines; see GitHub link above)
+       markOpened() {
+         this.opened || (this.opened = !0, this.options.onOpened())
```

#### 11. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L195-L202` → after: `L251-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L251-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L251-L288) · [Before (L195-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L195-L202)

```diff
-       getPenaltyScore() {
-         let II = 0;
-         for (let AI = 0; AI < this.size; AI++) {
-           let LI = !1,
-             eI = 0;
-           const XI = [0, 0, 0, 0, 0, 0, 0];
-           for (let aI = 0; aI < this.size; aI++) this.modules[AI][aI] === LI ? (eI++, 5 === eI ? II += 3 : eI > 5 && II++) : (this.finderPenaltyAddHistory(eI, XI), LI || (II += 40 * this.finderPenaltyCountPatterns(XI)), LI = this.modules[AI][aI], eI = 1);
-           II += 40 * this.finderPenaltyTerminateAndCount(LI, eI, XI)
+       arrive() {
+         const {
+           timeline: VV,
+           reducedMotion: GV
+         } = this.options, FV = GV ? [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }] : [{
+           transform: "translateY(-140%) scale(0.9)",
+           opacity: 0,
+           easing: "cubic-bezier(0.55, 0, 1, 0.45)"
+         }, {
+           transform: "translateY(0) scale(1.14, 0.86)",
+           opacity: 1,
+           offset: .68
+ ... (22 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L204-L209` → after: `L290-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L290-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L290-L390) · [Before (L204-L209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L204-L209)

```diff
-         for (let AI = 0; AI < this.size; AI++) {
-           let LI = !1,
-             eI = 0;
-           const XI = [0, 0, 0, 0, 0, 0, 0];
-           for (let aI = 0; aI < this.size; aI++) this.modules[aI][AI] === LI ? (eI++, 5 === eI ? II += 3 : eI > 5 && II++) : (this.finderPenaltyAddHistory(eI, XI), LI || (II += 40 * this.finderPenaltyCountPatterns(XI)), LI = this.modules[aI][AI], eI = 1);
-           II += 40 * this.finderPenaltyTerminateAndCount(LI, eI, XI)
+       }
+       openQuietly() {
+         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
+           opacity: 1
+         }, {
+           opacity: 0
+         }], {
+           duration: 300
+         }), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "scale(0.95)"
+         }, {
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 300
+ ... (85 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L211-L228` → after: `L392-L489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L392-L489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L392-L489) · [Before (L211-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L211-L228)

```diff
-         for (let AI = 0; AI < this.size - 1; AI++)
-           for (let LI = 0; LI < this.size - 1; LI++) {
-             const eI = this.modules[AI][LI];
-             eI === this.modules[AI][LI + 1] && eI === this.modules[AI + 1][LI] && eI === this.modules[AI + 1][LI + 1] && (II += 3)
-           }
-         let LI = 0;
-         for (const AI of this.modules) LI = AI.reduce(((II, LI) => II + (LI ? 1 : 0)), LI);
-         const eI = this.size * this.size;
-         return II += 10 * (Math.ceil(Math.abs(20 * LI - 10 * eI) / eI) - 1), II
-       }
-       getAlignmentPatternPositions() {
-         if (1 === this.version) return [];
-         {
-           const II = Math.floor(this.version / 7) + 2,
-             LI = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * II - 2)),
-             eI = [6];
- ... (2 more removed lines; see GitHub link above)
+       }
+       burst(VV) {
+         const {
+           timeline: GV,
+           tier: FV,
+           fx: kV
+         } = this.options;
+         if (this.popped) return;
+         this.popped = !0, this.markOpened();
+         const iV = GV => Math.max(0, GV - VV),
+           lV = {
+             duration: 620,
+             easing: EV
+           };
+         this.animate(this.parts.lid, [{
+           transform: "translateY(-0.36em)"
+ ... (82 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L231-L234` → after: `L505-L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L505-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L505-L534) · [Before (L231-L234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L231-L234)

```diff
-       finderPenaltyCountPatterns(II) {
-         const LI = II[1],
-           eI = LI > 0 && II[2] === LI && II[3] === 3 * LI && II[4] === LI && II[5] === LI;
-         return (eI && II[0] >= 4 * LI && II[6] >= LI ? 1 : 0) + (eI && II[6] >= 4 * LI && II[0] >= LI ? 1 : 0)
+       reveal() {
+         const {
+           timeline: VV,
+           tier: GV,
+           fx: FV
+         } = this.options;
+         this.setPhase("reveal"), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "translateY(30%) scale(0.5)"
+         }, {
+           opacity: 1,
+           transform: "translateY(-4%) scale(1.08)",
+           offset: .6
+         }, {
+           opacity: 1,
+           transform: "none"
+ ... (14 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L236-L237` → after: `L536-L539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L536-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L536-L539) · [Before (L236-L237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L236-L237)

```diff
-       finderPenaltyTerminateAndCount(II, LI, eI) {
-         return II && (this.finderPenaltyAddHistory(LI, eI), LI = 0), LI += this.size, this.finderPenaltyAddHistory(LI, eI), this.finderPenaltyCountPatterns(eI)
+       skip() {
+         var VV;
+         (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (VV = this.options.fx) || void 0 === VV || VV.clear());
+         this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
```

#### 16. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L239-L240` → after: `L541-L543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L541-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L541-L543) · [Before (L239-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L239-L240)

```diff
-       finderPenaltyAddHistory(II, LI) {
-         0 === LI[0] && (II += this.size), LI.pop(), LI.unshift(II)
+       cancelAnimations() {
+         for (const VV of this.animations) VV.cancel();
+         this.animations = []
```

#### 17. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L242-L255` → after: `L545-L547`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L545-L547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L545-L547) · [Before (L242-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L242-L255)

```diff
-     }
- 
-     function JI(II, LI, eI) {
-       if (LI < 0 || LI > 31 || II >>> LI !== 0) throw new RangeError("Value out of range");
-       for (let AI = LI - 1; AI >= 0; AI--) eI.push(II >>> AI & 1)
-     }
- 
-     function BI(II, LI) {
-       return 0 !== (II >>> LI & 1)
-     }
-     class hI {
-       constructor(II, LI, eI) {
-         if (this.mode = II, this.numChars = LI, this.bitData = eI, LI < 0) throw new RangeError("Invalid argument");
-         this.bitData = eI.slice()
+       clearTimers() {
+         for (const VV of this.timers) clearTimeout(VV);
+         this.timers = []
```

#### 18. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L257-L258` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L549-L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L549-L550) · [Before (L257-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L257-L258)

```diff
-       getData() {
-         return this.bitData.slice()
+       dispose() {
+         this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
```

#### 19. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L261-L267` → after: `L553-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L553-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L553-L598) · [Before (L261-L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L261-L267)

```diff
-     const pI = [1, 10, 12, 14],
-       zI = [2, 9, 11, 13],
-       dI = [4, 8, 16, 16];
- 
-     function CI(II, LI) {
-       return II[Math.floor((LI + 7) / 17) + 1]
-     }
+     var rV = FV(5102);
+     const ZV = {
+       2: 500,
+       3: 1200
+     };
+     const WV = {
+       1: {
+         arriveMs: 450,
+         wobbles: [5, 9],
+         chargeMs: 500,
+         hitStopMs: 80,
+         revealAt: 700,
+         cardAt: 1050,
+         buttonsAt: 2400,
+         burstParticles: 50,
+         flashAlpha: .25,
+ ... (30 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L270-L272` → after: `L601-L605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L601-L605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L601-L605) · [Before (L270-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L270-L272)

```diff
-       const LI = [];
-       for (const eI of II) JI(eI, 8, LI);
-       return new hI(dI, II.length, LI)
+       const GV = WV[VV];
+       return {
+         ...GV,
+         burstAt: GV.chargeMs + GV.hitStopMs
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L275-L280` → after: `L613-L619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L613-L619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L613-L619) · [Before (L275-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L275-L280)

```diff
-     function mI(II) {
-       if (!sI(II)) throw new RangeError("String contains non-numeric characters");
-       const LI = [];
-       for (let eI = 0; eI < II.length;) {
-         const AI = Math.min(II.length - eI, 3);
-         JI(Number.parseInt(II.substring(eI, eI + AI), 10), 3 * AI + 1, LI), eI += AI
+     function PV(VV, GV, FV) {
+       const kV = document.createElement("canvas"),
+         iV = Math.ceil(VV * GV);
+       kV.width = iV, kV.height = iV;
+       const lV = kV.getContext("2d");
+       return lV && FV(lV, iV), {
+         image: kV
```

#### 22. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L285-L293` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L623-L626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L623-L626) · [Before (L285-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L285-L293)

```diff
-     function UI(II) {
-       if (!WI(II)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
-       const LI = [];
-       let eI;
-       for (eI = 0; eI + 2 <= II.length; eI += 2) {
-         let AI = 45 * uI.indexOf(II.charAt(eI));
-         AI += uI.indexOf(II.charAt(eI + 1)), JI(AI, 11, LI)
-       }
-       return eI < II.length && JI(uI.indexOf(II.charAt(eI)), 6, LI), new hI(zI, II.length, LI)
+     function HV(VV, GV) {
+       return PV(16, GV, ((GV, FV) => {
+         GV.fillStyle = VV, GV.fillRect(.3 * FV, 0, .4 * FV, FV)
+       }))
```

#### 23. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L296-L297` → after: `L629-L632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L629-L632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L629-L632) · [Before (L296-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L296-L297)

```diff
-     function sI(II) {
-       return fI.test(II)
+     function nV(VV, GV, FV) {
+       return PV(14, FV, ((FV, kV) => {
+         FV.fillStyle = GV, FV.fillRect(0, 0, kV, kV), FV.fillStyle = VV, FV.fillRect(0, 0, kV, .35 * kV)
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L300-L301` → after: `L635-L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R635) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L635-L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L635-L645) · [Before (L300-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L300-L301)

```diff
-     function WI(II) {
-       return GI.test(II)
+     function xV(VV, GV) {
+       return PV(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, GV, ((GV, FV) => {
+         const kV = FV / 2;
+         GV.fillStyle = VV, GV.beginPath();
+         for (let VV = 0; VV < 10; VV++) {
+           const FV = VV % 2 === 0 ? kV : .45 * kV,
+             iV = -Math.PI / 2 + VV * Math.PI / 5;
+           GV.lineTo(kV + Math.cos(iV) * FV, kV + Math.sin(iV) * FV)
+         }
+         GV.closePath(), GV.fill()
+       }))
```

#### 25. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L305-L311` → after: `L649-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R649) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L649-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L649-L652) · [Before (L305-L311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L305-L311)

```diff
-       let eI = 0;
-       for (const AI of II) {
-         const II = CI(AI.mode, LI);
-         if (AI.numChars >= 1 << II) return Number.POSITIVE_INFINITY;
-         eI += 4 + II + AI.bitData.length
-       }
-       return eI
+       return PV(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, GV, ((GV, FV) => {
+         const kV = GV.createRadialGradient(FV / 2, FV / 2, 0, FV / 2, FV / 2, FV / 2);
+         kV.addColorStop(0, "rgba(255,255,255,1)"), kV.addColorStop(.25, VV), kV.addColorStop(1, "rgba(0,0,0,0)"), GV.fillStyle = kV, GV.fillRect(0, 0, FV, FV)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L315-L318` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L700-L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L700-L701) · [Before (L315-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L315-L318)

```diff
-       II = encodeURI(II);
-       const LI = [];
-       for (let eI = 0; eI < II.length; eI++) "%" !== II.charAt(eI) ? LI.push(II.charCodeAt(eI)) : (LI.push(Number.parseInt(II.substring(eI + 1, eI + 3), 16)), eI += 2);
-       return LI
+       let [GV, FV] = VV;
+       return GV + Math.random() * (FV - GV)
```

#### 27. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L322-L332` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L705) · [Before (L322-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L322-L332)

```diff
-       if (II < yI || II > TI) throw new RangeError("Version number out of range");
-       let LI = (16 * II + 128) * II + 64;
-       if (II >= 2) {
-         const eI = Math.floor(II / 7) + 2;
-         LI -= (25 * eI - 10) * eI - 55, II >= 7 && (LI -= 36)
-       }
-       return LI
-     }
- 
-     function DI(II, LI) {
-       return Math.floor(nI(II) / 8) - HI[LI[0]][II] * vI[LI[0]][II]
+       return VV[Math.floor(Math.random() * VV.length)]
```

#### 28. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L334-L339` → after: `L707-L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R707) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L707-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L707-L884) · [Before (L334-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L334-L339)

```diff
- 
-     function OI(II, LI) {
-       const eI = LI.map((II => 0));
-       for (const AI of II) {
-         const II = AI ^ eI.shift();
-         eI.push(0), LI.forEach(((LI, AI) => eI[AI] ^= MI(LI, II)))
+     class QV {
+       constructor(VV, GV) {
+         var FV, kV, iV;
+         this.canvas = VV, this.options = GV, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const GV = Math.min(VV - this.lastAt, 50);
+           this.lastAt = VV, this.spawnLingering(GV), this.step(GV), this.draw();
+           const FV = VV < this.embersUntil || VV < this.rainUntil;
+           this.frame = this.particles.length > 0 || FV ? requestAnimationFrame(this.PX) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = VV.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, GV.phone ? 1.5 : 2), this.sprites = (FV = GV.wrap, kV = SV[GV.tier], iV = this.scale, {
+           burst: NV[FV](iV),
+           spark: sV(kV, iV),
+           rain: [xV("#ffc83d", iV, 16), HV("#ffc83d", iV), HV("#fff1b8", iV)]
+         }), this.resize()
+       }
+       resize() {
+         const {
+ ... (162 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L351` → after: `L894-L897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L894-L897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L894-L897) · [Before (L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L351)

```diff
-     function NI(II, LI) {
+     function fG(VV) {
+       let {
+         request: GV
+       } = VV;
```

#### 30. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L353-L359` → after: `L899-L911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L899-L911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L899-L911) · [Before (L353-L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L353-L359)

```diff
-         ecc: eI = "L",
-         boostEcc: fI = !1,
-         minVersion: GI = 1,
-         maxVersion: uI = 40,
-         maskPattern: HI = -1,
-         border: vI = 1
-       } = LI || {}, BI = "string" === typeof II ? "" === (hI = II) ? [] : sI(hI) ? [mI(hI)] : WI(hI) ? [UI(hI)] : [wI(lI(hI))] : Array.isArray(II) ? [wI(II)] : void 0;
+         t: FV
+       } = (0, fV.D)(), {
+         userContext: iV
+       } = (0, eV.e)(), {
+         gift: wV,
+         preview: tV
+       } = GV, {
+         isTouchScreen: qV
+       } = (0, KV.l)(["isTouchScreen"]), AV = function(VV) {
+         var GV;
+         const FV = rV.i.find((GV => GV.id === VV));
+         return null !== (GV = null === FV || void 0 === FV ? void 0 : FV.id) && void 0 !== GV ? GV : "classic"
+       }(wV.wrap), TV = (mV = wV.gems) >= ZV[3] ? 3 : mV >= ZV[2] ? 2 : 1;
```

#### 31. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L361-L373` → after: `L913-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R913) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L913-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L913-L1127) · [Before (L361-L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L361-L373)

```diff
-       if (!BI) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof II);
-       const pI = function(II, LI) {
-           let eI, AI, SI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-             fI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
-             GI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-             uI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-           if (!(yI <= SI && SI <= fI && fI <= TI) || GI < -1 || GI > 7) throw new RangeError("Invalid value");
-           for (eI = SI;; eI++) {
-             const XI = 8 * DI(eI, LI),
-               aI = FI(II, eI);
-             if (aI <= XI) {
-               AI = aI;
-               break
+       const DV = `${AV}:t${TV}`,
+         [CV] = (0, kV.useState)((() => function(VV, GV) {
+           const [FV] = VV.cosmeticPacks;
+           let kV = null;
+           if ((0, VG.d)(VV) ? kV = "rank" : void 0 === FV && VV.premiumCurrency > 0 && (kV = "gems"), void 0 === FV) return {
+             cosmetics: GV,
+             badge: kV
+           };
+           const iV = (0, GG.c)(FV),
+             lV = void 0 === iV ? void 0 : FG.b[iV];
+           if (void 0 !== lV) return {
+             cosmetics: lV.cosmetics,
+             badge: kV
+           };
+           const fV = {
+               ...GV
+ ... (199 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L375` → after: `L1129-L1199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L1129-L1199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L1129-L1199) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L375)

```diff
-             if (eI >= fI) throw new RangeError("Data too long")
+           }), XG && (0, YV.jsxs)(XV.e, {
+             className: "GiftOpeningSkip",
+             onClick: yG,
+             children: [FV("giftOpening:skip"), " ", (0, YV.jsx)(MV.e, {
+               name: "arrow-right"
+             })]
+           }), "done" === JV && (0, YV.jsx)(aV, {
+             gift: wV,
+             preview: tV,
+             analyticsValue: DV,
+             onReplay: () => {
+               PV(WV + 1)
+             },
+             onClose: KG
+           })]
+         })
+ ... (55 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L377-L381` → after: `L1201-L1248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R1201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L1201-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L1201-L1248) · [Before (L377-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L377-L381)

```diff
-           for (const yI of [XI, aI, KI]) uI && AI <= 8 * DI(eI, yI) && (LI = yI);
-           const HI = [];
-           for (const XI of II) {
-             JI(XI.mode[0], 4, HI), JI(XI.numChars, CI(XI.mode, eI), HI);
-             for (const II of XI.getData()) HI.push(II)
+         };
+         return GV
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, lV.g)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(VV) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
+ ... (32 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L383-L422` → after: `L1250-L1272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R1250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L1250-L1272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/278.js#L1250-L1272) · [Before (L383-L422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/278.js#L383-L422)

```diff
-           const vI = 8 * DI(eI, LI);
-           JI(0, Math.min(4, vI - HI.length), HI), JI(0, (8 - HI.length % 8) % 8, HI);
-           for (let XI = 236; HI.length < vI; XI ^= 253) JI(XI, 8, HI);
-           const BI = Array.from({
-             length: Math.ceil(HI.length / 8)
-           }, (() => 0));
-           return HI.forEach(((II, LI) => BI[LI >>> 3] |= II << 7 - (7 & LI))), new cI(eI, LI, BI, GI)
-         }(BI, SI[eI], GI, uI, HI, fI),
-         zI = function(II) {
-           let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-           if (!LI) return II;
-           const {
-             size: eI
-           } = II, XI = eI + 2 * LI;
-           II.size = XI, II.data.forEach((II => {
-             for (let eI = 0; eI < LI; eI++) II.unshift(!1), II.push(!1)
- ... (24 more removed lines; see GitHub link above)
+         })
+       }
+       loadSound(VV, GV) {
+         const FV = VV[GV];
+         if (FV) return FV;
+         const iV = this.makeSound(VV, GV);
+         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
+           var lV;
+           VV[fV] || this.makeSound(VV, fV)
+         }
+         return iV
+       }
+       makeSound(VV, GV) {
+         (0, LV.e)(GV);
+         const FV = new eV(GV, IV.e.get("soundVolume"));
+         return VV[GV] = FV, FV
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L2)

```diff
- export const ids = [278, 279];
+ export const ids = [277, 279];
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L4-L6)

```diff
-   39069: (II, LI, eI) => {
-     eI.d(LI, {
-       c: () => fI
+   42040: (VV, GV, FV) => {
+     FV.r(GV), FV.d(GV, {
+       openTeamRace: () => qG,
+       showTeamRaceResult: () => AG
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L12` → after: `L9-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L9-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L9-L46) · [Before (L8-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L8-L12)

```diff
-     var AI = eI(5282),
-       XI = eI(1438),
-       aI = eI(5322),
-       KI = eI(1853),
-       SI = eI(1336);
+     FV(4759), FV(39460), FV(39469);
+     var kV = FV(1414),
+       iV = FV.n(kV),
+       lV = FV(76),
+       fV = FV(1565),
+       KV = FV(1863),
+       yV = FV(5167),
+       IV = FV(38965),
+       dV = FV(38945),
+       XV = FV(4634),
+       MV = FV(4170),
+       LV = FV(1897),
+       jV = FV(3249),
+       RV = FV(1979),
+       eV = FV(1472),
+       gV = (FV(5265), FV(2727)),
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L16-L17` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L50) · [Before (L16-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L16-L17)

```diff
-         text: LI,
-         shareLabel: eI
+         team: GV
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L21-L41` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L54-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L54-L59) · [Before (L21-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L21-L41)

```diff
-       } = (0, XI.C)(), [GI, uI] = (0, aI.i)(), yI = void 0 !== eI && (0, aI.e)();
-       return (0, SI.jsxs)("div", {
-         className: "CopyTextRow",
-         children: [(0, SI.jsx)("div", {
-           className: "CopyTextRowText",
-           children: LI
-         }), (0, SI.jsx)(KI.f, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             yI ? (0, aI.g)(LI, {
-               useShareSheet: !0,
-               onOutcome: II => {
-                 "copied" === II && uI()
-               }
-             }) : ((0, AI.f)(LI).catch((II => {
-               console.error("Failed to copy text:", II)
- ... (5 more removed lines; see GitHub link above)
+       } = (0, fV.D)();
+       return (0, DV.jsxs)("span", {
+         className: iV()("TeamRaceTeamName", UV(GV)),
+         children: [(0, DV.jsx)(mV.e, {
+           team: GV
+         }), " ", CV(FV, GV)]
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L61-L88` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L63-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L63-L69) · [Before (L61-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L61-L88)

```diff
-     function vI() {
-       const [II, LI] = (0, AI.useState)((() => {
-         if ((0, yI.j)(window.location.hostname, (0, uI.m)())) return window.location.href;
-         const II = (0, uI.q)();
-         return null !== II ? (0, yI.q)(window.location.href, II) : void 0
-       }));
-       return (0, AI.useEffect)((() => {
-         if (void 0 !== II) return;
-         let eI = !0;
-         return async function() {
-           if ((0, aI.p)(KI.c.localDomain)) return KI.c.localDomain;
-           try {
-             const II = await fetch(aI.e, {
-                 cache: "no-store"
-               }),
-               {
- ... (12 more removed lines; see GitHub link above)
+     function EV(VV) {
+       const [GV, FV] = VV.teams, kV = GV.superGems + FV.superGems;
+       if (kV <= 0 || GV.superGems === FV.superGems) return [50, 50];
+       const iV = GV.superGems > FV.superGems,
+         [lV, fV] = iV ? [GV.superGems, FV.superGems] : [FV.superGems, GV.superGems],
+         KV = fV > 0 ? Math.min(Math.ceil(100 * lV / kV), 99) : 100;
+       return iV ? [KV, 100 - KV] : [100 - KV, KV]
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L93` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR74) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L74) · [Before (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L93)

```diff
-         text: LI
+         race: GV
```

#### 8. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L96-L114` → after: `L77-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L77-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L77-L142) · [Before (L96-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L96-L114)

```diff
-         data: eI,
-         size: aI
-       } = (0, AI.useMemo)((() => (0, XI.encode)(LI, {
-         ecc: "M",
-         border: 4
-       })), [LI]), KI = eI.flatMap(((II, LI) => II.map(((II, eI) => II ? `M${eI} ${LI}h1v1h-1z` : "")))).join("");
-       return (0, TI.jsxs)("svg", {
-         className: "DevPhoneTestQr",
-         viewBox: `0 0 ${aI} ${aI}`,
-         shapeRendering: "crispEdges",
-         role: "img",
-         "aria-label": LI,
-         children: [(0, TI.jsx)("rect", {
-           width: aI,
-           height: aI,
-           fill: "white"
- ... (3 more removed lines; see GitHub link above)
+         t: FV
+       } = (0, fV.D)(), [kV, KV] = GV.teams, yV = EV(GV), IV = yV[0], [dV, XV] = (0, lV.useState)(50);
+       return (0, lV.useEffect)((() => {
+         const VV = requestAnimationFrame((() => {
+           XV(IV)
+         }));
+         return () => {
+           cancelAnimationFrame(VV)
+         }
+       }), [IV]), (0, DV.jsxs)("div", {
+         className: "TeamRaceVersus",
+         children: [(0, DV.jsx)("div", {
+           className: "TeamRaceVersusTeams",
+           children: GV.teams.map(((VV, kV) => {
+             let {
+               team: fV
+ ... (50 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L121` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L149) · [Before (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L121)

```diff
-         onDismiss: LI
+         race: GV
```

#### 10. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L123-L126` → after: `L151-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L151-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L151-L158) · [Before (L123-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L123-L126)

```diff
-       const eI = vI(),
-         XI = (0, AI.useRef)({
-           run: 0,
-           at: -1 / 0
+       const {
+         t: FV,
+         selectedLanguage: kV
+       } = (0, fV.D)();
+       if (Date.now() >= GV.endsAtMs) {
+         const VV = (0, fV.i)(kV.code, "teamRace:raceOver", GV.fixAtMs, {
+           day: "numeric",
+           month: "short"
```

#### 11. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L128-L159` → after: `L160-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L160-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L160-L173) · [Before (L128-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L128-L159)

```diff
-       (0, fI.f)("skipped"), (0, AI.useEffect)((() => ((0, GI.x)(HI, {
-         overridesPause: !0
-       }), () => {
-         (0, GI.v)(HI)
-       })), []);
-       return (0, TI.jsxs)("div", {
-         className: "DevPhoneTestOverlay",
-         children: [(0, TI.jsxs)("h1", {
-           className: "DevPhoneTestTitle",
-           children: ["Test on your ", (0, TI.jsx)("span", {
-             onClick: () => {
-               const II = performance.now();
-               XI.current = {
-                 run: (0, yI.h)(XI.current.run, XI.current.at, II),
-                 at: II
-               }, XI.current.run >= yI.b && ((0, uI.c)(), LI())
- ... (16 more removed lines; see GitHub link above)
+         return (0, DV.jsx)("span", {
+           className: "TeamRaceOver SmallTextBold",
+           children: FV("teamRace:raceOver", {
+             date: VV
+           })
+         })
+       }
+       return (0, DV.jsxs)("span", {
+         className: "TeamRaceClock",
+         children: [(0, DV.jsx)(LV.e, {
+           name: "hourglass"
+         }), (0, DV.jsx)(aV.e, {
+           toTime: GV.endsAtMs,
+           short: !0
```

#### 12. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L163-L305` → after: `L177-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L177-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L177-L194) · [Before (L163-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L163-L305)

```diff
-   },
-   38943: (II, LI, eI) => {
-     eI.d(LI, {
-       encode: () => NI
-     });
-     var AI = (II => (II[II.Border = -1] = "Border", II[II.Data = 0] = "Data", II[II.Function = 1] = "Function", II[II.Position = 2] = "Position", II[II.Timing = 3] = "Timing", II[II.Alignment = 4] = "Alignment", II))(AI || {});
-     const XI = [1, 0],
-       aI = [2, 3],
-       KI = [3, 2],
-       SI = {
-         L: [0, 1],
-         M: XI,
-         Q: aI,
-         H: KI
-       },
-       fI = /^\d*$/,
- ... (127 more removed lines; see GitHub link above)
+     const ZV = "nova",
+       WV = "hands_0";
+ 
+     function vV(VV) {
+       var GV;
+       return null !== (GV = VV.hyperPack) && void 0 !== GV ? GV : null
+     }
+ 
+     function SV(VV, GV) {
+       return "gloves" === GV ? {
+         pack: vV(VV),
+         cut: !1
+       } : "boots" === GV && null !== VV.restPack ? {
+         pack: VV.restPack,
+         cut: !1
+       } : {
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L307-L317` → after: `L196-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L196-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L196-L208) · [Before (L307-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L307-L317)

```diff
-       drawCodewords(II) {
-         if (II.length !== Math.floor(nI(this.version) / 8)) throw new RangeError("Invalid argument");
-         let LI = 0;
-         for (let eI = this.size - 1; eI >= 1; eI -= 2) {
-           6 === eI && (eI = 5);
-           for (let AI = 0; AI < this.size; AI++)
-             for (let XI = 0; XI < 2; XI++) {
-               const aI = eI - XI,
-                 KI = 0 === (eI + 1 & 2) ? this.size - 1 - AI : AI;
-               !this.types[KI][aI] && LI < 8 * II.length && (this.modules[KI][aI] = BI(II[LI >>> 3], 7 - (7 & LI)), LI++)
-             }
+     }
+ 
+     function PV(VV, GV) {
+       return null === SV(VV, GV).pack
+     }
+ 
+     function HV(VV, GV) {
+       var FV, kV;
+       if ("gloves" === GV) {
+         var iV, lV;
+         const GV = vV(VV);
+         return null !== (iV = null === GV ? null : null === (lV = (0, yV.k)(GV)) || void 0 === lV ? void 0 : lV.cosmetics) && void 0 !== iV ? iV : {
+           hands: WV
```

#### 14. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L320-L374` → after: `L211-L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L211-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L211-L347) · [Before (L320-L374)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L320-L374)

```diff
-       applyMask(II) {
-         if (II < 0 || II > 7) throw new RangeError("Mask value out of range");
-         for (let LI = 0; LI < this.size; LI++)
-           for (let eI = 0; eI < this.size; eI++) {
-             let AI;
-             switch (II) {
-               case 0:
-                 AI = (eI + LI) % 2 === 0;
-                 break;
-               case 1:
-                 AI = LI % 2 === 0;
-                 break;
-               case 2:
-                 AI = eI % 3 === 0;
-                 break;
-               case 3:
- ... (39 more removed lines; see GitHub link above)
+       const {
+         pack: fV,
+         cut: KV
+       } = SV(VV, GV), IV = null !== (FV = null === fV ? null : null === (kV = (0, yV.k)(fV)) || void 0 === kV ? void 0 : kV.cosmetics) && void 0 !== FV ? FV : OV.b[ZV].cosmetics;
+       return KV ? {
+         shoes: IV.shoes
+       } : IV
+     }
+ 
+     function nV(VV) {
+       var GV;
+       let {
+         prizes: FV,
+         piece: kV,
+         className: lV,
+         onOpen: KV
+ ... (121 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L376-L401` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L349-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L349-L350) · [Before (L376-L401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L376-L401)

```diff
-         let LI = 0;
-         for (const AI of this.modules) LI = AI.reduce(((II, LI) => II + (LI ? 1 : 0)), LI);
-         const eI = this.size * this.size;
-         return II += 10 * (Math.ceil(Math.abs(20 * LI - 10 * eI) / eI) - 1), II
-       }
-       getAlignmentPatternPositions() {
-         if (1 === this.version) return [];
-         {
-           const II = Math.floor(this.version / 7) + 2,
-             LI = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * II - 2)),
-             eI = [6];
-           for (let AI = this.size - 7; eI.length < II; AI -= LI) eI.splice(1, 0, AI);
-           return eI
-         }
-       }
-       finderPenaltyCountPatterns(II) {
- ... (10 more removed lines; see GitHub link above)
+         }, GV)))
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L404-L406` → after: `L353-L365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L353-L365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L353-L365) · [Before (L404-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L404-L406)

```diff
-     function JI(II, LI, eI) {
-       if (LI < 0 || LI > 31 || II >>> LI !== 0) throw new RangeError("Value out of range");
-       for (let AI = LI - 1; AI >= 0; AI--) eI.push(II >>> AI & 1)
+     function hV(VV) {
+       let {
+         team: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)();
+       return (0, DV.jsxs)("span", {
+         className: iV()("TeamRaceBadge", UV(GV)),
+         children: [(0, DV.jsx)(LV.e, {
+           name: "award"
+         }), FV("teamRace:profileBadge")]
+       })
```

#### 17. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L410` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L369) · [Before (L410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L410)

```diff
-       return 0 !== (II >>> LI & 1)
+       return "rest" !== VV && (0, tV.m)(GV) ? "skin" : "boots"
```

#### 18. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L412-L419` → after: `L371-L399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L371-L399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L371-L399) · [Before (L412-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L412-L419)

```diff
-     class hI {
-       constructor(II, LI, eI) {
-         if (this.mode = II, this.numChars = LI, this.bitData = eI, LI < 0) throw new RangeError("Invalid argument");
-         this.bitData = eI.slice()
-       }
-       getData() {
-         return this.bitData.slice()
-       }
+ 
+     function VG(VV, GV, FV) {
+       return "gloves" === FV ? function(VV, GV) {
+         return null === GV ? VV("teamRace:skinGloves") : (0, TV.d)(GV)
+       }(VV, vV(GV)) : "boots" === FV ? function(VV, GV) {
+         return null === GV ? VV("teamRace:skinBoots") : (0, TV.d)(GV)
+       }(VV, GV.restPack) : function(VV, GV) {
+         return null === GV ? VV("teamRace:fullSkin") : (0, TV.d)(GV)
+       }(VV, GV.topPack)
+     }
+     const GG = "\0";
+ 
+     function FG(VV) {
+       let {
+         labelKey: GV,
+         gems: FV,
+ ... (13 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L426` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L403) · [Before (L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L426)

```diff
-       return II[Math.floor((LI + 7) / 17) + 1]
+       return null !== GV && GV <= VV.topPlaces ? "top" : null !== GV && GV <= VV.prizePlaces ? "skin" : "rest"
```

#### 20. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L430-L432` → after: `L407-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L407-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L407-L468) · [Before (L430-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L430-L432)

```diff
-       const LI = [];
-       for (const eI of II) JI(eI, 8, LI);
-       return new hI(dI, II.length, LI)
+       var GV, FV;
+       let {
+         race: kV,
+         team: iV,
+         openPrize: lV
+       } = VV;
+       const {
+         t: KV
+       } = (0, fV.D)(), yV = kV.prizes[iV], IV = CV(KV, iV), dV = null === kV.result && kV.own.team === iV && kV.own.superGems > 0 ? QV(kG(kV, kV.own.place), yV) : null, XV = (0, tV.m)(yV), MV = XV ? [{
+         piece: "skin",
+         title: KV("teamRace:topPlayers", {
+           places: kV.prizePlaces
+         })
+       }, {
+         piece: "boots",
+         title: KV("teamRace:everyoneElse", {
+ ... (46 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L436-L442` → after: `L472-L511`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L472-L511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L472-L511) · [Before (L436-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L436-L442)

```diff
-       if (!sI(II)) throw new RangeError("String contains non-numeric characters");
-       const LI = [];
-       for (let eI = 0; eI < II.length;) {
-         const AI = Math.min(II.length - eI, 3);
-         JI(Number.parseInt(II.substring(eI, eI + AI), 10), 3 * AI + 1, LI), eI += AI
-       }
-       return new hI(pI, II.length, LI)
+       let {
+         prizes: GV,
+         piece: FV,
+         title: kV,
+         own: lV = !1,
+         className: KV,
+         onOpen: yV
+       } = VV;
+       const {
+         t: IV
+       } = (0, fV.D)(), dV = VG(IV, GV, FV);
+       return (0, DV.jsxs)("button", {
+         type: "button",
+         className: iV()("TeamRaceTier", `TeamRaceTier-${FV}`, KV, {
+           TeamRaceTierOwn: lV
+         }),
+ ... (24 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L446-L453` → after: `L515-L540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L515-L540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L515-L540) · [Before (L446-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L446-L453)

```diff
-       if (!WI(II)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
-       const LI = [];
-       let eI;
-       for (eI = 0; eI + 2 <= II.length; eI += 2) {
-         let AI = 45 * uI.indexOf(II.charAt(eI));
-         AI += uI.indexOf(II.charAt(eI + 1)), JI(AI, 11, LI)
-       }
-       return eI < II.length && JI(uI.indexOf(II.charAt(eI)), 6, LI), new hI(zI, II.length, LI)
+       var GV;
+       let {
+         race: FV,
+         close: kV
+       } = VV;
+       (0, gV.usePurchasesAllowed)(), (0, wV.d)();
+       const iV = null !== (GV = FV.hyperBonus) && void 0 !== GV ? GV : null;
+       return null === iV || Date.now() >= FV.endsAtMs ? null : iV.subscribed ? (0, DV.jsx)("div", {
+         className: "TeamRaceHyperLine",
+         children: (0, DV.jsx)(FG, {
+           labelKey: "teamRace:hyperYours",
+           gems: iV.dailySuperGems
+         })
+       }) : (0, YV.j)() && (0, gV.subscriptionsSold)() ? (0, DV.jsx)(oV.c, {
+         className: "HyperRankOneOff TeamRaceHyperLine",
+         analyticsClick: {
+ ... (10 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L457` → after: `L544-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L544-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L544-L557) · [Before (L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L457)

```diff
-       return fI.test(II)
+       let {
+         prizes: GV,
+         openPrize: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, fV.D)();
+       return (0, DV.jsx)(lG, {
+         prizes: GV,
+         piece: "gloves",
+         title: kV("teamRace:hyperPiece"),
+         className: "TeamRaceHyperPiece",
+         onOpen: FV
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L461` → after: `L564-L622`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L564-L622)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L564-L622) · [Before (L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L461)

```diff
-       return GI.test(II)
+       let {
+         race: GV,
+         team: FV,
+         piece: kV,
+         back: lV
+       } = VV;
+       const {
+         t: KV
+       } = (0, fV.D)(), yV = GV.prizes[FV], IV = CV(KV, FV), dV = xV(yV, kV), XV = (0, tV.m)(yV), MV = kV === (XV ? "skin" : "boots");
+       return (0, DV.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
+         children: [(0, DV.jsx)("div", {
+           className: "PremiumCurrencyPurchaseTitle SmallTextBold",
+           children: VG(KV, yV, kV)
+         }), (0, DV.jsxs)("div", {
+           className: "TeamRacePrizeDetailStage",
+ ... (43 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L465-L471` → after: `L626-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L626-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L626-L639) · [Before (L465-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L465-L471)

```diff
-       let eI = 0;
-       for (const AI of II) {
-         const II = CI(AI.mode, LI);
-         if (AI.numChars >= 1 << II) return Number.POSITIVE_INFINITY;
-         eI += 4 + II + AI.bitData.length
-       }
-       return eI
+       const [FV, kV] = (0, lV.useState)(null);
+       return [null === FV ? null : (0, DV.jsx)(XG, {
+         race: VV,
+         team: FV.team,
+         piece: FV.piece,
+         back: () => {
+           kV(null)
+         }
+       }), function(VV) {
+         kV({
+           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GV,
+           piece: VV
+         })
+       }]
```

#### 26. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L475-L478` → after: `L643-L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L643-L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L643-L667) · [Before (L475-L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L475-L478)

```diff
-       II = encodeURI(II);
-       const LI = [];
-       for (let eI = 0; eI < II.length; eI++) "%" !== II.charAt(eI) ? LI.push(II.charCodeAt(eI)) : (LI.push(Number.parseInt(II.substring(eI + 1, eI + 3), 16)), eI += 2);
-       return LI
+       let {
+         race: GV
+       } = VV;
+       const {
+         t: FV
+       } = (0, fV.D)(), {
+         team: kV,
+         place: iV,
+         prizeCutoff: lV,
+         superGems: KV
+       } = GV.own, yV = CV(FV, kV);
+       if (null !== GV.result) return null;
+       if (KV > 0 && "rest" !== kG(GV, iV) || null === lV) return null;
+       const IV = Math.max(lV - KV + 1, 1);
+       return (0, DV.jsx)("span", {
+         className: "TeamRaceStanding",
+ ... (9 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L482-L488` → after: `L673-L782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L673-L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L673-L782) · [Before (L482-L488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L482-L488)

```diff
-       if (II < yI || II > TI) throw new RangeError("Version number out of range");
-       let LI = (16 * II + 128) * II + 64;
-       if (II >= 2) {
-         const eI = Math.floor(II / 7) + 2;
-         LI -= (25 * eI - 10) * eI - 55, II >= 7 && (LI -= 36)
-       }
-       return LI
+       let {
+         race: GV,
+         team: FV,
+         row: kV,
+         rowKey: lV,
+         open: KV,
+         toggle: yV,
+         openPrize: IV,
+         rowRef: dV
+       } = VV;
+       const {
+         t: XV
+       } = (0, fV.D)(), {
+         place: MV,
+         superGems: jV,
+         isOwn: RV,
+ ... (94 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L491-L492` → after: `L785-L872`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR785) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L785-L872)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L785-L872) · [Before (L491-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L491-L492)

```diff
-     function DI(II, LI) {
-       return Math.floor(nI(II) / 8) - HI[LI[0]][II] * vI[LI[0]][II]
+     function gG(VV) {
+       let {
+         race: GV,
+         teamState: FV,
+         share: kV,
+         lists: KV,
+         shown: yV,
+         openPrize: IV,
+         openKey: dV,
+         setOpenKey: XV,
+         scrollMemory: MV
+       } = VV;
+       const {
+         t: LV
+       } = (0, fV.D)(), {
+         team: jV,
+ ... (72 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L495-L501` → after: `L875-L962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR875) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L875-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L875-L962) · [Before (L495-L501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L495-L501)

```diff
-     function OI(II, LI) {
-       const eI = LI.map((II => 0));
-       for (const AI of II) {
-         const II = AI ^ eI.shift();
-         eI.push(0), LI.forEach(((LI, AI) => eI[AI] ^= MI(LI, II)))
-       }
-       return eI
+     function YG(VV) {
+       let {
+         race: GV,
+         lists: FV
+       } = VV;
+       const {
+         t: kV
+       } = (0, fV.D)(), [KV, yV] = (0, lV.useState)(GV.own.team), [IV, dV] = MG(GV, GV.own.team), [XV, MV] = (0, lV.useState)({
+         sun: null,
+         moon: null
+       }), LV = (VV, GV) => {
+         MV((FV => ({
+           ...FV,
+           [VV]: GV
+         })))
+       }, jV = (0, lV.useRef)({
+ ... (72 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L505-L508` → after: `L966-L969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L966-L969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L966-L969) · [Before (L505-L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L505-L508)

```diff
-       if (II >>> 8 !== 0 || LI >>> 8 !== 0) throw new RangeError("Byte out of range");
-       let eI = 0;
-       for (let AI = 7; AI >= 0; AI--) eI = eI << 1 ^ 285 * (eI >>> 7), eI ^= (LI >>> AI & 1) * II;
-       return eI
+       null !== VV.result ? ((0, wG.c)("result", VV.raceId, GV), AG(VV, VV.result, !0)) : (0, wG.b)("intro", VV.raceId, GV) ? TG(VV) : ((0, wG.c)("intro", VV.raceId, GV), tG((GV => (0, DV.jsx)(pG, {
+         race: VV,
+         close: GV
+       }))))
```

#### 31. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L513-L535` → after: `L1007-L1387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1007-L1387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L1007-L1387) · [Before (L513-L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L513-L535)

```diff
-         ecc: eI = "L",
-         boostEcc: fI = !1,
-         minVersion: GI = 1,
-         maxVersion: uI = 40,
-         maskPattern: HI = -1,
-         border: vI = 1
-       } = LI || {}, BI = "string" === typeof II ? "" === (hI = II) ? [] : sI(hI) ? [mI(hI)] : WI(hI) ? [UI(hI)] : [wI(lI(hI))] : Array.isArray(II) ? [wI(II)] : void 0;
-       var hI;
-       if (!BI) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof II);
-       const pI = function(II, LI) {
-           let eI, AI, SI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-             fI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
-             GI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-             uI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-           if (!(yI <= SI && SI <= fI && fI <= TI) || GI < -1 || GI > 7) throw new RangeError("Invalid value");
-           for (eI = SI;; eI++) {
- ... (7 more removed lines; see GitHub link above)
+         t: kV,
+         selectedLanguage: lV
+       } = (0, fV.D)(), KV = GV.own.team, yV = CV(kV, KV), [IV, dV] = MG(GV, KV);
+       if (OG(!0), null !== IV) return IV;
+       const XV = VV => (0, fV.i)(lV.code, "teamRace:dates", VV, {
+         day: "numeric",
+         month: "short"
+       });
+       return (0, DV.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace",
+         children: [(0, DV.jsx)("div", {
+           className: "TeamRaceKicker SmallTextBold",
+           children: kV("teamRace:dates", {
+             from: XV(GV.startsAtMs),
+             to: XV(GV.endsAtMs)
+           })
+ ... (365 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L537-L541` → after: `L1389-L1436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1389-L1436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L1389-L1436) · [Before (L537-L541)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L537-L541)

```diff
-           for (const yI of [XI, aI, KI]) uI && AI <= 8 * DI(eI, yI) && (LI = yI);
-           const HI = [];
-           for (const XI of II) {
-             JI(XI.mode[0], 4, HI), JI(XI.numChars, CI(XI.mode, eI), HI);
-             for (const II of XI.getData()) HI.push(II)
+         };
+         return GV
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, lV.g)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(VV) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
+ ... (32 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L543-L582` → after: `L1438-L1460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR1438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L1438-L1460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/279.js#L1438-L1460) · [Before (L543-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/279.js#L543-L582)

```diff
-           const vI = 8 * DI(eI, LI);
-           JI(0, Math.min(4, vI - HI.length), HI), JI(0, (8 - HI.length % 8) % 8, HI);
-           for (let XI = 236; HI.length < vI; XI ^= 253) JI(XI, 8, HI);
-           const BI = Array.from({
-             length: Math.ceil(HI.length / 8)
-           }, (() => 0));
-           return HI.forEach(((II, LI) => BI[LI >>> 3] |= II << 7 - (7 & LI))), new cI(eI, LI, BI, GI)
-         }(BI, SI[eI], GI, uI, HI, fI),
-         zI = function(II) {
-           let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-           if (!LI) return II;
-           const {
-             size: eI
-           } = II, XI = eI + 2 * LI;
-           II.size = XI, II.data.forEach((II => {
-             for (let eI = 0; eI < LI; eI++) II.unshift(!1), II.push(!1)
- ... (24 more removed lines; see GitHub link above)
+         })
+       }
+       loadSound(VV, GV) {
+         const FV = VV[GV];
+         if (FV) return FV;
+         const iV = this.makeSound(VV, GV);
+         for (const fV of null !== (lV = (0, kV.r)(GV)) && void 0 !== lV ? lV : []) {
+           var lV;
+           VV[fV] || this.makeSound(VV, fV)
+         }
+         return iV
+       }
+       makeSound(VV, GV) {
+         (0, LV.e)(GV);
+         const FV = new eV(GV, IV.e.get("soundVolume"));
+         return VV[GV] = FV, FV
+ ... (7 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/280.js#L4)

```diff
-   38952: function(II) {
+   39009: function(VV) {
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L201-L202` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L201-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/280.js#L201-L202) · [Before (L201-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/280.js#L201-L202)

```diff
-             HI = SI(GI ? TI : yI);
-           return HI || "attemptBoth" !== aI.inversionAttempts && "invertFirst" !== aI.inversionAttempts || (HI = SI(GI ? yI : TI)), HI
+             LV = KV(IV ? MV : XV);
+           return LV || "attemptBoth" !== lV.inversionAttempts && "invertFirst" !== lV.inversionAttempts || (LV = KV(IV ? XV : MV)), LV
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/280.js#L212) · [Before (L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/280.js#L212)

```diff
-           return II < LI ? LI : II > eI ? eI : II
+           return VV < GV ? GV : VV > FV ? FV : VV
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L513` → after: `L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/280.js#L513) · [Before (L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/280.js#L513)

```diff
-               for (var cI = TI ? aI - 1 - vI : vI, JI = 0; JI < 2; JI++) {
+               for (var RV = MV ? lV - 1 - jV : jV, eV = 0; eV < 2; eV++) {
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/280.js#L545) · [Before (L545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/280.js#L545)

```diff
-             return yI <= 3 ? uI : void 0
+             return XV <= 3 ? dV : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR563) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/280.js#L563) · [Before (L563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/280.js#L563)

```diff
-             return KI <= 3 ? uI : null
+             return fV <= 3 ? dV : null
```

#### 7. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/280.js#L751) · [Before (L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/280.js#L751)

```diff
-                 AI = II < eI ? II : eI,
+                 kV = VV < FV ? VV : FV,
```

#### 8. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9525-L9526` → after: `L9525-L9526`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR9525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L9525-L9526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/280.js#L9525-L9526) · [Before (L9525-L9526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/280.js#L9525-L9526)

```diff
-             var pI = uI ? hI : BI,
-               zI = uI ? BI : hI;
+             var wV = dV ? YV : gV,
+               oV = dV ? gV : YV;
```

#### 9. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9684` → after: `L9684`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR9684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L9684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/280.js#L9684) · [Before (L9684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/280.js#L9684)

```diff
-                       }))).length > 0 ? BI[0].bottom = JI : eI.push({
+                       }))).length > 0 ? gV[0].bottom = eV : FV.push({
```

#### 10. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L9698` → after: `L9698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR9698) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L9698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/280.js#L9698) · [Before (L9698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/280.js#L9698)

```diff
-                       }))).length > 0 ? BI[0].bottom = JI : KI.push({
+                       }))).length > 0 ? gV[0].bottom = eV : fV.push({
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   39029: (II, LI, eI) => {
+   39091: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/281.js#L9) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/281.js#L9)

```diff
-     var AI = eI(1576);
+     var kV = FV(1695);
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/281.js#L11) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/281.js#L11)

```diff
-       tools: eI(39034).d,
+       tools: FV(39098).e,
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/281.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/281.js#L30)

```diff
-         this.host = null !== II && void 0 !== II ? II : XI
+         this.host = null !== VV && void 0 !== VV ? VV : iV
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/281.js#L48) · [Before (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/281.js#L48)

```diff
-     (0, AI.db)((() => {
+     (0, kV.gb)((() => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/282.js#L4)

```diff
-   39034: (II, LI, eI) => {
+   39098: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/282.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/282.js#L6)

```diff
-       d: () => AI
+       e: () => kV
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/282.js#L10) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/282.js#L10)

```diff
-   39029: (II, LI, eI) => {
+   39091: (VV, GV, FV) => {
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/282.js#L15) · [Before (L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/282.js#L15)

```diff
-     var AI = eI(1576);
+     var kV = FV(1695);
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/282.js#L17) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/282.js#L17)

```diff
-       tools: eI(39034).d,
+       tools: FV(39098).e,
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/282.js#L36) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/282.js#L36)

```diff
-         this.host = null !== II && void 0 !== II ? II : XI
+         this.host = null !== VV && void 0 !== VV ? VV : iV
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/282.js#L54) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/282.js#L54)

```diff
-     (0, AI.db)((() => {
+     (0, kV.gb)((() => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L4)

```diff
-   39046: (II, LI, eI) => {
+   39106: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L28` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L8-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L8-L28) · [Before (L8-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L8-L28)

```diff
-     var AI = eI(73),
-       XI = eI(39062),
-       aI = eI(26),
-       KI = eI(1438),
-       SI = eI(4558),
-       fI = eI(7074),
-       GI = eI(1860),
-       uI = eI(2894),
-       yI = eI(1864),
-       TI = eI(4089),
-       HI = eI(1853),
-       vI = eI(1559),
-       cI = eI(2203),
-       JI = eI(2896),
-       BI = eI(2940),
-       hI = eI(1367),
- ... (5 more removed lines; see GitHub link above)
+     var kV = FV(76),
+       iV = FV(39127),
+       lV = FV(21),
+       fV = FV(1565),
+       KV = FV(4713),
+       yV = FV(7270),
+       IV = FV(1981),
+       dV = FV(2984),
+       XV = FV(1988),
+       MV = FV(4260),
+       LV = FV(1979),
+       jV = FV(1683),
+       RV = FV(2351),
+       eV = FV(2991),
+       gV = FV(3024),
+       YV = FV(1472),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L44) · [Before (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L44)

```diff
-         return console.error("Redeeming a gift card couldn't get a traffic code:", KI), KI instanceof wI.d ? {
+         return console.error("Redeeming a gift card couldn't get a traffic code:", fV), fV instanceof qV.c ? {
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L59) · [Before (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L59)

```diff
-         return KI instanceof pI.d && 435 === KI.httpCode && KI.errorMessageForUser === CI.e ? {
+         return fV instanceof wV.e && 435 === fV.httpCode && fV.errorMessageForUser === tV.f ? {
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L108-L110` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR108) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L108-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L108-L110) · [Before (L108-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L108-L110)

```diff
-     var sI = eI(39037),
-       WI = eI(39056),
-       FI = eI(1336);
+     var cV = FV(39100),
+       pV = FV(39119),
+       aV = FV(1444);
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L125-L126) · [Before (L125-L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L125-L126)

```diff
-       } = (0, KI.C)(), wI = function() {
-         const II = (0, sI.c)(),
+       } = (0, fV.D)(), qV = function() {
+         const VV = (0, cV.e)(),
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L136) · [Before (L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L136)

```diff
-         }), [II]), null !== II && void 0 !== II ? II : LI ? "on" : null
+         }), [VV]), null !== VV && void 0 !== VV ? VV : GV ? "on" : null
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L140) · [Before (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L140)

```diff
-       } = (0, hI.d)(), {
+       } = (0, YV.e)(), {
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L142) · [Before (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L142)

```diff
-       } = (0, aI.n)(["gameState"]), NI = (0, BI.c)(), [ZI, jI] = (0, AI.useState)((() => function(II) {
+       } = (0, lV.l)(["gameState"]), JV = (0, gV.d)(), [EV, uV] = (0, kV.useState)((() => function(VV) {
```

#### 10. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L145) · [Before (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L145)

```diff
-         return null === LI ? II : (0, XI.d)(LI)
+         return null === GV ? VV : (0, iV.f)(GV)
```

#### 11. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L166) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L166)

```diff
-         children: [(0, FI.jsx)(vI.c, {
+         children: [(0, aV.jsx)(jV.d, {
```

#### 12. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L168) · [Before (L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L168)

```diff
-         }), null === wI ? (0, FI.jsx)(yI.e, {}) : (0, FI.jsx)("div", {
+         }), null === qV ? (0, aV.jsx)(XV.c, {}) : (0, aV.jsx)("div", {
```

#### 13. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L178) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L178)

```diff
-           return UI(((II, LI) => (0, dI.postJsonWithMetricsCookiesAndJsonResponse)(`${zI.clientSideServerUrls.indexUrl}${II}`, LI, {
+           return TV(((VV, GV) => (0, OV.postJsonWithMetricsCookiesAndJsonResponse)(`${oV.clientSideServerUrls.indexUrl}${VV}`, GV, {
```

#### 14. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L181) · [Before (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L181)

```diff
-               if (!(II instanceof pI.d && 401 === II.httpCode)) throw II
+               if (!(VV instanceof wV.e && 401 === VV.httpCode)) throw VV
```

#### 15. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L202) · [Before (L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L202)

```diff
-           children: (0, WI.e)(CI, xI)
+           children: (0, pV.b)(tV, SV)
```

#### 16. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L204) · [Before (L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L204)

```diff
-         eL = (0, FI.jsx)(JI.b, {
+         FG = (0, aV.jsx)(eV.c, {
```

#### 17. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L215) · [Before (L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L215)

```diff
-         children: [(0, FI.jsx)(GI.b, {
+         children: [(0, aV.jsx)(IV.c, {
```

#### 18. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L218) · [Before (L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L218)

```diff
-           children: [(0, FI.jsx)(vI.c, {
+           children: [(0, aV.jsx)(jV.d, {
```

#### 19. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L225` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L225) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L225)

```diff
-           children: [(0, FI.jsx)(vI.c, {
+           children: [(0, aV.jsx)(jV.d, {
```

#### 20. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L229` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L229) · [Before (L229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L229)

```diff
-             children: ["+", (0, FI.jsx)(TI.k, {
+             children: ["+", (0, aV.jsx)(MV.j, {
```

#### 21. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L235) · [Before (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L235)

```diff
-           children: [CI("giftCardRedeem:balance"), " ", (0, FI.jsx)(TI.k, {
+           children: [tV("giftCardRedeem:balance"), " ", (0, aV.jsx)(MV.j, {
```

#### 22. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L238) · [Before (L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L238)

```diff
-         }), (0, FI.jsx)(HI.k, {
+         }), (0, aV.jsx)(LV.h, {
```

#### 23. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L242) · [Before (L242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L242)

```diff
-         }), (0, FI.jsx)(JI.b, {
+         }), (0, aV.jsx)(eV.c, {
```

#### 24. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L253) · [Before (L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L253)

```diff
-         children: [(0, FI.jsx)(vI.c, {
+         children: [(0, aV.jsx)(jV.d, {
```

#### 25. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L255) · [Before (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L255)

```diff
-         }), OI ? (0, FI.jsx)(yI.e, {}) : (0, FI.jsxs)(FI.Fragment, {
+         }), CV ? (0, aV.jsx)(XV.c, {}) : (0, aV.jsxs)(aV.Fragment, {
```

#### 26. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L259) · [Before (L259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L259)

```diff
-           }), (0, FI.jsx)(uI.b, {
+           }), (0, aV.jsx)(dV.e, {
```

#### 27. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L268) · [Before (L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L268)

```diff
-           children: [(0, FI.jsx)(vI.c, {
+           children: [(0, aV.jsx)(jV.d, {
```

#### 28. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L277-L278` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L277-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L277-L278) · [Before (L277-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L277-L278)

```diff
-             children: (0, XI.d)(bI)
-           }), LL, (0, FI.jsx)(HI.k, {
+             children: (0, iV.f)(bV)
+           }), GG, (0, aV.jsx)(LV.h, {
```

#### 29. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L288) · [Before (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L288)

```diff
-             children: [eL, !(0, aI.i)(MI) && (0, FI.jsx)(JI.b, {
+             children: [FG, !(0, lV.f)(UV) && (0, aV.jsx)(eV.c, {
```

#### 30. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L291` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L291) · [Before (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L291)

```diff
-                 (0, fI.f)(mI.whamm)
+                 (0, yV.i)(AV.whamm)
```

#### 31. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L309` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L309) · [Before (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L309)

```diff
-         children: [(0, FI.jsx)(vI.c, {
+         children: [(0, aV.jsx)(jV.d, {
```

#### 32. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L328) · [Before (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L328)

```diff
-         }), (0, FI.jsx)(HI.k, {
+         }), (0, aV.jsx)(LV.h, {
```

#### 33. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L337) · [Before (L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L337)

```diff
-   39037: (II, LI, eI) => {
+   39100: (VV, GV, FV) => {
```

#### 34. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L339) · [Before (L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L339)

```diff
-       c: () => aI,
+       e: () => lV,
```

#### 35. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L342-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L342-L343) · [Before (L342-L343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L342-L343)

```diff
-     var AI = eI(121),
-       XI = eI(4065);
+     var kV = FV(116),
+       iV = FV(4236);
```

#### 36. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L347) · [Before (L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L347)

```diff
-         LI = XI.b.useAnswer(II);
+         GV = iV.c.useAnswer(VV);
```

#### 37. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L355) · [Before (L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L355)

```diff
-   39056: (II, LI, eI) => {
+   39119: (VV, GV, FV) => {
```

#### 38. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L357-L358` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L357-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L357-L358) · [Before (L357-L358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L357-L358)

```diff
-       e: () => KI,
-       h: () => XI,
+       b: () => fV,
+       f: () => iV,
```

#### 39. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L361) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L361)

```diff
-     var AI = eI(39052);
+     var kV = FV(39111);
```

#### 40. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L386) · [Before (L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L386)

```diff
-           return II(AI.e);
+           return VV(kV.f);
```

#### 41. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L389) · [Before (L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L389)

```diff
-           return II(`giftCardRedeem:${LI.reason}`, {
+           return VV(`giftCardRedeem:${GV.reason}`, {
```

#### 42. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L397) · [Before (L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L397)

```diff
-           return II(`giftCardRedeem:${LI.reason}`)
+           return VV(`giftCardRedeem:${GV.reason}`)
```

#### 43. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L405` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L405) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L405)

```diff
-   39052: (II, LI, eI) => {
+   39111: (VV, GV, FV) => {
```

#### 44. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L409-L411` → after: `L409-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L409-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L409-L411) · [Before (L409-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L409-L411)

```diff
-       e: () => aI,
-       g: () => SI,
-       j: () => KI
+       f: () => lV,
+       i: () => KV,
+       l: () => fV
```

#### 45. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L424) · [Before (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L424)

```diff
-   39062: (II, LI, eI) => {
+   39127: (VV, GV, FV) => {
```

#### 46. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/283.js#L427) · [Before (L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/283.js#L427)

```diff
-       d: () => SI,
+       f: () => KV,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (89 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   42730: (II, LI, eI) => {
+   42711: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L17` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L8-L17) · [Before (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L8-L17)

```diff
-     eI(42738);
-     var AI = eI(2031),
-       XI = eI(1438),
-       aI = eI(7149),
-       KI = eI(5978),
-       SI = eI(1921),
-       fI = eI(39284),
-       GI = eI(1533),
-       uI = (eI(4921), eI(73)),
-       yI = eI(1309),
+     FV(42713);
+     var kV = FV(2152),
+       iV = FV(1565),
+       lV = FV(7336),
+       fV = FV(6141),
+       KV = FV(2043),
+       yV = FV(39359),
+       IV = FV(1649),
+       dV = (FV(5045), FV(76)),
+       XV = FV(1414),
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L19-L26` → after: `L19-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L19-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L19-L26) · [Before (L19-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L19-L26)

```diff
-       HI = eI(4926),
-       vI = eI(4938),
-       cI = eI(1853),
-       JI = eI(6636),
-       BI = eI(1559),
-       hI = eI(97),
-       pI = eI(1743),
-       zI = eI(1336);
+       LV = FV(5056),
+       jV = FV(5068),
+       RV = FV(1979),
+       eV = FV(6816),
+       gV = FV(1683),
+       YV = FV(89),
+       wV = FV(1870),
+       oV = FV(1444);
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L33) · [Before (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L33)

```diff
-       return (0, hI.createPortal)((0, zI.jsx)(pI.d, {
+       return (0, YV.createPortal)((0, oV.jsx)(wV.b, {
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L47) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L47)

```diff
-       } = (0, XI.C)(), [KI, SI] = (0, uI.useState)(!1);
+       } = (0, iV.D)(), [fV, KV] = (0, dV.useState)(!1);
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L52) · [Before (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L52)

```diff
-           children: [(0, zI.jsx)(BI.c, {
+           children: [(0, oV.jsx)(gV.d, {
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L62) · [Before (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L62)

```diff
-           }), (0, zI.jsx)(cI.k, {
+           }), (0, oV.jsx)(RV.h, {
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L71-L75` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L71-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L71-L75) · [Before (L71-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L71-L75)

```diff
-     var wI = eI(39062),
-       mI = eI(39069),
-       UI = eI(5136),
-       sI = eI(2203),
-       WI = eI(39380);
+     var qV = FV(39127),
+       AV = FV(39138),
+       TV = FV(5288),
+       cV = FV(2351),
+       pV = FV(39486);
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L89) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L89)

```diff
-       } = (0, XI.C)();
+       } = (0, iV.D)();
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L113` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L113) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L113)

```diff
-           children: (0, wI.d)(LI.code)
+           children: (0, qV.f)(GV.code)
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L128) · [Before (L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L128)

```diff
-       } = (0, XI.C)(), [aI, KI] = (0, uI.useState)(eI[0].code), [SI, fI] = (0, uI.useState)(""), [GI, yI] = (0, uI.useState)(""), [TI, HI] = (0, uI.useState)(""), vI = null !== (LI = eI.find((II => II.code === aI))) && void 0 !== LI ? LI : eI[0];
+       } = (0, iV.D)(), [lV, fV] = (0, dV.useState)(FV[0].code), [KV, yV] = (0, dV.useState)(""), [IV, XV] = (0, dV.useState)(""), [MV, LV] = (0, dV.useState)(""), jV = null !== (GV = FV.find((VV => VV.code === lV))) && void 0 !== GV ? GV : FV[0];
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L130) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L130)

```diff
-       const JI = II => `${AI("giftCard:codeGems",{gems:II.gems.toLocaleString()})} \xb7 ${(0,wI.d)(II.code)}`,
+       const eV = VV => `${kV("giftCard:codeGems",{gems:VV.gems.toLocaleString()})} \xb7 ${(0,qV.f)(VV.code)}`,
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L143) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L143)

```diff
-           children: [eI.length > 1 && (0, zI.jsx)(UI.c, {
+           children: [FV.length > 1 && (0, oV.jsx)(TV.b, {
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L153) · [Before (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L153)

```diff
-             ariaLabel: `${AI("giftCard:printPick")}: ${JI(vI)}`
+             ariaLabel: `${kV("giftCard:printPick")}: ${eV(jV)}`
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L178) · [Before (L178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L178)

```diff
-         }), document.body), (0, zI.jsx)(cI.k, {
+         }), document.body), (0, oV.jsx)(RV.h, {
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L186-L189` → after: `L186-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L186-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L186-L189) · [Before (L186-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L186-L189)

```diff
-     var MI = eI(39056),
-       NI = eI(39052),
-       ZI = eI(1451),
-       jI = eI(1374);
+     var UV = FV(39119),
+       JV = FV(39111),
+       EV = FV(1572),
+       uV = FV(1475);
```

#### 17. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L211) · [Before (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L211)

```diff
-       } = (0, XI.C)(), AI = LI.gems.toLocaleString();
+       } = (0, iV.D)(), kV = GV.gems.toLocaleString();
```

#### 18. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L220) · [Before (L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L220)

```diff
-           text: (0, wI.d)(LI.code)
+           text: (0, qV.f)(GV.code)
```

#### 19. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L227) · [Before (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L227)

```diff
-             time: (0, MI.h)(LI.redeemableAt)
+             time: (0, UV.f)(GV.redeemableAt)
```

#### 20. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L239` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L239) · [Before (L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L239)

```diff
-       } = (0, XI.C)(), [AI, aI] = (0, uI.useState)(null), [KI, SI] = (0, uI.useState)(!1), [fI, GI] = (0, uI.useState)(!0), [yI, TI] = (0, uI.useState)(0), [HI, JI] = (0, uI.useState)(LI);
+       } = (0, iV.D)(), [kV, lV] = (0, dV.useState)(null), [fV, KV] = (0, dV.useState)(!1), [yV, IV] = (0, dV.useState)(!0), [XV, MV] = (0, dV.useState)(0), [LV, eV] = (0, dV.useState)(GV);
```

#### 21. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L251` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L251) · [Before (L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L251)

```diff
-           return (await (0, jI.postJsonWithMetricsCookiesAndJsonResponse)(`${ZI.clientSideServerUrls.indexUrl}${NI.b}`, {}, {
+           return (await (0, uV.postJsonWithMetricsCookiesAndJsonResponse)(`${EV.clientSideServerUrls.indexUrl}${JV.b}`, {}, {
```

#### 22. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L265) · [Before (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L265)

```diff
-       } = VI(LI, null !== AI && void 0 !== AI ? AI : []), pI = BI.filter((II => "active" === II.status)).sort(((II, LI) => LI.purchasedAt - II.purchasedAt)), dI = (KI ? LI : null === AI ? [] : hI).at(-1);
+       } = WV(GV, null !== kV && void 0 !== kV ? kV : []), wV = gV.filter((VV => "active" === VV.status)).sort(((VV, GV) => GV.purchasedAt - VV.purchasedAt)), OV = (fV ? GV : null === kV ? [] : YV).at(-1);
```

#### 23. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L274` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L274) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L274)

```diff
-           children: [(0, zI.jsx)(vI.d, {
+           children: [(0, oV.jsx)(jV.b, {
```

#### 24. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L288) · [Before (L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L288)

```diff
-           }), (0, zI.jsx)(cI.f, {
+           }), (0, oV.jsx)(RV.d, {
```

#### 25. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L305-L310` → after: `L305-L310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L305-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L305-L310) · [Before (L305-L310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L305-L310)

```diff
-     var YI = eI(39292),
-       rI = eI(2027),
-       RI = eI(2674),
-       qI = eI(4638),
-       tI = eI(4640),
-       gI = eI(4917);
+     var PV = FV(39362),
+       HV = FV(2143),
+       nV = FV(2770),
+       xV = FV(4801),
+       sV = FV(4808),
+       NV = FV(5038);
```

#### 26. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L312-L313` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L312-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L312-L313) · [Before (L312-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L312-L313)

```diff
-       bI = new Map(rI.e.map((II => {
-         const LI = RI.g.findIndex((LI => {
+       bV = new Map(HV.b.map((VV => {
+         const GV = nV.m.findIndex((GV => {
```

#### 27. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L320) · [Before (L320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L320)

```diff
-         return -1 === LI && console.error(`Gift card ${II.sku} matches no Store bundle, so draws the smallest's tile`), [II.sku, Math.max(0, LI)]
+         return -1 === GV && console.error(`Gift card ${VV.sku} matches no Store bundle, so draws the smallest's tile`), [VV.sku, Math.max(0, GV)]
```

#### 28. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L330` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L330) · [Before (L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L330)

```diff
-         } = await (0, tI.getBillingClient)().getOfferings(rI.g);
+         } = await (0, sV.getBillingClient)().getOfferings(HV.c);
```

#### 29. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L332-L333` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L332-L333) · [Before (L332-L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L332-L333)

```diff
-           packages: new Map((null !== (II = null === LI || void 0 === LI ? void 0 : LI.packages) && void 0 !== II ? II : []).filter(qI.h).map((II => [II.productId, II]))),
-           waiverRequired: (0, NI.j)(null === LI || void 0 === LI ? void 0 : LI.hostDetails)
+           packages: new Map((null !== (VV = null === GV || void 0 === GV ? void 0 : GV.packages) && void 0 !== VV ? VV : []).filter(xV.f).map((VV => [VV.productId, VV]))),
+           waiverRequired: (0, JV.l)(null === GV || void 0 === GV ? void 0 : GV.hostDetails)
```

#### 30. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L344-L345` → after: `L344-L345`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L344-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L344-L345) · [Before (L344-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L344-L345)

```diff
-         tier: null !== (AI = bI.get(II.sku)) && void 0 !== AI ? AI : 0,
-         bonusPercent: (0, RI.d)(II.usdPrice, II.gems),
+         tier: null !== (kV = bV.get(VV.sku)) && void 0 !== kV ? kV : 0,
+         bonusPercent: (0, nV.j)(VV.usdPrice, VV.gems),
```

#### 31. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L350-L351` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L350-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L350-L351) · [Before (L350-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L350-L351)

```diff
-     var LL = eI(4616),
-       eL = eI(441);
+     var GG = FV(4776),
+       FG = FV(169);
```

#### 32. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L362-L366` → after: `L362-L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L362-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L362-L366) · [Before (L362-L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L362-L366)

```diff
-     var aL = eI(4753),
-       KL = eI(4701),
-       SL = eI(4763),
-       fL = eI(29),
-       GL = eI(1493);
+     var lG = FV(4907),
+       fG = FV(4866),
+       KG = FV(4920),
+       yG = FV(27),
+       IG = FV(1623);
```

#### 33. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L385) · [Before (L385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L385)

```diff
-         [SI] = (0, uI.useState)((() => new aL.e(tI.getBillingClient, tI.addPurchaseRecordOrTimerListener))),
+         [KV] = (0, dV.useState)((() => new lG.c(sV.getBillingClient, sV.addPurchaseRecordOrTimerListener))),
```

#### 34. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L390) · [Before (L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L390)

```diff
-         XI((LI => LI.includes(II) ? LI : [...LI, II]))
+         iV((GV => GV.includes(VV) ? GV : [...GV, VV]))
```

#### 35. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R408) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L408) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L408)

```diff
-           eI(null), fL.i.zy("purchaseStarted", {
+           FV(null), yG.i.wX("purchaseStarted", {
```

#### 36. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L418) · [Before (L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L418)

```diff
-                   ...eI ? NI.g : {}
+                   ...FV ? JV.i : {}
```

#### 37. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L420` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L420) · [Before (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L420)

```diff
-                 language: GL.i.get().getCurrentLanguageCode(),
+                 language: IG.f.get().getCurrentLanguageCode(),
```

#### 38. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R431) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L431) · [Before (L431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L431)

```diff
-             eI(KL.e)
+             FV(fG.h)
```

#### 39. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L433` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L433) · [Before (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L433)

```diff
-           switch (fL.i.zy("purchaseEnded", {
+           switch (yG.i.wX("purchaseEnded", {
```

#### 40. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L440` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L440) · [Before (L440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L440)

```diff
-                 key: KL.c
+                 key: fG.d
```

#### 41. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L458) · [Before (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L458)

```diff
-                   eI((0, KL.u)(II, null)), yI(II)
+                   FV((0, fG.s)(VV, null)), XV(VV)
```

#### 42. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L460) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L460)

```diff
-                   LI && eI((0, KL.u)(II, TL(II)))
+                   GV && FV((0, fG.s)(VV, MG(VV)))
```

#### 43. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L463) · [Before (L463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L463)

```diff
-                   fI.current.delete(LI), eI((0, KL.u)(II, TL(II)))
+                   yV.current.delete(GV), FV((0, fG.s)(VV, MG(VV)))
```

#### 44. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L470) · [Before (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L470)

```diff
-               if (AI.errorKey === LL.f.giftCardWaiverRequired) return yL = !0, KI(!0), eI(null), !0;
+               if (kV.errorKey === GG.d.giftCardWaiverRequired) return XG = !0, fV(!0), FV(null), !0;
```

#### 45. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L485) · [Before (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L485)

```diff
-                     time: (0, MI.h)(XL(eI, Date.now()))
+                     time: (0, UV.f)(iG(FV, Date.now()))
```

#### 46. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L509) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L509)

```diff
-       } = (0, XI.C)(), {
+       } = (0, iV.D)(), {
```

#### 47. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L528) · [Before (L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L528)

```diff
-         const fI = null !== (II = null === eI || void 0 === eI ? void 0 : eI.packages) && void 0 !== II ? II : null,
+         const yV = null !== (VV = null === FV || void 0 === FV ? void 0 : FV.packages) && void 0 !== VV ? VV : null,
```

#### 48. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L531) · [Before (L531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L531)

```diff
-         return yI = GI ? rI.e.flatMap((II => {
+         return XV = IV ? HV.b.flatMap((VV => {
```

#### 49. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L534` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L534) · [Before (L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L534)

```diff
-         })) : rI.e.map((II => IL(II, null, XI ? null : (0, gI.i)(II.usdPrice, "USD")))), {
+         })) : HV.b.map((VV => VG(VV, null, iV ? null : (0, NV.k)(VV.usdPrice, "USD")))), {
```

#### 50. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R554) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L554) · [Before (L554)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L554)

```diff
-         }), (0, zI.jsx)(vI.d, {
+         }), (0, oV.jsx)(jV.b, {
```

#### 51. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L566) · [Before (L566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L566)

```diff
-                 price: null !== (eI = LI.price) && void 0 !== eI ? eI : "\u2026"
+                 price: null !== (FV = GV.price) && void 0 !== FV ? FV : "\u2026"
```

#### 52. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L578) · [Before (L578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L578)

```diff
-             return (0, zI.jsx)(HI.b, {
+             return (0, oV.jsx)(LV.e, {
```

#### 53. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R584) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L584) · [Before (L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L584)

```diff
-               artUrl: (0, YI.b)(LI.definition.gems),
+               artUrl: (0, PV.c)(GV.definition.gems),
```

#### 54. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L589` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L589) · [Before (L589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L589)

```diff
-               children: (0, zI.jsx)(cI.k, {
+               children: (0, oV.jsx)(RV.h, {
```

#### 55. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L597) · [Before (L597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L597)

```diff
-                 children: null !== (AI = LI.price) && void 0 !== AI ? AI : (0, zI.jsx)("span", {
+                 children: null !== (kV = GV.price) && void 0 !== kV ? kV : (0, oV.jsx)("span", {
```

#### 56. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L614-L615` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L614-L615) · [Before (L614-L615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L614-L615)

```diff
-     var JL = eI(4065),
-       BL = eI(2896);
+     var eG = FV(4236),
+       gG = FV(2991);
```

#### 57. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L621) · [Before (L621)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L621)

```diff
-       } = (0, XI.C)(), [LI, eI] = (0, uI.useState)(!1);
+       } = (0, iV.D)(), [GV, FV] = (0, dV.useState)(!1);
```

#### 58. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L623) · [Before (L623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L623)

```diff
-         children: [(0, zI.jsx)(BL.b, {
+         children: [(0, oV.jsx)(gG.c, {
```

#### 59. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R634) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L634) · [Before (L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L634)

```diff
-             children: [(0, zI.jsx)(BI.c, {
+             children: [(0, oV.jsx)(gV.d, {
```

#### 60. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L651-L652` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R651) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L651-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L651-L652) · [Before (L651-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L651-L652)

```diff
-       } = (0, XI.C)();
-       return (0, JL.m)() ? (0, zI.jsxs)(aI.c, {
+       } = (0, iV.D)();
+       return (0, eG.q)() ? (0, oV.jsxs)(lV.b, {
```

#### 61. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L667) · [Before (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L667)

```diff
-               children: [(0, zI.jsx)(fI.d, {
+               children: [(0, oV.jsx)(yV.e, {
```

#### 62. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L678) · [Before (L678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L678)

```diff
-               children: [(0, zI.jsx)(fI.d, {
+               children: [(0, oV.jsx)(yV.e, {
```

#### 63. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R686) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L686) · [Before (L686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L686)

```diff
-                 to: AI.g,
+                 to: kV.h,
```

#### 64. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L691) · [Before (L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L691)

```diff
-             children: [(0, zI.jsx)(fI.d, {
+             children: [(0, oV.jsx)(yV.e, {
```

#### 65. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L697` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L697) · [Before (L697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L697)

```diff
-           }), (0, zI.jsxs)(GI.b, {
+           }), (0, oV.jsxs)(IV.e, {
```

#### 66. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L717-L718` → after: `L717-L718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L717-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L717-L718) · [Before (L717-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L717-L718)

```diff
-         }), (0, zI.jsx)(KI.b, {})]
-       }) : (0, zI.jsx)(aI.c, {
+         }), (0, oV.jsx)(fV.e, {})]
+       }) : (0, oV.jsx)(lV.b, {
```

#### 67. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L735) · [Before (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L735)

```diff
-   39292: (II, LI, eI) => {
+   39362: (VV, GV, FV) => {
```

#### 68. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L737-L738` → after: `L737-L738`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L737-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L737-L738) · [Before (L737-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L737-L738)

```diff
-       b: () => GI,
-       e: () => uI
+       c: () => IV,
+       f: () => dV
```

#### 69. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L757) · [Before (L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L757)

```diff
-   39056: (II, LI, eI) => {
+   39119: (VV, GV, FV) => {
```

#### 70. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L759-L760` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R759) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L759-L760) · [Before (L759-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L759-L760)

```diff
-       e: () => KI,
-       h: () => XI,
+       b: () => fV,
+       f: () => iV,
```

#### 71. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L763) · [Before (L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L763)

```diff
-     var AI = eI(39052);
+     var kV = FV(39111);
```

#### 72. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L788) · [Before (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L788)

```diff
-           return II(AI.e);
+           return VV(kV.f);
```

#### 73. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L791) · [Before (L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L791)

```diff
-           return II(`giftCardRedeem:${LI.reason}`, {
+           return VV(`giftCardRedeem:${GV.reason}`, {
```

#### 74. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L799) · [Before (L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L799)

```diff
-           return II(`giftCardRedeem:${LI.reason}`)
+           return VV(`giftCardRedeem:${GV.reason}`)
```

#### 75. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L807` → after: `L807`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L807) · [Before (L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L807)

```diff
-   39284: (II, LI, eI) => {
+   39359: (VV, GV, FV) => {
```

#### 76. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L809) · [Before (L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L809)

```diff
-       d: () => XI
+       e: () => iV
```

#### 77. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L811) · [Before (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L811)

```diff
-     var AI = eI(1336);
+     var kV = FV(1444);
```

#### 78. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L826) · [Before (L826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L826)

```diff
-   39069: (II, LI, eI) => {
+   39138: (VV, GV, FV) => {
```

#### 79. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L830-L834` → after: `L830-L834`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L830-L834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L830-L834) · [Before (L830-L834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L830-L834)

```diff
-     var AI = eI(5282),
-       XI = eI(1438),
-       aI = eI(5322),
-       KI = eI(1853),
-       SI = eI(1336);
+     var kV = FV(5448),
+       iV = FV(1565),
+       lV = FV(5488),
+       fV = FV(1979),
+       KV = FV(1444);
```

#### 80. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L843` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L843) · [Before (L843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L843)

```diff
-       } = (0, XI.C)(), [GI, uI] = (0, aI.i)(), yI = void 0 !== eI && (0, aI.e)();
+       } = (0, iV.D)(), [IV, dV] = (0, lV.j)(), XV = void 0 !== FV && (0, lV.f)();
```

#### 81. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L849` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L849) · [Before (L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L849)

```diff
-         }), (0, SI.jsx)(KI.f, {
+         }), (0, KV.jsx)(fV.d, {
```

#### 82. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L862` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L862) · [Before (L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L862)

```diff
-           children: GI ? fI("general:copied") : yI ? eI : fI("general:copy")
+           children: IV ? yV("general:copied") : XV ? FV : yV("general:copy")
```

#### 83. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L867) · [Before (L867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L867)

```diff
-   39380: (II, LI, eI) => {
+   39486: (VV, GV, FV) => {
```

#### 84. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R871) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L871) · [Before (L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L871)

```diff
-     var AI = eI(73);
+     var kV = FV(76);
```

#### 85. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L883` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L883) · [Before (L883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L883)

```diff
-   39052: (II, LI, eI) => {
+   39111: (VV, GV, FV) => {
```

#### 86. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L887-L889` → after: `L887-L889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L887-L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L887-L889) · [Before (L887-L889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L887-L889)

```diff
-       e: () => aI,
-       g: () => SI,
-       j: () => KI
+       f: () => lV,
+       i: () => KV,
+       l: () => fV
```

#### 87. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L902` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R902) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L902) · [Before (L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L902)

```diff
-   39062: (II, LI, eI) => {
+   39127: (VV, GV, FV) => {
```

#### 88. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L905) · [Before (L905)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L905)

```diff
-       d: () => SI,
+       f: () => KV,
```

#### 89. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/284.js#L926) · [Before (L926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/284.js#L926)

```diff
-   42738: () => {}
+   42713: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (87 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L4-L27) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   39097: (II, LI, eI) => {
+   39176: (VV, GV, FV) => {
+     FV.d(GV, {
+       d: () => lV,
+       f: () => iV,
+       g: () => kV
+     });
+     const kV = 64,
+       iV = 1e6;
+     class lV {
+       constructor() {
+         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
+       }
+       read(VV, GV) {
+         const FV = VV - this.timedTotal >>> 0,
+           lV = GV - this.usTotal >>> 0,
+           fV = this.primed;
+ ... (8 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L7-L9` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L30-L32) · [Before (L7-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L7-L9)

```diff
-       h: () => jL,
-       i: () => ee,
-       l: () => Le,
+       g: () => FF,
+       j: () => tF,
+       k: () => OF,
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L12-L13` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L36-L37) · [Before (L12-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L12-L13)

```diff
-       r: () => NL,
-       v: () => ZL,
+       q: () => cF,
+       t: () => bG,
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L15-L16` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L39-L42) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L15-L16)

```diff
-       y: () => Ae,
-       B: () => QL
+       z: () => GF,
+       B: () => iF,
+       D: () => TF,
+       F: () => kF
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L18-L30` → after: `L44-L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L44-L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L44-L85) · [Before (L18-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L18-L30)

```diff
-     var AI = eI(936),
-       XI = eI(26),
-       aI = eI(121),
-       KI = eI(2089),
-       SI = eI(6778),
-       fI = eI(5873),
-       GI = eI(5880),
-       uI = eI(5867),
-       yI = eI(5861),
-       TI = eI(5871),
-       HI = eI(5886),
-       vI = eI(5889),
-       cI = eI(42);
+     var kV = FV(989),
+       iV = FV(21),
+       lV = FV(116),
+       fV = FV(2208),
+       KV = FV(6969),
+       yV = FV(6031),
+       IV = FV(6033),
+       dV = FV(6013),
+       XV = FV(6004),
+       MV = FV(6027),
+       LV = FV(6040),
+       jV = FV(6047),
+       RV = FV(36);
+     class eV {
+       constructor() {
+         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
+ ... (26 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L37-L38` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L92-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L92-L94) · [Before (L37-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L37-L38)

```diff
-       probe: dI
-     } = GI.e, CI = 1e3 / 60 * 1.08, wI = 1e3 / 55, mI = 1e3 / 45, UI = 1e3 / 30 * .92, sI = 1e3 / 30 * 1.08;
+       probe: tV,
+       gpuBoundStep: qV
+     } = IV.c, AV = 1e3 / 60 * 1.08, TV = 1e3 / 55, cV = 1e3 / 45, pV = 1e3 / 30 * .92, aV = 1e3 / 30 * 1.08;
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L66` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L122) · [Before (L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L66)

```diff
-       return !aI && (AI && !KI || LI) ? XI && !eI ? "hold" : "rise" : XI ? II.dropping ? "break" : "hold" : (aI ? AI || LI : AI && !eI) ? "hold" : "break"
+       return !lV && (kV && !fV || GV) ? iV && !FV ? "hold" : "rise" : iV ? VV.dropping ? "break" : "hold" : (lV ? kV || GV : kV && !FV) ? "hold" : "break"
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L85` → after: `L145-L148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L145-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L145-L148) · [Before (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L85)

```diff
-           fpsCap: fI = null
+           fpsCap: yV = null,
+           gpuBoundRung: IV = null,
+           gpuBoundOnly: dV = !1,
+           causeStep: XV = null
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L89` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L152) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L89)

```diff
-         }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.pr … [truncated]
+         }, this.noGain = void 0, this.storesNoGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.pr … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L101` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L174) · [Before (L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L101)

```diff
-         if (this.refresh.frame(II, eI && !AI), !eI) return void this.leave(II);
+         if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(VV, FV && !kV), !FV) return void this.leave(VV);
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L108` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L181) · [Before (L108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L108)

```diff
-         if (this.windowStartMs < 0) return !!LI && (this.windowStartMs = II, this.lastDrawnMs = II, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = eI, !1);
+         if (this.windowStartMs < 0) return !!GV && (this.windowStartMs = VV, this.lastDrawnMs = VV, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = FV, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L126` → after: `L199-L204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L199-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L199-L204) · [Before (L126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L126)

```diff
-           paced: KI > BI.maxHeldFrames && aI < .999 * GI
+           paced: fV > YV.maxHeldFrames && lV < .999 * IV,
+           gpuTimed: this.windowGpuTimed,
+           gpuUs: this.windowGpuUs,
+           held: fV,
+           mainMs: this.windowMainMs,
+           mainSpanMs: this.wantsCause() ? kV : 0
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L133` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L211) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L133)

```diff
-         if (this.slowStartMs < 0) return this.slowStartMs = II, this.slowIntervals = 0, void(this.slowMasked = LI);
+         if (this.slowStartMs < 0) return this.slowStartMs = VV, this.slowIntervals = 0, this.slowMasked = GV, void(this.slowMainMs = 0);
```

#### 14. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L138` → after: `L216-L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L216-L217) · [Before (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L138)

```diff
-           XI = this.slowMasked;
+           iV = this.slowMasked,
+           lV = this.slowMainMs;
```

#### 15. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L144` → after: `L223-L228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L223-L228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L223-L228) · [Before (L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L144)

```diff
-           paced: !1
+           paced: !1,
+           gpuTimed: 0,
+           gpuUs: 0,
+           held: 0,
+           mainMs: lV,
+           mainSpanMs: this.wantsCause() ? FV : 0
```

#### 16. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L151` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L235) · [Before (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L151)

```diff
-         this.refresh.frame(II, !1), II - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, II + DI), this.graceUntilMs = II + DI), this.lastFrameMs = II, this.slowStartMs = -1, this.hitch(II)
+         this.refresh.frame(VV, !1), VV - this.lastFrameMs > 2e3 && (this.quietUntilMs = Math.max(this.quietUntilMs, VV + UV), this.graceUntilMs = VV + UV), this.lastFrameMs = VV, this.slowStartMs = -1, this.pendingMainMs = 0, this.ownMainMs = 0, this.hitch(VV)
```

#### 17. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L166` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L250) · [Before (L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L166)

```diff
-         this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun();
+         this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
```

#### 18. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L170` → after: `L254-L257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L254-L257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L254-L257) · [Before (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L170)

```diff
-         }, "down" === LI.kind && (this.downUntilMs[LI.from] = II + ZI, this.noGainFps[LI.from] = 0, 0 === LI.from && null !== this.noGain && (this.noGain = {
+         }, "recheck" === GV.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, VV + rV)), "down" !== GV.kind && "confirm" !== GV.kind || this.unjudgedDown(GV.from, VV), this.setStep(GV.from, 0, VV, "left"), "up" === GV.kind && (this.climbed = GV.fromClimbed))
+       }
+       unjudgedDown(VV, GV) {
+         this.downUntilMs[VV] = GV + rV, this.noGainFps[VV] = 0, 0 === VV && null !== this.noGain && (this.noGain = {
```

#### 19. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L173` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L260) · [Before (L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L173)

```diff
-         })), this.setStep(LI.from, 0, II, "left"), "up" === LI.kind && (this.climbed = LI.fromClimbed))
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L193` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L280) · [Before (L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L193)

```diff
-             return void this.watch(II, LI, FI(eI, KI, !1), XI, aI, AI)
+             return void this.watch(VV, GV, mV(FV, fV, !1), FV, kV)
```

#### 21. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L196-L201` → after: `L283-L314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L283-L314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L283-L314) · [Before (L196-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L196-L201)

```diff
-             if (KI.judged += LI, KI.fpsSum += II * LI, KI.minFps = Math.min(KI.minFps, II), aI || (KI.clean += LI, KI.cleanFpsSum += II * LI, KI.cleanMinFps = Math.min(KI.cleanMinFps, II)), KI.judged < hI.judgeWindows) return;
-             const eI = KI.clean > 0 ? KI.cleanFpsSum / KI.clean : KI.fpsSum / KI.judged;
-             if (eI >= KI.fromFps * hI.keepGain) {
-               const II = KI.clean > 0 ? KI.cleanMinFps : KI.minFps;
-               this.keepDown(KI.from, KI.fromFps, eI, Math.min(II, KI.fromFps * hI.keepGain), AI)
-             } else this.noGainFrom(KI, eI, AI);
+             const iV = fV.judged;
+             if (iV.add(VV, GV, FV), iV.windows < wV.judgeWindows) return;
+             const lV = iV.fps(),
+               KV = Math.min(iV.slowestFps(), fV.fromFps * wV.keepGain);
+             return void(fV.gpuBound ? this.judgeRung(fV, lV, KV, kV) : lV >= fV.fromFps * wV.keepGain ? this.keepDown(fV.from, fV.fromFps, lV, KV, kV) : this.noGainFrom(fV, lV, kV))
+           }
+           case "confirm": {
+             if (!this.judgingRungTrial(fV, VV, GV, FV, qV.confirmWindows, kV)) return;
+             const iV = fV.judged.fps(),
+               lV = {
+                 ...fV.evidence,
+                 afterGain: WV(fV.rungFps, iV)
+               };
+             return void(this.gpuBoundBarMet(fV.rungFps, iV) ? (this.setStep(fV.from + 1, fV.rungFps, kV, "down_kept", lV), this.keepDown(fV.from, fV.fromFps, fV.rungFps, fV.markFps, kV, !1)) : this.noGainFrom(fV, this.rungNoGainFps(fV.rungFps, fV.fromFps), kV, lV, "unconfirmed"))
+           }
+           case "recheck": {
+ ... (16 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L223-L230` → after: `L336-L348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L336-L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L336-L348) · [Before (L223-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L223-L230)

```diff
-       watch(II, LI, eI, AI, XI, aI) {
-         const KI = this.climbed;
-         null !== KI && !AI && !XI && ++KI.heldWindows >= pI.heldWindows && (this.climbed = null, this.record(aI, II, "held"), this.hooks.held(this.step)), AI ? (this.dropRun += LI, this.dropRunFpsSum += II * LI, this.dropRunMasked ||= XI, XI || (this.dropRunClean += LI, this.drop … [truncated]
-         const SI = null !== this.climbed ? pI : hI;
-         if (this.dropRun >= (this.dropRunMasked ? SI.maskedWindows : SI.dropWindows)) {
-           const LI = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
-             eI = this.dropRunClean >= hI.dropWindows && LI < this.noGainFps[this.step] * zI.heavierShare;
-           this.resetDropRun();
+       watch(VV, GV, FV, kV, iV) {
+         const {
+           dropping: lV,
+           masked: fV
+         } = kV, KV = this.climbed;
+         if (null !== KV && !lV && !fV && ++KV.heldWindows >= oV.heldWindows && (this.climbed = null, this.record(iV, VV, "held"), this.hooks.held(this.step)), lV ? this.dropRun.add(VV, GV, kV) : this.dropRun.reset(), "hold" !== FV && (this.cleanRun = "rise" === FV ? this.cleanRun … [truncated]
+         const yV = null !== this.climbed ? oV : wV,
+           IV = this.dropRun;
+         if (IV.windows >= (IV.masked ? yV.maskedWindows : yV.dropWindows)) {
+           const GV = IV.fps(),
+             FV = IV.clean >= wV.dropWindows && GV < this.noGainFps[this.step] * OV.heavierShare,
+             kV = IV.cause(GV);
+           this.dropRun.reset();
```

#### 23. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L232-L243` → after: `L350-L370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R350) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L350-L370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L350-L370) · [Before (L232-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L232-L243)

```diff
-           return void(null !== AI ? (this.failUp(this.step, AI.from, II, aI), this.climbed = AI.below) : this.step < this.lowest && (eI || this.waitOver(aI)) && (this.climbing = !1, this.phase = {
-             kind: "down",
-             from: this.step,
-             fromFps: LI,
-             early: !this.waitOver(aI),
-             judged: 0,
-             fpsSum: 0,
-             minFps: 1 / 0,
-             clean: 0,
-             cleanFpsSum: 0,
-             cleanMinFps: 1 / 0
-           }, this.setStep(this.step + 1, LI, aI, "down")))
+           if (this.step !== this.causeStep || null !== lV || this.slowReported || (this.slowReported = !0, this.hooks.slow(kV)), null !== lV) this.failUp(this.step, lV.from, VV, iV), this.climbed = lV.below;
+           else if (this.step < this.lowest && (FV || this.waitOver(iV))) {
+             const VV = this.step + 1 === this.gpuBoundRung,
+               FV = VV ? this.rungBlock(kV) : null;
+             var dV;
+             if (null !== FV) return this.downUntilMs[this.step] = Math.max(this.downUntilMs[this.step], iV + qV.cpuBoundWaitMs), void((null === (dV = this.log.at(-1)) || void 0 === dV ? void 0 : dV.why) !== FV && this.setStep(this.step, GV, iV, FV, {
+               gain: null,
+               afterGain: null,
+               ...kV
+             }));
+             this.climbing = !1, this.phase = {
+               kind: "down",
+               from: this.step,
+               fromFps: GV,
+               early: !this.waitOver(iV),
+               judged: new eV,
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L281` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L470) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L281)

```diff
-         aI > 0 && XI - this.lenientUpAtMs[II] < pI.lenientFailMs && LI * pI.recoverGain >= aI && this.failTrial(II, XI), this.downBackoffMs[II] = 0, this.noGainFps[II] = 0, this.record(XI, eI, "down_kept"), 0 === II && null !== this.noGain && (this.noGain = null, this.hooks.noGai … [truncated]
+         fV > 0 && iV - this.lenientUpAtMs[VV] < oV.lenientFailMs && GV * oV.recoverGain >= fV && this.failTrial(VV, iV), this.downBackoffMs[VV] = 0, this.noGainFps[VV] = 0, this.step === this.gpuBoundRung && (this.recheckBackoffMs = 0, this.recheckUntilMs = 0), lV && this.record( … [truncated]
```

#### 25. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L283` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L472) · [Before (L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L283)

```diff
-       noGainFrom(II, LI, eI) {
+       noGainFrom(VV, GV, FV, kV) {
```

#### 26. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L289` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L478) · [Before (L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L289)

```diff
-         } = II;
+         } = VV, IV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
```

#### 27. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L291-L292` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L480-L481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L480-L481) · [Before (L291-L292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L291-L292)

```diff
-           GI = fI ? null !== (AI = null === (XI = this.noGain) || void 0 === XI ? void 0 : XI.backoffMs) && void 0 !== AI ? AI : 0 : this.downBackoffMs[aI],
-           uI = 0 === GI ? ZI : SI ? GI : Math.min(2 * GI, jI),
+           XV = dV ? null !== (iV = null === (lV = this.noGain) || void 0 === lV ? void 0 : lV.backoffMs) && void 0 !== iV ? iV : 0 : this.downBackoffMs[fV],
+           MV = 0 === XV ? rV : yV ? XV : Math.min(2 * XV, ZV),
```

#### 28. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L298` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L487) · [Before (L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L298)

```diff
-         }, this.hooks.noGain(this.noGain)), this.watchAt(aI), this.setStep(aI, LI, eI, "no_gain")
+         }, this.hooks.noGain(this.noGain)), this.watchAt(fV), this.setStep(fV, GV, FV, IV, kV)
```

#### 29. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L319` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L508) · [Before (L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L319)

```diff
-         }, this.climbed = II === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.resetDropRun()
+         }, this.climbed = VV === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
```

#### 30. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L321-L324` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L510) · [Before (L321-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L321-L324)

```diff
-       resetDropRun() {
-         this.dropRun = 0, this.dropRunFpsSum = 0, this.dropRunMasked = !1, this.dropRunClean = 0, this.dropRunCleanFpsSum = 0
-       }
-       setStep(II, LI, eI, AI) {
+       setStep(VV, GV, FV, kV, iV) {
```

#### 31. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L326` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L512) · [Before (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L326)

```diff
-         XI && (this.climbed = null, this.baseCount = 0, this.baseNext = 0), this.step = II, this.record(eI, LI, AI), XI && (this.slowStartMs = -1, this.resized(eI), this.hooks.changed(II, this.log[this.log.length - 1]))
+         lV && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = VV, this.record(FV, GV, kV, iV), lV ? (this.slowStartMs = -1, this.resized(FV), this.hooks.changed(VV, this.log[this.log.length - 1])) : void 0 !== iV && this.hooks.judg … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L328-L329` → after: `L514-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L514-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L514-L516) · [Before (L328-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L328-L329)

```diff
-       record(II, LI, eI) {
-         64 === this.log.length && this.log.shift(), this.log.push({
+       record(VV, GV, FV, kV) {
+         64 === this.log.length && this.log.shift();
+         const iV = {
```

#### 33. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L335` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R522) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L522-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L522-L523) · [Before (L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L335)

```diff
-         })
+         };
+         void 0 !== kV && (iV.evidence = kV), this.log.push(iV)
```

#### 34. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L338-L340` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L526-L530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L526-L530) · [Before (L338-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L338-L340)

```diff
-     var iI = eI(954),
-       VI = eI(844);
-     const EI = ["target", "chosen", "stopped"];
+     var SV = FV(39176),
+       PV = FV(1e3),
+       HV = FV(897);
+     const nV = ["target", "chosen", "stopped"],
+       xV = ["confirm", "unconfirmed", "recheck", "recheck_kept", "released", "cpu_bound", "gpu_unread", "gpu_light"];
```

#### 35. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L346-L347` → after: `L536-L537`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L536-L537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L536-L537) · [Before (L346-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L346-L347)

```diff
-         AI = null !== (LI = xI[eI]) && void 0 !== LI ? LI : "many";
-       return II - eI < .001 ? AI : `${AI} plus`
+         kV = null !== (GV = sV[FV]) && void 0 !== GV ? GV : "many";
+       return VV - FV < .001 ? kV : `${kV} plus`
```

#### 36. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L359` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L549) · [Before (L359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L359)

```diff
-       } = GI.e.target;
+       } = IV.c.target;
```

#### 37. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L375` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R565) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L565) · [Before (L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L375)

```diff
-       return null !== (null !== (II = null !== (LI = eI.fullscreenElement) && void 0 !== LI ? LI : eI.webkitFullscreenElement) && void 0 !== II ? II : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
+       return null !== (null !== (VV = null !== (GV = FV.fullscreenElement) && void 0 !== GV ? GV : FV.webkitFullscreenElement) && void 0 !== VV ? VV : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
```

#### 38. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L382` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R572) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L572) · [Before (L382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L382)

```diff
-         const LI = !EI.includes(II);
+         const GV = !nV.includes(VV) && !xV.includes(VV);
```

#### 39. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L386-L389` → after: `L576-L600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L576-L600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L576-L600) · [Before (L386-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L386-L389)

```diff
-     var gI = eI(39106),
-       PI = eI(3054),
-       bI = eI(5934),
-       kI = eI(6751);
+     var VG = FV(39179),
+       GG = FV(3143),
+       FG = FV(6099),
+       kG = FV(6933),
+       iG = FV(6942);
+     const lG = IV.c.windows.windowMs,
+       fG = IV.c.target.maxFps * IV.c.target.dropShare;
+     class KG {
+       constructor() {
+         this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
+       }
+       frame(VV, GV, FV) {
+         const kV = VV - this.lastMs;
+         if (this.lastMs = VV, this.startMs < 0 || kV > 15e3) return this.startMs = GV ? VV : -1, this.drawn = 0, void(this.lowMs = 0);
+         if (FV && (this.lowMs += kV), !GV) return;
+         this.drawn++;
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L396` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L607) · [Before (L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L396)

```diff
-       return (0, fI.G)(XI.e.get("clientEscMenuOptions").pixelScale) * (0, fI.E)()
+       return (0, yV.O)(iV.e.get("clientEscMenuOptions").pixelScale) * (0, yV.H)()
```

#### 41. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L400` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L611) · [Before (L400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L400)

```diff
-       return (0, yI.c)() || (0, vI.j)()
+       return (0, XV.c)() || (0, jV.i)()
```

#### 42. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L405` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L616) · [Before (L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L405)

```diff
-         LI = (0, fI.r)(II);
+         GV = (0, yV.q)(VV);
```

#### 43. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L408-L409` → after: `L619-L635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L619-L635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L619-L635) · [Before (L408-L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L408-L409)

```diff
-         return II.slice(eI < II.length ? eI : 0)
-       }(LI, II) : (0, TI.j)() && !(0, HI.g)() ? (0, TI.f)(LI, II) : null === (0, yI.f)() ? LI : LI.slice(CL(LI, II))
+         return VV.slice(FV < VV.length ? FV : 0)
+       }(GV, VV) : gG() ? (0, MV.r)(GV, VV) : null === (0, XV.h)() ? GV : GV.slice(WG(GV, VV))
+     }
+ 
+     function gG() {
+       return !RG() && (0, MV.t)() && !(0, LV.j)()
+     }
+ 
+     function YG(VV) {
+       return null === (0, MV.j)() || RG() || (0, LV.j)() ? null : (0, MV.d)((0, yV.q)(VV), VV)
+     }
+     let wG = null,
+       oG = -1;
+     const OG = new Set;
+ 
+     function tG(VV, GV) {
+ ... (1 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L419` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L645) · [Before (L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L419)

```diff
-           } = GI.e.probe;
+           } = IV.c.probe;
```

#### 45. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L421` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R647) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L647) · [Before (L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L421)

```diff
-           share: (0, uI.f)() ? eI : 0,
+           share: (0, dV.d)() ? FV : 0,
```

#### 46. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L426-L427` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L652-L653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L652-L653) · [Before (L426-L427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L426-L427)

```diff
-             XI = 1 === AI ? (0, PI.e)() ? eI : LI : AI > .5 && AI < 1 ? AI : 0;
-           0 !== AI && 0 === XI && console.warn(`?stepProbe=${II} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), KL = {
+             iV = 1 === kV ? (0, GG.d)() ? FV : GV : kV > .5 && kV < 1 ? kV : 0;
+           0 !== kV && 0 === iV && console.warn(`?stepProbe=${VV} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), qG = {
```

#### 47. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L441` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L667) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L441)

```diff
-       return SL().byUrl ? IL : oI
+       return AG().byUrl ? XG : dG
```

#### 48. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L445` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R671) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L671) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L445)

```diff
-       const II = cI.g.getItem(GL());
+       const VV = RV.j.getItem(cG());
```

#### 49. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L469` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L695) · [Before (L469)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L469)

```diff
-         HL = XI.e.get("clientEscMenuOptions").antiAliasing && ("0" === II || "1" !== II && (!(0, SI.h)("antiAliasing") && (0, PI.e)() || !(0, SI.h)("antiAliasing") && (0, vI.j)()))
+         mG = iV.e.get("clientEscMenuOptions").antiAliasing && ("0" === VV || "1" !== VV && (!(0, KV.f)("antiAliasing") && (0, GG.d)() || !(0, KV.f)("antiAliasing") && (0, jV.i)()))
```

#### 50. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L475` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L701) · [Before (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L475)

```diff
-       const LI = "number" === typeof II ? Date.now() - II : -1;
+       const GV = "number" === typeof VV ? Date.now() - VV : -1;
```

#### 51. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L486` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L712)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L712) · [Before (L486)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L486)

```diff
-       return LI.pixelSmoothing && !(0, SI.h)("pixelScale") && LI.pixelScale === II
+       return GV.pixelSmoothing && !(0, KV.f)("pixelScale") && GV.pixelScale === VV
```

#### 52. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L495` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L721) · [Before (L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L495)

```diff
-         const LI = Number(null !== (II = new URLSearchParams(window.location.search).get(eL)) && void 0 !== II ? II : ""),
+         const GV = Number(null !== (VV = new URLSearchParams(window.location.search).get(LG)) && void 0 !== VV ? VV : ""),
```

#### 53. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L497` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L723) · [Before (L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L497)

```diff
-         if (LI > 0 && LI <= 1) pL = (0, fI.z)(eI, eI[0] / LI);
+         if (GV > 0 && GV <= 1) uG = (0, yV.B)(FV, FV[0] / GV);
```

#### 54. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L501-L502` → after: `L727-L728`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L727-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L727-L728) · [Before (L501-L502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L501-L502)

```diff
-             AI = !(0, PI.h)() && cL(null === II || void 0 === II ? void 0 : II.heldAt) && (null === II || void 0 === II ? void 0 : II.heldTarget) === AL() ? null === II || void 0 === II ? void 0 : II.heldN : void 0;
-           pL = "number" === typeof AI ? Math.min(LI, (0, fI.z)(eI, AI)) : LI
+             kV = !(0, GG.k)() && CG(null === VV || void 0 === VV ? void 0 : VV.heldAt) && (null === VV || void 0 === VV ? void 0 : VV.heldTarget) === jG() ? null === VV || void 0 === VV ? void 0 : VV.heldN : void 0;
+           uG = "number" === typeof kV ? Math.min(GV, (0, yV.B)(FV, kV)) : GV
```

#### 55. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L509` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R735) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L735) · [Before (L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L509)

```diff
-       return (0, fI.z)(II, (0, fI.C)(LI))
+       return (0, yV.B)(VV, (0, yV.D)(GV))
```

#### 56. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L514-L516` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R740) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L740-L742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L740-L742) · [Before (L514-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L514-L516)

```diff
-       if (!(0, aI.isMobile)()) return (0, HI.g)() ? AI : Math.max(eI, (0, fI.l)(II, LI));
-       const XI = (0, fI.z)(II, (0, fI.C)(LI));
-       return fL() > 0 && ((0, PI.e)() || (0, uI.f)()) ? AI : Math.min(AI, Math.max(eI, XI + GI.e.pixels.mobileRungsBelowStart))
+       if (!(0, lV.isMobile)()) return (0, LV.j)() ? kV : Math.max(FV, (0, yV.n)(VV, GV));
+       const iV = (0, yV.B)(VV, (0, yV.D)(GV));
+       return TG() > 0 && ((0, GG.d)() || (0, dV.d)()) ? kV : Math.min(kV, Math.max(FV, iV + IV.c.pixels.mobileRungsBelowStart))
```

#### 57. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L521` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R747) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L747) · [Before (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L521)

```diff
-       const AI = LI.indexOf(null !== (eI = II.failedUpN) && void 0 !== eI ? eI : -1);
+       const kV = GV.indexOf(null !== (FV = VV.failedUpN) && void 0 !== FV ? FV : -1);
```

#### 58. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L524` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L750)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L750) · [Before (L524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L524)

```diff
-         untilMs: performance.now() + GI.e.stepUp.failWaitsMs[0]
+         untilMs: performance.now() + IV.c.stepUp.failWaitsMs[0]
```

#### 59. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L527-L528` → after: `L753-L755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R753) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L753-L755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L753-L755) · [Before (L527-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L527-L528)

```diff
-     let UL = null,
-       sL = !1,
+     let PG = null;
+     const HG = new SV.d;
+     let nG = !1,
```

#### 60. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L549` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R776) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L776) · [Before (L549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L549)

```diff
-       return (0, fI.v)(XI.e.get("clientEscMenuOptions").pixelScale, (0, fI.E)())
+       return (0, yV.w)(iV.e.get("clientEscMenuOptions").pixelScale, (0, yV.H)())
```

#### 61. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L580-L582` → after: `L807-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L807-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L807-L809) · [Before (L580-L582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L580-L582)

```diff
-       if (null !== UL || sL || (0, PI.h)()) return;
-       const aI = (0, gI.d)(II, LI, eI);
-       null !== aI && ((0, PI.l)(aI.vendor), (0, vI.n)(), "" !== aI.renderer && (0, AI.D)(aI.vendor, aI.renderer)), WL = `${II}:${(null===aI||void 0===aI?void 0:aI.renderer)||(null===aI||void 0===aI?void 0:aI.vendor)||""}`, (null === (XI = uL()) || void 0 === XI ? void 0 : XI.gpu) … [truncated]
+       if (null !== PG || nG || (0, GG.k)()) return;
+       const lV = (0, VG.e)(VV, GV, FV);
+       null !== lV && ((0, GG.l)(lV.vendor), (0, jV.n)(), "" !== lV.renderer && (0, kV.x)(lV.vendor, lV.renderer)), xG = `${VV}:${(null===lV||void 0===lV?void 0:lV.renderer)||(null===lV||void 0===lV?void 0:lV.vendor)||""}`, (null === (iV = pG()) || void 0 === iV ? void 0 : iV.gpu) … [truncated]
```

#### 62. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L586-L587` → after: `L813-L814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L813-L814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L813-L814) · [Before (L586-L587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L586-L587)

```diff
-           var II;
-           null === (II = UL) || void 0 === II || II.hidden()
+           var VV, GV;
+           null === (VV = wG) || void 0 === VV || VV.stop(), null === (GV = PG) || void 0 === GV || GV.hidden()
```

#### 63. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L603` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L830) · [Before (L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L603)

```diff
-       const LI = null !== (II = uL()) && void 0 !== II ? II : {
+       const GV = null !== (VV = pG()) && void 0 !== VV ? VV : {
```

#### 64. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L609` → after: `L836-L875`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R836) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L836-L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L836-L875) · [Before (L609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L609)

```diff
-       EL = eI[0] === (0, fI.r)(VL)[0] && null === (0, yI.f)(), xL = !(0, vI.j)(), UL = new QI({
+       fF = FV[0] === (0, yV.q)(lF)[0] && null === (0, XV.h)(), KF = !(0, jV.i)();
+       const iV = function(VV, GV) {
+         return gG() && (0, MV.h)((0, yV.q)(GV), GV) ? VV.length - 1 : null
+       }(FV, lF);
+       oG = null !== iV && void 0 !== iV ? iV : -1, wG ??= null === (0, MV.j)() ? null : new KG;
+       const lV = VV => {
+         const GV = function(VV, GV) {
+           let {
+             why: FV,
+             step: kV,
+             evidence: iV
+           } = VV;
+           if (null === GV) return null;
+           if ("down" === FV) return kV === GV ? "floor_tried" : null;
+           if (void 0 === iV) return null;
+           switch (FV) {
+ ... (24 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L611-L613` → after: `L877-L891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R877) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L877-L891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L877-L891) · [Before (L611-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L611-L613)

```diff
-             lL(), gL(LI.why, {
-               fps: "left" === LI.why ? null : LI.fps,
-               targetFps: LI.targetFps
+             NG(), jF(GV.why, LF(GV)), lV(GV)
+           },
+           judged: VV => {
+             jF(VV.why, LF(VV), !0), lV(VV)
+           },
+           slow: VV => {
+             let {
+               gpuBusy: GV,
+               gpuTimed: FV,
+               mainShare: kV
+             } = VV;
+             tG("slow", {
+               milestone: "desktop_floor_slow",
+               value: (0, IG.ec)(GV, FV, kV),
+               atMs: performance.now()
```

#### 66. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L616` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R894) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L894) · [Before (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L616)

```diff
-           my: () => {
+           tX: () => {
```

#### 67. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L649-L650` → after: `L927-L931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L927-L931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L927-L931) · [Before (L649-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L649-L650)

```diff
-           fpsCap: (0, yI.f)()
-         }),
+           fpsCap: (0, XV.h)(),
+           gpuBoundRung: iV,
+           gpuBoundOnly: "floor075_gpu" === (0, MV.j)(),
+           causeStep: YG(lF)
+         }), HG.reset(),
```

#### 68. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L658` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L939) · [Before (L658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L658)

```diff
-               return null !== (II = DL()) && void 0 !== II ? II : OL()
+               return null !== (VV = bG()) && void 0 !== VV ? VV : hG()
```

#### 69. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L662` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L943) · [Before (L662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L662)

```diff
-               return (0, fI.r)(AL())[0] / (null !== (II = DL()) && void 0 !== II ? II : OL())
+               return (0, yV.q)(jG())[0] / (null !== (VV = bG()) && void 0 !== VV ? VV : hG())
```

#### 70. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L702` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R984) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L984) · [Before (L702)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L702)

```diff
-           if (AI.n !== eI.n || AI.target !== eI.target) {
+           if (FV || iV.n !== kV.n || iV.target !== kV.target) {
```

#### 71. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L731-L732` → after: `L1013-L1014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1013-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1013-L1014) · [Before (L731-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L731-L732)

```diff
-               dpr: (0, fI.i)(),
-               displayScale: null !== (LI = (0, iI.e)()) && void 0 !== LI ? LI : null,
+               dpr: (0, yV.j)(),
+               displayScale: null !== (GV = (0, PV.e)()) && void 0 !== GV ? GV : null,
```

#### 72. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L746` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1028) · [Before (L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L746)

```diff
-             return [`pixel n ${YI(LI)} to ${YI(eI)}`, AI, rI(II), RI(II), "fullscreen " + (XI ? "yes" : "no"), "iframe " + (aI ? "yes" : "no")].join(", ")
+             return [`pixel n ${NV(GV)} to ${NV(FV)}`, kV, zV(VV), bV(VV), "fullscreen " + (iV ? "yes" : "no"), "iframe " + (lV ? "yes" : "no")].join(", ")
```

#### 73. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L767` → after: `L1049-L1051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1049-L1051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1049-L1051) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L767)

```diff
-             return null !== II.fps && (LI.fps = II.fps), null !== II.targetFps && (LI.targetFps = II.targetFps), null !== II.displayScale && (LI.displayScale = II.displayScale), LI
+             null !== VV.fps && (GV.fps = VV.fps), null !== VV.targetFps && (GV.targetFps = VV.targetFps), null !== VV.displayScale && (GV.displayScale = VV.displayScale);
+             const FV = VV.evidence;
+             return void 0 !== FV && (null !== FV.gain && (GV.trialGain = FV.gain), GV.heldFrames = FV.heldFrames, GV.gpuTimed = FV.gpuTimed, null !== FV.mainShare && (GV.mainShare = FV.mainShare), null !== FV.afterGain && (GV.afterGain = FV.afterGain), null !== FV.gpuBusy && (GV. … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L769` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1053) · [Before (L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L769)

```diff
-         Promise.all([eI.e(104), eI.e(119), eI.e(303), eI.e(203), eI.e(168)]).then((() => eI(41746))).then((II => {
+         Promise.all([FV.e(104), FV.e(119), FV.e(302), FV.e(204), FV.e(170)]).then((() => FV(41744))).then((VV => {
```

#### 75. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L782` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1066) · [Before (L782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L782)

```diff
-       const LI = (0, fI.G)(XI.e.get("clientEscMenuOptions").pixelScale);
+       const GV = (0, yV.O)(iV.e.get("clientEscMenuOptions").pixelScale);
```

#### 76. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L784` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1068) · [Before (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L784)

```diff
-         n: null !== (II = DL()) && void 0 !== II ? II : OL(),
+         n: null !== (VV = bG()) && void 0 !== VV ? VV : hG(),
```

#### 77. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L794-L795` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1078-L1079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1078-L1079) · [Before (L794-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L794-L795)

```diff
-         fps: null !== (II = null === (LI = UL) || void 0 === LI || null === (eI = LI.windows.at(-1)) || void 0 === eI ? void 0 : eI.fps) && void 0 !== II ? II : null,
-         targetFps: null !== (AI = null === (XI = UL) || void 0 === XI ? void 0 : XI.lastTarget()) && void 0 !== AI ? AI : null
+         fps: null !== (VV = null === (GV = PG) || void 0 === GV || null === (FV = GV.windows.at(-1)) || void 0 === FV ? void 0 : FV.fps) && void 0 !== VV ? VV : null,
+         targetFps: null !== (kV = null === (iV = PG) || void 0 === iV ? void 0 : iV.lastTarget()) && void 0 !== kV ? kV : null
```

#### 78. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L800` → after: `L1092-L1093`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1092) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1092-L1093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1092-L1093) · [Before (L800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L800)

```diff
-       null !== UL && AL() !== VL || qL.note(II, LI)
+       let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       null !== PG && jG() !== lF || XF.note(VV, GV, FV)
```

#### 79. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L804` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1097) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1097) · [Before (L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L804)

```diff
-       cI.g.setItem(GL(), {
+       RV.j.setItem(cG(), {
```

#### 80. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L822` → after: `L1115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1115) · [Before (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L822)

```diff
-       II - oL >= 1e3 && (Ie = bL - kL > GI.e.sceneChange.meshesPerSecond, kL = bL, oL = II);
+       VV - YF >= 1e3 && (wF = eF - gF > IV.c.sceneChange.meshesPerSecond, gF = eF, YF = VV);
```

#### 81. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L825` → after: `L1118-L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1118-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1118-L1135) · [Before (L825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L825)

```diff
-       null !== aI && XI !== aI && gL("chosen", tL()), kI.e.isHeld() || bI.c.isHeld() ? UL.paused(II) : UL.frame(II, LI, eI && !document.hidden && XI, Ie || AI > 0 || (0, KI.x)())
+       var KV;
+       if (null !== lV && iV !== lV && jF("chosen", MF()), kG.b.isHeld() || FG.e.isHeld()) return null === (KV = wG) || void 0 === KV || KV.stop(), void PG.paused(VV);
+       const yV = FV && !document.hidden;
+       null !== wG && (yV ? wG.frame(VV, GV, iV && PG.currentStep() === oG) : wG.stop()), PG.frame(VV, GV, yV && iV, wF || kV > 0 || (0, fV.n)())
+     }
+ 
+     function tF() {
+       var VV, GV;
+       return null !== (VV = null === (GV = PG) || void 0 === GV ? void 0 : GV.wantsCause()) && void 0 !== VV && VV
+     }
+ 
+     function qF(VV, GV) {
+       var FV;
+       VV >= 0 && (null === (FV = PG) || void 0 === FV || FV.mainWork(VV, GV))
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L848` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1158) · [Before (L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L848)

```diff
-   39106: (II, LI, eI) => {
+   39179: (VV, GV, FV) => {
```

#### 83. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L850` → after: `L1160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1160) · [Before (L850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L850)

```diff
-       d: () => aI
+       e: () => lV
```

#### 84. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L852-L853` → after: `L1162-L1163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1162-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1162-L1163) · [Before (L852-L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L852-L853)

```diff
-     var AI = eI(121),
-       XI = eI(784);
+     var kV = FV(116),
+       iV = FV(829);
```

#### 85. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L865` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1175) · [Before (L865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L865)

```diff
-         "webgl" === II && eI && (0, XI.C)(eI);
+         "webgl" === VV && FV && (0, iV.F)(FV);
```

#### 86. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L870` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1180) · [Before (L870)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L870)

```diff
-           return (0, AI.seedGpuVendor)(II), (0, XI.F)(II, LI), {
+           return (0, kV.seedGpuVendor)(VV), (0, iV.L)(VV, GV), {
```

#### 87. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L875` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R1185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/285.js#L1185) · [Before (L875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/285.js#L875)

```diff
-         eI && (0, XI.F)(String(eI.getParameter(eI.VENDOR)), String(eI.getParameter(eI.RENDERER)))
+         FV && (0, iV.L)(String(FV.getParameter(FV.VENDOR)), String(FV.getParameter(FV.RENDERER)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (72s1ex.6adffc56 → teh2lt.de3f7299)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (196 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L4)

```diff
-   41655: (II, LI, eI) => {
+   41656: (VV, GV, FV) => {
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L6-L7) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L6-L7)

```diff
-       b: () => AI,
-       c: () => XI
+       e: () => kV,
+       i: () => iV
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L12) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L12)

```diff
-   41652: (II, LI, eI) => {
+   41648: (VV, GV, FV) => {
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L17` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L19) · [Before (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L17)

```diff
-       l: () => he,
+       k: () => EG,
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L19-L20` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L21-L22) · [Before (L19-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L19-L20)

```diff
-       o: () => ZL,
-       r: () => NL,
+       p: () => yF,
+       q: () => OG,
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L22-L24` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L24-L25) · [Before (L22-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L22-L24)

```diff
-       u: () => dL,
-       w: () => zL,
-       z: () => Te,
+       x: () => MF,
+       A: () => iF,
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L26-L27` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L27-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L27-L29) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L26-L27)

```diff
-       G: () => ae,
-       J: () => ye,
+       E: () => XF,
+       I: () => dF,
+       K: () => gF,
```

#### 8. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L32-L36` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L34-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L34-L37) · [Before (L32-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L32-L36)

```diff
-       Q: () => WL,
-       R: () => UL,
-       V: () => tL,
-       Z: () => RL,
-       _: () => rL,
+       T: () => sG,
+       X: () => nG,
+       Y: () => HG,
+       $: () => SG,
```

#### 9. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L38-L39` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L39-L42) · [Before (L38-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L38-L39)

```diff
-       gb: () => PL,
-       ib: () => bL,
+       db: () => bG,
+       hb: () => LF,
+       jb: () => hG,
+       lb: () => QG,
```

#### 10. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L43-L47` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R45) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L45-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L45-L49) · [Before (L43-L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L43-L47)

```diff
-       tb: () => gL,
-       wb: () => YL,
-       yb: () => Ie,
-       Ab: () => Le,
-       Cb: () => XL,
+       sb: () => VF,
+       ub: () => GF,
+       vb: () => iG,
+       zb: () => fF,
+       Db: () => RG,
```

#### 11. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L49-L54` → after: `L51-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L51-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L51-L54) · [Before (L49-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L49-L54)

```diff
-       Ib: () => cL,
-       Kb: () => pL,
-       Nb: () => Ge,
-       Ob: () => jL,
-       Sb: () => KL,
-       Qb: () => aL
+       Fb: () => IF,
+       Jb: () => uG,
+       Qb: () => fG,
+       Mb: () => lG
```

#### 12. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L56-L74` → after: `L56-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/35ef571efeac34a927ca25ef18a8277f9d291738...build/bloxd.io/teh2lt.de3f7299#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L56-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/teh2lt.de3f7299/bundles/bloxd.io/chunks/js/286.js#L56-L70) · [Before (L56-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/35ef571efeac34a927ca25ef18a8277f9d291738/bundles/bloxd.io/chunks/js/286.js#L56-L74)

```diff
-     var AI = eI(803),
-       XI = eI(435),
-       aI = eI(929),
-       KI = eI(936),
-       SI = eI(26),
-       fI = eI(1615),
-       GI = eI(1592),
-       uI = eI(6799),
-       yI = eI(41655),
-       TI = eI(5691),
-       HI = eI(121),
-       vI = eI(791),
-       cI = eI(813),
-       JI = eI(988),
-       BI = eI(42),
-       hI = eI(986),
- ... (3 more removed lines; see GitHub link above)
+     var kV = FV(846),
+       iV = FV(481),
+       lV = FV(983),
+       fV = FV(989),
+       KV = FV(21),
+       yV = FV(1754),
+       IV = FV(1708),
+       dV = FV(6986),
+       XV = FV(41656),
+       MV = FV(5834),
+       LV = FV(116),
+       jV = FV(838),
+       RV = FV(862),
+       eV = FV(1042),
+       gV = FV(36),
```
