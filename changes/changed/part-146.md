# Changed — Bundle Modifications Report (Part 146 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `146 / 210` (**266** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 145](part-145.md) · [Part 147 →](part-147.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 12. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L99-L106` → after: `L960-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L960-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L960-L964) · [Before (L99-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L99-L106)

```diff
-     function Pm() {
-       return {
-         keptImages: Om,
-         keptImageKiB: Math.round(nm / 1024),
-         keptDecodedKiB: Math.round(gm / 1024),
-         imageRedecodes: Ym,
-         imageRedecodeFailures: cm
-       }
+     function Ca(UU, pU, aU, EU, cU) {
+       const XU = UU.nA(128, pU, 4 + cU.length);
+       if (XU < 0) return !1;
+       const dU = UU.view;
+       return dU.setUint8(XU + 0, aU), dU.setUint16(XU + 2, EU, !0), na(dU).set(cU, dU.byteOffset + XU + 4), !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L108-L154` → after: `L966-L970`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L966-L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L966-L970) · [Before (L108-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L108-L154)

```diff
-   },
-   44563: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Zm,
-       c: () => em,
-       f: () => tm,
-       h: () => Am,
-       k: () => Jm,
-       o: () => km
-     });
-     var am = Qm(882),
-       Xm = Qm(16),
-       Om = Qm(23),
-       nm = Qm(6670),
-       gm = Qm(1588),
-       Ym = Qm(39637),
- ... (31 more removed lines; see GitHub link above)
+ 
+     function ra(UU, pU, aU) {
+       const EU = UU.nA(131, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setInt32(EU + 0, aU, !0), !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L157-L160` → after: `L973-L976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L973-L976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L973-L976) · [Before (L157-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L157-L160)

```diff
-     function tm(mm) {
-       const xm = (0, nm.j)(),
-         [Qm, am] = Pm().size(xm);
-       return (0, nm.h)(Qm, am, xm, mm.n)
+     function Ta(UU, pU, aU) {
+       const EU = UU.nA(132, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint32(EU + 0, aU, !0), !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L163-L169` → after: `L979-L982`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR979) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L979-L982)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L979-L982) · [Before (L163-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L163-L169)

```diff
-     function Jm(mm) {
-       var xm, Qm, am, Xm;
-       const Om = (0, nm.j)(),
-         [Ym, cm] = Pm().size(Om);
-       if (Ym <= 0 || cm <= 0) return null;
-       const Km = (0, nm.h)(Ym, cm, Om, em().n);
-       return (0, nm.f)(mm, Km), mm.style.left = `${null!==(xm=null===(Qm=Dm)||void 0===Qm?void 0:Qm.rect.left)&&void 0!==xm?xm:0}px`, mm.style.top = `${null!==(am=null===(Xm=Dm)||void 0===Xm?void 0:Xm.rect.top)&&void 0!==am?am:0}px`, (0, gm.Bb)(mm.style, Dm), Km
+     function fa(UU, pU, aU) {
+       const EU = UU.nA(133, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint32(EU + 0, aU, !0), !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L172-L173` → after: `L985-L988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L985-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L985-L988) · [Before (L172-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L172-L173)

```diff
-     function Am(mm) {
-       Dm = mm, Pm(), (0, gm.xb)(bm.style, mm, ""), um()
+     function Wa(UU, pU, aU) {
+       const EU = UU.nA(144, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint8(EU + 0, aU), !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L176-L177` → after: `L991-L1053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L991-L1053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L991-L1053) · [Before (L176-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L176-L177)

```diff
-     function Zm(mm, xm) {
-       mm.style.imageRendering = (0, nm.G)(xm.pixelated)
+     function qa(UU, pU, aU, EU, cU) {
+       const XU = UU.nA(145, pU, 12);
+       if (XU < 0) return !1;
+       const dU = UU.view;
+       return dU.setInt32(XU + 0, aU, !0), dU.setInt32(XU + 4, EU, !0), dU.setInt32(XU + 8, cU, !0), !0
+     }
+ 
+     function la(UU, pU, aU, EU) {
+       const cU = UU.nA(256, pU, 4 + EU.length);
+       if (cU < 0) return !1;
+       const XU = UU.view;
+       return XU.setUint16(cU + 0, aU, !0), na(XU).set(EU, XU.byteOffset + cU + 4), !0
+     }
+ 
+     function Ra(UU, pU, aU) {
+       const EU = UU.nA(258, pU, 4);
+ ... (47 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L181-L188` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1057) · [Before (L181-L188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L181-L188)

```diff
-       const Qm = (0, Om.n)("appManagerUpdated|clientEscMenuOptions", (() => {
-           Zm(mm, em()), xm()
-         })),
-         am = (0, Ym.O)(xm),
-         Xm = (0, cm.s)(xm);
-       return Pm(), Vm.add(xm), () => {
-         Qm(), am(), Xm(), Vm.delete(xm)
-       }
+       return !(UU.nA(325, pU, 0) < 0)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L246-L305` → after: `L1060-L1065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1060-L1065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1060-L1065) · [Before (L246-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L246-L305)

```diff
-     function Sm(mm) {
-       om = mm
-     }
-     async function Tm(mm, xm, Qm) {
-       const am = om,
-         Xm = null === am ? 0 : performance.now();
-       let Om, nm = 0;
-       try {
-         const xm = new Blob([mm.slice()], {
-             type: "image/png"
-           }),
-           Xm = createImageBitmap(xm, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
-             imageOrientation: Qm
-           });
- ... (44 more removed lines; see GitHub link above)
+     function Ba(UU, pU, aU, EU, cU, XU) {
+       const dU = UU.nA(384, pU, 16);
+       if (dU < 0) return !1;
+       const HU = UU.view;
+       return HU.setUint32(dU + 0, aU, !0), HU.setUint32(dU + 4, EU, !0), HU.setFloat32(dU + 8, cU, !0), HU.setFloat32(dU + 12, XU, !0), !0
+     }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L307-L336` → after: `L1067-L1073`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1067-L1073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1067-L1073) · [Before (L307-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L307-L336)

```diff
-     function hm(mm) {
-       if ("undefined" === typeof window) return null;
-       const xm = new URLSearchParams(window.location.search).get(mm);
-       if (null !== xm) return xm;
-       try {
-         return window.localStorage.getItem(mm)
-       } catch {
-         return null
-       }
-     }
- 
-     function Um() {
-       var mm;
-       if (void 0 === (null === (mm = dm) || void 0 === mm ? void 0 : mm.Fmm) || (0, Km.i)()) return !1;
-       const xm = hm("labImageLevels");
-       return "on" === xm || "off" === xm ? "on" === xm : (0, em.g)()
- ... (14 more removed lines; see GitHub link above)
+     function ua(UU, pU, aU, EU, cU, XU, dU) {
+       const HU = UU.nA(385, pU, 36 + dU.length);
+       if (HU < 0) return !1;
+       const sU = UU.view;
+       sU.setUint32(HU + 0, aU, !0), sU.setUint32(HU + 4, EU, !0);
+       for (let hU = 0; hU < 3; hU++) sU.setFloat64(HU + 8 + 8 * hU, cU[hU], !0);
+       return sU.setUint32(HU + 32, XU, !0), na(sU).set(dU, sU.byteOffset + HU + 36), !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L339-L340` → after: `L1076-L1083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1076-L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1076-L1083) · [Before (L339-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L339-L340)

```diff
-     function Im(mm) {
-       return Um() ? Em(mm()) : null
+     function Ya(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
+       const hU = UU.nA(386, pU, 56 + sU.length);
+       if (hU < 0) return !1;
+       const DU = UU.view;
+       DU.setUint32(hU + 0, aU, !0), DU.setUint8(hU + 4, EU);
+       for (let vU = 0; vU < 4; vU++) DU.setFloat32(hU + 8 + 4 * vU, cU[vU], !0);
+       for (let vU = 0; vU < 3; vU++) DU.setFloat64(hU + 24 + 8 * vU, XU[vU], !0);
+       return DU.setUint32(hU + 48, dU, !0), DU.setUint32(hU + 52, HU, !0), na(DU).set(sU, DU.byteOffset + hU + 56), !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L343-L360` → after: `L1086-L1096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1086-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1086-L1096) · [Before (L343-L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L343-L360)

```diff
-     function Em(mm) {
-       var xm;
-       let {
-         width: Qm,
-         height: am,
-         texels: Xm
-       } = mm;
-       if (void 0 === (null === (xm = dm) || void 0 === xm ? void 0 : xm.Fmm)) return null;
-       const Om = Gm++;
-       return dm.Fmm(Om, Qm, am, Xm), {
-         id: Om,
-         width: Qm,
-         height: am
-       }
-     }
-     const Bm = new Map,
- ... (2 more removed lines; see GitHub link above)
+     function Na(UU, pU, aU, EU, cU, XU, dU, HU, sU) {
+       const hU = UU.nA(387, pU, 56);
+       if (hU < 0) return !1;
+       const DU = UU.view;
+       DU.setUint32(hU + 0, aU, !0), DU.setUint16(hU + 4, EU, !0), DU.setUint8(hU + 6, cU);
+       for (let vU = 0; vU < 3; vU++) DU.setFloat64(hU + 8 + 8 * vU, XU[vU], !0);
+       for (let vU = 0; vU < 2; vU++) DU.setFloat32(hU + 32 + 4 * vU, dU[vU], !0);
+       DU.setFloat32(hU + 40, HU, !0);
+       for (let vU = 0; vU < 3; vU++) DU.setFloat32(hU + 44 + 4 * vU, sU[vU], !0);
+       return !0
+     }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L362-L368` → after: `L1098-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1098-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1098-L1122) · [Before (L362-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L362-L368)

```diff
-     function Mm(mm) {
-       var xm;
-       if (dm = mm, null !== mm) {
-         null === (xm = mm.dW) || void 0 === xm || xm.call(mm, jm), Um() && (0, Om.A)();
-         for (const [xm, Qm] of sm) im(mm, xm, Qm);
-         sm.clear()
-       }
+     function La(UU, pU, aU) {
+       const EU = UU.nA(388, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint32(EU + 0, aU, !0), !0
+     }
+ 
+     function Ga(UU, pU, aU, EU) {
+       const cU = UU.nA(389, pU, 8);
+       if (cU < 0) return !1;
+       const XU = UU.view;
+       return XU.setInt32(cU + 0, aU, !0), XU.setFloat32(cU + 4, EU, !0), !0
+     }
+ 
+     function Sa(UU, pU, aU, EU) {
+       const cU = UU.nA(390, pU, 8);
+       if (cU < 0) return !1;
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L372` → after: `L1126-L1128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1126-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1126-L1128) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L372)

```diff
-       fm.has(xm) && void 0 !== mm.iW ? mm.iW(xm, Qm) : mm.UW(xm, Qm)
+       const EU = UU.nA(392, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint32(EU + 0, aU, !0), !0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L375-L376` → after: `L1131-L1135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1131-L1135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1131-L1135) · [Before (L375-L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L375-L376)

```diff
-     function Wm(mm, xm) {
-       dm ? im(dm, mm, xm) : sm.set(mm, xm)
+     function ea(UU, pU, aU, EU, cU) {
+       const XU = UU.nA(393, pU, 12);
+       if (XU < 0) return !1;
+       const dU = UU.view;
+       return dU.setUint32(XU + 0, aU, !0), dU.setUint16(XU + 4, EU, !0), dU.setFloat32(XU + 8, cU, !0), !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L379-L381` → after: `L1138-L1146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1138-L1146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1138-L1146) · [Before (L379-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L379-L381)

```diff
-     function jm(mm) {
-       const xm = fm.get(mm);
-       void 0 !== xm && (xm.wanted = !0, qm(mm, xm))
+     function Qa(UU, pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU) {
+       const nU = UU.nA(394, pU, 60 + AU.length);
+       if (nU < 0) return !1;
+       const MU = UU.view;
+       MU.setUint32(nU + 0, aU, !0), MU.setUint16(nU + 4, EU, !0), MU.setUint8(nU + 6, cU), MU.setUint8(nU + 7, XU);
+       for (let KU = 0; KU < 3; KU++) MU.setFloat64(nU + 8 + 8 * KU, dU[KU], !0);
+       MU.setFloat32(nU + 32, HU, !0), MU.setInt32(nU + 36, sU, !0);
+       for (let KU = 0; KU < 3; KU++) MU.setFloat32(nU + 40 + 4 * KU, hU[KU], !0);
+       return MU.setFloat32(nU + 52, DU, !0), MU.setFloat32(nU + 56, vU, !0), na(MU).set(AU, MU.byteOffset + nU + 60), !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L384-L428` → after: `L1149-L1167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1149-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1149-L1167) · [Before (L384-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L384-L428)

```diff
-     function qm(mm, xm) {
-       if (xm.trying || !xm.wanted || fm.get(mm) !== xm) return;
-       const Qm = function(mm) {
-         const xm = null === mm.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
-           Qm = xm && mm.failures >= Jm && mm.failures % 2 === 0 ? "image" : "blob";
-         if (mm.unsettled[Qm] < Pm) return Qm;
-         const am = "image" === Qm ? "blob" : "image";
-         return ("blob" === am || xm) && mm.unsettled[am] < Pm ? am : null
-       }(xm);
-       null !== Qm ? (xm.trying = !0, (0, ym.p)((am => {
-         fm.get(mm) === xm && xm.wanted ? function(mm, xm, Qm, am) {
-           xm.unsettled[Qm]++;
-           let Xm = !1;
-           const Om = setTimeout((() => {
-               gm(new Error(`unsettled after ${um} ms`))
-             }), um),
- ... (29 more removed lines; see GitHub link above)
+     function ta(UU, pU, aU) {
+       const EU = UU.nA(398, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setUint32(EU + 0, aU, !0), !0
+     }
+ 
+     function Ja(UU, pU, aU, EU, cU) {
+       const XU = UU.nA(399, pU, 12);
+       if (XU < 0) return !1;
+       const dU = UU.view;
+       return dU.setUint32(XU + 0, aU, !0), dU.setUint32(XU + 4, EU, !0), dU.setFloat32(XU + 8, cU, !0), !0
+     }
+ 
+     function ya(UU, pU, aU) {
+       const EU = UU.nA(400, pU, 128);
+       if (EU < 0) return !1;
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L432-L435` → after: `L1171-L1173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1171-L1173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1171-L1173) · [Before (L432-L435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L432-L435)

```diff
-       const am = dm;
-       if (void 0 === (null === am || void 0 === am ? void 0 : am.bmm)) return null;
-       const Xm = Gm++;
-       return am.bmm(Xm, xm, Qm, mm), Xm
+       const EU = UU.nA(448, pU, 4);
+       if (EU < 0) return !1;
+       return UU.view.setFloat32(EU + 0, aU, !0), !0
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L439-L529` → after: `L1177-L1262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1177-L1262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1177-L1262) · [Before (L439-L529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L439-L529)

```diff
-       const Xm = Gm++;
-       if ((0, Km.i)()) {
-         const Om = mm.width * mm.height * 4;
-         fm.set(Xm, {
-           bytes: xm,
-           rederive: Qm,
-           decodedBytes: Om,
-           url: am,
-           orientation: "none",
-           wanted: !1,
-           trying: !1,
-           unsettled: {
-             blob: 0,
-             image: 0
-           },
-           blocked: !1,
- ... (75 more removed lines; see GitHub link above)
+       const cU = UU.nA(450, pU, 12);
+       if (cU < 0) return !1;
+       const XU = UU.view;
+       for (let dU = 0; dU < 2; dU++) XU.setFloat32(cU + 0 + 4 * dU, aU[dU], !0);
+       return XU.setUint8(cU + 8, EU), !0
+     }
+ 
+     function ga(UU, pU, aU, EU) {
+       const cU = UU.nA(452, pU, 8);
+       if (cU < 0) return !1;
+       const XU = UU.view;
+       return XU.setFloat32(cU + 0, aU, !0), XU.setUint8(cU + 4, EU), !0
+     }
+ 
+     function ma(UU, pU, aU, EU, cU) {
+       const XU = UU.nA(454, pU, 4);
+ ... (70 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L533-L534` → after: `L1266`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1266) · [Before (L533-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L533-L534)

```diff
-       const Qm = pm.get(xm);
-       void 0 !== Qm && (!Qm.holders.delete(mm) || Qm.holders.size > 0) || Qx(xm)
+       return !(UU.nA(576, pU, 0) < 0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L537-L539` → after: `L1269-L1276`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1269-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1269-L1276) · [Before (L537-L539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L537-L539)

```diff
-     function xx(mm) {
-       const xm = pm.get(mm);
-       void 0 !== xm && xm.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${mm} is shared: releaseHeldImage releases it once its last holder does`) : Qx(mm)
+     function sE(UU, pU, aU, EU, cU, XU) {
+       const dU = UU.nA(577, pU, 36 + XU.length);
+       if (dU < 0) return !1;
+       const HU = UU.view;
+       HU.setUint8(dU + 0, aU);
+       for (let sU = 0; sU < 16; sU++) HU.setUint8(dU + 4 + 1 * sU, EU[sU]);
+       for (let sU = 0; sU < 16; sU++) HU.setUint8(dU + 20 + 1 * sU, cU[sU]);
+       return na(HU).set(XU, HU.byteOffset + dU + 36), !0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L542-L552` → after: `L1279-L1443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR1279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L1279-L1443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/351.js#L1279-L1443) · [Before (L542-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/351.js#L542-L552)

```diff
-     function Qx(mm) {
-       var xm;
-       const Qm = pm.get(mm);
-       void 0 !== Qm && (pm.delete(mm), Bm.get(Qm.key) === Qm && Bm.delete(Qm.key)),
-         function(mm) {
-           const xm = fm.get(mm);
-           void 0 !== xm && (fm.delete(mm), (0, ym.o)(xm.bytes.byteLength, xm.decodedBytes, -1))
-         }(mm);
-       const am = sm.get(mm);
-       if (am) return am.close(), void sm.delete(mm);
-       null === (xm = dm) || void 0 === xm || xm.jW(mm)
+     function hE(UU, pU, aU, EU) {
+       const cU = UU.nA(578, pU, 4 + EU.length);
+       if (cU < 0) return !1;
+       const XU = UU.view;
+       return XU.setUint8(cU + 0, aU), na(XU).set(EU, XU.byteOffset + cU + 4), !0
+     }
+ 
+     function DE(UU, pU, aU, EU, cU, XU, dU, HU) {
+       const sU = UU.nA(579, pU, 36);
+       if (sU < 0) return !1;
+       const hU = UU.view;
+       return hU.setFloat64(sU + 0, aU, !0), hU.setFloat64(sU + 8, EU, !0), hU.setFloat64(sU + 16, cU, !0), hU.setFloat64(sU + 24, XU, !0), hU.setUint16(sU + 32, dU, !0), hU.setUint8(sU + 34, HU), !0
+     }
+     class vE {
+       constructor(UU, pU) {
+         this.core = UU, this.afterCall = pU
+ ... (149 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/352.js#L4)

```diff
-   44746: (mm, xm, Qm) => {
+   44945: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L10-L15` → after: `L10-L272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L10-L272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/352.js#L10-L272) · [Before (L10-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/352.js#L10-L15)

```diff
-     var am = Qm(2703),
-       Xm = Qm(1586),
-       Om = Qm(44401),
-       nm = Qm(44409),
-       gm = Qm(44428);
-     const Ym = new class {
+     var EU = aU(44951),
+       cU = aU(8668),
+       XU = aU(44958);
+ 
+     function dU(UU) {
+       return UU.payloadKind === cU.Fc.Msgpack ? (0, EU.e)(UU.payload) : void 0
+     }
+ 
+     function HU(UU, pU) {
+       if (pU.payloadKind === cU.Fc.Bytes || pU.payloadKind === cU.Fc.MsgpackBin) return (0, XU.b)(UU, pU.payload)
+     }
+ 
+     function sU(UU) {
+       return null !== UU && "object" === typeof UU
+     }
+   },
+ ... (247 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L17-L37` → after: `L274-L418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L274-L418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/352.js#L274-L418) · [Before (L17-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/352.js#L17-L37)

```diff
-         this.members = new Map
-       }
-       apply(mm) {
-         const xm = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const am of mm.KX) {
-           let mm = this.members.get(am.yX);
-           if (mm || (mm = {
-               name: null,
-               settings: {}
-             }, this.members.set(am.yX, mm), xm.added.push(am.yX)), null !== am.eX && (mm.name = am.eX), null !== am.FX || am.bX.length > 0) {
-             const Qm = null === am.FX ? {} : JSON.parse(am.FX);
-             Object.assign(mm.settings, Qm);
- ... (5 more removed lines; see GitHub link above)
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(UU, pU) {
+         if (pU > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof UU) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+           case "boolean":
+             return void this.u8(UU ? 195 : 194);
+           case "number":
+             return void this.number(UU);
+           case "bigint":
+             return void this.bigint(UU);
+ ... (129 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L50-L144` → after: `L423-L455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L423-L455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/352.js#L423-L455) · [Before (L50-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/352.js#L50-L144)

```diff
-       has(mm) {
-         return this.members.has(mm)
-       }
-       ids() {
-         return [...this.members.keys()]
-       }
-       getName(mm) {
-         var xm, Qm;
-         return null !== (xm = null === (Qm = this.members.get(mm)) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : void 0
-       }
-       getSettings(mm) {
-         var xm;
-         return null === (xm = this.members.get(mm)) || void 0 === xm ? void 0 : xm.settings
-       }
-       getSetting(mm, xm) {
-         var Qm;
- ... (79 more removed lines; see GitHub link above)
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(UU) {
+         let pU = UU;
+         if (pU < 0 && (pU = -pU, this.long()), pU > this.buf.length - this.at) throw new RangeError(`avro: block of ${pU} items in ${this.buf.length-this.at} bytes`);
+         return pU
+       }
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       }
+       size() {
+         const UU = this.long();
+         if (UU < 0) throw new RangeError(`avro: length ${UU}`);
+         return UU
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L146-L148` → after: `L457-L484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L457-L484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/352.js#L457-L484) · [Before (L146-L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/352.js#L146-L148)

```diff
-   55930: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       packetTapSource: () => em
+   44940: (UU, pU, aU) => {
+     aU.d(pU, {
+       C: () => dU,
+       F: () => PU,
+       I: () => cU,
+       L: () => HU,
+       P: () => nU,
+       S: () => RU,
+       W: () => lU,
+       Z: () => WU,
+       b: () => fU,
+       bb: () => DU,
+       c: () => VU,
+       db: () => vU,
+       eb: () => FU,
+       f: () => bU,
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L150-L273` → after: `L486-L1205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L486-L1205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/352.js#L486-L1205) · [Before (L150-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/352.js#L150-L273)

```diff
-     var am = Qm(2724),
-       Xm = Qm(44376),
-       Om = Qm(8514),
-       nm = Qm(44746),
-       gm = Qm(42310),
-       Ym = Qm(16),
-       cm = (Qm(1747), Qm(42745), Qm(8528));
- 
-     function Km(mm) {
-       const xm = mm.host(),
-         Qm = [],
-         am = [NaN, NaN, NaN];
-       let Om = Number.MAX_SAFE_INTEGER,
-         nm = !1;
-       if (null !== xm && void 0 !== xm && xm.isCoreRunning)
-         if (xm.api.readPosition(xm.api.localId, am)) {
- ... (108 more removed lines; see GitHub link above)
+     const EU = 2,
+       cU = 12,
+       XU = 27,
+       dU = 40,
+       HU = 52,
+       sU = 59,
+       hU = 63,
+       DU = 83,
+       vU = 84,
+       AU = 89,
+       nU = 91,
+       MU = 93,
+       KU = 94,
+       VU = 95,
+       bU = 97,
+       CU = 101,
+ ... (704 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4-L9` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L10) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/353.js#L4-L9)

```diff
-   44795: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       iconPackKib: () => em,
-       loadIconPack: () => Ym,
-       packedBlockTexture: () => Km,
-       packedItemSprite: () => ym
+   45237: (UU, pU, aU) => {
+     function EU(UU) {
+       return "string" === typeof UU ? UU : UU.key
+     }
+     aU.d(pU, {
+       d: () => cU,
+       e: () => EU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L15-L34` → after: `L368-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L368-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/353.js#L368-L473) · [Before (L15-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/353.js#L15-L34)

```diff
-       gm = new Set;
- 
-     function Ym() {
-       const mm = "static/media/iconpack.edc28d1e9c454a49.bin";
-       return Om ??= (async () => {
-         const xm = await fetch(`${Qm.p}${mm}`, {
-           priority: "low"
-         });
-         if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
-         const Om = await xm.blob(),
-           nm = new DataView(await Om.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           gm = JSON.parse(await Om.slice(4, 4 + nm).text());
-         let Ym = 4 + nm;
-         const cm = mm => {
-             const xm = new Map;
-             for (const [Qm, am] of mm) xm.set(Qm, {
- ... (4 more removed lines; see GitHub link above)
+       eU = new Map;
+     let QU = null;
+ 
+     function tU() {
+       if (null === QU) {
+         if ("undefined" === typeof window) return !1;
+         QU = "off" !== uU("labAtlasReuse")
+       }
+       return QU
+     }
+ 
+     function JU(UU) {
+       var pU;
+       if (IU = UU, null !== UU) {
+         null === (pU = UU.uG) || void 0 === pU || pU.call(UU, oU), YU() && (0, XU.w)();
+         for (const [pU, aU] of ZU) yU(UU, pU, aU);
+ ... (90 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L36-L49` → after: `L475-L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L475-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/353.js#L475-L548) · [Before (L36-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/353.js#L36-L49)

```diff
-           Km = cm(gm.blocks),
-           ym = cm(gm.items);
-         if (Ym !== Om.size) throw new Error(`its header lists ${Ym} bytes of its ${Om.size}`);
-         return am = Om, Xm = {
-           blocks: Km,
-           items: ym
-         }, !0
-       })().catch((mm => (Om = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", mm), !1))), Om
-     }
- 
-     function cm(mm, xm, Qm) {
-       if (null === Qm) return null;
-       const Om = `${mm}/${xm}`;
-       if (null === am || null === Xm) return gm.add(Om), Qm;
+           blocked: !1,
+           failures: 0
+         }), (0, vU.k)(pU.byteLength, XU)
+       }
+       return kU(cU, UU), cU
+     }
+     async function Ep(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EU.J,
+         cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         XU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
+       if (XU && "string" === typeof pU && tU()) {
+         const EU = cp(pU, aU, cU, UU);
+         if (null !== EU) return EU
+       }
+       return Xp(pU, aU, cU, XU, dU)
+ ... (58 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L51-L67` → after: `L550-L564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L550-L564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/353.js#L550-L564) · [Before (L51-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/353.js#L51-L67)

```diff
-       if (void 0 !== Ym) return Ym;
-       const cm = Xm[mm].get(xm);
-       if (void 0 === cm || gm.has(Om)) return Qm;
-       const Km = URL.createObjectURL(am.slice(cm.start, cm.end, "image/png"));
-       return nm.set(Om, Km), Km
-     }
- 
-     function Km(mm, xm) {
-       return cm("blocks", mm, xm)
-     }
- 
-     function ym(mm, xm) {
-       return cm("items", mm, xm)
-     }
- 
-     function em() {
- ... (1 more removed lines; see GitHub link above)
+       void 0 !== aU && (!aU.holders.delete(UU) || aU.holders.size > 0) || sp(pU)
+     }
+ 
+     function Hp(UU) {
+       const pU = eU.get(UU);
+       void 0 !== pU && pU.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${UU} is shared: releaseHeldImage releases it once its last holder does`) : sp(UU)
+     }
+ 
+     function sp(UU) {
+       var pU;
+       const aU = eU.get(UU);
+       void 0 !== aU && (eU.delete(UU), jU.get(aU.key) === aU && jU.delete(aU.key)), BU(UU);
+       const EU = ZU.get(UU);
+       if (EU) return EU.close(), void ZU.delete(UU);
+       null === (pU = IU) || void 0 === pU || pU.mG(UU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L4)

```diff
-   44945: (mm, xm, Qm) => {
+   45322: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L6)

```diff
-       b: () => Bx
+       e: () => AU,
+       f: () => sU,
+       j: () => DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L159` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L10-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L10-L17) · [Before (L8-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L8-L159)

```diff
-     var am = Qm(54),
-       Xm = Qm(63),
-       Om = Qm(1349),
-       nm = Qm.n(Om),
-       gm = Qm(5268),
-       Ym = Qm(42465),
-       cm = Qm(1469),
-       Km = Qm(39549),
-       ym = Qm(2325),
-       em = Qm(44947),
-       Fm = Qm(44875),
-       bm = Qm(1934),
-       Vm = Qm(1809),
-       Dm = Qm(1835),
-       um = Qm(44953),
-       Pm = Qm(44864),
- ... (136 more removed lines; see GitHub link above)
+     var EU = aU(2766),
+       cU = aU(1709),
+       XU = aU(44940),
+       dU = aU(44945),
+       HU = aU(44963);
+     const sU = new class {
+       constructor() {
+         this.members = new Map
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L161-L534` → after: `L19-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L19-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L19-L36) · [Before (L161-L534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L161-L534)

```diff
-     }
-     var Um = Qm(42416),
-       Nm = Qm(44869),
-       wm = Qm(44935),
-       Im = Qm(44851),
-       Em = Qm(44890),
-       Bm = Qm(42456),
-       pm = Qm(1523);
- 
-     function lm(mm) {
-       let {
-         badge: xm,
-         snapshot: Qm,
-         context: Xm,
-         shownKey: Om,
-         onShowTier: gm,
- ... (358 more removed lines; see GitHub link above)
+       apply(UU) {
+         const pU = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const EU of UU.Xd) {
+           let UU = this.members.get(EU.dd);
+           if (UU || (UU = {
+               name: null,
+               settings: {}
+             }, this.members.set(EU.dd, UU), pU.added.push(EU.dd)), null !== EU.Hd && (UU.name = EU.Hd), null !== EU.sd || EU.hd.length > 0) {
+             const aU = null === EU.sd ? {} : JSON.parse(EU.sd);
+             Object.assign(UU.settings, aU);
+             for (const pU of EU.hd) delete UU.settings[pU], aU[pU] = void 0;
+             pU.settingChanges.push({
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L536-L580` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L38-L41) · [Before (L536-L580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L536-L580)

```diff
-           }), Xm.toClaim > 0 && (0, dm.jsx)("span", {
-             className: "AchievementCabinetShelfClaim",
-             title: Jm,
-             "aria-label": Jm,
-             children: Xm.toClaim.toLocaleString(um)
-           })]
-         }), (0, dm.jsx)(pm.e, {
-           level: 3,
-           surface: "panel",
-           className: "AchievementCabinetShelfItems",
-           children: am.map((mm => {
-             const xm = (0, Nm.c)(mm, gm);
-             return (0, dm.jsx)(zm, {
-               badge: mm,
-               rarities: Ym,
-               picked: mm === Km,
- ... (29 more removed lines; see GitHub link above)
+           }
+         }
+         for (const EU of UU.Dd) {
+           const UU = this.members.get(EU);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L582-L634` → after: `L43-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L43-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L43-L45) · [Before (L582-L634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L582-L634)

```diff
-           let {
-             set: Ym,
-             badges: cm
-           } = mm;
-           return (0, dm.jsxs)("div", {
-             className: "AchievementCabinetLimitedTimeGroup",
-             children: [Ym && (0, dm.jsx)("span", {
-               className: "AchievementCabinetLimitedTimeGame",
-               children: (0, Bm.y)(nm, Ym.scope)
-             }), (0, dm.jsx)(pm.e, {
-               level: 3,
-               surface: "panel",
-               className: "AchievementCabinetShelfItems",
-               children: cm.map((mm => {
-                 const xm = (0, Nm.l)(mm.face.definition);
-                 return (0, dm.jsx)(zm, {
- ... (37 more removed lines; see GitHub link above)
+           if (UU) this.members.delete(EU), pU.removed.push({
+             playerId: EU,
+             name: null !== (aU = UU.name) && void 0 !== aU ? aU : void 0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L743-L747` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L48) · [Before (L743-L747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L743-L747)

```diff
-       }), [mm, xm, Qm, Om]), {
-         spaceRef: Xm,
-         closing: nm,
-         release: gm,
-         onShelvesScroll: Ym
+         return pU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L749-L770` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L50-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L50-L51) · [Before (L749-L770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L749-L770)

```diff
-     }
- 
-     function yx(mm, xm, Qm) {
-       const am = [...mm];
-       return Qm < am.length ? [am[xm], am[Qm]] = [am[Qm], am[xm]] : am.push(...am.splice(xm, 1)), am
-     }
- 
-     function ex(mm, xm, Qm) {
-       let am;
-       if ("shelf" === xm.from) {
-         if (null === xm.badge.face.unlockedAt || "off" === Qm) return null;
-         am = function(mm, xm, Qm) {
-           const am = mm.findIndex((mm => (0, Fm.c)(xm, mm))),
-             Xm = [...mm];
-           return -1 !== am ? (Xm[am] = xm.face.key, yx(Xm, am, Qm)) : (Qm < Xm.length ? Xm[Qm] = xm.face.key : Xm.push(xm.face.key), Xm)
-         }(mm, xm.badge, Qm)
- ... (6 more removed lines; see GitHub link above)
+       has(UU) {
+         return this.members.has(UU)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L772-L791` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L53-L54) · [Before (L772-L791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L772-L791)

```diff
-       return am.length === mm.length && am.every(((xm, Qm) => xm === mm[Qm])) || am.length > Ym.g ? null : am
-     }
-     const Fx = 400,
-       bx = 8,
-       Vx = 24,
-       Dx = 48,
-       ux = .84,
-       Px = 50,
-       tx = "data-achievement-drop",
-       Jx = {
-         phase: "idle"
-       },
-       Ax = {
-         type: "none"
-       };
- 
- ... (4 more removed lines; see GitHub link above)
+       ids() {
+         return [...this.members.keys()]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L793` → after: `L56-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L56-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L56-L72) · [Before (L793)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L793)

```diff
-     }
+       getName(UU) {
+         var pU, aU;
+         return null !== (pU = null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.name) && void 0 !== pU ? pU : void 0
+       }
+       getSettings(UU) {
+         var pU;
+         return null === (pU = this.members.get(UU)) || void 0 === pU ? void 0 : pU.settings
+       }
+       getSetting(UU, pU) {
+         var aU;
+         return null === (aU = this.members.get(UU)) || void 0 === aU ? void 0 : aU.settings[pU]
+       }
+       clear() {
+         this.members.clear()
+       }
+     };
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L796-L804` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L75) · [Before (L796-L804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L796-L804)

```diff
-       return Zx(Jx, "dragging" === mm.phase ? {
-         type: "cancel"
-       } : "pending" === mm.phase ? {
-         type: "release"
-       } : Ax)
-     }
- 
-     function ox(mm, xm, Qm) {
-       return Math.hypot(xm - mm.startX, Qm - mm.startY) > bx
+       return hU[UU]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L808-L816` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L80) · [Before (L808-L816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L808-L816)

```diff
-       return String(mm)
-     }
-     var Tx = Qm(13700);
-     const rx = 600,
-       dx = 150;
- 
-     function sx(mm, xm) {
-       var Qm, am, Xm;
-       return "off" === (Xm = null === (Qm = document.elementFromPoint(mm, xm)) || void 0 === Qm || null === (am = Qm.closest(`[${tx}]`)) || void 0 === am ? void 0 : am.getAttribute(tx)) || "row" === Xm ? Xm : null !== Xm && void 0 !== Xm && /^\d+$/.test(Xm) ? Number(Xm) : null
+       return vU.add(UU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L820-L828` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L84) · [Before (L820-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L820-L828)

```diff
-       const xm = new AbortController;
-       window.addEventListener("click", (Qm => {
-         Qm.target instanceof Node && mm.contains(Qm.target) && (Qm.preventDefault(), Qm.stopPropagation()), xm.abort()
-       }), {
-         capture: !0,
-         signal: xm.signal
-       }), setTimeout((() => {
-         xm.abort()
-       }), rx)
+       vU.callEach(UU, "a roster listener")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L831-L1223` → after: `L87-L92`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L87-L92)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L87-L92) · [Before (L831-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L831-L1223)

```diff
-     function fx(mm, xm, Qm, am, Xm, Om, nm) {
-       let gm, Ym = Jx,
-         cm = 0,
-         Km = 0,
-         ym = null,
-         em = {
-           x: mm.clientX,
-           y: mm.clientY
-         },
-         Fm = !1,
-         bm = !1;
-       const Vm = new AbortController,
-         Dm = mm.target instanceof Node && mm.target !== xm ? mm.target : null;
-       null === Dm || void 0 === Dm || Dm.addEventListener("touchmove", Xm, {
-         passive: !1,
-         signal: Vm.signal
- ... (377 more removed lines; see GitHub link above)
+     function MU() {
+       const UU = new Map;
+       for (const pU of sU.ids()) {
+         const aU = sU.getName(pU),
+           EU = sU.getSetting(pU, "hideNameSeed");
+         void 0 !== aU && void 0 !== EU && null !== EU && UU.set(aU, EU)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1225-L1337` → after: `L94-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR94) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L94-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L94-L98) · [Before (L1225-L1337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1225-L1337)

```diff
-     }
-     const Ux = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
-       Nx = .6,
-       wx = 120,
-       Ix = "creatorGames";
- 
-     function Ex(mm, xm) {
-       return xm.offsetHeight + (parseFloat(getComputedStyle(mm).rowGap) || 0)
-     }
- 
-     function Bx(mm) {
-       let {
-         snapshot: xm,
-         context: Qm,
-         openOnKey: Om = null,
-         tabsInMenuBar: bm
- ... (97 more removed lines; see GitHub link above)
+       EU.c.replaceAll(UU)
+     }(0, HU.p)(XU.eb, (UU => {
+       const pU = (0, dU.f)(XU.eb, UU);
+       if (void 0 === pU) return;
+       const aU = pU.Xd.some((UU => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1339-L1340` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L100-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L100-L101) · [Before (L1339-L1340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1339-L1340)

```diff
-             set: xm,
-             summary: Qm
+             dd: pU,
+             Hd: aU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1342-L1494` → after: `L103-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR103) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L103-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L103-L117) · [Before (L1342-L1494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1342-L1494)

```diff
-           return {
-             value: xm.scope,
-             icon: Qm.mastered ? "crown" : xm.scope === gm._ ? "user" : "gamepad",
-             label: (0, Bm.y)(Vm, xm.scope)
-           }
-         }));
-       (0, Xx.f)(xm).length > 0 && vx.push({
-         value: Ix,
-         icon: "hammer",
-         label: Vm("achievements:creatorGames")
-       });
-       const cx = (0, em.e)({
-           pages: vx.map((mm => mm.value)),
-           bodyRef: Pm,
-           innerRef: tm,
-           tabsRef: km,
- ... (137 more removed lines; see GitHub link above)
+           return null !== aU && sU.has(pU) && sU.getName(pU) !== aU
+         })),
+         {
+           added: EU,
+           removed: cU,
+           settingChanges: HU
+         } = sU.apply(pU),
+         hU = new Set;
+       for (const XU of HU)
+         for (const UU in XU.settings) hU.add(UU);
+       const DU = aU || EU.length > 0 || cU.length > 0;
+       (DU || hU.has("hideNameSeed")) && MU(), nU({
+         kind: "roster",
+         members: DU,
+         settings: hU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1496-L1553` → after: `L119-L133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L119-L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L119-L133) · [Before (L1496-L1553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1496-L1553)

```diff
-     }
-   },
-   44953: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => ym,
-       g: () => Km,
-       i: () => cm
-     });
-     var am = Qm(54),
-       Xm = Qm(1469),
-       Om = Qm(1934),
-       nm = Qm(44875),
-       gm = Qm(42456),
-       Ym = Qm(1375);
- 
-     function cm(mm) {
- ... (42 more removed lines; see GitHub link above)
+     })), (0, HU.p)(XU.S, (UU => {
+       const pU = (0, dU.f)(XU.S, UU);
+       if (void 0 !== pU) {
+         for (const {
+             CX: UU,
+             rX: aU,
+             TX: EU
+           }
+           of pU) hU[UU] = {
+           ...hU[UU],
+           [aU]: EU
+         };
+         nU({
+           kind: "cosmetics",
+           updates: pU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1555-L1669` → after: `L135-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR135) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L135-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L135-L139) · [Before (L1555-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1555-L1669)

```diff
-       }) : null
-     }
- 
-     function ym(mm) {
-       let {
-         snapshot: xm,
-         claims: Qm,
-         className: am,
-         failedClassName: nm
-       } = mm;
-       const {
-         t: gm,
-         selectedLanguage: Km
-       } = (0, Xm.A)(), ym = cm("all"), em = xm.claimable.length;
-       return 0 === em ? null : (0, Ym.jsxs)(Ym.Fragment, {
-         children: [(0, Ym.jsx)(Om.l, {
- ... (99 more removed lines; see GitHub link above)
+       }
+     })), (0, HU.i)((() => {
+       sU.clear(), hU = {}, EU.c.clear(), nU({
+         kind: "reset",
+         resume: !1
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1671-L1711` → after: `L141-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L141-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L141-L144) · [Before (L1671-L1711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1671-L1711)

```diff
-     }));
- 
-     function Dm(mm) {
-       let {
-         view: xm
-       } = mm;
-       const {
-         t: Qm,
-         selectedLanguage: am
-       } = (0, nm.A)(), Xm = null === xm.unlockedAt;
-       return (0, em.jsxs)(gm.e, {
-         level: 2,
-         surface: Xm ? "panel" : "card",
-         className: Om()("AchievementRow", {
-           Locked: Xm
-         }),
- ... (25 more removed lines; see GitHub link above)
+     })), (0, HU.l)((() => {
+       sU.clear(), nU({
+         kind: "reset",
+         resume: !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1713` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L146) · [Before (L1713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1713)

```diff
-     }
+     }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1715-L1717` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L148-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L148-L150) · [Before (L1715-L1717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1715-L1717)

```diff
-   44917: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Km
+   56617: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       packetTapSource: () => AU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1719-L1725` → after: `L152-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L152-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L152-L158) · [Before (L1719-L1725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1719-L1725)

```diff
-     var am = Qm(1349),
-       Xm = Qm.n(am),
-       Om = Qm(42005),
-       nm = Qm(1469),
-       gm = Qm(1835),
-       Ym = Qm(42456),
-       cm = Qm(1375);
+     var EU = aU(2791),
+       cU = aU(44920),
+       XU = aU(8660),
+       dU = aU(45322),
+       HU = aU(42927),
+       sU = aU(28),
+       hU = (aU(1846), aU(43353), aU(8668));
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1728-L1850` → after: `L161-L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L161-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L161-L179) · [Before (L1728-L1850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1728-L1850)

```diff
-       let {
-         level: xm,
-         totalXp: Qm,
-         wide: am = !1
-       } = mm;
-       const {
-         t: Km,
-         selectedLanguage: ym
-       } = (0, nm.A)();
-       if (!Om.b) return null;
-       const em = ym.code,
-         Fm = (0, Ym.V)(Km, em, xm);
-       let bm;
-       return am ? bm = Fm : void 0 !== Qm && (bm = Km("achievements:xp", {
-         xp: Qm.toLocaleString(em)
-       })), (0, cm.jsxs)("div", {
- ... (107 more removed lines; see GitHub link above)
+       const pU = UU.host(),
+         aU = [],
+         EU = [NaN, NaN, NaN];
+       let XU = Number.MAX_SAFE_INTEGER,
+         dU = !1;
+       if (null !== pU && void 0 !== pU && pU.isCoreRunning)
+         if (pU.api.readPosition(pU.api.localId, EU)) {
+           dU = pU.chunks.isLoaded(EU[0], EU[1], EU[2]);
+           const UU = pU.api.apiView;
+           XU = Math.max(Math.abs(cU.x.localVel(UU, 0, 0)), Math.abs(cU.x.localVel(UU, 0, 1)), Math.abs(cU.x.localVel(UU, 0, 2))), dU || aU.push("the player's chunk isn't stored")
+         } else aU.push("the local player hasn't spawned");
+       else aU.push("no game session");
+       const HU = UU.header();
+       let DU = !0;
+       if (UU.rendererBound()) {
+         var vU, AU;
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1852-L1865` → after: `L181-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L181-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L181-L192) · [Before (L1852-L1865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1852-L1865)

```diff
-     }
-   },
-   44964: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => nm,
-       f: () => Om
-     });
-     var am = Qm(5261);
- 
-     function Xm(mm, xm) {
-       let Qm = 0;
-       for (const Om in mm.unlocks) {
-         var Xm;
-         (null === (Xm = (0, am.m)(Om)) || void 0 === Xm ? void 0 : Xm.scope) === xm && Qm++
+       const nU = dU ? 0 : 1;
+       return {
+         gameState: sU.e.get("gameState"),
+         playerChunkReady: dU,
+         pendingChunks: nU,
+         pendingByQueue: {
+           playerChunk: nU
+         },
+         sceneReady: DU,
+         notReady: aU,
+         playerPosition: EU,
+         playerSpeed: XU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L1871-L2063` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L206-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L206-L208) · [Before (L1871-L2063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L1871-L2063)

```diff
-       const {
-         creatorSet: xm
-       } = mm, Qm = [];
-       if (xm) {
-         const {
-           scope: Om,
-           name: nm
-         } = xm.game, gm = xm.achievements.map((xm => {
-           const Qm = (0, am.h)(Om, xm.id),
-             Xm = Object.hasOwn(mm.unlocks, Qm) ? mm.unlocks[Qm] : null,
-             nm = Object.hasOwn(mm.counters, Qm) ? mm.counters[Qm] : 0;
-           return {
-             key: Qm,
-             scope: Om,
-             id: xm.id,
-             title: xm.title,
- ... (177 more removed lines; see GitHub link above)
+       const pU = () => {
+           const UU = (0, HU.j)();
+           return null !== UU && void 0 !== UU && UU.isCoreRunning ? UU : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L2065-L2073` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L210) · [Before (L2065-L2073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L2065-L2073)

```diff
-         Fm = async mm => {
-           if (mm.length > 0) {
-             const Qm = await xm.claim(mm);
-             em((mm => ({
-               ...mm,
-               claimed: [...mm.claimed, ...Qm]
-             })))
-           }
-         };
+         aU = [0, 0, 0];
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L2075-L2078` → after: `L212-L223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L212-L223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L212-L223) · [Before (L2075-L2078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L2075-L2078)

```diff
-         snapshot: ym,
-         saveShowcase: async mm => {
-           const Qm = await xm.saveShowcase(mm);
-           em((mm => ({
+         loadState: () => {
+           const aU = DU({
+               host: HU.j,
+               ...UU
+             }),
+             EU = pU(),
+             [XU, dU, sU] = aU.playerPosition;
+           let hU = 0;
+           if (EU && Number.isFinite(XU) && Number.isFinite(dU) && Number.isFinite(sU))
+             for (const [UU, pU, HU] of vU) EU.chunks.isLoaded(XU + UU * cU.K, dU + pU * cU.K, sU + HU * cU.K) || hU++;
+           else hU = 1;
+           return {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L2080-L2081` → after: `L225-L235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L225-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L225-L235) · [Before (L2080-L2081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L2080-L2081)

```diff
-             showcase: Qm
-           })))
+             pendingChunks: hU,
+             pendingByQueue: {
+               ...aU.pendingByQueue,
+               toRequest: hU,
+               pending: 0
+             }
+           }
+         },
+         ticksRun: () => {
+           var pU, aU;
+           return null !== (pU = null === (aU = UU.header()) || void 0 === aU ? void 0 : aU.tickIndex) && void 0 !== pU ? pU : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L2083-L2087` → after: `L237-L244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L237-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L237-L244) · [Before (L2083-L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L2083-L2087)

```diff
-         claims: {
-           claim: Fm,
-           claimAll: () => {
-             var mm;
-             return Fm(null !== (mm = null === ym || void 0 === ym ? void 0 : ym.claimable) && void 0 !== mm ? mm : [])
+         pose: () => {
+           const UU = pU();
+           if (null === UU || void 0 === UU || !UU.api.readPosition(UU.api.localId, aU)) return null;
+           const EU = UU.api.apiView;
+           return {
+             p: [aU[0], aU[1], aU[2]],
+             h: cU.x.heading(EU, 0),
+             pi: cU.x.pitch(EU, 0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L2135-L2141` → after: `L247-L251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L247-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L247-L251) · [Before (L2135-L2141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L2135-L2141)

```diff
-         tm = mm => {
-           var xm;
-           const am = Qm.current,
-             Xm = cm.current.get(mm);
-           void 0 !== Xm && (!0 !== (null === (xm = um.current) || void 0 === xm ? void 0 : xm.call(um, Xm)) && (null === Xm.previousElementSibling ? am.scrollTop = 0 : Xm.scrollIntoView({
-             block: "start"
-           })), Fm.current = am.scrollTop)
+         eye: () => {
+           const UU = pU();
+           if (!UU) return null;
+           const aU = UU.api.apiView;
+           return [cU.x.PUU(aU, 0, 0), cU.x.PUU(aU, 0, 1), cU.x.PUU(aU, 0, 2)]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L2143-L2144` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L253-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L253-L255) · [Before (L2143-L2144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L2143-L2144)

```diff
-         Jm = () => {
-           null !== em.current && tm(em.current)
+         look: UU => {
+           const aU = pU();
+           return !!aU && (aU.clientApi.turnCamera([UU[0], UU[1], UU[2]], 0), !0)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L2146-L2158` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L257-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L257-L260) · [Before (L2146-L2158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L2146-L2158)

```diff
-         Am = () => {
-           const mm = Qm.current,
-             am = mm.getBoundingClientRect().top,
-             Xm = xm.map((mm => {
-               var xm, Qm;
-               return (null !== (xm = null === (Qm = cm.current.get(mm)) || void 0 === Qm ? void 0 : Qm.getBoundingClientRect().top) && void 0 !== xm ? xm : 1 / 0) - am
-             })),
-             Om = null === gm && mm.scrollTop + mm.clientHeight >= mm.scrollHeight - 1;
-           Vm(xm[function(mm, xm) {
-             if (xm) return mm.length - 1;
-             const Qm = mm.findLastIndex((mm => mm <= 1));
-             return Math.max(0, Qm)
-           }(Xm, Om)])
+         move: UU => {
+           var aU;
+           const EU = pU();
+           return null !== (aU = null === EU || void 0 === EU ? void 0 : EU.padMove(UU.x, UU.y, UU.speed, UU.headingOffset, UU.padBits, 0)) && void 0 !== aU && aU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L2160-L2179` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L262-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L262-L264) · [Before (L2160-L2179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L2160-L2179)

```diff
-         Zm = () => {
-           null !== em.current && (Pm(null), Am())
-         };
-       (0, am.useLayoutEffect)((() => {
-         null === em.current || xm.includes(em.current) || Zm()
-       })), (0, am.useLayoutEffect)((() => {
-         const mm = em.current;
-         null !== mm && (null === gm || xm.indexOf(gm) < xm.indexOf(mm)) && tm(mm)
-       }), [nm]), (0, am.useEffect)((() => {
-         const mm = new ResizeObserver(Jm);
-         return mm.observe(Qm.current), mm.observe(Xm.current), () => {
-           mm.disconnect()
-         }
-       }), []);
-       const km = (0, am.useRef)(new Map);
-       return {
- ... (4 more removed lines; see GitHub link above)
+         blockAt: (UU, aU, EU) => {
+           const cU = pU();
+           return cU ? cU.chunks.fH(UU, aU, EU) : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L2181-L2186` → after: `L266-L270`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L266-L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L266-L270) · [Before (L2181-L2186)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L2181-L2186)

```diff
-         placeHeld: Jm,
-         sectionRef: mm => {
-           let xm = km.current.get(mm);
-           return void 0 === xm && (xm = xm => {
-             xm ? cm.current.set(mm, xm) : cm.current.delete(mm)
-           }, km.current.set(mm, xm)), xm
+         roomPlayers: () => dU.f.ids().length,
+         otherPlayerNames: () => {
+           var UU;
+           const aU = null === (UU = pU()) || void 0 === UU ? void 0 : UU.api.localId;
+           return dU.f.ids().filter((UU => +UU !== aU)).map((UU => dU.f.getName(UU))).filter((UU => !!UU))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L2188-L2201` → after: `L272-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L272-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/354.js#L272-L275) · [Before (L2188-L2201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/354.js#L2188-L2201)

```diff
-         scrollerProps: {
-           onScroll: () => {
-             null === em.current ? Am() : Math.abs(Qm.current.scrollTop - Fm.current) > 1 && Zm()
-           },
-           onClick: mm => {
-             var xm;
-             null !== (xm = Om.current) && void 0 !== xm && xm.contains(mm.target) || Zm()
-           },
-           onFocus: mm => {
-             var xm;
-             const Qm = null === em.current ? null : cm.current.get(em.current);
-             !Qm || Qm.contains(mm.target) || null !== (xm = Om.current) && void 0 !== xm && xm.contains(mm.target) || Zm()
-           }
-         }
+         clientOption: UU => EU.e.values[UU],
+         onTicks: UU => (0, XU.F)((pU => {
+           pU > 0 && UU()
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/355.js#L4)

```diff
-   44972: (mm, xm, Qm) => {
+   45379: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L9) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L9)

```diff
-       AchievementsMenuBody: () => rm,
-       AchievementsTabCount: () => Am,
-       AchievementsTabShown: () => Sm,
-       default: () => km
+       iconPackKib: () => AU,
+       loadIconPack: () => sU,
+       packedBlockTexture: () => DU,
+       packedItemSprite: () => vU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L11-L29` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L11-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/355.js#L11-L15) · [Before (L11-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/355.js#L11-L29)

```diff
-     Qm(42402);
-     var am = Qm(54),
-       Xm = Qm(454),
-       Om = Qm(1351),
-       nm = Qm(1469),
-       gm = Qm(1969),
-       Ym = Qm(44834),
-       cm = Qm(44831),
-       Km = Qm(44945),
-       ym = Qm(44953),
-       em = Qm(44917),
-       Fm = Qm(44955),
-       bm = Qm(44926),
-       Vm = Qm(42472),
-       Dm = Qm(44975),
-       um = Qm(39542),
- ... (3 more removed lines; see GitHub link above)
+     let EU = null,
+       cU = null,
+       XU = null;
+     const dU = new Map,
+       HU = new Set;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L32-L46` → after: `L18-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L18-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/355.js#L18-L43) · [Before (L32-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/355.js#L32-L46)

```diff
-       var mm, xm;
-       const {
-         t: Qm,
-         selectedLanguage: am
-       } = (0, nm.A)(), {
-         claimable: Xm
-       } = (0, cm.f)(), Om = (0, cm.i)(), gm = (0, Vm.usePlayerAchievements)(Om ? null : bm.d), Ym = (0, bm.e)("loaded" === gm.status ? gm.response : null, null), Km = Om ? Xm.length : null !== (mm = null === (xm = Ym.snapshot) || void 0 === xm ? void 0 : xm.claimable.length) && v … [truncated]
-       return 0 === Km ? null : (0, tm.jsx)("span", {
-         className: "AchievementsTabCount",
-         role: "img",
-         "aria-label": Qm("achievements:toClaim", {
-           count: Km.toLocaleString(ym)
-         }),
-         children: Km > Jm ? `${Jm.toLocaleString(ym)}+` : Km.toLocaleString(ym)
-       })
+       const UU = "static/media/iconpack.edc28d1e9c454a49.bin";
+       return XU ??= (async () => {
+         const pU = await fetch(`${aU.p}${UU}`, {
+           priority: "low"
+         });
+         if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
+         const XU = await pU.blob(),
+           dU = new DataView(await XU.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           HU = JSON.parse(await XU.slice(4, 4 + dU).text());
+         let sU = 4 + dU;
+         const hU = UU => {
+             const pU = new Map;
+             for (const [aU, EU] of UU) pU.set(aU, {
+               start: sU,
+               end: sU + EU
+             }), sU += EU;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L59-L82` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L46-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/355.js#L46-L63) · [Before (L59-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/355.js#L59-L82)

```diff
-     function km() {
-       const mm = (0, cm.f)(),
-         xm = !0 === mm.hidden;
-       (0, am.useEffect)((() => {
-         xm && Om.d.openPage(Xm.r.SETTINGS)
-       }), [xm]);
-       const Qm = (0, cm.i)(),
-         nm = (0, Fm.d)(),
-         [Ym] = (0, am.useState)(Dm.c);
-       (0, am.useEffect)((() => {
-         (0, gm.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, Dm.b)()
-       }), []);
-       const Km = (0, Vm.usePlayerAchievements)(Qm ? null : bm.d),
-         ym = (0, bm.e)("loaded" === Km.status ? Km.response : null, bm.c);
- ... (8 more removed lines; see GitHub link above)
+     function hU(UU, pU, aU) {
+       if (null === aU) return null;
+       const XU = `${UU}/${pU}`;
+       if (null === EU || null === cU) return HU.add(XU), aU;
+       const sU = dU.get(XU);
+       if (void 0 !== sU) return sU;
+       const hU = cU[UU].get(pU);
+       if (void 0 === hU || HU.has(XU)) return aU;
+       const DU = URL.createObjectURL(EU.slice(hU.start, hU.end, "image/png"));
+       return dU.set(XU, DU), DU
+     }
+ 
+     function DU(UU, pU) {
+       return hU("blocks", UU, pU)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L86-L189` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/355.js#L67) · [Before (L86-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/355.js#L86-L189)

```diff
-       const {
-         t: mm
-       } = (0, nm.A)();
-       return (0, tm.jsx)(um.d, {
-         className: "AchievementsMenu",
-         children: (0, tm.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, tm.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: (0, tm.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: mm("achievements:loadFailed")
-             })
-           })
-         })
-       })
- ... (88 more removed lines; see GitHub link above)
+       return null === EU ? 0 : Math.round(EU.size / 1024)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L4-L6)

```diff
-   44981: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       BloxdInformation: () => bm
+   45519: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => wp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L8-L10` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L8) · [Before (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L8-L10)

```diff
-     var am = Qm(7907),
-       Xm = Qm(1469),
-       Om = Qm(54),
+     var EU = aU(76),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L12-L17` → after: `L10-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L10-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L10-L26) · [Before (L12-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L12-L17)

```diff
-       gm = Qm(1934),
-       Ym = Qm(822),
-       cm = Qm(1835),
-       Km = Qm(1375);
-     const ym = (0, Om.lazy)((() => Promise.all([Qm.e(193), Qm.e(714)]).then((() => Qm(10970))))),
-       em = (0, Om.lazy)((() => Qm.e(196).then((() => Qm(10988)))));
+       XU = aU(1423),
+       dU = aU.n(XU),
+       HU = aU(5324),
+       sU = aU(43092),
+       hU = aU(1609),
+       DU = aU(40115),
+       vU = aU(2378),
+       AU = aU(45521),
+       nU = aU(45461),
+       MU = aU(2018),
+       KU = aU(1906),
+       VU = aU(1932),
+       bU = aU(45529),
+       CU = aU(45454),
+       rU = aU(428),
+       TU = aU(139);
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L19` → after: `L28-L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L28-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L28-L75) · [Before (L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L19)

```diff
-     function Fm() {
+     function WU(UU, pU, aU) {
+       const EU = (0, TU.c)(UU.achHeld, pU);
+       if (!EU) return null;
+       const cU = EU.achNamed.map((pU => UU.achFriends[pU]));
+       null !== EU.achWith && (cU.push(UU.achFriends[EU.achWith]), cU.sort(((UU, pU) => UU.achName.localeCompare(pU.achName))));
+       const XU = UU => qU(UU, aU),
+         dU = cU.some(XU),
+         HU = dU ? EU.achCount - 1 : EU.achCount;
+       if (0 === HU) return null;
+       return {
+         count: HU,
+         named: cU.filter((UU => !XU(UU))).slice(0, fU),
+         others: dU
+       }
+     }
+ 
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L21-L52` → after: `L77-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L77-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L77-L147) · [Before (L21-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L21-L52)

```diff
-         className: "LegalText",
-         children: [(0, Km.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, Km.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, Km.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, Km.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, Km.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
-         }), (0, Km.jsx)("h3", {
- ... (16 more removed lines; see GitHub link above)
+         className: "AchievementFriendsLine",
+         children: [(0, ZU.jsxs)("span", {
+           className: "AchievementFriendsLineCount",
+           children: [(0, ZU.jsx)(VU.d, {
+             name: "user-group"
+           }), BU(XU, fU.toLocaleString(HU.code), 1 === fU, KU.others)]
+         }), rU.length > 0 && (0, ZU.jsxs)("span", {
+           className: dU()("AchievementFriendsLineNames", {
+             AchievementFriendsLineEveryone: null !== CU
+           }),
+           children: [rU.map((UU => (0, ZU.jsx)(uU, {
+             friend: UU
+           }, UU.achName))), TU > 0 && (0, ZU.jsx)("button", {
+             type: "button",
+             className: "AchievementFriendsLineMore",
+             disabled: AU === aU,
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L54-L58` → after: `L149-L208`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R149) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L149-L208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L149-L208) · [Before (L54-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L54-L58)

```diff
-         }), (0, Km.jsx)("p", {
-           children: "A: Typically, only the first reporter will receive the reward."
-         }), (0, Km.jsx)("p", {
-           children: (0, Km.jsx)("b", {
-             children: "Q: What is out of scope?"
+         },
+         children: pU.achName
+       })
+     }
+ 
+     function YU(UU) {
+       return {
+         isError: !1,
+         name: UU.achName,
+         urlId: UU.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: rU.b,
+         location: {
+           status: "offline"
+         }
+ ... (44 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L60-L71` → after: `L210-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L210-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L210-L240) · [Before (L60-L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L60-L71)

```diff
-         }), (0, Km.jsxs)("p", {
-           children: ["A:", (0, Km.jsxs)("ul", {
-             children: [(0, Km.jsx)("li", {
-               children: "Social engineering / phishing"
-             }), (0, Km.jsx)("li", {
-               children: "DDoS attacks. If an attack requires a large number of computers to hit our servers with packets, it is out of scope. However, if a single computer/script can execute the attack, it is in scope of this programme."
-             }), (0, Km.jsx)("li", {
-               children: "Use of stolen credentials"
-             }), (0, Km.jsx)("li", {
-               children: "Data that is already public or user-supplied (e.g. usernames, chat, etc)"
-             }), (0, Km.jsx)("li", {
-               children: "Non-security related bugs - please report in #report-a-bug in our discord"
+         }), (0, ZU.jsxs)("div", {
+           ref: zU,
+           className: "AchievementCabinetDetailHead",
+           tabIndex: -1,
+           children: [(0, ZU.jsx)(NU.d, {
+             className: "AchievementCabinetDetailIcon",
+             scope: rU.scope,
+             id: rU.id,
+             locked: fU,
+             hidden: rU.hidden
+           }), (0, ZU.jsxs)("div", {
+             className: "AchievementCabinetDetailHeading",
+             children: [(0, ZU.jsx)("span", {
+               className: "AchievementCabinetDetailTitle",
+               children: (0, jU.K)(AU, rU)
+             }), (0, ZU.jsxs)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L74-L79` → after: `L243-L287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L243-L287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L243-L287) · [Before (L74-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L74-L79)

```diff
-         }), (0, Km.jsx)("p", {
-           children: (0, Km.jsx)("b", {
-             children: "Q: I'm banned in Bloxd, am I still eligible to submit exploits through this program?"
-           })
-         }), (0, Km.jsx)("p", {
-           children: "A: Yes, as long as you follow the rules laid out with respect to the exploit you are reporting. I.e. don't abuse or share the exploit, etc."
+         }), (WU || null !== lU) && (0, ZU.jsxs)("p", {
+           className: "AchievementCabinetDetailDescription",
+           children: [WU, null !== lU && (0, ZU.jsx)(yU, {
+             text: lU
+           })]
+         }), (0, ZU.jsx)(tU, {
+           view: rU
+         }), RU && (0, ZU.jsx)(iU.c, {
+           rarity: RU
+         }), null !== rU.companion && (0, ZU.jsxs)("span", {
+           className: "AchievementCabinetDetailCompanion",
+           children: [(0, ZU.jsx)(VU.d, {
+             name: "user-group"
+           }), AU("achievements:earnedWith", {
+             name: rU.companion
+           })]
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L84` → after: `L292-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L292-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L292-L394) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L84)

```diff
-     function bm() {
+     function tU(UU) {
+       let {
+         view: pU
+       } = UU;
+       const {
+         t: aU,
+         selectedLanguage: EU
+       } = (0, hU.J)();
+       return null !== pU.unlockedAt ? (0, ZU.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: pU.undated ? aU("achievements:earned") : aU("achievements:unlockedOn", {
+           date: (0, jU.b)(EU.code, pU.unlockedAt)
+         })
+       }) : pU.hidden ? (0, ZU.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: aU("achievements:secretProgress")
+ ... (87 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L87-L94` → after: `L397-L416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L397-L416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L397-L416) · [Before (L87-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L87-L94)

```diff
-       } = (0, Xm.A)(), [xm, Qm] = (0, Om.useState)("partnersAndCredits"), bm = {
-         partnersAndCredits: {
-           title: nm.featureFlags.usePartnerLinks ? mm("homePage:partnersAndCredits") : mm("homePage:credits"),
-           content: (0, Km.jsxs)(Km.Fragment, {
-             children: [(0, Km.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: nm.featureFlags.usePartnerLinks ? mm("homePage:partnersAndCredits") : mm("homePage:credits")
-             }), nm.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+       } = (0, hU.J)(), [dU, HU] = (0, EU.useState)(!1), DU = (0, GU.f)(), [vU, AU] = (0, EU.useState)(null), bU = UU => (0, nU.b)(pU, UU), CU = aU.showcase.some(bU), rU = !CU && aU.showcase.length >= sU.f;
+       return (0, ZU.jsxs)(ZU.Fragment, {
+         children: [(0, ZU.jsx)(KU.g, {
+           tooltipInner: XU("achievements:showcaseFull"),
+           hideTooltip: !rU,
+           children: (0, ZU.jsxs)(MU.V, {
+             className: "AchievementCabinetDetailAction",
+             active: CU,
+             disabled: rU || dU || DU,
+             onClick: () => {
+               const UU = pU.face.key;
+               HU(!0), AU(null), cU(CU ? aU.showcase.filter((UU => !bU(UU))) : [...aU.showcase, UU]).catch((pU => {
+                 console.warn("Couldn't save the achievement showcase", pU), AU(UU)
+               })).finally((() => {
+                 HU(!1)
+               }))
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L97-L103` → after: `L453-L639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L453-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L453-L639) · [Before (L97-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L97-L103)

```diff
-         bloxdIngameRules: {
-           title: mm("homePage:bloxdIngameRules"),
-           content: (0, Km.jsxs)(Km.Fragment, {
-             children: [(0, Km.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: mm("homePage:bloxdIngameRules")
-             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+         children: [(0, ZU.jsxs)("span", {
+           className: "AchievementCabinetBadgeTile",
+           children: [(0, ZU.jsx)(NU.d, {
+             scope: AU.scope,
+             id: AU.id,
+             locked: null === AU.unlockedAt,
+             hidden: AU.hidden,
+             lockBadge: !1
+           }), VU && (0, ZU.jsx)("span", {
+             className: dU()("AchievementCabinetBadgeClaim", {
+               Here: VU.here
+             })
+           }), HU && (0, ZU.jsx)("span", {
+             className: "AchievementCabinetBadgeEndsIn",
+             children: (0, jU.H)(DU, vU.code, HU)
+           }), MU && (0, ZU.jsx)("span", {
+ ... (171 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L106-L110` → after: `L687-L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L687-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L687-L833) · [Before (L106-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L106-L110)

```diff
-         privacyPolicy: {
-           title: mm("homePage:privacyPolicy"),
-           content: (0, Km.jsx)(Om.Suspense, {
-             fallback: (0, Km.jsx)(am.d, {}),
-             children: (0, Km.jsx)(ym, {})
+         children: (0, ZU.jsx)(VU.d, {
+           name: pU < 0 ? "caret-left" : "caret-right"
+         })
+       })
+     }
+     var Xp = aU(45555);
+     const dp = "Held";
+ 
+     function Hp(UU, pU, aU) {
+       const EU = UU.scrollHeight - pU.offsetHeight - aU;
+       return UU.scrollTop + UU.clientHeight - EU
+     }
+ 
+     function sp(UU) {
+       return UU.classList.contains(dp)
+     }
+ ... (131 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L113-L117` → after: `L982-L1089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R982) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L982-L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L982-L1089) · [Before (L113-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L113-L117)

```diff
-         termsOfService: {
-           title: mm("homePage:termsOfService"),
-           content: (0, Km.jsx)(Om.Suspense, {
-             fallback: (0, Km.jsx)(am.d, {}),
-             children: (0, Km.jsx)(em, {})
+         fU = UU => {
+           switch (UU.type) {
+             case "none":
+               return;
+             case "wait":
+               return void(HU = setTimeout((() => {
+                 WU({
+                   type: "hold"
+                 })
+               }), bp));
+             case "release":
+               return void TU(!1);
+             case "pickUp":
+               return Bp.f.play("badgePickedUp"), vU = Gp(pU), XU().pickUp(aU), CU(UU.x, UU.y), void(hU = requestAnimationFrame((UU => {
+                 DU = UU, rU(UU)
+               })));
+ ... (92 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L120-L122` → after: `L1172-L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R1172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L1172-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L1172-L1275) · [Before (L120-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L120-L122)

```diff
-         securityExploitBounties: {
-           title: mm("homePage:securityExploitBounties"),
-           content: (0, Km.jsx)(Fm, {})
+         cancel: vU
+       }), nU = UU.join("\n"), {
+         cancel: MU
+       } = AU;
+       (0, EU.useEffect)((() => {
+         MU(), clearTimeout(DU.current), XU(null), HU(null)
+       }), [nU, MU]);
+       const KU = pU => null === cU ? null : Vp(UU, cU, pU),
+         VU = UU => ({
+           [qp]: zp(UU),
+           onDragOver: pU => {
+             pU.currentTarget.contains(pU.target) && (pU.stopPropagation(), null !== KU(UU) ? (pU.preventDefault(), pU.dataTransfer.dropEffect = "move", HU(UU)) : HU(null))
+           },
+           onDragLeave: pU => {
+             Qp(pU) && HU((pU => pU === UU ? null : pU))
+           },
+ ... (88 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L124` → after: `L1277-L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R1277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L1277-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L1277-L1430) · [Before (L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L124)

```diff
-       };
+       }), [dU, HU, sU, XU]);
+       const DU = (0, EU.useRef)(null);
+       return (0, EU.useLayoutEffect)((() => {
+         if (null === aU) return;
+         const UU = DU.current;
+         if (DU.current = XU, !1 !== UU || !XU) return;
+         const pU = HU.current,
+           EU = sU.current,
+           cU = hU.current,
+           dU = null === cU || void 0 === cU ? void 0 : cU.querySelector(".AchievementCabinetBadge.Picked");
+         if (pU && EU && cU && dU) {
+           const UU = dU.getBoundingClientRect(),
+             aU = cU.getBoundingClientRect().top - UU.top;
+           aU > 0 && aU < gp(pU, EU) + UU.height && (cU.scrollTop -= aU)
+         }
+       }), [HU, sU, hU, XU, aU]), XU
+ ... (138 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L126-L138` → after: `L1432-L1448`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L1432-L1448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L1432-L1448) · [Before (L126-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L126-L138)

```diff
-         className: "BloxdInformation",
-         children: [(0, Km.jsxs)("div", {
-           className: "BloxdInformationSectionList",
-           children: [Object.keys(bm).map((am => (0, Km.jsx)(gm._, {
-             active: xm === am,
-             onClick: () => {
-               Qm(am)
-             },
-             children: mm(bm[am].title)
-           }, am))), nm.featureFlags.usePartnerLinks && (0, Km.jsx)(Km.Fragment, {
-             children: (0, Km.jsxs)(gm._, {
-               onClick: () => {
-                 window.open("https://www.crazygames.com/c/io")
+         ref: WU,
+         className: dU()("AchievementCabinetView", {
+           SheetOpen: yU && null !== dp
+         }),
+         children: [!MU && (0, ZU.jsx)(Ep, {
+           tabs: sp,
+           onPick: Dp
+         }), (0, ZU.jsxs)("div", {
+           className: "AchievementCabinetPanes",
+           children: [(0, ZU.jsxs)("div", {
+             ...YU.off(),
+             ref: TU,
+             className: "AchievementCabinetShelvesColumn",
+             children: [IU && vp, (0, ZU.jsx)("div", {
+               ...hp.scrollerProps,
+               onScroll: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L140-L142` → after: `L1450-L1789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R1450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L1450-L1789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/356.js#L1450-L1789) · [Before (L140-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/356.js#L140-L142)

```diff
-               children: [(0, Km.jsx)(cm.d, {
-                 name: "arrow-up-right-from-square"
-               }), " Crazy Games"]
+               ref: CU,
+               className: dU()("AchievementCabinetShelves", {
+                 MoreBelow: zU
+               }),
+               children: (0, ZU.jsxs)("div", {
+                 ref: rU,
+                 className: "AchievementCabinetShelvesInner",
+                 children: [MU && (0, ZU.jsx)(DU.c, {
+                   tabs: sp,
+                   value: hp.lit,
+                   ariaLabel: KU("achievementsTab:name"),
+                   reselectable: !0,
+                   onChange: Dp,
+                   rowRef: qU
+                 }), !IU && vp, SU.map((UU => {
+                   let {
+ ... (324 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/357.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/357.js#L4)

```diff
-   44985: (mm, xm, Qm) => {
+   45559: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/357.js#L6-L9) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/357.js#L6-L7)

```diff
-       blankPhotoCode: () => Ym,
-       reportBlankPhoto: () => cm
+       AchievementsMenuBody: () => PU,
+       AchievementsTabCount: () => fU,
+       AchievementsTabShown: () => RU,
+       default: () => qU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L9-L13` → after: `L11-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L11-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/357.js#L11-L29) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/357.js#L9-L13)

```diff
-     var am = Qm(2469),
-       Xm = Qm(1588),
-       Om = Qm(89),
-       nm = Qm(950),
-       gm = Qm(7530);
+     aU(43047);
+     var EU = aU(76),
+       cU = aU(467),
+       XU = aU(1428),
+       dU = aU(1609),
+       HU = aU(2038),
+       sU = aU(45428),
+       hU = aU(45423),
+       DU = aU(45519),
+       vU = aU(45529),
+       AU = aU(45488),
+       nU = aU(45538),
+       MU = aU(45499),
+       KU = aU(43099),
+       VU = aU(45568),
+       bU = aU(40111),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L15-L16` → after: `L31-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L31-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/357.js#L31-L82) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/357.js#L15-L16)

```diff
-     function Ym(mm, xm, Qm, am, Xm) {
-       return `${mm}-${xm}-${null===Qm?"noloss":Qm>=am?"loss_photo":`loss_${(0,gm.i)(am-Qm)}`}-${Xm}`
+     function fU() {
+       var UU, pU;
+       const {
+         t: aU,
+         selectedLanguage: EU
+       } = (0, dU.J)(), {
+         claimable: cU
+       } = (0, hU.f)(), XU = (0, hU.g)(), HU = (0, KU.usePlayerAchievements)(XU ? null : MU.f), sU = (0, MU.g)("loaded" === HU.status ? HU.response : null, null), DU = XU ? cU.length : null !== (UU = null === (pU = sU.snapshot) || void 0 === pU ? void 0 : pU.claimable.length) && v … [truncated]
+       return 0 === DU ? null : (0, rU.jsx)("span", {
+         className: "AchievementsTabCount",
+         role: "img",
+         "aria-label": aU("achievements:toClaim", {
+           count: DU.toLocaleString(vU)
+         }),
+         children: DU > TU ? `${TU.toLocaleString(vU)}+` : DU.toLocaleString(vU)
+       })
+ ... (36 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L19-L24` → after: `L85-L189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L85-L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/357.js#L85-L189) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/357.js#L19-L24)

```diff
-     function cm(mm, xm, Qm, gm) {
-       var cm, Km;
-       const ym = (0, Om.getOperatingSystem)(),
-         em = "ios" === ym ? `ios_${(0,nm.c)()}` : ym,
-         Fm = Ym(null !== (cm = null === (Km = (0, Xm.vb)().gameRender()) || void 0 === Km ? void 0 : Km.renderer) && void 0 !== cm ? cm : "unknown", em, gm, Qm, xm);
-       (0, am.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${mm} times on ${(0,Om.getBrowserName)()}, then ${xm}`), Fm)
+     function lU() {
+       const {
+         t: UU
+       } = (0, dU.J)();
+       return (0, rU.jsx)(bU.c, {
+         className: "AchievementsMenu",
+         children: (0, rU.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, rU.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: (0, rU.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: UU("achievements:loadFailed")
+             })
+           })
+         })
+ ... (89 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/358.js#L4)

```diff
-   45620: (mm, xm, Qm) => {
+   45571: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/358.js#L6) · [Before (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/358.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => km,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => Dm,
-       chromiumMajorOf: () => tm,
-       pageGpuClass: () => Jm,
-       resetStaleWebGpuOff: () => Zm,
-       scheduleWebGpuOffReset: () => Sm,
-       webGpuOffResetSkip: () => Pm
+       BloxdInformation: () => MU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L14-L42` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L8-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/358.js#L8-L17) · [Before (L14-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/358.js#L14-L42)

```diff
-     var am = Qm(454),
-       Xm = Qm(2278),
-       Om = Qm(936),
-       nm = Qm(89),
-       gm = Qm(822),
-       Ym = Qm(785),
-       cm = Qm(790),
-       Km = Qm(32),
-       ym = Qm(774),
-       em = Qm(6702),
-       Fm = Qm(1036),
-       bm = Qm(1027),
-       Vm = Qm(42137);
-     const Dm = {
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
- ... (13 more removed lines; see GitHub link above)
+     var EU = aU(8060),
+       cU = aU(1609),
+       XU = aU(76),
+       dU = aU(106),
+       HU = aU(2018),
+       sU = aU(871),
+       hU = aU(1932),
+       DU = aU(1455);
+     const vU = (0, XU.lazy)((() => Promise.all([aU.e(194), aU.e(716)]).then((() => aU(11121))))),
+       AU = (0, XU.lazy)((() => aU.e(197).then((() => aU(11130)))));
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L44-L86` → after: `L19-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L19-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/358.js#L19-L81) · [Before (L44-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/358.js#L44-L86)

```diff
-     function Pm(mm) {
-       if (mm.override()) return "override";
-       if (mm.heldBack()) return "webgl_holdback";
-       const xm = mm.os();
-       if ("ios" === xm) return "ios";
-       if ("windows" === xm) {
-         const xm = mm.chromiumMajor();
-         if (null !== xm && xm <= um) return "win_old_chromium"
-       }
-       if (!0 === mm.stored(ym.V)) return "intel_gen9";
-       const Qm = mm.stored(ym.W);
-       if (!0 === Qm || mm.oldIntelSeen()) return "old_intel";
-       const am = mm.stored(ym.U);
-       if ("string" === typeof am || !0 === am) return "gpu_class_verdict";
-       if (!0 === mm.stored(ym.Z)) return "webgl_family";
-       const Xm = mm.gpuClass();
- ... (27 more removed lines; see GitHub link above)
+     function nU() {
+       return (0, DU.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, DU.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, DU.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, DU.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, DU.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, DU.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (47 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L90-L110` → after: `L85-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L85-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/358.js#L85-L95) · [Before (L90-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/358.js#L90-L110)

```diff
-       var mm;
-       const xm = (0, Ym.m)();
-       return "windows" === (0, nm.getOperatingSystem)() ? null === xm ? null : (0, Om.w)(xm) : (0, Om.u)(null !== (mm = null === xm || void 0 === xm ? void 0 : xm.vendor) && void 0 !== mm ? mm : "")
-     }
-     const Am = 2592e6;
- 
-     function Zm() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, Vm.R)(),
-           heldBack: () => Fm.e,
-           os: nm.getOperatingSystem,
-           chromiumMajor: () => {
-             var mm;
-             const xm = null === (mm = navigator.userAgentData) || void 0 === mm ? void 0 : mm.brands;
-             return tm(navigator.userAgent, xm)
-           },
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: UU
+       } = (0, cU.J)(), [pU, aU] = (0, XU.useState)("partnersAndCredits"), MU = {
+         partnersAndCredits: {
+           title: dU.featureFlags.usePartnerLinks ? UU("homePage:partnersAndCredits") : UU("homePage:credits"),
+           content: (0, DU.jsxs)(DU.Fragment, {
+             children: [(0, DU.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: dU.featureFlags.usePartnerLinks ? UU("homePage:partnersAndCredits") : UU("homePage:credits")
+             }), dU.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L112-L129` → after: `L97-L122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L97-L122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/358.js#L97-L122) · [Before (L112-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/358.js#L112-L129)

```diff
-         xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const Qm = Km.f.getItem(am._c);
-       if (null !== Qm) return function(mm, xm) {
-         if ("object" !== typeof mm || null === mm) return null;
-         const {
-           at: Qm,
-           reset: am
-         } = mm;
-         if (!0 !== am || "number" !== typeof Qm || !Number.isFinite(Qm) || xm - Qm >= Am) return null;
-         return `after:${(0,bm.g)(xm-Qm)}`
-       }(Qm, xm);
-       const Xm = !1 === Km.f.getItem(am.Uc) && "nostamp" === (0, bm.i)(!1, xm);
-       if (Xm) {
-         let xm;
-         try {
-           xm = Pm(mm)
- ... (2 more removed lines; see GitHub link above)
+         bloxdIngameRules: {
+           title: UU("homePage:bloxdIngameRules"),
+           content: (0, DU.jsxs)(DU.Fragment, {
+             children: [(0, DU.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: UU("homePage:bloxdIngameRules")
+             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+           })
+         },
+         privacyPolicy: {
+           title: UU("homePage:privacyPolicy"),
+           content: (0, DU.jsx)(XU.Suspense, {
+             fallback: (0, DU.jsx)(EU.b, {}),
+             children: (0, DU.jsx)(vU, {})
+           })
+         },
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L139-L155` → after: `L125-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L125-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/358.js#L125-L152) · [Before (L139-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/358.js#L139-L155)

```diff
-       return Km.f.setItem(am._c, Om), Xm ? "reset" : null
-     }
-     const km = 2e4;
-     let om = !1;
- 
-     function Sm() {
-       om || (om = !0, setTimeout((() => {
-         try {
-           const mm = Zm();
-           null !== mm && (0, Xm.d)({
-             id: "device.webgpu_off_reset",
-             value: mm
-           })
-         } catch (mm) {
-           console.error("The WebGPU setting's off reset failed", mm)
-         }
- ... (1 more removed lines; see GitHub link above)
+       return (0, DU.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, DU.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(MU).map((EU => (0, DU.jsx)(HU.V, {
+             active: pU === EU,
+             onClick: () => {
+               aU(EU)
+             },
+             children: UU(MU[EU].title)
+           }, EU))), dU.featureFlags.usePartnerLinks && (0, DU.jsx)(DU.Fragment, {
+             children: (0, DU.jsxs)(HU.V, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, DU.jsx)(hU.d, {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L7) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L6)

```diff
-   45676: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       reportOffGameLoss: () => bm
+   45575: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       blankPhotoCode: () => sU,
+       reportBlankPhoto: () => hU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L8-L22` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/359.js#L9-L13) · [Before (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/359.js#L8-L22)

```diff
-     var am = Qm(2501),
-       Xm = Qm(7541),
-       Om = Qm(7530),
-       nm = Qm(32),
-       gm = Qm(1189),
-       Ym = Qm(6936),
-       cm = Qm(2469),
-       Km = Qm(941);
-     const ym = 5,
-       em = "offGameLosses";
-     const Fm = {
-       rust_webgpu: "WebGPU",
-       rust_webgl2: "WebGL",
-       rust_webgl1: "older WebGL"
-     };
+     var EU = aU(2526),
+       cU = aU(1715),
+       XU = aU(106),
+       dU = aU(1002),
+       HU = aU(7674);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L24-L59` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/359.js#L15-L16) · [Before (L24-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/359.js#L24-L59)

```diff
-     function bm(mm) {
-       var xm;
-       const Qm = (0, gm.s)(),
-         Om = function() {
-           const mm = nm.i.getItem(em);
-           return "string" === typeof(null === mm || void 0 === mm ? void 0 : mm.visit) && "number" === typeof mm.losses ? {
-             visit: mm.visit,
-             losses: mm.losses
-           } : null
-         }(),
-         bm = "lost" === mm.what,
-         Dm = bm ? Qm : null !== (xm = null === Om || void 0 === Om ? void 0 : Om.visit) && void 0 !== xm ? xm : null;
-       if (null === Dm) return;
-       const um = ((null === Om || void 0 === Om ? void 0 : Om.visit) === Dm ? Om.losses : 0) + (bm ? 1 : 0);
-       if (bm && nm.i.setItem(em, {
-           visit: Dm,
- ... (20 more removed lines; see GitHub link above)
+     function sU(UU, pU, aU, EU, cU) {
+       return `${UU}-${pU}-${null===aU?"noloss":aU>=EU?"loss_photo":`loss_${(0,HU.d)(EU-aU)}`}-${cU}`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L62-L63` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/359.js#L19-L24) · [Before (L62-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/359.js#L62-L63)

```diff
-     function Vm(mm) {
-       return "lost" === mm.what && void 0 !== mm.browserMessage ? (0, Om.u)(!1, mm.browserMessage, "destroyed" === mm.reason) : ""
+     function hU(UU, pU, aU, HU) {
+       var hU, DU;
+       const vU = (0, XU.getOperatingSystem)(),
+         AU = "ios" === vU ? `ios_${(0,dU.b)()}` : vU,
+         nU = sU(null !== (hU = null === (DU = (0, cU.Bb)().gameRender()) || void 0 === DU ? void 0 : DU.renderer) && void 0 !== hU ? hU : "unknown", AU, HU, aU, pU);
+       (0, EU.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${UU} times on ${(0,XU.getBrowserName)()}, then ${pU}`), nU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/360.js#L4)

```diff
-   54682: (mm, xm, Qm) => {
+   46290: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/360.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/360.js#L6)

```diff
-       default: () => am
+       RESET_AFTER_PICK_MS: () => qU,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => VU,
+       chromiumMajorOf: () => rU,
+       pageGpuClass: () => TU,
+       resetStaleWebGpuOff: () => fU,
+       scheduleWebGpuOffReset: () => RU,
+       webGpuOffResetSkip: () => CU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L9-L63` → after: `L28-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L28-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/360.js#L28-L155) · [Before (L9-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/360.js#L9-L63)

```diff
-       welcome: Qm.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: Qm.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: Qm.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: Qm.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: Qm.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: Qm.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: Qm.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: Qm.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: Qm.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: Qm.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: Qm.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: Qm.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: Qm.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: Qm.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: Qm.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: Qm.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+         win_old_chromium: "skip:win_old_chromium",
+         intel_gen9: "skip:intel_gen9",
+         old_intel: "skip:old_intel",
+         gpu_class_verdict: "skip:gpu_class_verdict",
+         webgl_family: "skip:webgl_family",
+         nv: "skip:gpu_class",
+         windows_intel_unprobed: "skip:windows_intel_unprobed",
+         windows_qualcomm: "skip:windows_qualcomm",
+         vega_igpu: "skip:vega_igpu",
+         unread: "skip:unread"
+       },
+       bU = 134;
+ 
+ ... (112 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/361.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/361.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L7)

```diff
-   55005: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       harnessPackFiles: () => nm,
-       harnessPresetPack: () => gm
+   46337: (UU, pU, aU) => {
+     aU.d(pU, {
+       reportOffGameLoss: () => VU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L9-L14` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L8-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/361.js#L8-L25) · [Before (L9-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/361.js#L9-L14)

```diff
-     const am = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function Xm(mm) {
-       return [{
-         path: "pack.wgsl",
-         source: (await mm).default
-       }]
+     var EU = aU(2551),
+       cU = aU(7683),
+       XU = aU(7674),
+       dU = aU(6692),
+       HU = aU(43),
+       sU = aU(1274),
+       hU = aU(7081),
+       DU = aU(2526),
+       vU = aU(996);
+     const AU = 5,
+       nU = "offGameLosses";
+ 
+     function MU() {
+       const UU = HU.j.getItem(nU);
+       return "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.visit) && "number" === typeof UU.losses ? {
+         visit: UU.visit,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L17-L51` → after: `L28-L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L28-L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/361.js#L28-L30) · [Before (L17-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/361.js#L17-L51)

```diff
-       water: () => Xm(Promise.resolve().then((function() {
-         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw mm.code = "MODULE_NOT_FOUND", mm
-       }))),
-       sway: () => Xm(Promise.resolve().then((function() {
-         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw mm.code = "MODULE_NOT_FOUND", mm
-       }))),
-       crack: () => Xm(Promise.resolve().then((function() {
-         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw mm.code = "MODULE_NOT_FOUND", mm
-       }))),
-       vivid: () => Xm(Promise.resolve().then((function() {
-         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw mm.code = "MODULE_NOT_FOUND", mm
-       }))),
- ... (19 more removed lines; see GitHub link above)
+       rust_webgpu: "WebGPU",
+       rust_webgl2: "WebGL",
+       rust_webgl1: "older WebGL"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L55-L58` → after: `L34-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L34-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/361.js#L34-L58) · [Before (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/361.js#L55-L58)

```diff
-       return "swizzle" === mm ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: am
-       }]) : Om[mm]()
+       var pU;
+       const aU = (0, sU.x)(),
+         XU = MU(),
+         dU = "lost" === UU.what,
+         hU = dU ? aU : null !== (pU = null === XU || void 0 === XU ? void 0 : XU.visit) && void 0 !== pU ? pU : null;
+       if (null === hU) return;
+       const KU = ((null === XU || void 0 === XU ? void 0 : XU.visit) === hU ? XU.losses : 0) + (dU ? 1 : 0);
+       if (dU && HU.j.setItem(nU, {
+           visit: hU,
+           losses: KU
+         }), KU > AU) return;
+       const VU = hU === aU ? null : hU,
+         rU = pU => {
+           var aU;
+           const EU = {
+             gpuFamily: null !== (aU = (0, vU.i)()) && void 0 !== aU ? aU : "",
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L60-L67` → after: `L60-L68`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L60-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/361.js#L60-L68) · [Before (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/361.js#L60-L67)

```diff
-     async function gm() {
-       const [{
-         checkShaderPackPreset: mm
-       }, {
-         loadShaderPackPreset: xm,
-         toStoredPreset: am
-       }] = await Promise.all([Qm.e(362).then((() => Qm(55009))), Qm.e(203).then((() => Qm(11086)))]);
-       return mm(new URLSearchParams(location.search)), am(await xm("low"), null, "low")
+ 
+     function bU(UU) {
+       const pU = null === UU.backend ? "3D graphics" : KU[UU.backend],
+         aU = "lost" === UU.what && "hidden" === UU.page ? ", page hidden" : "";
+       return `${pU} ${UU.what} ${"home"===UU.place?"at home":"on the loading screen"}${aU}${!0===UU.idle?", tab idle":""}${(0,hU.b)()}${(0,hU.m)()}${(0,dU.k)()}`
+     }
+ 
+     function CU(UU) {
+       return "lost" === UU.what && void 0 !== UU.browserMessage ? (0, XU.k)(!1, UU.browserMessage, "destroyed" === UU.reason) : ""
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/362.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/362.js#L4)

```diff
-   55009: (mm, xm, Qm) => {
+   55297: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/362.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/362.js#L6-L7)

```diff
-       checkShaderPackPreset: () => Xm,
-       parseShaderPack: () => Om
+       default: () => EU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L9-L35` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L8-L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/362.js#L8-L63) · [Before (L9-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/362.js#L9-L35)

```diff
-     var am = Qm(6485);
- 
-     function Xm(mm) {
-       if (!mm.has("shaderPackPreset")) return;
-       if (null === (0, am.s)(mm)) throw new Error(`Unknown shaderPackPreset "${mm.get("shaderPackPreset")}" - use ${am.c.join(", ")}`);
-       const xm = (0, am.k)(mm);
-       if (void 0 !== xm) throw new Error(`shaderPackPreset= runs its own pack: drop ${xm}`)
-     }
- 
-     function Om(mm) {
-       var xm;
-       const Qm = mm.get("shaderPackUrl"),
-         Xm = null !== (xm = mm.get("shaderPackMode")) && void 0 !== xm ? xm : "strict";
-       if (null === Qm) {
-         if (mm.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
- ... (11 more removed lines; see GitHub link above)
+     const EU = {
+       welcome: aU.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: aU.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: aU.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: aU.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: aU.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: aU.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: aU.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: aU.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: aU.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: aU.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: aU.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: aU.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: aU.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: aU.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: aU.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 1. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/363.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/363.js#L4)

```diff
-   55031: (mm, xm, Qm) => {
+   55633: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/363.js#L6-L7) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/363.js#L6-L9)

```diff
-       fetchAndDecode: () => gm,
-       gunzipped: () => nm,
-       moduleBuild: () => Om,
-       reportDataLoadFailureLater: () => Ym
+       harnessPackFiles: () => dU,
+       harnessPresetPack: () => HU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11-L12` → after: `L9-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L9-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/363.js#L9-L52) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/363.js#L11-L12)

```diff
-     var am = Qm(451);
-     const Xm = "[bloxd-wasm-client]";
+     const EU = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function cU(UU) {
+       return [{
+         path: "pack.wgsl",
+         source: (await UU).default
+       }]
+     }
+     const XU = {
+       water: () => cU(Promise.resolve().then((function() {
+         var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw UU.code = "MODULE_NOT_FOUND", UU
+       }))),
+       sway: () => cU(Promise.resolve().then((function() {
+         var UU = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw UU.code = "MODULE_NOT_FOUND", UU
+       }))),
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L15-L23` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L55-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/363.js#L55-L58) · [Before (L15-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/363.js#L15-L23)

```diff
-       const xm = {
-         wasm: "unknown",
-         client: String(am.c)
-       };
-       try {
-         var Qm;
-         xm.wasm = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.Ye()) && void 0 !== Qm ? Qm : xm.wasm
-       } catch {}
-       return xm
+       return "swizzle" === UU ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: EU
+       }]) : XU[UU]()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L25-L67` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L60-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/363.js#L60-L67) · [Before (L25-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/363.js#L25-L67)

```diff
-     async function nm(mm) {
-       if (mm.length < 2 || 31 !== mm[0] || 139 !== mm[1]) return mm;
-       if ("undefined" === typeof DecompressionStream) {
-         const {
-           ungzip: xm
-         } = await Qm.e(334).then((() => Qm(43068)));
-         return xm(mm)
-       }
-       const xm = new Blob([mm]).stream().pipeThrough(new DecompressionStream("gzip"));
-       return new Uint8Array(await new Response(xm).arrayBuffer())
-     }
-     async function gm(mm, xm) {
-       let Qm;
-       try {
-         Qm = await mm()
-       } catch (am) {
- ... (27 more removed lines; see GitHub link above)
+     async function HU() {
+       const [{
+         checkShaderPackPreset: UU
+       }, {
+         loadShaderPackPreset: pU,
+         toStoredPreset: EU
+       }] = await Promise.all([aU.e(364).then((() => aU(55635))), aU.e(204).then((() => aU(11259)))]);
+       return UU(new URLSearchParams(location.search)), EU(await pU("low"), null, "low")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/364.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/364.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582)

#### 1. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/364.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/364.js#L4)

```diff
-   55069: (mm, xm, Qm) => {
+   55635: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/364.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/364.js#L6)

```diff
-       default: () => Oa
+       checkShaderPackPreset: () => cU,
+       parseShaderPack: () => XU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L8-L459` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/364.js#L9) · [Before (L8-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/364.js#L8-L459)

```diff
-     var am = Qm(55078),
-       Xm = Qm(55119),
-       Om = Qm(55123),
-       nm = Qm(54),
-       gm = Qm(63),
-       Ym = Qm(55142),
-       cm = Qm(55150),
-       Km = Qm(8491),
-       ym = Qm(55154),
-       em = Qm(2653),
-       Fm = Qm(55161),
-       bm = Qm(55175),
-       Vm = Qm.n(bm),
-       Dm = Qm(55132),
-       um = Qm(55139),
-       Pm = Qm(1949),
- ... (436 more removed lines; see GitHub link above)
+     var EU = aU(6598);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L462-L568` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/364.js#L12-L15) · [Before (L462-L568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/364.js#L462-L568)

```diff
-       var xm;
-       return JSON.stringify(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.map((mm => {
-         let {
-           callback: xm,
-           state: Qm,
-           runs: am,
-           errors: Xm,
-           ms: Om,
-           fresh: nm,
-           perSecond: gm,
-           agoMs: Ym
-         } = mm;
-         return [xm, Qm, am, Xm, Vx(Om), nm, bx(gm), null === Ym ? null : Dx(Ym)]
-       }))) && void 0 !== xm ? xm : null)
-     }
- 
- ... (91 more removed lines; see GitHub link above)
+       if (!UU.has("shaderPackPreset")) return;
+       if (null === (0, EU.r)(UU)) throw new Error(`Unknown shaderPackPreset "${UU.get("shaderPackPreset")}" - use ${EU.c.join(", ")}`);
+       const pU = (0, EU.j)(UU);
+       if (void 0 !== pU) throw new Error(`shaderPackPreset= runs its own pack: drop ${pU}`)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L946-L965` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L20-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/364.js#L20-L24) · [Before (L946-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/364.js#L946-L965)

```diff
-       return null === (Qm = cQ(mm, xm)) || void 0 === Qm ? void 0 : Qm.line
-     }
- 
-     function yQ(mm, xm) {
-       const Qm = cQ(mm.code, xm);
-       if (!Qm) return;
-       const am = mm.code.indexOf("\n", mm.code.indexOf("\n", Qm.end) + 1),
-         Xm = -1 === am ? mm.code.length : am;
-       for (const [Om, nm] of mm.closingBrace)
-         if (Om >= Qm.end && Om < Xm) return {
-           from: Om,
-           to: nm
-         }
-     }
- 
-     function eQ(mm, xm, Qm, am) {
- ... (4 more removed lines; see GitHub link above)
+       const aU = UU.get("shaderPackUrl"),
+         cU = null !== (pU = UU.get("shaderPackMode")) && void 0 !== pU ? pU : "strict";
+       if (null === aU) {
+         if (UU.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L967-L988` → after: `L26-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L26-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/364.js#L26-L29) · [Before (L967-L988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/364.js#L967-L988)

```diff
-       if (Qm !== ex.h && !Xm.has(Qm)) return;
-       const Om = mm.logCalls.filter((mm => {
-         if (null !== mm.literal && !xm.startsWith(`"${mm.literal}`)) return !1;
-         for (const [xm, am] of Xm)
-           if (xm !== Qm && mm.pos > am.from && mm.pos < am.to) return !1;
-         return !0
-       }));
-       return 1 === Om.length ? Om[0].line : void 0
-     }
- 
-     function FQ(mm) {
-       var xm;
-       const Qm = mm.runs.at(-1);
-       return "pending" === (null === Qm || void 0 === Qm ? void 0 : Qm.verdict) ? null : null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : 0
-     }
- 
- ... (6 more removed lines; see GitHub link above)
+       if ("lite" !== UU.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
+       if (!dU(cU)) throw new Error(`Unknown shaderPackMode "${cU}" - use strict or allow`);
+       const XU = (0, EU.m)(UU);
+       if (void 0 !== XU) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${XU.trim()}`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L990-L1619` → after: `L31-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L31-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/364.js#L31-L32) · [Before (L990-L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/364.js#L990-L1619)

```diff
-         line: xm,
-         kind: am ? "error" : "log",
-         anchor: Qm,
-         ...void 0 !== mm.callback ? {
-           callback: mm.callback
-         } : {},
-         text: am ? (0, OQ.e)(mm.text).text : mm.text,
-         raw: mm.text,
-         count: mm.count,
-         lastAt: mm.lastAt,
-         emptyValue: am && /\b(?:undefined|null)\b/.test(mm.text),
-         entryIds: [mm.id]
-       }
-     }
- 
-     function DQ(mm) {
- ... (614 more removed lines; see GitHub link above)
+         url: aU,
+         mode: cU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L1650-L2093` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/364.js#L37) · [Before (L1650-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/364.js#L1650-L2093)

```diff
-       let {
-         isLobbyCode: xm,
-         code: Qm,
-         onChange: gm,
-         canEditCode: em,
-         setTemporaryMessage: bm,
-         onEscape: Sm,
-         showTooltips: qm,
-         lightMode: zm,
-         collabState: Cm,
-         onRemoteDocChange: Rm,
-         files: Hm,
-         activePath: mx,
-         pluginName: Qx,
-         pluginFile: ax,
-         pluginSource: Xx,
- ... (428 more removed lines; see GitHub link above)
+       return "strict" === UU || "allow" === UU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/365.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/365.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L12` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L9) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L12)

```diff
-   55078: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => hx,
-       e: () => ox,
-       f: () => Px,
-       g: () => Ym,
-       k: () => Ux,
-       o: () => cm,
-       p: () => ex
+   55657: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       fetchAndDecode: () => HU,
+       gunzipped: () => dU,
+       moduleBuild: () => XU,
+       reportDataLoadFailureLater: () => sU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L14-L14963` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L11-L12) · [Before (L14-L14963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L14-L14963)

```diff
-     var am = Qm(55085),
-       Xm = Qm(55090),
-       Om = Qm(55103);
-     class nm {
-       constructor(mm, xm, Qm, am) {
-         this.state = mm, this.pos = xm, this.explicit = Qm, this.view = am, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(mm) {
-         let xm = (0, Om.gb)(this.state).resolveInner(this.pos, -1);
-         for (; xm && mm.indexOf(xm.name) < 0;) xm = xm.parent;
-         return xm ? {
-           from: xm.from,
-           to: this.pos,
-           text: this.state.sliceDoc(xm.from, this.pos),
-           type: xm.type
-         } : null
- ... (14934 more removed lines; see GitHub link above)
+     var EU = aU(463);
+     const cU = "[bloxd-wasm-client]";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L14966-L15223` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L15-L17) · [Before (L14966-L15223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L14966-L15223)

```diff
-       let xm = Object.create(null);
-       for (let Qm in mm) {
-         let am = mm[Qm];
-         Array.isArray(am) || (am = [am]);
-         for (let mm of Qm.split(" "))
-           if (mm) {
-             let Qm = [],
-               Xm = 2,
-               Om = mm;
-             for (let xm = 0;;) {
-               if ("..." == Om && xm > 0 && xm + 3 == mm.length) {
-                 Xm = 1;
-                 break
-               }
-               let am = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Om);
-               if (!am) throw new RangeError("Invalid path: " + mm);
- ... (242 more removed lines; see GitHub link above)
+       const pU = {
+         wasm: "unknown",
+         client: String(EU.b)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L15225-L15370` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L19-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L19-L23) · [Before (L15225-L15370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L15225-L15370)

```diff
-     for (let Gm in sm) {
-       let mm = sm[Gm];
-       mm instanceof Om && (mm.name = Gm)
-     }
-     ym([{
-       tag: sm.link,
-       class: "tok-link"
-     }, {
-       tag: sm.heading,
-       class: "tok-heading"
-     }, {
-       tag: sm.emphasis,
-       class: "tok-emphasis"
-     }, {
-       tag: sm.strong,
-       class: "tok-strong"
- ... (130 more removed lines; see GitHub link above)
+       try {
+         var aU;
+         pU.wasm = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.cn()) && void 0 !== aU ? aU : pU.wasm
+       } catch {}
+       return pU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L15372-L15440` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L25-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L25-L31) · [Before (L15372-L15440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L15372-L15440)

```diff
-     const Vm = 50;
- 
-     function Dm(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm.selection.iy,
-         am = Qm.map((mm => bm(xm, mm.from).block));
-       if (!am.every((mm => mm))) return null;
-       let Xm = Qm.map(((mm, Qm) => function(mm, xm, Qm, am) {
-         let Xm, Om, {
-             open: nm,
-             close: gm
-           } = xm,
-           Ym = mm.sliceDoc(Qm - Vm, Qm),
-           cm = mm.sliceDoc(am, am + Vm),
-           Km = /\s*$/.exec(Ym)[0].length,
-           ym = /^\s*/.exec(cm)[0].length,
-           em = Ym.length - Km;
- ... (53 more removed lines; see GitHub link above)
+     async function dU(UU) {
+       if (UU.length < 2 || 31 !== UU[0] || 139 !== UU[1]) return UU;
+       if ("undefined" === typeof DecompressionStream) {
+         const {
+           ungzip: pU
+         } = await aU.e(336).then((() => aU(43656)));
+         return pU(UU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L15442` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L33-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L33-L34) · [Before (L15442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L15442)

```diff
-       return null
+       const pU = new Blob([UU]).stream().pipeThrough(new DecompressionStream("gzip"));
+       return new Uint8Array(await new Response(pU).arrayBuffer())
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L15444-L15492` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L36-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L36-L40) · [Before (L15444-L15492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L15444-L15492)

```diff
- 
-     function um(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm.selection.iy,
-         am = [],
-         Xm = -1;
-       mm: for (let {
-           from: Om,
-           to: nm
-         }
-         of Qm) {
-         let mm, Qm = am.length,
-           gm = 1e9;
-         for (let Ym = Om; Ym <= nm;) {
-           let Qm = xm.doc.lineAt(Ym);
-           if (void 0 == mm && (mm = bm(xm, Qm.from).line, !mm)) continue mm;
-           if (Qm.from > Xm && (Om == nm || nm > Qm.from)) {
- ... (33 more removed lines; see GitHub link above)
+     async function HU(UU, pU) {
+       let aU;
+       try {
+         aU = await UU()
+       } catch (EU) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L15494-L15495` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L42-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L42-L43) · [Before (L15494-L15495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L15494-L15495)

```diff
-           changes: Qm,
-           selection: xm.selection.map(Qm, 1)
+           stage: "fetch",
+           error: EU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L15498-L15514` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L46-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L46-L49) · [Before (L15498-L15514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L15498-L15514)

```diff
-       if (1 != mm && am.some((mm => mm.comment >= 0))) {
-         let mm = [];
-         for (let {
-             line: xm,
-             comment: Qm,
-             token: Xm
-           }
-           of am)
-           if (Qm >= 0) {
-             let am = xm.from + Qm,
-               Om = am + Xm.length;
-             " " == xm.text[Om - xm.from] && Om++, mm.push({
-               from: am,
-               to: Om
-             })
-           } return {
- ... (1 more removed lines; see GitHub link above)
+       try {
+         return pU(aU) ? null : {
+           stage: "decode",
+           error: null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L15516-L15583` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L51) · [Before (L15516-L15583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L15516-L15583)

```diff
-       }
-       return null
-     }
-     const Pm = nm.e.define(),
-       tm = nm.e.define(),
-       Jm = nm.s.define(),
-       Am = nm.s.define({
-         combine: mm => (0, nm.Y)(mm, {
-           minDepth: 100,
-           newGroupDelay: 500,
-           joinToEvent: (mm, xm) => xm
-         }, {
-           minDepth: Math.max,
-           newGroupDelay: Math.min,
-           joinToEvent: (mm, xm) => (Qm, am) => mm(Qm, am) || xm(Qm, am)
-         })
- ... (52 more removed lines; see GitHub link above)
+       } catch (EU) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L15585-L15598` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR53) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L53-L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L53-L54) · [Before (L15585-L15598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L15585-L15598)

```diff
-           changes: null === (mm = this.changes) || void 0 === mm ? void 0 : mm.toJSON(),
-           mapped: null === (xm = this.mapped) || void 0 === xm ? void 0 : xm.toJSON(),
-           startSelection: null === (Qm = this.startSelection) || void 0 === Qm ? void 0 : Qm.toJSON(),
-           selectionsAfter: this.selectionsAfter.map((mm => mm.toJSON()))
-         }
-       }
-       static fromJSON(mm) {
-         return new dm(mm.changes && nm.ChangeSet.fromJSON(mm.changes), [], mm.mapped && nm.f.fromJSON(mm.mapped), mm.startSelection && nm.m.fromJSON(mm.startSelection), mm.selectionsAfter.map(nm.m.fromJSON))
-       }
-       static fromTransaction(mm, xm) {
-         let Qm = fm;
-         for (let am of mm.startState.facet(Jm)) {
-           let xm = am(mm);
-           xm.length && (Qm = Qm.concat(xm))
+           stage: "decode",
+           error: EU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L15608-L16121` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L60) · [Before (L15608-L16121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L15608-L16121)

```diff
-       let Xm = xm + 1 > Qm + 20 ? xm - Qm - 1 : 0,
-         Om = mm.slice(Xm, xm);
-       return Om.push(am), Om
-     }
- 
-     function Gm(mm, xm) {
-       return mm.length ? xm.length ? mm.concat(xm) : mm : xm
-     }
-     const fm = [],
-       hm = 200;
- 
-     function Um(mm, xm) {
-       if (mm.length) {
-         let Qm = mm[mm.length - 1],
-           am = Qm.selectionsAfter.slice(Math.max(0, Qm.selectionsAfter.length - hm));
-         return am.length && am[am.length - 1].eq(xm) ? mm : (am.push(xm), sm(mm, mm.length - 1, 1e9, Qm.setSelAfter(am)))
- ... (498 more removed lines; see GitHub link above)
+       Promise.all([aU.e(107), aU.e(311), aU.e(153), aU.e(173)]).then((() => aU(42826))).then((aU => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L16123-L16124` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L62)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L62) · [Before (L16123-L16124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L16123-L16124)

```diff
-           state: Qm,
-           dispatch: am
+           reportDataLoadFailure: cU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L16126-L16184` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L64-L66)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/365.js#L64-L66) · [Before (L16126-L16184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/365.js#L16126-L16184)

```diff
-         if (Qm.readOnly) return !1;
-         let Xm = Qm.changeByRange((xm => {
-           let {
-             from: am,
-             to: Xm
-           } = xm, Om = Qm.doc.lineAt(am), gm = !mm && am == Xm && function(mm, xm) {
-             if (/\(\)|\[\]|\{\}/.test(mm.sliceDoc(xm - 1, xm + 1))) return {
-               from: xm,
-               to: xm
-             };
-             let Qm, am = (0, Ym.gb)(mm).resolveInner(xm),
-               Xm = am.childBefore(xm),
-               Om = am.childAfter(xm);
-             return Xm && Om && Xm.to <= xm && Om.from >= xm && (Qm = Xm.type.prop(cm.k.closedBy)) && Qm.indexOf(Om.name) > -1 && mm.doc.lineAt(Xm.to).from == mm.doc.lineAt(Om.from).from && !/\S/.test(mm.sliceDoc(Xm.to, Om.from)) ? {
-               from: Xm.to,
-               to: Om.from
- ... (43 more removed lines; see GitHub link above)
+         cU(UU, pU, EU, XU)
+       }), (pU => {
+         console.warn(`${cU} ${UU} didn't load, and the report couldn't be sent`, EU.error, pU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/366.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/366.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L6) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L28)

```diff
-   55085: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Px,
-       f: () => fm,
-       ChangeSet: () => hm,
-       j: () => sx,
-       m: () => lm,
-       o: () => Ux,
-       s: () => Wm,
-       u: () => Gm,
-       x: () => Ox,
-       C: () => lx,
-       B: () => Mx,
-       G: () => wx,
-       J: () => Ax,
-       K: () => Hm,
- ... (9 more removed lines; see GitHub link above)
+   55707: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       default: () => fE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L30-L31` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L8-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L8-L42) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L30-L31)

```diff
-     let am = [],
-       Xm = [];
+     var EU = aU(55715),
+       cU = aU(55753),
+       XU = aU(55762),
+       dU = aU(76),
+       HU = aU(89),
+       sU = aU(55777),
+       hU = aU(55780),
+       DU = aU(8649),
+       vU = aU(55786),
+       AU = aU(2716),
+       nU = aU(55793),
+       MU = aU(55810),
+       KU = aU.n(MU),
+       VU = aU(55768),
+       bU = aU(55770),
+       CU = aU(2027),
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L33-L40` → after: `L44-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L44-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L44-L182) · [Before (L33-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L33-L40)

```diff
-     function Om(mm) {
-       if (mm < 768) return !1;
-       for (let xm = 0, Qm = am.length;;) {
-         let Om = xm + Qm >> 1;
-         if (mm < am[Om]) Qm = Om;
-         else {
-           if (!(mm >= Xm[Om])) return !0;
-           xm = Om + 1
+     function SU(UU, pU, aU, EU, cU) {
+       let XU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+       const dU = (0, fU.E)(aU),
+         HU = ZU.o.fromClass(class {
+           constructor(UU) {
+             this.view = UU, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns  … [truncated]
+               UU.docKey === dU && UU.type === fU.i.Updates && (UU.updates ? this.applyUpdates(UU.updates) : this.pull())
+             })), this.runToken = BU.n.subscribe("codeCollabRun", (UU => {
+               UU.docKey === dU && (this.queuedRuns.push({
+                 runId: UU.runId,
+                 queuedAt: Date.now()
+               }), this.sendRuns())
+             })), this.pull()
+           }
+           sendRuns() {
+             if ((0, PU.j)(this.view.state).length > 0) return;
+ ... (123 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L42` → after: `L184-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L184-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L184-L193) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L42)

```diff
-         if (xm == Qm) return !1
+         return UU
+       }
+       eq(UU) {
+         return this.colour === UU.colour && this.playerName === UU.playerName && this.showName === UU.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L55-L73` → after: `L198-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L198-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L198-L220) · [Before (L55-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L55-L73)

```diff
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? cm : Km)(mm, xm, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
- 
-     function cm(mm, xm, Qm) {
-       if (xm == mm.length) return xm;
-       xm && em(mm.charCodeAt(xm)) && Fm(mm.charCodeAt(xm - 1)) && xm--;
-       let am = ym(mm, xm);
-       for (xm += bm(am); xm < mm.length;) {
-         let Xm = ym(mm, xm);
-         if (am == gm || Xm == gm || Qm && Om(Xm)) xm += bm(Xm), am = Xm;
-         else {
-           if (!nm(Xm)) break;
-           {
-             let Qm = 0,
-               am = xm - 2;
-             for (; am >= 0 && nm(ym(mm, am));) Qm++, am -= 2;
- ... (3 more removed lines; see GitHub link above)
+       const aU = [],
+         EU = [];
+       for (const [, dU] of UU) {
+         const UU = pU - dU.lastMoved < QU;
+         if (aU.push({
+             pos: dU.head,
+             decoration: ZU.b.widget({
+               widget: new kU(dU.colour, dU.playerName, UU),
+               side: 1
+             })
+           }), dU.anchor !== dU.head) {
+           const UU = Math.min(dU.anchor, dU.head),
+             pU = Math.max(dU.anchor, dU.head);
+           EU.push({
+             from: UU,
+             to: pU,
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L76-L77` → after: `L223-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L223-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L223-L278) · [Before (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L76-L77)

```diff
-       return xm
-     }
+       const cU = new IU.E,
+         XU = [];
+       for (const dU of aU) XU.push({
+         bias: 1,
+         deco: dU.decoration,
+         from: dU.pos,
+         to: dU.pos
+       });
+       for (const dU of EU) XU.push({
+         bias: 0,
+         deco: dU.decoration,
+         from: dU.from,
+         to: dU.to
+       });
+       XU.sort(((UU, pU) => UU.from - pU.from || UU.deco.startSide - pU.deco.startSide || UU.bias - pU.bias));
+       for (const dU of XU) cU.add(dU.from, dU.to, dU.deco);
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L79-L83` → after: `L280-L329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L280-L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L280-L329) · [Before (L79-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L79-L83)

```diff
-     function Km(mm, xm, Qm) {
-       for (; xm > 0;) {
-         let am = cm(mm, xm - 2, Qm);
-         if (am < xm) return am;
-         xm--
+     function mU(UU, pU) {
+       const aU = (0, fU.E)(UU);
+       return {
+         extensions: [gU],
+         connect(UU) {
+           if (pU) {
+             const aU = pU.map((UU => tU.of({
+               playerId: UU.playerId,
+               playerName: UU.playerName,
+               colour: UU.colour,
+               anchor: UU.anchor,
+               head: UU.head,
+               lastMoved: Date.now()
+             })));
+             aU.length > 0 && UU.dispatch({
+               effects: aU
+ ... (34 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L89-L96` → after: `L334-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L334-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L334-L344) · [Before (L89-L96)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L89-L96)

```diff
-       let Qm = mm.charCodeAt(xm);
-       if (!Fm(Qm) || xm + 1 == mm.length) return Qm;
-       let am = mm.charCodeAt(xm + 1);
-       return em(am) ? am - 56320 + (Qm - 55296 << 10) + 65536 : Qm
-     }
- 
-     function em(mm) {
-       return mm >= 56320 && mm < 57344
+       if (UU === pU) return null;
+       const aU = Math.min(UU.length, pU.length);
+       let EU = 0;
+       for (; EU < aU && UU[EU] === pU[EU];) EU++;
+       let cU = 0;
+       for (; cU < aU - EU && UU[UU.length - 1 - cU] === pU[pU.length - 1 - cU];) cU++;
+       return {
+         from: EU,
+         to: UU.length - cU,
+         insert: pU.slice(EU, pU.length - cU)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L100` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L366) · [Before (L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L100)

```diff
-       return mm >= 55296 && mm < 56320
+       return UU.field(ap)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L103-L168` → after: `L369-L390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L369-L390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L369-L390) · [Before (L103-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L103-L168)

```diff
-     function bm(mm) {
-       return mm < 65536 ? 1 : 2
-     }
-     class Vm {
-       lineAt(mm) {
-         if (mm < 0 || mm > this.length) throw new RangeError(`Invalid position ${mm} in document of length ${this.length}`);
-         return this.lineInner(mm, !1, 1, 0)
-       }
-       line(mm) {
-         if (mm < 1 || mm > this.lines) throw new RangeError(`Invalid line number ${mm} in ${this.lines}-line document`);
-         return this.lineInner(mm, !0, 1, 0)
-       }
-       replace(mm, xm, Qm) {
-         [mm, xm] = om(this, mm, xm);
-         let am = [];
-         return this.decompose(0, mm, am, 2), Qm.length && Qm.decompose(0, Qm.length, am, 3), this.decompose(xm, this.length, am, 1), um.from(am, this.length - (xm - mm) + Qm.length)
- ... (50 more removed lines; see GitHub link above)
+     function Xp(UU, pU) {
+       if (!cp(UU)) return null;
+       const {
+         from: aU,
+         to: EU
+       } = UU.selection.main, cU = aU + pU.length;
+       return {
+         changes: {
+           from: aU,
+           to: EU,
+           insert: pU
+         },
+         selection: {
+           anchor: cU
+         },
+         effects: [ZU.i.scrollIntoView(cU, {
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L171-L191` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L393-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L393-L397) · [Before (L171-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L171-L191)

```diff
-     class Dm extends Vm {
-       constructor(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(mm) {
-           let xm = -1;
-           for (let Qm of mm) xm += Qm.length + 1;
-           return xm
-         }(mm);
-         super(), this.text = mm, this.length = xm
-       }
-       get lines() {
-         return this.text.length
-       }
-       get children() {
-         return null
-       }
-       lineInner(mm, xm, Qm, am) {
- ... (5 more removed lines; see GitHub link above)
+     const dp = IU.L.define(),
+       Hp = ["CodeLineFlash", "CodeLineFlashAgain"].map((UU => ZU.b.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${UU} 1500ms ease-out`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L193-L221` → after: `L399-L413`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L399-L413)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L399-L413) · [Before (L193-L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L193-L221)

```diff
-       }
-       decompose(mm, xm, Qm, am) {
-         let Xm = mm <= 0 && xm >= this.length ? this : new Dm(tm(this.text, mm, xm), Math.min(xm, this.length) - Math.max(0, mm));
-         if (1 & am) {
-           let mm = Qm.pop(),
-             xm = Pm(Xm.text, mm.text.slice(), 0, Xm.length);
-           if (xm.length <= 32) Qm.push(new Dm(xm, mm.length + Xm.length));
-           else {
-             let mm = xm.length >> 1;
-             Qm.push(new Dm(xm.slice(0, mm)), new Dm(xm.slice(mm)))
-           }
-         } else Qm.push(Xm)
-       }
-       replace(mm, xm, Qm) {
-         if (!(Qm instanceof Dm)) return super.replace(mm, xm, Qm);
-         [mm, xm] = om(this, mm, xm);
- ... (13 more removed lines; see GitHub link above)
+       }))),
+       sp = [IU.P.define({
+         create: () => ZU.b.none,
+         update(UU, pU) {
+           let aU = UU.map(pU.changes);
+           for (const EU of pU.effects)
+             if (EU.is(dp)) {
+               const UU = Hp[aU.iter().value === Hp[0] ? 1 : 0];
+               aU = null === EU.value ? ZU.b.none : ZU.b.set(UU.range(EU.value))
+             } return aU
+         },
+         provide: UU => ZU.i.Gc.from(UU)
+       }), ZU.o.fromClass(class {
+         constructor(UU) {
+           this.view = UU, this.timer = void 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L223-L249` → after: `L415-L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R415) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L415-L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L415-L420) · [Before (L223-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L223-L249)

```diff
-         return am
-       }
-       flatten(mm) {
-         for (let xm of this.text) mm.push(xm)
-       }
-       scanIdentical() {
-         return 0
-       }
-       static split(mm, xm) {
-         let Qm = [],
-           am = -1;
-         for (let Xm of mm) Qm.push(Xm), am += Xm.length + 1, 32 == Qm.length && (xm.push(new Dm(Qm, am)), Qm = [], am = -1);
-         return am > -1 && xm.push(new Dm(Qm, am)), xm
-       }
-     }
-     class um extends Vm {
- ... (11 more removed lines; see GitHub link above)
+         update(UU) {
+           UU.transactions.some((UU => UU.effects.some((UU => UU.is(dp) && null !== UU.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
+             this.view.dispatch({
+               effects: dp.of(null)
+             })
+           }), 1500))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L251-L260` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L422-L423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L422-L423) · [Before (L251-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L251-L260)

```diff
-       }
-       decompose(mm, xm, Qm, am) {
-         for (let Xm = 0, Om = 0; Om <= xm && Xm < this.children.length; Xm++) {
-           let nm = this.children[Xm],
-             gm = Om + nm.length;
-           if (mm <= gm && xm >= Om) {
-             let Xm = am & ((Om <= mm ? 1 : 0) | (gm >= xm ? 2 : 0));
-             Om >= mm && gm <= xm && !Xm ? Qm.push(nm) : nm.decompose(mm - Om, xm - Om, Qm, Xm)
-           }
-           Om = gm + 1
+         destroy() {
+           window.clearTimeout(this.timer)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L262-L289` → after: `L425-L447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R425) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L425-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L425-L447) · [Before (L262-L289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L262-L289)

```diff
-       }
-       replace(mm, xm, Qm) {
-         if ([mm, xm] = om(this, mm, xm), Qm.lines < this.lines)
-           for (let am = 0, Xm = 0; am < this.children.length; am++) {
-             let Om = this.children[am],
-               nm = Xm + Om.length;
-             if (mm >= Xm && xm <= nm) {
-               let gm = Om.replace(mm - Xm, xm - Xm, Qm),
-                 Ym = this.lines - Om.lines + gm.lines;
-               if (gm.lines < Ym >> 4 && gm.lines > Ym >> 6) {
-                 let Xm = this.children.slice();
-                 return Xm[am] = gm, new um(Xm, this.length - (xm - mm) + Qm.length)
-               }
-               return super.replace(Xm, nm, gm)
-             }
-             Xm = nm + 1
- ... (12 more removed lines; see GitHub link above)
+       })],
+       hp = 3e4;
+ 
+     function Dp(UU, pU) {
+       const aU = (0, dU.useRef)(null);
+       (0, dU.useEffect)((() => {
+         var UU;
+         (null === (UU = aU.current) || void 0 === UU ? void 0 : UU.path) !== pU && (aU.current = null)
+       }), [pU]);
+       const EU = UU => {
+         var EU;
+         const cU = aU.current;
+         if (null === UU || void 0 === UU || !UU.dom.isConnected || !cU || cU.path !== pU) return;
+         aU.current = null;
+         const {
+           pA: dU
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L291-L305` → after: `L449-L482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L449-L482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L449-L482) · [Before (L291-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L291-L305)

```diff
-         return am
-       }
-       flatten(mm) {
-         for (let xm of this.children) xm.flatten(mm)
-       }
-       scanIdentical(mm, xm) {
-         if (!(mm instanceof um)) return 0;
-         let Qm = 0,
-           [am, Xm, Om, nm] = xm > 0 ? [0, 0, this.children.length, mm.children.length] : [this.children.length - 1, mm.children.length - 1, -1, -1];
-         for (;; am += xm, Xm += xm) {
-           if (am == Om || Xm == nm) return Qm;
-           let gm = this.children[am],
-             Ym = mm.children[Xm];
-           if (gm != Ym) return Qm + gm.scanIdentical(Ym, xm);
-           Qm += gm.length + 1
+         const {
+           doc: HU
+         } = UU.state, sU = HU.line(Math.min(Math.max(cU.line, 1), HU.lines)), hU = sU.from + Math.min(null !== (EU = cU.column) && void 0 !== EU ? EU : 0, sU.length), DU = [XU.d.scrollIntoView(hU, {
+           y: "center"
+         }), ...dU ? [] : [dp.of(sU.from)]];
+         UU.dispatch({
+           selection: {
+             anchor: hU
+           },
+           effects: DU,
+           userEvent: null !== dU && void 0 !== dU && dU.placed ? "select" : void 0
+         }), !1 !== (null === dU || void 0 === dU ? void 0 : dU.focused) && UU.focus()
+       };
+       return (0, qU.c)("CodeEditorGoToLine", (pU => {
+         aU.current = pU, EU(UU.current)
+       })), (0, qU.c)("CodeEditorKeepEdits", (() => {
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L308-L330` → after: `L489-L491`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L489-L491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L489-L491) · [Before (L308-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L308-L330)

```diff
-       static from(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm.reduce(((mm, xm) => mm + xm.length + 1), -1),
-           Qm = 0;
-         for (let em of mm) Qm += em.lines;
-         if (Qm < 32) {
-           let Qm = [];
-           for (let xm of mm) xm.flatten(Qm);
-           return new Dm(Qm, xm)
-         }
-         let am = Math.max(32, Qm >> 5),
-           Xm = am << 1,
-           Om = am >> 1,
-           nm = [],
-           gm = 0,
-           Ym = -1,
-           cm = [];
- ... (7 more removed lines; see GitHub link above)
+     }
+     var vp = aU(5157),
+       Ap = aU(1609);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L332-L337` → after: `L493-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R493) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L493-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L493-L523) · [Before (L332-L337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L332-L337)

```diff
-         function ym() {
-           0 != gm && (nm.push(1 == cm.length ? cm[0] : um.from(cm, Ym)), Ym = -1, gm = cm.length = 0)
-         }
-         for (let em of mm) Km(em);
-         return ym(), 1 == nm.length ? nm[0] : new um(nm, xm)
-       }
+     function np(UU, pU) {
+       const {
+         t: aU
+       } = (0, Ap.J)();
+       (0, qU.c)("CodeEditorInsertText", (EU => {
+         let {
+           text: cU,
+           focus: XU
+         } = EU;
+         const dU = UU.current,
+           HU = null !== dU && void 0 !== dU && dU.dom.isConnected ? Xp(dU.state, cU) : null;
+         null !== dU && null !== HU ? (dU.dispatch(HU), XU && dU.focus(), setTimeout((() => {
+           dU.dom.isConnected && dU.dispatch({
+             effects: OU.of(null)
+           })
+         }), 1500)) : (0, vp.h)(cU).then((() => {
+ ... (15 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L341-L346` → after: `L528-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L528-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L528-L532) · [Before (L341-L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L341-L346)

```diff
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let Xm = 0, Om = 0, nm = !0; Om < mm.length && Xm <= am; Om++) {
-         let gm = mm[Om],
-           Ym = Xm + gm.length;
-         Ym >= Qm && (Ym > am && (gm = gm.slice(0, am - Xm)), Xm < Qm && (gm = gm.slice(Qm - Xm)), nm ? (xm[xm.length - 1] += gm, nm = !1) : xm.push(gm)), Xm = Ym + 1
+       var aU;
+       if ("ExportDeclaration" === UU.name) {
+         var EU;
+         const aU = null !== (EU = UU.getChild("FunctionDeclaration")) && void 0 !== EU ? EU : UU.getChild("VariableDeclaration");
+         return aU ? Kp(aU, pU) : []
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L348` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L534-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L534-L536) · [Before (L348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L348)

```diff
-       return xm
+       if ("FunctionDeclaration" === UU.name || "VariableDeclaration" === UU.name) return UU.getChildren("VariableDefinition");
+       const cU = "ExpressionStatement" === UU.name ? null === (aU = UU.getChild("AssignmentExpression")) || void 0 === aU ? void 0 : aU.firstChild : null;
+       return "VariableName" === (null === cU || void 0 === cU ? void 0 : cU.name) ? [cU] : "MemberExpression" === (null === cU || void 0 === cU ? void 0 : cU.name) && "globalThis." === pU(cU.from, cU.from + 11) && cU.lastChild ? [cU.lastChild] : []
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L352-L380` → after: `L540-L548`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L540-L548)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L540-L548) · [Before (L352-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L352-L380)

```diff
-       return Pm(mm, [""], xm, Qm)
-     }
-     Vm.empty = new Dm([""], 0);
-     class Jm {
-       constructor(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = xm, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [mm], this.offsets = [xm > 0 ? 1 : (mm instanceof Dm ? mm.text.length : mm.children.length) << 1]
-       }
-       nextInner(mm, xm) {
-         for (this.done = this.lineBreak = !1;;) {
-           let Qm = this.nodes.length - 1,
-             am = this.nodes[Qm],
-             Xm = this.offsets[Qm],
-             Om = Xm >> 1,
-             nm = am instanceof Dm ? am.text.length : am.children.length;
-           if (Om == (xm > 0 ? nm : 0)) {
- ... (13 more removed lines; see GitHub link above)
+       const EU = new Map;
+       for (let cU = UU.topNode.firstChild; null !== cU; cU = cU.nextSibling)
+         for (const UU of Kp(cU, pU)) {
+           const XU = pU(UU.from, UU.to);
+           aU.has(XU) && (EU.delete(XU), EU.set(XU, {
+             callback: XU,
+             from: cU.from,
+             to: cU.to
+           }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L382-L386` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L550) · [Before (L382-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L382-L386)

```diff
-       }
-       next() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return mm < 0 && (this.nextInner(-mm, -this.dir), mm = this.value.length), this.nextInner(mm, this.dir)
-       }
+       return [...EU.values()]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L388-L396` → after: `L552-L557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R552) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L552-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L552-L557) · [Before (L388-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L388-L396)

```diff
-     class Am {
-       constructor(mm, xm, Qm) {
-         this.value = "", this.done = !1, this.cursor = new Jm(mm, xm > Qm ? -1 : 1), this.pos = xm > Qm ? mm.length : 0, this.from = Math.min(xm, Qm), this.to = Math.max(xm, Qm)
-       }
-       nextInner(mm, xm) {
-         if (xm < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         mm += Math.max(0, xm < 0 ? this.pos - this.to : this.from - this.pos);
-         let Qm = xm < 0 ? this.pos - this.from : this.to - this.pos;
-         mm > Qm && (mm = Qm), Qm -= mm;
+     var bp = aU(43507);
+     const Cp = 3e3;
+ 
+     function rp(UU, pU) {
+       const aU = Math.max(1, UU.windowMs / 1e3);
+       return UU.callbacks.filter((UU => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L398-L408` → after: `L559-L584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R559) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L559-L584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L559-L584) · [Before (L398-L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L398-L408)

```diff
-           value: am
-         } = this.cursor.next(mm);
-         return this.pos += (am.length + mm) * xm, this.value = am.length <= Qm ? am : xm < 0 ? am.slice(am.length - Qm) : am.slice(0, Qm), this.done = !this.value, this
-       }
-       next() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return mm < 0 ? mm = Math.max(mm, this.from - this.pos) : mm > 0 && (mm = Math.min(mm, this.to - this.pos)), this.nextInner(mm, this.cursor.dir)
-       }
-       get lineBreak() {
-         return this.cursor.lineBreak && "" != this.value
-       }
+           callback: pU
+         } = UU;
+         return pU !== bp.j
+       })).map((UU => {
+         let {
+           callback: EU,
+           runs: cU,
+           recentRuns: XU,
+           errors: dU,
+           ms: HU,
+           lastRanAt: sU
+         } = UU;
+         const hU = null === sU ? null : Math.max(0, pU - sU),
+           DU = XU / aU;
+         let vU = "waiting";
+         return null !== hU && (vU = DU > 1 ? "running" : "ran"), {
+ ... (10 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L410-L425` → after: `L586-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L586-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L586-L588) · [Before (L410-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L410-L425)

```diff
-     class Zm {
-       constructor(mm) {
-         this.inner = mm, this.afterBreak = !0, this.value = "", this.done = !1
-       }
-       next() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           {
-             done: xm,
-             lineBreak: Qm,
-             value: am
-           } = this.inner.next(mm);
-         return xm && this.afterBreak ? (this.value = "", this.afterBreak = !1) : xm ? (this.done = !0, this.value = "") : Qm ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = am, this.afterBreak = !1), this
-       }
-       get lineBreak() {
-         return !1
-       }
+ 
+     function Tp(UU) {
+       return UU >= 10 ? 5 * Math.round(UU / 5) : Math.max(1, Math.round(UU))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L427-L437` → after: `L590-L602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L590-L602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L590-L602) · [Before (L427-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L427-L437)

```diff
-     "undefined" != typeof Symbol && (Vm.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, Jm.prototype[Symbol.iterator] = Am.prototype[Symbol.iterator] = Zm.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class km {
-       constructor(mm, xm, Qm, am) {
-         this.from = mm, this.to = xm, this.number = Qm, this.text = am
-       }
-       get length() {
-         return this.to - this.from
+ 
+     function fp(UU) {
+       return UU < 10 ? Math.round(10 * UU) / 10 : UU < 1e3 ? Math.round(UU) : 100 * Math.round(UU / 100)
+     }
+ 
+     function Wp(UU) {
+       const pU = Math.floor(UU / 1e3);
+       return pU < 60 ? {
+         unit: "s",
+         count: pU
+       } : {
+         unit: "min",
+         count: Math.floor(pU / 60)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L441-L442` → after: `L608-L613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L608-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L608-L613) · [Before (L441-L442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L441-L442)

```diff
-     function om(mm, xm, Qm) {
-       return [xm = Math.max(0, Math.min(mm.length, xm)), Math.max(xm, Math.min(mm.length, Qm))]
+     function Rp(UU, pU) {
+       return (0, Ap.G)(lp.f.get().getCurrentLanguageCode(), UU, pU)
+     }
+ 
+     function Fp() {
+       return lp.f.get().getCurrentLanguageCode() === lp.c.ENGLISH ? qp.s : new Map
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L446` → after: `L617-L627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L617-L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L617-L627) · [Before (L446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L446)

```diff
-       return Ym(mm, xm, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+       let {
+         agoMs: aU
+       } = UU;
+       if (null === aU || aU < 1e3) return pU("codeEditorWhatRan:justNow");
+       const {
+         unit: EU,
+         count: cU
+       } = Wp(aU);
+       return pU("s" === EU ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
+         count: String(cU)
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L450-L456` → after: `L631-L648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L631-L648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L631-L648) · [Before (L450-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L450-L456)

```diff
-       let Qm = mm.charCodeAt(xm);
-       if (!((am = Qm) >= 55296 && am < 56320) || xm + 1 == mm.length) return Qm;
-       var am;
-       let Xm = mm.charCodeAt(xm + 1);
-       return function(mm) {
-         return mm >= 56320 && mm < 57344
-       }(Xm) ? Xm - 56320 + (Qm - 55296 << 10) + 65536 : Qm
+       let {
+         errors: aU
+       } = UU;
+       return 1 === aU ? pU("codeEditorConsole:activityErrorsOne") : pU("codeEditorConsole:activityErrors", {
+         count: String(aU)
+       })
+     }
+ 
+     function Zp(UU, pU) {
+       let {
+         ms: aU
+       } = UU;
+       const EU = fp(aU);
+       return EU < 1e3 ? pU("codeEditorWhatRan:msTotal", {
+         ms: String(EU)
+       }) : pU("codeEditorWhatRan:secondsTotal", {
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L460` → after: `L687-L700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L687-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L687-L700) · [Before (L460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L460)

```diff
-       return mm <= 65535 ? String.fromCharCode(mm) : (mm -= 65536, String.fromCharCode(55296 + (mm >> 10), 56320 + (1023 & mm)))
+       var pU;
+       return JSON.stringify(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.map((UU => {
+         let {
+           callback: pU,
+           state: aU,
+           runs: EU,
+           errors: cU,
+           ms: XU,
+           fresh: dU,
+           perSecond: HU,
+           agoMs: sU
+         } = UU;
+         return [pU, aU, EU, cU, fp(XU), dU, Tp(HU), null === sU ? null : Wp(sU)]
+       }))) && void 0 !== pU ? pU : null)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L464` → after: `L704-L713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R704) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L704-L713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L704-L713) · [Before (L464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L464)

```diff
-       return mm < 65536 ? 1 : 2
+       var pU;
+       let {
+         source: aU,
+         now: EU
+       } = UU;
+       const {
+         activity: cU,
+         runs: XU
+       } = aU.getState();
+       return null === cU || "notStarted" === (null === (pU = (0, Mp.h)(XU)) || void 0 === pU ? void 0 : pU.verdict) ? null : rp(cU, EU())
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L466-L533` → after: `L715-L723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R715) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L715-L723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L715-L723) · [Before (L466-L533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L466-L533)

```diff
-     const sm = /\r\n?|\n/;
-     var Gm = function(mm) {
-       return mm[mm.Simple = 0] = "Simple", mm[mm.TrackDel = 1] = "TrackDel", mm[mm.TrackBefore = 2] = "TrackBefore", mm[mm.TrackAfter = 3] = "TrackAfter", mm
-     }(Gm || (Gm = {}));
-     class fm {
-       constructor(mm) {
-         this.sections = mm
-       }
-       get length() {
-         let mm = 0;
-         for (let xm = 0; xm < this.sections.length; xm += 2) mm += this.sections[xm];
-         return mm
-       }
-       get newLength() {
-         let mm = 0;
-         for (let xm = 0; xm < this.sections.length; xm += 2) {
- ... (52 more removed lines; see GitHub link above)
+ 
+     function ip(UU) {
+       return ZU.o.fromClass(class {
+         constructor(pU) {
+           this.view = pU, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Gp(pU.state.field(Lp)), this.unsubscribe = UU.source.subscribe((() => {
+             this.refresh()
+           })), this.clock = window.setInterval((() => {
+             this.refresh()
+           }), Bp)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L535-L543` → after: `L725-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L725-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L725-L732) · [Before (L535-L543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L535-L543)

```diff
-         if (mm > am) throw new RangeError(`Position ${mm} is out of range for changeset of length ${am}`);
-         return Xm
-       }
-       touchesRange(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
-         for (let Qm = 0, am = 0; Qm < this.sections.length && am <= xm;) {
-           let Xm = am + this.sections[Qm++];
-           if (this.sections[Qm++] >= 0 && am <= xm && Xm >= mm) return !(am < mm && Xm > xm) || "cover";
-           am = Xm
+         refresh() {
+           let pU = Sp(UU);
+           const aU = this.view.state.field(Lp);
+           null === pU && null !== aU ? (this.clearedAt ??= UU.now(), UU.now() - this.clearedAt < Yp && (pU = aU)) : this.clearedAt = null;
+           const EU = Gp(pU);
+           EU !== this.shown && (this.shown = EU, this.view.dispatch({
+             effects: Np.of(pU)
+           }))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L545-L552` → after: `L734-L735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L734-L735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L734-L735) · [Before (L545-L552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L545-L552)

```diff
-         return !1
-       }
-       toString() {
-         let mm = "";
-         for (let xm = 0; xm < this.sections.length;) {
-           let Qm = this.sections[xm++],
-             am = this.sections[xm++];
-           mm += (mm ? " " : "") + Qm + (am >= 0 ? ":" + am : "")
+         destroy() {
+           this.unsubscribe(), window.clearInterval(this.clock)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L554-L565` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L737) · [Before (L554-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L554-L565)

```diff
-         return mm
-       }
-       toJSON() {
-         return this.sections
-       }
-       static fromJSON(mm) {
-         if (!Array.isArray(mm) || mm.length % 2 || mm.some((mm => "number" != typeof mm))) throw new RangeError("Invalid JSON representation of ChangeDesc");
-         return new fm(mm)
-       }
-       static create(mm) {
-         return new fm(mm)
-       }
+       })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L567` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L739) · [Before (L567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L567)

```diff
-     class hm extends fm {
+     class jp extends ZU.r {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L569-L631` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L741) · [Before (L569-L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L569-L631)

```diff
-         super(mm), this.inserted = xm
-       }
-       apply(mm) {
-         if (this.length != mm.length) throw new RangeError("Applying change set to a document with the wrong length");
-         return wm(this, ((xm, Qm, am, Xm, Om) => mm = mm.replace(am, am + (Qm - xm), Om)), !1), mm
-       }
-       mapDesc(mm) {
-         return Im(this, mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
-       }
-       invert(mm) {
-         let xm = this.sections.slice(),
-           Qm = [];
-         for (let am = 0, Xm = 0; am < xm.length; am += 2) {
-           let Om = xm[am],
-             nm = xm[am + 1];
-           if (nm >= 0) {
- ... (47 more removed lines; see GitHub link above)
+         super(), this.text = UU, this.className = pU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L633-L640` → after: `L743-L744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L743-L744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L743-L744) · [Before (L633-L640)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L633-L640)

```diff
-       toJSON() {
-         let mm = [];
-         for (let xm = 0; xm < this.sections.length; xm += 2) {
-           let Qm = this.sections[xm],
-             am = this.sections[xm + 1];
-           am < 0 ? mm.push(Qm) : 0 == am ? mm.push([Qm]) : mm.push([Qm].concat(this.inserted[xm >> 1].toJSON()))
-         }
-         return mm
+       eq(UU) {
+         return UU.text === this.text && UU.className === this.className
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L642-L672` → after: `L746-L748`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L746-L748)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L746-L748) · [Before (L642-L672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L642-L672)

```diff
-       static of (mm, xm, Qm) {
-         let am = [],
-           Xm = [],
-           Om = 0,
-           nm = null;
- 
-         function gm() {
-           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !am.length) return;
-           Om < xm && Um(am, xm - Om, -1);
-           let mm = new hm(am, Xm);
-           nm = nm ? nm.compose(mm.map(nm)) : mm, am = [], Xm = [], Om = 0
-         }
-         return function mm(Ym) {
-           if (Array.isArray(Ym))
-             for (let xm of Ym) mm(xm);
-           else if (Ym instanceof hm) {
- ... (15 more removed lines; see GitHub link above)
+       toDOM() {
+         const UU = document.createElement("span");
+         return UU.className = this.className, UU.textContent = this.text, UU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L674-L675` → after: `L750-L753`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R750) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L750-L753)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L750-L753) · [Before (L674-L675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L674-L675)

```diff
-       static empty(mm) {
-         return new hm(mm ? [mm, -1] : [], [])
+     }
+     class ep extends ZU.r {
+       constructor(UU, pU) {
+         super(), this.title = UU, this.text = pU
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L677-L693` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R755) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L755-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L755-L756) · [Before (L677-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L677-L693)

```diff
-       static fromJSON(mm) {
-         if (!Array.isArray(mm)) throw new RangeError("Invalid JSON representation of ChangeSet");
-         let xm = [],
-           Qm = [];
-         for (let am = 0; am < mm.length; am++) {
-           let Xm = mm[am];
-           if ("number" == typeof Xm) xm.push(Xm, -1);
-           else {
-             if (!Array.isArray(Xm) || "number" != typeof Xm[0] || Xm.some(((mm, xm) => xm && "string" != typeof mm))) throw new RangeError("Invalid JSON representation of ChangeSet");
-             if (1 == Xm.length) xm.push(Xm[0], 0);
-             else {
-               for (; Qm.length < am;) Qm.push(Vm.empty);
-               Qm[am] = Vm.of(Xm.slice(1)), xm.push(Xm[0], Qm[am].length)
-             }
-           }
-         }
- ... (1 more removed lines; see GitHub link above)
+       eq(UU) {
+         return UU.title === this.title && UU.text === this.text
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L695-L696` → after: `L758-L762`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L758-L762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L758-L762) · [Before (L695-L696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L695-L696)

```diff
-       static createSet(mm, xm) {
-         return new hm(mm, xm)
+       toDOM() {
+         const UU = document.createElement("div");
+         UU.className = "WhatRanWaitingBox";
+         const pU = document.createElement("strong");
+         return pU.textContent = this.title, UU.append(pU, ` ${this.text}`), UU
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L700-L714` → after: `L766-L772`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R766) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L766-L772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L766-L772) · [Before (L700-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L700-L714)

```diff
-     function Um(mm, xm, Qm) {
-       let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == xm && Qm <= 0) return;
-       let Xm = mm.length - 2;
-       Xm >= 0 && Qm <= 0 && Qm == mm[Xm + 1] ? mm[Xm] += xm : Xm >= 0 && 0 == xm && 0 == mm[Xm] ? mm[Xm + 1] += Qm : am ? (mm[Xm] += xm, mm[Xm + 1] += Qm) : mm.push(xm, Qm)
-     }
- 
-     function Nm(mm, xm, Qm) {
-       if (0 == Qm.length) return;
-       let am = xm.length - 2 >> 1;
-       if (am < mm.length) mm[mm.length - 1] = mm[mm.length - 1].append(Qm);
-       else {
-         for (; mm.length < am;) mm.push(Vm.empty);
-         mm.push(Qm)
-       }
+     function Qp(UU) {
+       let {
+         state: pU,
+         fresh: aU,
+         errors: EU
+       } = UU;
+       return `WhatRan-${pU}${aU?" WhatRanFresh":""}${EU>0?" WhatRanErrors":""}`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L717-L728` → after: `L775-L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L775-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L775-L810) · [Before (L717-L728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L717-L728)

```diff
-     function wm(mm, xm, Qm) {
-       let am = mm.inserted;
-       for (let Xm = 0, Om = 0, nm = 0; nm < mm.sections.length;) {
-         let gm = mm.sections[nm++],
-           Ym = mm.sections[nm++];
-         if (Ym < 0) Xm += gm, Om += gm;
-         else {
-           let cm = Xm,
-             Km = Om,
-             ym = Vm.empty;
-           for (; cm += gm, Km += Ym, Ym && am && (ym = ym.append(am[nm - 2 >> 1])), !(Qm || nm == mm.sections.length || mm.sections[nm + 1] < 0);) gm = mm.sections[nm++], Ym = mm.sections[nm++];
-           xm(Xm, cm, Om, Km, ym), Xm = cm, Om = Km
+     function tp(UU, pU) {
+       let {
+         translate: aU,
+         plainWords: EU
+       } = pU;
+       const cU = UU.field(Lp);
+       if (null === cU) return ZU.b.none;
+       const XU = new Map(cU.map((UU => [UU.callback, UU]))),
+         dU = (pU, aU) => UU.sliceDoc(pU, aU),
+         HU = EU(),
+         sU = [];
+       for (const {
+           callback: hU,
+           from: DU,
+           to: vU
+         }
+ ... (20 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L733-L795` → after: `L816-L900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L816-L900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L816-L900) · [Before (L733-L795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L733-L795)

```diff
-     function Im(mm, xm, Qm) {
-       let am = [],
-         Xm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         Om = new Bm(mm),
-         nm = new Bm(xm),
-         gm = 0;
-       for (let Ym = -1;;) {
-         if (++gm > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (Om.done && nm.len || nm.done && Om.len) throw new Error("Mismatched change set lengths");
-         if (-1 == Om.ins && -1 == nm.ins) {
-           let mm = Math.min(Om.len, nm.len);
-           Um(am, mm, -1), Om.forward(mm), nm.forward(mm)
-         } else if (nm.ins >= 0 && (Om.ins < 0 || Ym == Om.i || 0 == Om.off && (nm.len < Om.len || nm.len == Om.len && !Qm))) {
-           let mm = nm.len;
-           for (Um(am, nm.ins, -1); mm;) {
-             if (++gm > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
- ... (47 more removed lines; see GitHub link above)
+     function Jp(UU) {
+       return IU.P.define({
+         create: pU => tp(pU, UU),
+         update: (pU, aU) => aU.state.field(Lp) !== aU.startState.field(Lp, !1) || aU.docChanged || (0, iU.hb)(aU.state) !== (0, iU.hb)(aU.startState) ? tp(aU.state, UU) : pU,
+         provide: UU => ZU.i.Gc.from(UU)
+       })
+     }
+     var yp = aU(55748);
+     const kp = "#e45649",
+       op = "#383a42",
+       gp = "#696c77",
+       mp = "#986801",
+       wp = "#e5e5e6",
+       Op = "#fafafa",
+       Ua = "#eaeaeb",
+       pa = "#526fff",
+ ... (69 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L923-L938` → after: `L903-L965`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L903-L965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L903-L965) · [Before (L923-L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L923-L938)

```diff
-       }
-       static fromJSON(mm) {
-         if (!mm || !Array.isArray(mm.iy) || "number" != typeof mm.main || mm.main >= mm.iy.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new lm(mm.iy.map((mm => pm.fromJSON(mm))), mm.main)
-       }
-       static single(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
-         return new lm([lm.range(mm, xm)], 0)
-       }
-       static create(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (0 == mm.length) throw new RangeError("A selection needs at least one range");
-         for (let Qm = 0, am = 0; am < mm.length; am++) {
-           let Xm = mm[am];
-           if (Xm.empty ? Xm.from <= Qm : Xm.from < Qm) return lm.normalized(mm.slice(), xm);
-           Qm = Xm.to
+       }, {
+         dark: !1
+       }),
+       Ea = iU.c.define([{
+         tag: yp.o.keyword,
+         color: "#a626a4"
+       }, {
+         tag: [yp.o.name, yp.o.deleted, yp.o.character, yp.o.propertyName, yp.o.macroName],
+         color: kp
+       }, {
+         tag: [yp.o.function(yp.o.variableName), yp.o.labelName],
+         color: "#4078f2"
+       }, {
+         tag: [yp.o.color, yp.o.constant(yp.o.name), yp.o.standard(yp.o.name)],
+         color: mp
+       }, {
+ ... (47 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L940-L962` → after: `L967-L1014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L967-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L967-L1014) · [Before (L940-L962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L940-L962)

```diff
-         return new lm(mm, xm)
-       }
-       static cursor(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Qm = arguments.length > 2 ? arguments[2] : void 0,
-           am = arguments.length > 3 ? arguments[3] : void 0;
-         return pm.create(mm, mm, (0 == xm ? 0 : xm < 0 ? 8 : 16) | (null == Qm ? 7 : Math.min(6, Qm)) | (null !== am && void 0 !== am ? am : 16777215) << 6)
-       }
-       static range(mm, xm, Qm, am, Xm) {
-         let Om = (null !== Qm && void 0 !== Qm ? Qm : 16777215) << 6 | (null == am ? 7 : Math.min(6, am));
-         return Xm || mm == xm || (Xm = xm < mm ? 1 : -1), xm < mm ? pm.create(xm, mm, 48 | Om) : pm.create(mm, xm, (Xm ? Xm < 0 ? 8 : 16 : 0) | Om)
-       }
-       static normalized(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Qm = mm[xm];
-         mm.sort(((mm, xm) => mm.from - xm.from)), xm = mm.indexOf(Qm);
- ... (7 more removed lines; see GitHub link above)
+       }),
+       ha = [{
+         action: "explain",
+         label: "Explain this"
+       }, {
+         action: "fix",
+         label: "Fix this"
+       }, {
+         action: "change",
+         label: "Change this\u2026"
+       }];
+ 
+     function Da(UU, pU, aU) {
+       const EU = UU.selection.main;
+       return EU.empty || UU.field(sa) || UU.sliceDoc(EU.from, EU.to).trim().length < 2 ? null : {
+         pos: EU.from,
+ ... (32 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L970-L986` → after: `L1028-L1042`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1028) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1028-L1042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1028-L1042) · [Before (L970-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L970-L986)

```diff
-       for (let Qm of mm.iy)
-         if (Qm.to > xm) throw new RangeError("Selection points outside of document")
-     }
-     let im = 0;
-     class Wm {
-       constructor(mm, xm, Qm, am, Xm) {
-         this.combine = mm, this.compareInput = xm, this.compare = Qm, this.isStatic = am, this.id = im++, this.default = mm([]), this.extensions = "function" == typeof Xm ? Xm(this) : Xm
-       }
-       get reader() {
-         return this
-       }
-       static define() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         return new Wm(mm.combine || (mm => mm), mm.compareInput || ((mm, xm) => mm === xm), mm.compare || (mm.combine ? (mm, xm) => mm === xm : jm), !!mm.static, mm.enables)
-       }
-       of(mm) {
- ... (1 more removed lines; see GitHub link above)
+       const aU = UU[pU];
+       let EU = "",
+         cU = !1,
+         XU = pU + 1;
+       for (; XU < UU.length && UU[XU] !== aU && ("`" === aU || "\n" !== UU[XU]);)
+         if ("\\" !== UU[XU]) "`" === aU && "$" === UU[XU] && "{" === UU[XU + 1] && (cU = !0), cU || (EU += UU[XU]), XU++;
+         else {
+           var dU;
+           const pU = null !== (dU = UU[XU + 1]) && void 0 !== dU ? dU : "";
+           var HU;
+           cU || (EU += null !== (HU = na[pU]) && void 0 !== HU ? HU : pU), XU += 2
+         } return {
+         end: XU + 1,
+         text: EU,
+         dynamic: cU
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L988-L990` → after: `L1044-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1044-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1044-L1084) · [Before (L988-L990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L988-L990)

```diff
-       compute(mm, xm) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new qm(mm, this, 1, xm)
+     }
+ 
+     function Ka(UU) {
+       const pU = [],
+         aU = new Map,
+         EU = [];
+       let cU = 1,
+         XU = 0;
+       for (; XU < UU.length;) {
+         const HU = UU[XU];
+         if ("\n" === HU) cU++, XU++;
+         else if ("/" === HU && "/" === UU[XU + 1]) XU = UU.indexOf("\n", XU), XU = -1 === XU ? UU.length : XU;
+         else if ("/" === HU && "*" === UU[XU + 1]) {
+           const pU = UU.indexOf("*/", XU + 2),
+             aU = -1 === pU ? UU.length : pU + 2;
+           cU += UU.slice(XU, aU).split("\n").length - 1, XU = aU
+ ... (25 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L992-L994` → after: `L1086-L1089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1086-L1089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1086-L1089) · [Before (L992-L994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L992-L994)

```diff
-       computeN(mm, xm) {
-         if (this.isStatic) throw new Error("Can't compute a static facet");
-         return new qm(mm, this, 2, xm)
+       return {
+         code: UU,
+         logCalls: pU,
+         closingBrace: aU
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L996-L997` → after: `L1091-L1104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1091-L1104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1091-L1104) · [Before (L996-L997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L996-L997)

```diff
-       from(mm, xm) {
-         return xm || (xm = mm => mm), this.compute([mm], (Qm => xm(Qm.field(mm))))
+     }
+ 
+     function Va(UU, pU) {
+       const aU = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${EU=pU,EU.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
+       var EU;
+       const cU = [...UU.matchAll(aU)];
+       if (1 !== cU.length) return;
+       const {
+         index: XU
+       } = cU[0];
+       return {
+         line: UU.slice(0, XU).split("\n").length,
+         index: XU,
+         end: XU + cU[0][0].length
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1002` → after: `L1109-L1110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1109) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1109-L1110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1109-L1110) · [Before (L1002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1002)

```diff
-       return mm == xm || mm.length == xm.length && mm.every(((mm, Qm) => mm === xm[Qm]))
+       var aU;
+       return null === (aU = Va(UU, pU)) || void 0 === aU ? void 0 : aU.line
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1004-L1035` → after: `L1112-L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1112-L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1112-L1121) · [Before (L1004-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1004-L1035)

```diff
-     class qm {
-       constructor(mm, xm, Qm, am) {
-         this.dependencies = mm, this.facet = xm, this.type = Qm, this.value = am, this.id = im++
-       }
-       dynamicSlot(mm) {
-         var xm;
-         let Qm = this.value,
-           am = this.facet.compareInput,
-           Xm = this.id,
-           Om = mm[Xm] >> 1,
-           nm = 2 == this.type,
-           gm = !1,
-           Ym = !1,
-           cm = [];
-         for (let Km of this.dependencies) "doc" == Km ? gm = !0 : "selection" == Km ? Ym = !0 : 0 == (1 & (null !== (xm = mm[Km.id]) && void 0 !== xm ? xm : 1)) && cm.push(mm[Km.id]);
-         return {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function Ca(UU, pU) {
+       const aU = Va(UU.code, pU);
+       if (!aU) return;
+       const EU = UU.code.indexOf("\n", UU.code.indexOf("\n", aU.end) + 1),
+         cU = -1 === EU ? UU.code.length : EU;
+       for (const [XU, dU] of UU.closingBrace)
+         if (XU >= aU.end && XU < cU) return {
+           from: XU,
+           to: dU
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1040-L1044` → after: `L1125-L1149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1125-L1149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1125-L1149) · [Before (L1040-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1040-L1044)

```diff
-     function zm(mm, xm, Qm) {
-       if (mm.length != xm.length) return !1;
-       for (let am = 0; am < mm.length; am++)
-         if (!Qm(mm[am], xm[am])) return !1;
-       return !0
+     function ra(UU, pU, aU, EU) {
+       const cU = new Map;
+       for (const dU of new Set([...EU, aU])) {
+         const pU = Ca(UU, dU);
+         pU && cU.set(dU, pU)
+       }
+       if (aU !== bp.j && !cU.has(aU)) return;
+       const XU = UU.logCalls.filter((UU => {
+         if (null !== UU.literal && !pU.startsWith(`"${UU.literal}`)) return !1;
+         for (const [pU, EU] of cU)
+           if (pU !== aU && UU.pos > EU.from && UU.pos < EU.to) return !1;
+         return !0
+       }));
+       return 1 === XU.length ? XU[0].line : void 0
+     }
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1048-L1050` → after: `L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1153) · [Before (L1048-L1050)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1048-L1050)

```diff
-       let Qm = !1;
-       for (let am of xm) 1 & cx(mm, am) && (Qm = !0);
-       return Qm
+       return "notStarted" === UU.kind || "notStarted" !== (null === pU || void 0 === pU ? void 0 : pU.verdict) && ("error" === UU.kind || "log" === UU.kind)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1054-L1068` → after: `L1157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1157) · [Before (L1054-L1068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1054-L1068)

```diff
-       let am = Qm.map((xm => mm[xm.id])),
-         Xm = Qm.map((mm => mm.type)),
-         Om = am.filter((mm => !(1 & mm))),
-         nm = mm[xm.id] >> 1;
- 
-       function gm(mm) {
-         let Qm = [];
-         for (let xm = 0; xm < am.length; xm++) {
-           let Om = Kx(mm, am[xm]);
-           if (2 == Xm[xm])
-             for (let mm of Om) Qm.push(mm);
-           else Qm.push(Om)
-         }
-         return xm.combine(Qm)
-       }
+       const EU = (0, bp.q)(UU.kind);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1070-L1086` → after: `L1159-L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1159) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1159-L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1159-L1170) · [Before (L1070-L1086)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1070-L1086)

```diff
-         create(mm) {
-           for (let xm of am) cx(mm, xm);
-           return mm.values[nm] = gm(mm), 1
-         },
-         update(mm, Qm) {
-           if (!Lm(mm, Om)) return 0;
-           let am = gm(mm);
-           return xm.compare(am, mm.values[nm]) ? 0 : (mm.values[nm] = am, 1)
-         },
-         reconfigure(mm, Xm) {
-           let Om = Lm(mm, am),
-             Ym = Xm.config.facets[xm.id],
-             cm = Xm.facet(xm);
-           if (Ym && !Om && jm(Qm, Ym)) return mm.values[nm] = cm, 0;
-           let Km = gm(mm);
-           return xm.compare(Km, cm) ? (mm.values[nm] = cm, 0) : (mm.values[nm] = Km, 1)
- ... (1 more removed lines; see GitHub link above)
+         line: pU,
+         kind: EU ? "error" : "log",
+         anchor: aU,
+         ...void 0 !== UU.callback ? {
+           callback: UU.callback
+         } : {},
+         text: EU ? (0, va.b)(UU.text).text : UU.text,
+         raw: UU.text,
+         count: UU.count,
+         lastAt: UU.lastAt,
+         emptyValue: EU && /\b(?:undefined|null)\b/.test(UU.text),
+         entryIds: [UU.id]
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1089-L1102` → after: `L1173-L1184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1173-L1184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1173-L1184) · [Before (L1089-L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1089-L1102)

```diff
-     const Rm = Wm.define({
-       static: !0
-     });
-     class Hm {
-       constructor(mm, xm, Qm, am, Xm) {
-         this.id = mm, this.createF = xm, this.updateF = Qm, this.compareF = am, this.spec = Xm, this.provides = void 0
-       }
-       static define(mm) {
-         let xm = new Hm(im++, mm.create, mm.update, mm.compare || ((mm, xm) => mm === xm), mm);
-         return mm.provide && (xm.provides = mm.provide(xm)), xm
-       }
-       create(mm) {
-         let xm = mm.facet(Rm).find((mm => mm.field == this));
-         return ((null === xm || void 0 === xm ? void 0 : xm.create) || this.createF)(mm)
+ 
+     function la(UU) {
+       return ("error" === UU.kind ? 2 : 0) + ("line" === UU.anchor ? 1 : 0)
+     }
+ 
+     function Ra(UU, pU) {
+       const [aU, EU] = la(pU) > la(UU) || la(pU) === la(UU) && pU.lastAt >= UU.lastAt ? [pU, UU] : [UU, pU];
+       return {
+         ...aU,
+         count: aU.kind === EU.kind ? aU.count + EU.count : aU.count,
+         lastAt: Math.max(aU.lastAt, EU.lastAt),
+         entryIds: [...aU.entryIds, ...EU.entryIds]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1104-L1117` → after: `L1186-L1202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1186) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1186-L1202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1186-L1202) · [Before (L1104-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1104-L1117)

```diff
-       slot(mm) {
-         let xm = mm[this.id] >> 1;
-         return {
-           create: mm => (mm.values[xm] = this.create(mm), 1),
-           update: (mm, Qm) => {
-             let am = mm.values[xm],
-               Xm = this.updateF(am, Qm);
-             return this.compareF(am, Xm) ? 0 : (mm.values[xm] = Xm, 1)
-           },
-           reconfigure: (mm, Qm) => {
-             let am, Xm = mm.facet(Rm),
-               Om = Qm.facet(Rm);
-             return (am = Xm.find((mm => mm.field == this))) && am != Om.find((mm => mm.field == this)) ? (mm.values[xm] = am.create(mm), 1) : null != Qm.config.address[this.id] ? (mm.values[xm] = Qm.field(this), 0) : (mm.values[xm] = this.create(mm), 1)
-           }
+     }
+ 
+     function Fa(UU, pU, aU, EU) {
+       var cU;
+       const XU = UU.runs.at(-1),
+         dU = null !== (cU = null === XU || void 0 === XU ? void 0 : XU.callbacks) && void 0 !== cU ? cU : [],
+         HU = new Map,
+         sU = UU => {
+           const pU = HU.get(UU.line);
+           HU.set(UU.line, pU ? Ra(pU, UU) : UU)
+         };
+       let hU;
+       for (const DU of fa(UU)) {
+         if (!Wa(DU, XU) || !((0, bp.q)(DU.kind) ? EU.errors : EU.logs)) continue;
+         if (DU.location) {
+           DU.location.path === pU && sU(qa(DU, DU.location.line, "line"));
+ ... (1 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1120-L1128` → after: `L1215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1215) · [Before (L1120-L1128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1120-L1128)

```diff
-       init(mm) {
-         return [this, Rm.of({
-           field: this,
-           create: mm
-         })]
-       }
-       get extension() {
-         return this
-       }
+       return [...HU.values()].sort(((UU, pU) => UU.line - pU.line))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1136-L1148` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1219) · [Before (L1136-L1148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1136-L1148)

```diff
-       return xm => new nx(xm, mm)
-     }
-     const Ox = {
-       highest: Xx(0),
-       high: Xx(ax),
-       default: Xx(Qx),
-       low: Xx(xx),
-       lowest: Xx(mx)
-     };
-     class nx {
-       constructor(mm, xm) {
-         this.inner = mm, this.prec = xm
-       }
+       return "log" === UU.kind ? UU.text : (0, va.b)(UU.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1150-L1162` → after: `L1221-L1223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1221-L1223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1221-L1223) · [Before (L1150-L1162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1150-L1162)

```diff
-     class gx {
-       of(mm) {
-         return new Yx(this, mm)
-       }
-       reconfigure(mm) {
-         return gx.reconfigure.of({
-           compartment: this,
-           extension: mm
-         })
-       }
-       get(mm) {
-         return mm.config.compartments.get(this)
-       }
+ 
+     function Ia(UU) {
+       return "log" === UU.kind ? "whereLog" : "callback" === UU.anchor ? "whereCallback" : UU.emptyValue ? "whereEmpty" : "whereLine"
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1164-L1167` → after: `L1225-L1228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1225-L1228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1225-L1228) · [Before (L1164-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1164-L1167)

```diff
-     class Yx {
-       constructor(mm, xm) {
-         this.compartment = mm, this.inner = xm
-       }
+ 
+     function Za(UU, pU, aU) {
+       const EU = UU.filter(pU).sort(((UU, pU) => la(pU) - la(UU) || UU.line - pU.line));
+       return new Set(EU.slice(0, aU))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1169-L1236` → after: `L1230-L1239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1230-L1239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1230-L1239) · [Before (L1169-L1236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1169-L1236)

```diff
-     class vx {
-       constructor(mm, xm, Qm, am, Xm, Om) {
-         for (this.base = mm, this.compartments = xm, this.dynamicSlots = Qm, this.address = am, this.staticValues = Xm, this.facets = Om, this.statusTemplate = []; this.statusTemplate.length < Qm.length;) this.statusTemplate.push(0)
-       }
-       staticFacet(mm) {
-         let xm = this.address[mm.id];
-         return null == xm ? mm.default : this.staticValues[xm >> 1]
-       }
-       static resolve(mm, xm, Qm) {
-         let am = [],
-           Xm = Object.create(null),
-           Om = new Map;
-         for (let ym of function(mm, xm, Qm) {
-             let am = [
-                 [],
-                 [],
- ... (52 more removed lines; see GitHub link above)
+ 
+     function xa(UU, pU, aU) {
+       if (aU < 1 || aU > UU.lines) return null;
+       const {
+         from: EU,
+         to: cU
+       } = UU.line(aU);
+       return {
+         pos: pU.mapPos(EU, 1),
+         stale: !1 !== pU.touchesRange(EU, cU)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1241-L1248` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1244) · [Before (L1241-L1248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1241-L1248)

```diff
-       if (1 & xm) return 2;
-       let Qm = xm >> 1,
-         am = mm.status[Qm];
-       if (4 == am) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & am) return am;
-       mm.status[Qm] = 4;
-       let Xm = mm.computeSlot(mm, mm.config.dynamicSlots[Qm]);
-       return mm.status[Qm] = 2 | Xm
+       return (0, Ap.G)(lp.f.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${UU}`, pU)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1251-L1280` → after: `L1247-L1249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1247-L1249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1247-L1249) · [Before (L1251-L1280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1251-L1280)

```diff
-     function Kx(mm, xm) {
-       return 1 & xm ? mm.config.staticValues[xm >> 1] : mm.values[xm >> 1]
-     }
-     const yx = Wm.define(),
-       ex = Wm.define({
-         combine: mm => mm.some((mm => mm)),
-         static: !0
-       }),
-       Fx = Wm.define({
-         combine: mm => mm.length ? mm[0] : void 0,
-         static: !0
-       }),
-       bx = Wm.define(),
-       Vx = Wm.define(),
-       Dx = Wm.define(),
-       ux = Wm.define({
- ... (14 more removed lines; see GitHub link above)
+     function Ba(UU, pU, aU) {
+       const EU = document.createElement(UU);
+       return EU.className = pU, aU.appendChild(EU), EU
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1284-L1288` → after: `L1253-L1286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1253-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1253-L1286) · [Before (L1284-L1288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1284-L1288)

```diff
-         this.map = mm
-       }
-       of(mm) {
-         return new Ax(this, mm)
-       }
+         this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
+         const pU = Ba("div", "cm-codeNotePopoverHeader", this.dom);
+         this.title = Ba("strong", "cm-codeNotePopoverTitle", pU);
+         const aU = Ba("button", "cm-codeNotePopoverClose", pU);
+         aU.type = "button", aU.textContent = "\xd7", aU.setAttribute("aria-label", za("close")), aU.addEventListener("mousedown", (UU => {
+           UU.preventDefault()
+         })), aU.addEventListener("click", UU), this.value = Ba("pre", "cm-codeNotePopoverValue", this.dom), this.count = Ba("div", "cm-codeNotePopoverCount", this.dom), this.where = Ba("div", "cm-codeNotePopoverWhere", this.dom), this.stale = Ba("div", "cm-codeNotePopoverStale",  … [truncated]
+       }
+       show(UU) {
+         var pU;
+         const aU = "error" === UU.kind;
+         this.dom.classList.toggle("cm-codeNotePopoverError", aU), this.title.textContent = aU ? UU.text : za("logTitle"), this.value.hidden = aU, this.value.textContent = aU ? "" : UU.text, this.count.hidden = UU.count < 2, this.count.textContent = za(aU ? "happened" : "printed", … [truncated]
+           count: String(UU.count)
+         }), this.where.textContent = za(Ia(UU), {
+           callback: null !== (pU = UU.callback) && void 0 !== pU ? pU : ""
+         }), this.stale.hidden = !UU.stale, this.raw.hidden = !aU || UU.raw === UU.text, this.rawText.textContent = UU.raw
+ ... (18 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1290` → after: `L1288-L1301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1288-L1301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1288-L1301) · [Before (L1290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1290)

```diff
-     class Ax {
+ 
+     function ja(UU) {
+       return JSON.stringify(UU.map((UU => {
+         let {
+           line: pU,
+           kind: aU,
+           anchor: EU,
+           count: cU,
+           text: XU
+         } = UU;
+         return [pU, aU, EU, cU, XU]
+       })))
+     }
+     class ea extends ZU.r {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1292-L1296` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1303)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1303) · [Before (L1292-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1292-L1296)

```diff
-         this.type = mm, this.value = xm
-       }
-       map(mm) {
-         let xm = this.type.map(this.value, mm);
-         return void 0 === xm ? void 0 : xm == this.value ? this : new Ax(this.type, xm)
+         super(), this.note = UU, this.toggle = pU
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1299-L1309` → after: `L1306-L1317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1306-L1317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1306-L1317) · [Before (L1299-L1309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1299-L1309)

```diff
-         return this.type == mm
-       }
-       static define() {
-         return new Jx((arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}).map || (mm => mm))
-       }
-       static mapEffects(mm, xm) {
-         if (!mm.length) return mm;
-         let Qm = [];
-         for (let am of mm) {
-           let mm = am.map(xm);
-           mm && Qm.push(mm)
+         const [pU, aU] = [this.note, UU.note];
+         return pU.line === aU.line && pU.kind === aU.kind && pU.anchor === aU.anchor && pU.text === aU.text && pU.count === aU.count && pU.stale === aU.stale
+       }
+       toDOM() {
+         const {
+           note: UU
+         } = this, pU = document.createElement("span");
+         pU.className = `cm-codeNoteChip cm-codeNote-${UU.kind}`, pU.classList.toggle("cm-codeNoteSomewhere", "callback" === UU.anchor), pU.classList.toggle("cm-codeNoteStale", UU.stale), pU.setAttribute("role", "button"), pU.title = UU.text;
+         const aU = document.createElement("span");
+         if (aU.className = "cm-codeNoteChipText", aU.textContent = Pa(UU), pU.appendChild(aU), UU.count > 1) {
+           const aU = document.createElement("span");
+           aU.className = "cm-codeNoteChipCount", aU.textContent = `\xd7${UU.count}`, pU.appendChild(aU)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1311` → after: `L1319-L1323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1319-L1323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1319-L1323) · [Before (L1311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1311)

```diff
-         return Qm
+         return pU.addEventListener("mousedown", (UU => {
+           UU.preventDefault()
+         })), pU.addEventListener("click", (() => {
+           this.toggle(UU.line)
+         })), pU
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1314-L1339` → after: `L1326-L1328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1326-L1328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1326-L1328) · [Before (L1314-L1339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1314-L1339)

```diff
-     Ax.reconfigure = Ax.define(), Ax.appendConfig = Ax.define();
-     class Zx {
-       constructor(mm, xm, Qm, am, Xm, Om) {
-         this.startState = mm, this.changes = xm, this.selection = Qm, this.effects = am, this.annotations = Xm, this.scrollIntoView = Om, this._doc = null, this._state = null, Qm && Mm(Qm, xm.newLength), Xm.some((mm => mm.type == Zx.time)) || (this.annotations = Xm.concat(Zx.time … [truncated]
-       }
-       static create(mm, xm, Qm, am, Xm, Om) {
-         return new Zx(mm, xm, Qm, am, Xm, Om)
-       }
-       get newDoc() {
-         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
-       }
-       get newSelection() {
-         return this.selection || this.startState.selection.map(this.changes)
-       }
-       get state() {
-         return this._state || this.startState.applyTransaction(this), this._state
- ... (10 more removed lines; see GitHub link above)
+     class Qa extends ZU.l {
+       constructor(UU) {
+         super(), this.note = UU
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1341-L1343` → after: `L1330-L1332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1330-L1332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1330-L1332) · [Before (L1341-L1343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1341-L1343)

```diff
-       isUserEvent(mm) {
-         let xm = this.annotation(Zx.userEvent);
-         return !(!xm || !(xm == mm || xm.length > mm.length && xm.slice(0, mm.length) == mm && "." == xm[mm.length]))
+       eq(UU) {
+         var pU, aU, EU, cU, XU, dU;
+         return (null === (pU = this.note) || void 0 === pU ? void 0 : pU.kind) === (null === (aU = UU.note) || void 0 === aU ? void 0 : aU.kind) && (null === (EU = this.note) || void 0 === EU ? void 0 : EU.anchor) === (null === (cU = UU.note) || void 0 === cU ? void 0 : cU.anchor … [truncated]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1345-L1355` → after: `L1334-L1339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1334-L1339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1334-L1339) · [Before (L1345-L1355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1345-L1355)

```diff
-     }
- 
-     function kx(mm, xm) {
-       let Qm = [];
-       for (let am = 0, Xm = 0;;) {
-         let Om, nm;
-         if (am < mm.length && (Xm == xm.length || xm[Xm] >= mm[am])) Om = mm[am++], nm = mm[am++];
-         else {
-           if (!(Xm < xm.length)) return Qm;
-           Om = xm[Xm++], nm = xm[Xm++]
-         }!Qm.length || Qm[Qm.length - 1] < Om ? Qm.push(Om, nm) : Qm[Qm.length - 1] < nm && (Qm[Qm.length - 1] = nm)
+       toDOM() {
+         const UU = document.createElement("span"),
+           {
+             note: pU
+           } = this;
+         return UU.className = pU ? `cm-codeNoteDot cm-codeNote-${pU.kind}` : "cm-codeNoteDot", UU.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === pU || void 0 === pU ? void 0 : pU.anchor)), UU.classList.toggle("cm-codeNoteStale", !0 === (null === pU || void 0 == … [truncated]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1361-L1381` → after: `L1345-L1421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1345-L1421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1345-L1421) · [Before (L1361-L1381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1361-L1381)

```diff
-       let Xm, Om, nm;
-       return Qm ? (Xm = xm.changes, Om = hm.empty(xm.changes.length), nm = mm.changes.compose(xm.changes)) : (Xm = xm.changes.map(mm.changes), Om = mm.changes.mapDesc(xm.changes, !0), nm = mm.changes.compose(Xm)), {
-         changes: nm,
-         selection: xm.selection ? xm.selection.map(Om) : null === (am = mm.selection) || void 0 === am ? void 0 : am.map(Xm),
-         effects: Ax.mapEffects(mm.effects, Xm).concat(Ax.mapEffects(xm.effects, Om)),
-         annotations: mm.annotations.length ? mm.annotations.concat(xm.annotations) : xm.annotations,
-         scrollIntoView: mm.scrollIntoView || xm.scrollIntoView
-       }
-     }
- 
-     function Sx(mm, xm, Qm) {
-       let am = xm.selection,
-         Xm = dx(xm.annotations);
-       return xm.userEvent && (Xm = Xm.concat(Zx.userEvent.of(xm.userEvent))), {
-         changes: xm.changes instanceof hm ? xm.changes : hm.of(xm.changes || [], Qm, mm.facet(Fx)),
-         selection: am && (am instanceof lm ? am : lm.single(am.anchor, am.head)),
- ... (5 more removed lines; see GitHub link above)
+       if (!pU.errors && !pU.logs) return [];
+       const cU = null !== (EU = La.get(aU)) && void 0 !== EU ? EU : new Map;
+       La.set(aU, cU);
+       const XU = IU.P.define({
+           create(EU) {
+             const XU = aU.getState(),
+               dU = Ta(XU),
+               HU = cU.get(UU),
+               sU = {
+                 ran: EU.doc,
+                 changes: IU.ChangeSet.empty(EU.doc.length),
+                 lostEdits: !1
+               };
+             let hU = sU;
+             HU && HU.runKey === dU && (hU = HU.changes.apply(HU.ran).eq(EU.doc) ? HU : {
+               ...sU,
+ ... (61 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1383-L1408` → after: `L1423-L1439`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1423-L1439)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1423-L1439) · [Before (L1383-L1408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1383-L1408)

```diff
-     function Tx(mm, xm, Qm) {
-       let am = Sx(mm, xm.length ? xm[0] : {}, mm.doc.length);
-       xm.length && !1 === xm[0].filter && (Qm = !1);
-       for (let Om = 1; Om < xm.length; Om++) {
-         !1 === xm[Om].filter && (Qm = !1);
-         let Xm = !!xm[Om].sequential;
-         am = ox(am, Sx(mm, xm[Om], Xm ? am.changes.newLength : mm.doc.length), Xm)
-       }
-       let Xm = Zx.create(mm, am.changes, am.selection, am.effects, am.annotations, am.scrollIntoView);
-       return function(mm) {
-         let xm = mm.startState,
-           Qm = xm.facet(Dx),
-           am = mm;
-         for (let Xm = Qm.length - 1; Xm >= 0; Xm--) {
-           let Om = Qm[Xm](mm);
-           Om && Object.keys(Om).length && (am = ox(am, Sx(xm, Om, mm.changes.newLength), !0))
- ... (10 more removed lines; see GitHub link above)
+       function HU(UU) {
+         let pU = dU.get(UU);
+         return pU || (pU = pU => {
+           const aU = new ua((() => {
+               pU.dispatch({
+                 effects: Sa.of(null)
+               })
+             })),
+             EU = pU => {
+               const EU = pU.field(XU).placed.find((pU => pU.line === UU));
+               EU && aU.show(EU)
+             };
+           return EU(pU.state), {
+             dom: aU.dom,
+             update: UU => {
+               EU(UU.state)
+ ... (1 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1410-L1417` → after: `L1441-L1522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1441) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1441-L1522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1441-L1522) · [Before (L1410-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1410-L1417)

```diff
-           Array.isArray(xm) && (Qm = !0 === Qm ? xm : kx(Qm, xm))
-         }
-         if (!0 !== Qm) {
-           let am, Xm;
-           if (!1 === Qm) Xm = mm.changes.invertedDesc, am = hm.empty(xm.doc.length);
-           else {
-             let xm = mm.changes.filter(Qm);
-             am = xm.changes, Xm = xm.filtered.mapDesc(xm.changes).invertedDesc
+         }, dU.set(UU, pU)), pU
+       }
+       const sU = ZU.o.fromClass(class {
+           constructor(UU) {
+             this.view = UU, this.Gc = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = UU => {
+               const pU = this.view.state.field(XU).openLine;
+               this.view.dispatch({
+                 effects: Sa.of(pU === UU ? null : UU)
+               })
+             }, this.Gc = this.chips(), this.unsubscribe = aU.subscribe((() => {
+               this.schedule()
+             }))
+           }
+           update(pU) {
+             const aU = pU.state.field(XU);
+             (pU.docChanged || pU.viewportChanged || pU.startState.field(XU) !== aU) && (this.Gc = this.chips()), pU.docChanged && this.schedule(), cU.set(UU, aU)
+ ... (66 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1426-L1427` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1525) · [Before (L1426-L1427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1426-L1427)

```diff
-         return mm
-       }(Xm) : Xm)
+       })]
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1429-L1430` → after: `L1527`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1527) · [Before (L1429-L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1429-L1430)

```diff
-     Zx.time = Px.define(), Zx.userEvent = Px.define(), Zx.addToHistory = Px.define(), Zx.remote = Px.define();
-     const rx = [];
+     var Ja = aU(43570);
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1432-L1433` → after: `L1529-L1532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1529-L1532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1529-L1532) · [Before (L1432-L1433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1432-L1433)

```diff
-     function dx(mm) {
-       return null == mm ? rx : Array.isArray(mm) ? mm : [mm]
+     function ya(UU, pU, aU) {
+       const EU = aU || "\n",
+         cU = UU.getSourceFile(pU);
+       (null === cU || void 0 === cU ? void 0 : cU.text) !== EU && (cU && UU.deleteFile(pU), UU.createFile(pU, EU))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1435-L1442` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1534) · [Before (L1435-L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1435-L1442)

```diff
-     var sx = function(mm) {
-       return mm[mm.Word = 0] = "Word", mm[mm.Space = 1] = "Space", mm[mm.Other = 2] = "Other", mm
-     }(sx || (sx = {}));
-     const Gx = /[\u00df\u0587\u0590-\u05f4\u0600-\u06ff\u3040-\u309f\u30a0-\u30ff\u3400-\u4db5\u4e00-\u9fcc\uac00-\ud7af]/;
-     let fx;
-     try {
-       fx = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
-     } catch (aQ) {}
+     const ka = new WeakMap;
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1444` → after: `L1536-L1538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1536-L1538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1536-L1538) · [Before (L1444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1444)

```diff
-     function hx(mm) {
+     function oa(UU, pU) {
+       let aU;
+       const EU = new Map;
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1446-L1512` → after: `L1540-L1552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1540-L1552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1540-L1552) · [Before (L1446-L1512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1446-L1512)

```diff
-         if (!/\S/.test(xm)) return sx.Space;
-         if (function(mm) {
-             if (fx) return fx.test(mm);
-             for (let xm = 0; xm < mm.length; xm++) {
-               let Qm = mm[xm];
-               if (/\w/.test(Qm) || Qm > "\x80" && (Qm.toUpperCase() != Qm.toLowerCase() || Gx.test(Qm))) return !0
-             }
-             return !1
-           }(xm)) return sx.Word;
-         for (let Qm = 0; Qm < mm.length; Qm++)
-           if (xm.indexOf(mm[Qm]) > -1) return sx.Word;
-         return sx.Other
-       }
-     }
-     class Ux {
-       constructor(mm, xm, Qm, am, Xm, Om) {
- ... (51 more removed lines; see GitHub link above)
+         var XU, dU, HU;
+         null === (XU = aU) || void 0 === XU || XU.disconnect(), aU = new ma;
+         const sU = aU.whenVisible,
+           hU = UU.languageService.getCompletionsAtPosition(pU, cU.pos, {}),
+           DU = UU.getSourceFile(pU);
+         if (!hU) return {
+           from: cU.pos,
+           options: []
+         };
+         let vU = null !== (dU = null === (HU = hU.optionalReplacementSpan) || void 0 === HU ? void 0 : HU.start) && void 0 !== dU ? dU : cU.pos;
+         if (!hU.optionalReplacementSpan) {
+           const UU = cU.state.doc.sliceString(0, cU.pos);
+           for (; vU > 0 && /[\w$]/.test(UU[vU - 1]);) vU--
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1515-L1517` → after: `L1556-L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1556-L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1556-L1590) · [Before (L1515-L1517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1515-L1517)

```diff
-           changes: am,
-           selection: lm.create(Xm, xm.mainIndex),
-           effects: Om
+           from: vU,
+           options: AU.map((aU => {
+             var XU, dU, HU, hU;
+             const AU = null !== (XU = null === (dU = aU.replacementSpan) || void 0 === dU ? void 0 : dU.start) && void 0 !== XU ? XU : vU,
+               nU = aU.replacementSpan ? aU.replacementSpan.start + aU.replacementSpan.length : cU.pos,
+               MU = null !== (HU = aU.insertText) && void 0 !== HU ? HU : aU.name;
+             let VU;
+             const bU = () => (VU || UU.getSourceFile(pU) !== DU || (VU = UU.languageService.getCompletionEntryDetails(pU, cU.pos, aU.name, {}, aU.source, {}, aU.data)), VU),
+               CU = {
+                 label: aU.name,
+                 info: () => {
+                   var UU;
+                   const pU = KU().displayPartsToString(null === (UU = bU()) || void 0 === UU ? void 0 : UU.documentation);
+                   return pU ? document.createTextNode(pU) : null
+                 },
+                 apply: UU => {
+ ... (19 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1520-L1544` → after: `L1593-L1604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1593-L1604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1593-L1604) · [Before (L1520-L1544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1520-L1544)

```diff
-       changes() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
-         return mm instanceof hm ? mm : hm.of(mm, this.doc.length, this.facet(Ux.lineSeparator))
-       }
-       toText(mm) {
-         return Vm.of(mm.split(this.facet(Ux.lineSeparator) || sm))
-       }
-       sliceDoc() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
-         return this.doc.sliceString(mm, xm, this.lineBreak)
-       }
-       facet(mm) {
-         let xm = this.config.address[mm.id];
-         return null == xm ? mm.default : (cx(this, xm), Kx(this, xm))
-       }
- ... (9 more removed lines; see GitHub link above)
+     }
+     const ga = {
+       position: 80,
+       render(UU) {
+         const pU = ka.get(UU);
+         if (!pU) return null;
+         const aU = document.createElement("span");
+         return aU.className = "cm-completionDetail", aU.textContent = pU.knownType.get(pU.typeKey) || "\xa0", pU.whenVisible(aU, (() => {
+           const UU = pU.details();
+           if (UU) {
+             const EU = KU().displayPartsToString(UU.displayParts);
+             pU.knownType.set(pU.typeKey, EU), aU.textContent = EU || "\xa0"
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1546` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1606) · [Before (L1546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1546)

```diff
-         return xm
+         })), aU
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1548-L1591` → after: `L1608-L1618`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1608-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1608-L1618) · [Before (L1548-L1591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1548-L1591)

```diff
-       static fromJSON(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Qm = arguments.length > 2 ? arguments[2] : void 0;
-         if (!mm || "string" != typeof mm.doc) throw new RangeError("Invalid JSON representation for EditorState");
-         let am = [];
-         if (Qm)
-           for (let Xm in Qm)
-             if (Object.prototype.hasOwnProperty.call(mm, Xm)) {
-               let xm = Qm[Xm],
-                 Om = mm[Xm];
-               am.push(xm.init((mm => xm.spec.fromJSON(Om, mm))))
-             } return Ux.create({
-           doc: mm.doc,
-           selection: lm.fromJSON(mm.selection),
-           extensions: xm.extensions ? am.concat([xm.extensions]) : am
-         })
- ... (28 more removed lines; see GitHub link above)
+     };
+     class ma {
+       constructor() {
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((UU => {
+           for (const EU of UU) {
+             var pU, aU;
+             if (EU.isIntersecting) null === (pU = this.observer) || void 0 === pU || pU.unobserve(EU.target), null === (aU = this.callbacks.get(EU.target)) || void 0 === aU || aU()
+           }
+         })), this.whenVisible = (UU, pU) => {
+           this.observer ? (this.callbacks.set(UU, pU), this.observer.observe(UU)) : pU()
+         }
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1593-L1597` → after: `L1620-L1651`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1620-L1651)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1620-L1651) · [Before (L1593-L1597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1593-L1597)

```diff
-       languageDataAt(mm, xm) {
-         let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
-           am = [];
-         for (let Xm of this.facet(yx))
-           for (let Om of Xm(this, xm, Qm)) Object.prototype.hasOwnProperty.call(Om, mm) && am.push(Om[mm]);
+       disconnect() {
+         var UU;
+         null === (UU = this.observer) || void 0 === UU || UU.disconnect()
+       }
+     }
+     var wa = aU(1455);
+     const Oa = new Set(["(", "{", "[", "<"]),
+       UE = new Set([")", "}", "]", ">"]),
+       pE = {
+         text: "var(--codeTooltipText, white)",
+         parameterName: "var(--codeTooltipParameterName, orange)",
+         parameter: "var(--codeTooltipParameter, cyan)",
+         suffix: "var(--codeTooltipSuffix, pink)",
+         docs: "var(--codeTooltipDocs, gray)"
+       };
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1600-L1618` → after: `L1654-L1659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1654) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1654-L1659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1654-L1659) · [Before (L1600-L1618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1600-L1618)

```diff
-       charCategorizer(mm) {
-         let xm = this.languageDataAt("wordChars", mm);
-         return hx(xm.length ? xm[0] : "")
-       }
-       wordAt(mm) {
-         let {
-           text: xm,
-           from: Qm,
-           length: am
-         } = this.doc.lineAt(mm), Xm = this.charCategorizer(mm), Om = mm - Qm, nm = mm - Qm;
-         for (; Om > 0;) {
-           let mm = Sm(xm, Om, !1);
-           if (Xm(xm.slice(mm, Om)) != sx.Word) break;
-           Om = mm
-         }
-         for (; nm < am;) {
- ... (3 more removed lines; see GitHub link above)
+       const EU = [];
+       if (EU.push(...aU(UU.prefixDisplayParts, pE.text)), UU.parameters.length > 0) {
+         EU.push("\n");
+         for (let cU = 0; cU < UU.parameters.length; cU++) {
+           const XU = UU.parameters[cU];
+           EU.push("\t"), EU.push(...aU(XU.displayParts, pE.parameter, null !== pU && cU !== pU)), EU.push("\n")
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1624-L1657` → after: `L1672-L1673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1672-L1673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1672-L1673) · [Before (L1624-L1657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1624-L1657)

```diff
-     function Nx(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         am = {};
-       for (let Xm of mm)
-         for (let mm of Object.keys(Xm)) {
-           let xm = Xm[mm],
-             Om = am[mm];
-           if (void 0 === Om) am[mm] = xm;
-           else if (Om === xm || void 0 === xm);
-           else {
-             if (!Object.hasOwnProperty.call(Qm, mm)) throw new Error("Config merge conflict for field " + mm);
-             am[mm] = Qm[mm](Om, xm)
-           }
-         }
-       for (let Xm in xm) void 0 === am[Xm] && (am[Xm] = xm[Xm]);
-       return am
- ... (18 more removed lines; see GitHub link above)
+     function sE(UU) {
+       return "/" + UU
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1660-L1661` → after: `L1676-L1677`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1676-L1677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1676-L1677) · [Before (L1660-L1661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1660-L1661)

```diff
-     function Ix(mm, xm) {
-       return mm == xm || mm.constructor == xm.constructor && mm.eq(xm)
+     function hE(UU, pU, aU, EU) {
+       return aU ? `/plugin-preview/${aU}/${null!==EU&&void 0!==EU?EU:"index.ts"}` : UU ? sE(null !== pU && void 0 !== pU ? pU : TU.f) : HE
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1663-L1669` → after: `L1679-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1679-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1679-L1692) · [Before (L1663-L1669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1663-L1669)

```diff
-     wx.prototype.startSide = wx.prototype.endSide = 0, wx.prototype.point = !1, wx.prototype.mapMode = Gm.TrackDel;
-     class Ex {
-       constructor(mm, xm, Qm) {
-         this.from = mm, this.to = xm, this.value = Qm
-       }
-       static create(mm, xm, Qm) {
-         return new Ex(mm, xm, Qm)
+ 
+     function DE(UU, pU, aU, EU) {
+       if (UU.getSourceFile(aU)) return;
+       const cU = EU || "\n";
+       pU.set(aU, cU), UU.createFile(aU, cU)
+     }
+ 
+     function vE(UU, pU, aU) {
+       const EU = new Set;
+       for (const [cU, XU] of Object.entries(aU)) {
+         const aU = sE(cU);
+         EU.add(aU);
+         const dU = XU || "\n";
+         pU.get(aU) !== dU && (pU.set(aU, dU), ya(UU, aU, dU))
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1673-L1674` → after: `L1697-L1698`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1697) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1697-L1698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1697-L1698) · [Before (L1673-L1674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1673-L1674)

```diff
-     function Bx(mm, xm) {
-       return mm.from - xm.from || mm.value.startSide - xm.value.startSide
+     function AE(UU) {
+       return !!UU && ((0, fU.w)(UU) || (0, fU.s)(UU))
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1676-L1718` → after: `L1700-L1709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1700-L1709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1700-L1709) · [Before (L1676-L1718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1676-L1718)

```diff
-     class px {
-       constructor(mm, xm, Qm, am) {
-         this.from = mm, this.to = xm, this.value = Qm, this.maxPoint = am
-       }
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(mm, xm, Qm) {
-         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Xm = Qm ? this.to : this.from;
-         for (let Om = am, nm = Xm.length;;) {
-           if (Om == nm) return Om;
-           let am = Om + nm >> 1,
-             gm = Xm[am] - mm || (Qm ? this.value[am].endSide : this.value[am].startSide) - xm;
-           if (am == Om) return gm >= 0 ? Om : nm;
-           gm >= 0 ? nm = am : Om = am + 1
- ... (27 more removed lines; see GitHub link above)
+ 
+     function nE(UU, pU, aU) {
+       return () => {
+         let EU = [...pU.languageService.getSemanticDiagnostics(aU), ...pU.languageService.getSyntacticDiagnostics(aU)];
+         return EU = EU.filter((UU => !(0, RU.I)(UU.start) && !(0, RU.I)(UU.length) && !cE.has(UU.code))), UU || (EU = EU.filter((UU => !XE.has(UU.code)))), EU.map((UU => ({
+           from: UU.start,
+           to: UU.start + UU.length,
+           message: "string" === typeof UU.messageText ? UU.messageText : UU.messageText.messageText,
+           severity: dE.has(UU.code) ? "warning" : "error"
+         })))
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1721-L1792` → after: `L1712-L1727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1712) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1712-L1727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1712-L1727) · [Before (L1721-L1792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1721-L1792)

```diff
-     class lx {
-       constructor(mm, xm, Qm, am) {
-         this.chunkPos = mm, this.chunk = xm, this.nextLayer = Qm, this.maxPoint = am
-       }
-       static create(mm, xm, Qm, am) {
-         return new lx(mm, xm, Qm, am)
-       }
-       get length() {
-         let mm = this.chunk.length - 1;
-         return mm < 0 ? 0 : Math.max(this.chunkEnd(mm), this.nextLayer.length)
-       }
-       get size() {
-         if (this.isEmpty) return 0;
-         let mm = this.nextLayer.size;
-         for (let xm of this.chunk) mm += xm.value.length;
-         return mm
- ... (56 more removed lines; see GitHub link above)
+ 
+     function ME(UU) {
+       return pU => {
+         const aU = document.createElement("div");
+         aU.className = "CodeEditorTooltip";
+         let EU = !1;
+         return queueMicrotask((() => {
+           EU || (HU.render((0, wa.jsx)(AU.c, {
+             text: UU
+           }), aU), pU.requestMeasure())
+         })), {
+           dom: aU,
+           destroy() {
+             EU = !0, queueMicrotask((() => {
+               HU.unmountComponentAtNode(aU)
+             }))
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1904-L1928` → after: `L1734-L1752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1734-L1752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1734-L1752) · [Before (L1904-L1928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1904-L1928)

```diff
-       let am = new Map;
-       for (let Om of mm)
-         for (let mm = 0; mm < Om.chunk.length; mm++) Om.chunk[mm].maxPoint <= 0 && am.set(Om.chunk[mm], Om.chunkPos[mm]);
-       let Xm = new Set;
-       for (let Om of xm)
-         for (let mm = 0; mm < Om.chunk.length; mm++) {
-           let xm = am.get(Om.chunk[mm]);
-           null == xm || (Qm ? Qm.mapPos(xm) : xm) != Om.chunkPos[mm] || (null === Qm || void 0 === Qm ? void 0 : Qm.touchesRange(xm, xm + Om.chunk[mm].length)) || Xm.add(Om.chunk[mm])
-         }
-       return Xm
-     }
-     class Wx {
-       constructor(mm, xm, Qm) {
-         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.layer = mm, this.skip = xm, this.minPoint = Qm, this.rank = am
-       }
- ... (9 more removed lines; see GitHub link above)
+       return EU => {
+         var cU;
+         if (!pU) return [];
+         const XU = null === (cU = EU.selection.LA[0]) || void 0 === cU ? void 0 : cU.head;
+         if (void 0 === XU) return [];
+         const dU = UU.languageService.getSignatureHelpItems(aU, XU, {});
+         if (!dU || !dU.items.length) return [];
+         const HU = dU.applicableSpan.start - dU.items[0].prefixDisplayParts.map((UU => UU.text)).join("").length,
+           sU = dU.applicableSpan.start,
+           hU = EU.doc.lineAt(XU),
+           DU = hU.from,
+           vU = Math.min(hU.to, XU);
+         let AU, nU;
+         return HU < DU ? (AU = DU, nU = vU) : (AU = HU, nU = sU), [{
+           pos: AU,
+           end: nU,
+ ... (3 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1930-L1938` → after: `L1754-L1794`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1754-L1794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1754-L1794) · [Before (L1930-L1938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1930-L1938)

```diff
-       gotoInner(mm, xm, Qm) {
-         for (; this.chunkIndex < this.layer.chunk.length;) {
-           let xm = this.layer.chunk[this.chunkIndex];
-           if (!(this.skip && this.skip.has(xm) || this.layer.chunkEnd(this.chunkIndex) < mm || xm.maxPoint < this.minPoint)) break;
-           this.chunkIndex++, Qm = !1
-         }
-         if (this.chunkIndex < this.layer.chunk.length) {
-           let am = this.layer.chunk[this.chunkIndex].findIndex(mm - this.layer.chunkPos[this.chunkIndex], xm, !0);
-           (!Qm || this.rangeIndex < am) && this.setRangeIndex(am)
+     }
+ 
+     function VE(UU, pU) {
+       return (aU, EU, cU) => {
+         const XU = UU.languageService.getQuickInfoAtPosition(pU, EU);
+         if (!XU) return [];
+         const dU = XU.textSpan.start,
+           HU = XU.textSpan.start + XU.textSpan.length;
+         if (EU < dU || EU >= HU) return [];
+         if (XU.kind === KU().ScriptElementKind.memberFunctionElement || XU.kind === KU().ScriptElementKind.variableElement && "declare" === XU.kindModifiers) {
+           const UU = XU.displayParts.findIndex((UU => "space" === UU.kind)); - 1 !== UU && (XU.displayParts = XU.displayParts.slice(UU));
+           const pU = {
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
+ ... (25 more added lines; see GitHub link above)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1940-L1954` → after: `L1796-L1800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1796-L1800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1796-L1800) · [Before (L1940-L1954)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1940-L1954)

```diff
-         this.next()
-       }
-       forward(mm, xm) {
-         (this.to - mm || this.endSide - xm) < 0 && this.gotoInner(mm, xm, !0)
-       }
-       next() {
-         for (;;) {
-           if (this.chunkIndex == this.layer.chunk.length) {
-             this.from = this.to = 1e9, this.value = null;
-             break
-           } {
-             let mm = this.layer.chunkPos[this.chunkIndex],
-               xm = this.layer.chunk[this.chunkIndex],
-               Qm = mm + xm.from[this.rangeIndex];
-             if (this.from = Qm, this.to = mm + xm.to[this.rangeIndex], this.value = xm.value[this.rangeIndex], this.setRangeIndex(this.rangeIndex + 1), this.minPoint < 0 || this.value.point && this.to - this.from >= this.minPoint) break
+         const sU = [];
+         for (const UU of XU.displayParts) sU.push({
+           str: UU.text,
+           style: {
+             color: pE.text
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L1957-L2003` → after: `L1812-L1817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1812-L1817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1812-L1817) · [Before (L1957-L2003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L1957-L2003)

```diff
-       }
-       setRangeIndex(mm) {
-         if (mm == this.layer.chunk[this.chunkIndex].value.length) {
-           if (this.chunkIndex++, this.skip)
-             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
-           this.rangeIndex = 0
-         } else this.rangeIndex = mm
-       }
-       nextChunk() {
-         this.chunkIndex++, this.rangeIndex = 0, this.next()
-       }
-       compare(mm) {
-         return this.from - mm.from || this.startSide - mm.startSide || this.rank - mm.rank || this.to - mm.to || this.endSide - mm.endSide
-       }
-     }
-     class jx {
- ... (31 more removed lines; see GitHub link above)
+         return [{
+           pos: dU,
+           end: HU,
+           above: !0,
+           create: ME(sU)
+         }]
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L2007-L2051` → after: `L1842-L1915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1842-L1915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1842-L1915) · [Before (L2007-L2051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L2007-L2051)

```diff
-     function qx(mm, xm) {
-       for (let Qm = mm[xm];;) {
-         let am = 1 + (xm << 1);
-         if (am >= mm.length) break;
-         let Xm = mm[am];
-         if (am + 1 < mm.length && Xm.compare(mm[am + 1]) >= 0 && (Xm = mm[am + 1], am++), Qm.compare(Xm) < 0) break;
-         mm[am] = Qm, mm[xm] = Xm, xm = am
-       }
-     }
-     class zx {
-       constructor(mm, xm, Qm) {
-         this.minPoint = Qm, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = jx.from(mm, xm, Qm)
-       }
-       goto(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(mm, xm), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = mm, this.endSide = xm, this.openStart = -1, this.next(), this
- ... (29 more removed lines; see GitHub link above)
+     function CE(UU, pU, aU, EU, cU) {
+       const XU = UU.languageService.getFormattingEditsForDocument(EU, bE);
+       if (!XU.length) return FU.c.error("Code is already formatted.");
+       XU.sort(((UU, pU) => pU.span.start - UU.span.start));
+       let dU = UU.getSourceFile(EU).getFullText();
+       for (const HU of XU) dU = dU.slice(0, HU.span.start) + HU.nh + dU.slice(HU.span.start + HU.span.length);
+       return dU !== (aU ? (0, WU.p)(dU, cU) : (0, WU.n)(dU)) ? FU.c.error("Formatting the code will go beyond the character limit.") : FU.c.value(dU)
+     }
+     const rE = XU.h.define(),
+       TE = {
+         lineNumbers: !0,
+         tabSize: 4
+       };
+ 
+     function fE(UU) {
+       let {
+ ... (58 more added lines; see GitHub link above)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L2053-L2057` → after: `L1917-L1924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1917-L1924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1917-L1924) · [Before (L2053-L2057)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L2053-L2057)

```diff
-             this.removeActive(am), Qm && Rx(Qm, am)
-           } else {
-             if (!this.cursor.value) {
-               this.to = this.endSide = 1e9;
-               break
+           }, XU = new Map, dU = [];
+           if (UU) {
+             const UU = null !== pU && void 0 !== pU ? pU : {
+               [TU.f]: aU || "\n"
+             };
+             for (const [pU, aU] of Object.entries(UU)) {
+               const UU = sE(pU);
+               XU.set(UU, aU || "\n"), dU.push(UU)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L2059-L2070` → after: `L1926-L1933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1926-L1933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1926-L1933) · [Before (L2059-L2070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L2059-L2070)

```diff
-             if (this.cursor.from > mm) {
-               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
-               break
-             } {
-               let mm = this.cursor.value;
-               if (mm.point) {
-                 if (!(xm && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
-                   this.point = mm, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = mm.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
-                   break
-                 }
-                 this.cursor.next()
-               } else this.addActive(Qm), this.cursor.next()
+             const cU = sE(null !== EU && void 0 !== EU ? EU : TU.f);
+             XU.has(cU) ? XU.set(cU, aU || "\n") : (XU.set(cU, aU || "\n"), dU.push(cU)), XU.set("/node_modules/@bloxd/index.d.ts", DU.default), dU.push("/node_modules/@bloxd/index.d.ts");
+             for (const pU of Object.values(rU.e)) {
+               XU.set(pU.typesVfsPath, pU.types), dU.push(pU.typesVfsPath);
+               for (const [UU, aU] of Object.entries(pU.files)) {
+                 const EU = `/plugin-preview/${pU.name}/${UU}`;
+                 XU.set(EU, aU || "\n"), dU.push(EU)
+               }
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L2073-L2085` → after: `L1977-L1988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1977) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1977-L1988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1977-L1988) · [Before (L2073-L2085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L2073-L2085)

```diff
-         }
-         if (Qm) {
-           this.openStart = 0;
-           for (let xm = Qm.length - 1; xm >= 0 && Qm[xm] < mm; xm--) this.openStart++
-         }
-       }
-       activeForPoint(mm) {
-         if (!this.active.length) return this.active;
-         let xm = [];
-         for (let Qm = this.active.length - 1; Qm >= 0 && !(this.activeRank[Qm] < this.pointRank); Qm--)(this.activeTo[Qm] > mm || this.activeTo[Qm] == mm && this.active[Qm].endSide >= this.point.endSide) && xm.push(this.active[Qm]);
-         return xm.reverse()
-       }
-       openEnd(mm) {
+         }), !0
+       })), () => {
+         OU.current = null, pp.current = null, LU(null)
+       })), [LU, BU]);
+       const Kp = pU ? BU ? null : null !== zU && void 0 !== zU ? zU : TU.f : Xa.d,
+         Vp = Dp(OU, Kp);
+       np(OU, MU), (0, qU.c)("FormatCode", (() => {
+         if (!JU || !OU.current || BU) return;
+         const {
+           MA: UU,
+           fsMap: aU
+         } = JU, EU = UU.getSourceFile(Mp).getFullText();
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L2087` → after: `L1990-L2103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1990) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1990-L2103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L1990-L2103) · [Before (L2087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L2087)

```diff
-         for (let Qm = this.activeTo.length - 1; Qm >= 0 && this.activeTo[Qm] > mm; Qm--) xm++;
+         if (pU && xU)
+           for (const [pU, HU] of Object.entries(xU)) pU !== (null !== zU && void 0 !== zU ? zU : TU.f) && (cU += HU.length);
+         const XU = CE(UU, 0, pU, Mp, cU);
+         if (XU.isError()) return void MU({
+           message: XU.asError().message,
+           type: "warning"
+         });
+         const dU = XU.getValue();
+         dU && (OU.current.dispatch({
+           changes: {
+             from: 0,
+             to: EU.length,
+             insert: dU
+           },
+           selection: {
+             anchor: dU.length
+ ... (98 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L2089-L2145` → after: `L2105-L2123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R2105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L2105-L2123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/366.js#L2105-L2123) · [Before (L2089-L2145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/366.js#L2089-L2145)

```diff
-       }
-     }
- 
-     function Lx(mm, xm, Qm, am, Xm, Om) {
-       mm.goto(xm), Qm.goto(am);
-       let nm = am + Xm,
-         gm = am,
-         Ym = am - xm,
-         cm = !!Om.boundChange;
-       for (let Km = !1;;) {
-         let xm = mm.to + Ym - Qm.to,
-           am = xm || mm.endSide - Qm.endSide,
-           Xm = am < 0 ? mm.to + Ym : Qm.to,
-           ym = Math.min(Xm, nm);
-         if (mm.point || Qm.point ? (mm.point && Qm.point && Ix(mm.point, Qm.point) && Cx(mm.activeForPoint(mm.to), Qm.activeForPoint(Qm.to)) || Om.comparePoint(gm, ym, mm.point, Qm.point), Km = !1) : (Km && Om.boundChange(gm), ym > gm && !Cx(mm.active, Qm.active) && Om.compareRan … [truncated]
-         gm = Xm, am <= 0 && mm.next(), am >= 0 && Qm.next()
- ... (41 more removed lines; see GitHub link above)
+       }), [pU, JU, RU, kU, oU, Mp, zU, BU, uU, AU, GU, QU, hp, vp, Ap, tU]);
+       if (!JU || !PU && !BU) return (0, wa.jsx)("div", {
+         className: "CodeEditorContent",
+         children: (0, wa.jsx)(CU.c, {})
+       });
+       const Cp = BU ? `plugin-${BU}-${null!==uU&&void 0!==uU?uU:"index.ts"}` : PU ? `collab-${PU.clientID}` : `local-${pU}`;
+       return (0, wa.jsx)(XU.q, {
+         value: BU ? null !== NU && void 0 !== NU ? NU : "" : aU,
+         onChange: HU,
+         extensions: bp,
+         className: "CodeEditorContent",
+         theme: FU ? ca : "dark",
+         editable: AU && !BU,
+         basicSetup: TE,
+         onCreateEditor: UU => {
+           var pU;
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/367.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/367.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L4)

```diff
-   55154: (mm, xm, Qm) => {
+   55715: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6` → after: `L6-L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L6-L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L6-L258) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6)

```diff
-       c: () => am
+       e: () => Qp,
+       i: () => xp,
+       l: () => lp,
+       o: () => hU,
+       q: () => tp,
+       u: () => DU,
+       v: () => Cp
+     });
+     var EU = aU(55719),
+       cU = aU(55725),
+       XU = aU(55736);
+     class dU {
+       constructor(UU, pU, aU, EU) {
+         this.state = UU, this.pos = pU, this.explicit = aU, this.view = EU, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(UU) {
+ ... (237 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6359-L6360` → after: `L261-L1287`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L261-L1287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L261-L1287) · [Before (L6359-L6360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6359-L6360)

```diff
- /** An intrinsic object that provides basic mathematics functionality and constants. */
- declare var Math: Math;
+     function qU(UU, pU) {
+       return UU ? pU ? UU + " " + pU : UU : pU
+     }
+ 
+     function lU(UU, pU, aU, EU, XU, dU) {
+       let HU, sU, hU = UU.textDirection == cU.f.RTL,
+         DU = hU,
+         vU = !1,
+         AU = "top",
+         nU = pU.left - XU.left,
+         MU = XU.right - pU.right,
+         KU = EU.right - EU.left,
+         VU = EU.bottom - EU.top;
+       if (DU && nU < Math.min(KU, MU) ? DU = !1 : !DU && MU < Math.min(KU, nU) && (DU = !0), KU <= (DU ? nU : MU)) HU = Math.max(XU.top, Math.min(aU.top, XU.bottom - VU)) - pU.top, sU = Math.min(400, DU ? nU : MU);
+       else {
+         vU = !0, sU = Math.min(400, (hU ? pU.right : XU.right - pU.left) - 30);
+ ... (1011 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6362` → after: `L1289-L4058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R1289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L1289-L4058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L1289-L4058) · [Before (L6362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6362)

```diff
- declare var RegExp: RegExpConstructor;
+     function lp() {
+       return [Zp, qp]
+     }
+     const Rp = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";
+ 
+     function Fp(UU) {
+       for (let pU = 0; pU < 16; pU += 2)
+         if (Rp.charCodeAt(pU) == UU) return Rp.charAt(pU + 1);
+       return (0, EU.mb)(UU < 128 ? UU : UU + 1)
+     }
+ 
+     function Pp(UU, pU) {
+       return UU.languageDataAt("closeBrackets", pU)[0] || Tp
+     }
+     const Ip = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
+       Zp = cU.i.inputHandler.of(((UU, pU, aU, cU) => {
+ ... (2754 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6364` → after: `L4060-L4777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4060) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4060-L4777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L4060-L4777) · [Before (L6364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6364)

```diff
- declare var Error: ErrorConstructor;
+     function hp(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU,
+         EU = !1;
+       return UU.between(pU, aU, ((UU, cU) => {
+         UU < aU && cU > pU && (EU = !0)
+       })), EU ? UU.update({
+         filterFrom: pU,
+         filterTo: aU,
+         filter: (UU, EU) => UU >= aU || EU <= pU
+       }) : UU
+     }
+ 
+     function Dp(UU, pU, aU) {
+       var EU;
+       let cU = null;
+       return null === (EU = UU.field(sp, !1)) || void 0 === EU || EU.between(pU, aU, ((UU, pU) => {
+ ... (702 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6366-L6369` → after: `L4779-L4903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4779) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4779-L4903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L4779-L4903) · [Before (L6366-L6369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6366-L6369)

```diff
- /**
-  * An intrinsic object that provides functions to convert JavaScript values to and from the JavaScript Object Notation (JSON) format.
-  */
- declare var JSON: JSON;
+     function bU(UU, pU, aU) {
+       let EU, {
+           diagnostics: cU
+         } = UU.state.field(KU),
+         XU = -1,
+         dU = -1;
+       cU.between(pU - (aU < 0 ? 1 : 0), pU + (aU > 0 ? 1 : 0), ((UU, cU, HU) => {
+         let {
+           spec: sU
+         } = HU;
+         if (pU >= UU && pU <= cU && (UU == cU || (pU > UU || aU > 0) && (pU < cU || aU < 0))) return EU = sU.diagnostics, XU = UU, dU = cU, !1
+       }));
+       let HU = UU.state.facet(qU).tooltipFilter;
+       return EU && HU && (EU = HU(EU, UU.state)), EU ? {
+         pos: XU,
+         end: dU,
+ ... (109 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6371` → after: `L4905-L5239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4905) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4905-L5239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L4905-L5239) · [Before (L6371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6371)

```diff
- declare var Array: ArrayConstructor;
+     function lU(UU, pU) {
+       return UU ? pU ? (aU, EU) => pU(UU(aU, EU), EU) : UU : pU
+     }
+ 
+     function RU(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return [qU.of({
+         source: UU,
+         config: pU
+       }), fU, LU]
+     }
+ 
+     function FU(UU) {
+       let pU = [];
+       if (UU) UU: for (let {
+           name: aU
+ ... (319 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6373` → after: `L5241-L6335`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R5241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L5241-L6335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L5241-L6335) · [Before (L6373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6373)

```diff
- declare var ArrayBuffer: ArrayBufferConstructor;
+     function YU(UU) {
+       return "error" == UU ? 4 : "warning" == UU ? 3 : "info" == UU ? 2 : 1
+     }
+ 
+     function NU(UU) {
+       let pU = "hint",
+         aU = 1;
+       for (let EU of UU) {
+         let UU = YU(EU.severity);
+         UU > aU && (aU = UU, pU = EU.severity)
+       }
+       return pU
+     }
+     EU.l;
+     const LU = [KU, EU.i.Gc.compute([KU], (UU => {
+       let {
+ ... (1079 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6375` → after: `L6337-L8123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R6337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L6337-L8123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L6337-L8123) · [Before (L6375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6375)

```diff
- declare var Int8Array: Int8ArrayConstructor;
+     function RU(UU, pU) {
+       for (let aU in UU) "class" == aU && pU.class ? pU.class += " " + UU.class : "style" == aU && pU.style ? pU.style += ";" + UU.style : pU[aU] = UU[aU];
+       return pU
+     }
+     const FU = Object.create(null);
+ 
+     function PU(UU, pU, aU) {
+       if (UU == pU) return !0;
+       UU || (UU = FU), pU || (pU = FU);
+       let EU = Object.keys(UU),
+         cU = Object.keys(pU);
+       if (EU.length - (aU && EU.indexOf(aU) > -1 ? 1 : 0) != cU.length - (aU && cU.indexOf(aU) > -1 ? 1 : 0)) return !1;
+       for (let XU of EU)
+         if (XU != aU && (-1 == cU.indexOf(XU) || UU[XU] !== pU[XU])) return !1;
+       return !0
+     }
+ ... (1771 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6377` → after: `L8125-L8606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R8125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L8125-L8606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L8125-L8606) · [Before (L6377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6377)

```diff
- declare var Uint8Array: Uint8ArrayConstructor;
+     function ta(UU, pU) {
+       let aU = pU.spec.attributes,
+         EU = pU.spec.class;
+       return aU || EU ? (UU || (UU = {
+         class: "cm-line"
+       }), aU && RU(aU, UU), EU && (UU.class += " " + EU), UU) : UU
+     }
+ 
+     function Ja(UU) {
+       let pU = [];
+       for (let aU = UU.parents.length; aU > 1; aU--) {
+         let EU = aU == UU.parents.length ? UU.tile : UU.parents[aU].tile;
+         EU instanceof Za && pU.push(EU.mark)
+       }
+       return pU
+     }
+ ... (466 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6379` → after: `L8608-L10770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R8608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L8608-L10770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L8608-L10770) · [Before (L6379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6379)

```diff
- declare var Int16Array: Int16ArrayConstructor;
+     function aE(UU, pU, aU) {
+       let cU = new pE;
+       return EU.F.compare(UU, pU, aU, cU), cU.changes
+     }
+     class EE {
+       constructor() {
+         this.changes = []
+       }
+       compareRange(UU, pU) {
+         SU(UU, pU, this.changes)
+       }
+       comparePoint() {}
+       boundChange(UU) {
+         SU(UU, UU, this.changes)
+       }
+     }
+ ... (2147 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6381` → after: `L10772-L12357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R10772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L10772-L12357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L10772-L12357) · [Before (L6381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6381)

```diff
- declare var Uint16Array: Uint16ArrayConstructor;
+     function mc(UU) {
+       let pU = UU.facet(ha).filter((UU => "function" != typeof UU)),
+         aU = UU.facet(va).filter((UU => "function" != typeof UU));
+       return aU.length && pU.push(EU.F.join(aU)), pU
+     }
+     class wc {
+       constructor(UU, pU, aU) {
+         let EU = 0,
+           cU = 0,
+           XU = 0;
+         this.viewports = aU.map((aU => {
+           let {
+             from: cU,
+             to: XU
+           } = aU, dU = pU.lineAt(cU, lc.ByPos, UU, 0, 0).top, HU = pU.lineAt(XU, lc.ByPos, UU, 0, 0).bottom;
+           return EU += HU - dU, {
+ ... (1570 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6383` → after: `L12359-L12392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R12359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L12359-L12392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L12359-L12392) · [Before (L6383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6383)

```diff
- declare var Int32Array: Int32ArrayConstructor;
+     function eX() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [jX.of(UU), tX, yX, kX, gp.of(!0)]
+     }
+ 
+     function QX(UU) {
+       return UU.startState.facet(jX) != UU.state.facet(jX)
+     }
+     const tX = iX({
+       above: !0,
+       markers(UU) {
+         let {
+           state: pU
+         } = UU, aU = pU.facet(jX), cU = [];
+         for (let XU of pU.selection.LA) {
+           let dU = XU == pU.selection.main;
+ ... (18 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6385` → after: `L12394-L12646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R12394) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L12394-L12646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L12394-L12646) · [Before (L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6385)

```diff
- declare var Uint32Array: Uint32ArrayConstructor;
+     function JX(UU, pU) {
+       pU.style.animationDuration = UU.facet(jX).cursorBlinkRate + "ms"
+     }
+     const yX = iX({
+         above: !1,
+         markers(UU) {
+           let pU = [],
+             {
+               main: aU,
+               LA: cU
+             } = UU.state.selection;
+           for (let EU of cU)
+             if (!EU.empty)
+               for (let aU of uX.forRange(UU, "cm-selectionBackground", EU)) pU.push(aU);
+           if (lU.ios && !aU.empty && UU.state.facet(jX).iosSelectionHandles) {
+             for (let cU of uX.forRange(UU, "cm-selectionHandle cm-selectionHandle-start", EU.n.cursor(aU.from, 1))) pU.push(cU);
+ ... (237 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6387` → after: `L12648-L13454`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R12648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L12648-L13454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L12648-L13454) · [Before (L6387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6387)

```diff
- declare var Float32Array: Float32ArrayConstructor;
+     function hd() {
+       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [sd.of(UU), Dd || (Dd = Xa.fromClass(class {
+         constructor(UU) {
+           this.view = UU, this.Gc = uU.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(UU.state.facet(sd)), this.Gc = this.decorator.createDeco(UU)
+         }
+         makeDecorator(UU) {
+           return new pd({
+             regexp: UU.specialChars,
+             decoration: (pU, aU, cU) => {
+               let {
+                 doc: XU
+               } = aU.state, dU = (0, EU.Y)(pU[0], 0);
+               if (9 == dU) {
+                 let UU = XU.lineAt(cU),
+                   pU = aU.state.tabSize,
+ ... (791 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6389` → after: `L13456-L13539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R13456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L13456-L13539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L13456-L13539) · [Before (L6389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6389)

```diff
- declare var Float64Array: Float64ArrayConstructor;
+     function wd(UU, pU) {
+       let aU = UU.plugin(Od),
+         EU = aU ? aU.specs.indexOf(pU) : -1;
+       return EU > -1 ? aU.panels[EU] : null
+     }
+     const Od = Xa.fromClass(class {
+       constructor(UU) {
+         this.input = UU.state.facet(aH), this.specs = this.input.filter((UU => UU)), this.panels = this.specs.map((pU => pU(UU)));
+         let pU = UU.state.facet(md);
+         this.top = new UH(UU, !0, pU.topContainer), this.bottom = new UH(UU, !1, pU.bottomContainer), this.top.sync(this.panels.filter((UU => UU.top))), this.bottom.sync(this.panels.filter((UU => !UU.top)));
+         for (let aU of this.panels) aU.dom.classList.add("cm-panel"), aU.mount && aU.mount()
+       }
+       update(UU) {
+         let pU = UU.state.facet(md);
+         this.top.container != pU.topContainer && (this.top.sync([]), this.top = new UH(UU.view, !0, pU.topContainer)), this.bottom.container != pU.bottomContainer && (this.bottom.sync([]), this.bottom = new UH(UU.view, !1, pU.bottomContainer)), this.top.syncClasses(), this.bottom … [truncated]
+         let aU = UU.state.facet(aH);
+ ... (68 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6391-L6395` → after: `L13541-L13647`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R13541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L13541-L13647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/367.js#L13541-L13647) · [Before (L6391-L6395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/367.js#L6391-L6395)

```diff
- /**
-  * Evaluates JavaScript code and executes it.
-  * @param x A String value that contains valid JavaScript code.
-  */
- declare function eval(x: string): any;
+     function EH(UU, pU) {
+       let aU, cU = new Promise((UU => aU = UU)),
+         XU = UU => HH(UU, pU, aU);
+       UU.state.field(cH, !1) ? UU.dispatch({
+         effects: XH.of(XU)
+       }) : UU.dispatch({
+         effects: EU.L.appendConfig.of(cH.init((() => [XU])))
+       });
+       let dU = dH.of(XU);
+       return {
+         close: dU,
+         result: cU.then((pU => ((UU.win.queueMicrotask || (pU => UU.win.setTimeout(pU, 10)))((() => {
+           UU.state.field(cH).indexOf(XU) > -1 && UU.dispatch({
+             effects: dU
+           })
+         })), pU)))
+ ... (91 more added lines; see GitHub link above)
```
