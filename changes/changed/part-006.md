# Changed — Bundle Modifications Report (Part 006 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `6 / 182` (**300** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 42. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L497-L504` → after: `L3598-L3606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3598) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3598-L3606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/108.js#L3598-L3606) · [Before (L497-L504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/108.js#L497-L504)

```diff
-       const Hm = mm.ownerDocument.defaultView;
-       if (null === Hm) return !1;
-       const Um = Hm.innerWidth * Hm.innerHeight * xm;
-       for (const xm of mm.querySelectorAll("iframe")) {
-         var Am;
-         if (!(xm.clientWidth * xm.clientHeight < Um || !1 === (null === (Am = xm.checkVisibility) || void 0 === Am ? void 0 : Am.call(xm, {
-             visibilityProperty: !0
-           }))) && Dm(xm, mm, Hm) >= dm) return !0
+       return "object" === typeof mm ? mm.option : mm
+     }
+ 
+     function Om(mm, xm) {
+       var Qm;
+       if ("dropdown" === (null === (Qm = mm.userInput) || void 0 === Qm ? void 0 : Qm.type) && "object" === typeof mm.userInput.dropdownOptions[0]) {
+         for (const Qm of mm.userInput.dropdownOptions)
+           if (Xm(Qm) === xm) return "object" === typeof Qm ? Qm.cost : mm.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", mm, "input:", xm)
```

#### 43. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L506` → after: `L3608-L3614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3608-L3614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/108.js#L3608-L3614) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/108.js#L506)

```diff
-       return !1
+       return mm.cost
+     }
+ 
+     function nm(mm, xm, Qm) {
+       var am;
+       const Xm = null !== (am = Qm.excludedPlayers) && void 0 !== am ? am : [xm];
+       return mm.filter((mm => !Xm.includes(mm)))
```

#### 44. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L508` → after: `L3616-L3631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R3616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L3616-L3631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/108.js#L3616-L3631) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/108.js#L508)

```diff
-   }
+     Qm.d(xm, {
+       e: () => Om,
+       h: () => Xm,
+       k: () => nm,
+       n: () => am
+     })
+   },
+   39788: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       e: () => Xm
+     });
+     const am = "bedwarsQuickBuy",
+       Xm = ["damage", "protection", "generator"]
+   },
+   39685: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L4-L6) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L4-L9)

```diff
-   8399: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Fm,
-       g: () => Lm,
-       h: () => km,
-       i: () => hm
+   11253: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       AdinPlaySdkAdaptor: () => sm
```

#### 2. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L11-L27` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L8-L13) · [Before (L11-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L11-L27)

```diff
-     var dm = Um(7559),
-       xm = Um(8360),
-       Am = Um(5096);
-     const Dm = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(1741),
+       Xm = Qm(118),
+       Om = Qm(1438),
+       nm = Qm(906),
+       gm = Qm(6423),
+       Ym = Qm(6432);
```

#### 3. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L30-L50` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L16-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L16-L22) · [Before (L30-L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L30-L50)

```diff
-       return Dm.find((Hm => mm.matches(Hm.key)))
-     }
- 
-     function Lm(mm) {
-       var Hm, Um;
-       return null !== (Hm = null === (Um = Pm(mm)) || void 0 === Um ? void 0 : Um.id) && void 0 !== Hm ? Hm : null
-     }
- 
-     function Fm(mm) {
-       const Hm = mm.getBoundingClientRect(),
-         Um = function(mm) {
-           var Hm;
-           const Um = Pm(mm),
-             dm = null === (Hm = mm.parentElement) || void 0 === Hm ? void 0 : Hm.style;
-           return Um && dm ? {
-             x: parseFloat(dm.getPropertyValue(Um.x)) || 0,
- ... (5 more removed lines; see GitHub link above)
+       let xm = 0;
+       mm("addEventListener", 2, ((mm, Qm) => {
+         if (!Qm) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === mm.gdprApplies && (0, gm.noteNoGdprChoiceComing)();
+         const am = function(mm) {
+           const xm = "useractioncomplete" === mm.eventStatus || "tcloaded" === mm.eventStatus && !!mm.tcString;
+           return mm.gdprApplies && xm ? Ym.c.every((xm => !0 === mm.purpose.consents[xm])) : null
```

#### 4. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L52-L97` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L24-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L24-L28) · [Before (L52-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L52-L97)

```diff
-       return {
-         left: Hm.left - Um.x,
-         top: Hm.top - Um.y,
-         right: Hm.right - Um.x,
-         bottom: Hm.bottom - Um.y,
-         width: Hm.width,
-         height: Hm.height,
-         move: Um
-       }
-     }
- 
-     function hm(mm, Hm) {
-       return mm.classList.contains((0, Am.E)(Hm))
-     }
- 
-     function bm(mm, Hm) {
- ... (30 more removed lines; see GitHub link above)
+         if (null === am) return;
+         const Xm = ++xm;
+         if (!am) return void(0, gm.updateAnalyticsConsent)(!1);
+         const Om = window.__tcfapi;
+         Om ? Om("getNonIABVendorConsents", 2, ((mm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L99-L185` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L30-L32) · [Before (L99-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L99-L185)

```diff
-           const dm = Pm.querySelector(Hm.key),
-             xm = dm ? Fm(dm) : null;
-           return {
-             vars: Hm,
-             was: null !== (Um = null === xm || void 0 === xm ? void 0 : xm.move) && void 0 !== Um ? Um : {
-               x: 0,
-               y: 0
-             },
-             box: xm && xm.width > 0 && xm.height > 0 ? xm : null,
-             placed: bm(mm.documentElement, Hm.id),
-             ownMove: hm(mm.documentElement, Hm.id)
-           }
-         })),
-         [Nm, sm] = Im,
-         pm = Nm.box && sm.box && !Nm.ownMove && !sm.ownMove && (Nm.placed || sm.placed) && Nm.box.left < sm.box.right && sm.box.left < Nm.box.right ? (0, xm.M)([Nm.box, sm.box]) : null;
-       for (const {
- ... (71 more removed lines; see GitHub link above)
+           Xm === xm && (0, gm.updateAnalyticsConsent)(Qm && !0 === (null === (am = mm.nonIabVendorConsents) || void 0 === am ? void 0 : am[5]))
+         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+       }))
```

#### 6. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L189-L196` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L39-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L39-L42) · [Before (L189-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L189-L196)

```diff
-       let {
-         start: Hm,
-         end: Um,
-         width: dm,
-         zoneRight: Am
-       } = mm;
-       const Dm = Math.max(0, Math.floor(Um - Hm - dm));
-       return null === Am ? 0 : Math.min(Dm, Math.max(0, Math.ceil(Am + xm - Hm)))
+       const xm = Array.isArray(mm) ? mm.flat(2)[0] : void 0;
+       if ("string" !== typeof xm) return "";
+       const Qm = xm.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
+       return Km.m.test(Qm) ? Qm : ""
```

#### 7. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L200-L205` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L46) · [Before (L200-L205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L200-L205)

```diff
-       var Hm;
-       const Um = mm.querySelector(".JoystickZone"),
-         dm = null === Um || void 0 === Um ? void 0 : Um.getBoundingClientRect();
-       if (!Um || !dm || 0 === dm.width) return null;
-       const xm = null === (Hm = Um.parentElement) || void 0 === Hm ? void 0 : Hm.getBoundingClientRect();
-       return xm && xm.width > 0 ? Math.min(dm.right, xm.left + xm.width * bm) : dm.right
+       return "number" === typeof mm && Number.isSafeInteger(mm) && mm >= 0 ? mm : 0
```

#### 8. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L210-L219` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L50-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L50-L56) · [Before (L210-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L210-L219)

```diff
-       return Array.from(mm.children).filter((mm => !mm.classList.contains("HotBarRow")))
-     }
- 
-     function km(mm, Hm, Um, dm) {
-       let xm = mm;
-       for (let Am = 0; Am < Hm.length; Am++) {
-         const mm = Um(xm),
-           Am = Hm.filter((Hm => Hm.left < mm.right && Hm.right > mm.left && Hm.top < mm.bottom && Hm.bottom > mm.top));
-         if (0 === Am.length) break;
-         xm = dm(Math.min(...Am.map((mm => mm.top))))
+       var xm, Qm, am;
+       const Xm = "string" === typeof mm ? mm : "",
+         Om = "" === Xm ? null : null !== (xm = null === (Qm = document.getElementById(Xm)) || void 0 === Qm ? void 0 : Qm.closest(`[${ym.d}]`)) && void 0 !== xm ? xm : null,
+         nm = null !== (am = null === Om || void 0 === Om ? void 0 : Om.getAttribute(ym.d)) && void 0 !== am ? am : "";
+       return {
+         placement: Km.o.test(nm) ? nm : "",
+         adUnit: ((null === Om || void 0 === Om ? void 0 : Om.id) || Xm).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Km.wb)
```

#### 9. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L223-L249` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L59-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L59-L61) · [Before (L223-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L223-L249)

```diff
- 
-     function Rm(mm) {
-       return function(mm) {
-         const Hm = [],
-           Um = (mm, dm) => {
-             const xm = mm.getBoundingClientRect();
-             if (xm.width > 0 && xm.height > 0) Hm.push(mm);
-             else if (dm < 2)
-               for (const Hm of Array.from(mm.children)) Um(Hm, dm + 1)
-           };
-         for (const dm of mm) Um(dm, 0);
-         return Hm
-       }(am(mm).flatMap((mm => mm.classList.contains("AuraBarWrapper") ? [] : mm.classList.contains("BottomScreenStatBarList") ? Array.from(mm.children) : [mm]))).filter((mm => !mm.matches(lm)))
-     }
-     const lm = "[data-over-keys]",
-       Im = 8;
- ... (11 more removed lines; see GitHub link above)
+     class Dm {
+       constructor() {
+         this.counts = new Map
```

#### 10. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L251-L269` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L63-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L63-L69) · [Before (L251-L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L251-L269)

```diff
-       const Am = Math.ceil(mm.bottom - xm);
-       return mm.top - Am < Um ? 0 : Am
-     }
- 
-     function sm(mm) {
-       const Hm = mm.querySelector(".BottomMiddleElements"),
-         Um = Hm ? Array.from(Hm.querySelectorAll(lm)) : [];
-       if (0 === Um.length || mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const xm = Array.from(mm.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(dm.d).filter((mm => null !== mm));
-       for (const dm of Um) {
-         const mm = dm.getBoundingClientRect(),
-           Hm = parseFloat(dm.style.getPropertyValue("--over-keys-lift")) || 0,
-           Um = mm.width > 0 ? Nm({
-             left: mm.left,
-             top: mm.top + Hm,
-             right: mm.right,
- ... (3 more removed lines; see GitHub link above)
+       add(mm) {
+         const xm = JSON.stringify(mm),
+           Qm = this.counts.get(xm);
+         void 0 === Qm ? (this.counts.set(xm, {
+           count: mm,
+           ads: 1
+         }), this.counts.size >= 20 && this.send()) : Qm.ads = Math.min(Qm.ads + 1, Km.vb)
```

#### 11. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L271-L349` → after: `L71-L74`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L71-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L71-L74) · [Before (L271-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L271-L349)

```diff
-     }
- 
-     function pm(mm, Hm) {
-       var Um;
-       const dm = null === (Um = mm.querySelector(":scope > .AuraBarWrapper")) || void 0 === Um ? void 0 : Um.getBoundingClientRect();
-       return (dm && dm.height > 0 ? dm.top : Hm) - Am
-     }
-     const Mm = ".BottomScreenMessage, [data-passing-over-row]";
- 
-     function Km(mm, Hm, Um, dm, xm) {
-       const Am = mm => mm.map((mm => mm.getBoundingClientRect())),
-         Dm = Lm({
-           ...Um,
-           obstacles: Am(Um.obstacles.filter((mm => !mm.matches(Mm))))
-         }),
-         Bm = Hm.ownerDocument.defaultView,
- ... (63 more removed lines; see GitHub link above)
+       send() {
+         for (const {
+             count: mm,
+             ads: xm
```

#### 12. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L351-L367` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L76-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L76-L79) · [Before (L351-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L351-L367)

```diff
-         }(km, bm),
-         sm = Pm.get(Rm),
-         pm = {
-           shift: 0,
-           rise: null
-         };
-       let Mm = 0;
-       if (Nm) {
-         var Km;
-         const Hm = Im.getBoundingClientRect(),
-           Um = Nm.right - Nm.left,
-           Am = Nm.bottom - Nm.top;
-         pm.shift = (0, dm.P)({
-           start: Hm.left,
-           end: Hm.right,
-           width: Um,
- ... (1 more removed lines; see GitHub link above)
+           of this.counts.values())(0, em.reportClientAnalyticsEvent)({
+           type: "adAdvertiser",
+           ...mm,
+           count: xm
```

#### 13. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L369-L384` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L81) · [Before (L369-L384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L369-L384)

```diff
-         const Pm = lm.getBoundingClientRect().top,
-           Lm = (0, dm.n)(Rm, Pm),
-           hm = (0, dm.y)(Rm).filter((mm => !mm.classList.contains("BottomScreenMessage"))),
-           am = Hm.left + pm.shift;
-         if (pm.rise = (0, dm.r)(Bm, Rm, {
-             left: am,
-             right: am + Um,
-             height: Am,
-             rowTop: Pm,
-             besideBottom: Lm,
-             obstacles: hm
-           }, `${Math.round(Hm.left)}+${pm.shift}:${Math.round(Um)}x${Math.round(Am)}`, (null !== (Km = null === sm || void 0 === sm ? void 0 : sm.shift) && void 0 !== Km ? Km : 0) === pm.shift), (0, Dm.i)(bm, "shop") || (0, Dm.i)(bm, "bag")) {
-           const Hm = Fm * (0, xm.S)(mm),
-             Um = null !== pm.rise ? Pm - pm.rise : Pm - dm.f - (km.classList.contains("NoAuraBar") ? 0 : Hm);
-           Mm = Math.round(Pm - dm.f - Hm - Um)
-         }
+         this.counts.clear()
```

#### 14. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L392-L495` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L84-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L84-L86) · [Before (L392-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L392-L495)

```diff
-   },
-   8356: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Xm,
-       i: () => Km
-     });
-     var dm = Um(8360),
-       xm = Um(8368),
-       Am = Um(1373),
-       Dm = Um(8391),
-       Bm = Um(8399);
-     const Pm = 6;
-     var Lm = Um(8408);
-     const Fm = 8,
-       hm = 10,
-       bm = 6.5;
- ... (88 more removed lines; see GitHub link above)
+     class um {
+       constructor() {
+         this.domains = new WeakMap
```

#### 15. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L497-L515` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR88) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L88-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L88-L89) · [Before (L497-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L497-L515)

```diff
-     }
- 
-     function lm(mm, Hm) {
-       return null === Hm ? null : Math.min(Hm, Math.max(0, Math.floor(mm.rowTop - mm.height)))
-     }
- 
-     function Im(mm, Hm, Um, dm) {
-       var xm;
-       const Am = Hm.right - Math.max(mm.width, sm);
-       return Nm(mm, Hm, Um, dm, null !== (xm = mm.keyFaces) && void 0 !== xm ? xm : [], Dm.f, (Um => ({
-         left: Am,
-         top: Um - Math.max(mm.height, sm),
-         right: Hm.right,
-         bottom: Um
-       })))
-     }
- ... (3 more removed lines; see GitHub link above)
+       requested(mm) {
+         const xm = null === mm || void 0 === mm ? void 0 : mm.slot;
```

#### 16. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L517-L637` → after: `L91-L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR91) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L91-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L91-L97) · [Before (L517-L637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L517-L637)

```diff
-         const Dm = Um - Am;
-         return null !== (xm = dm({
-           ...Hm,
-           besideBottom: Dm,
-           judge: !0
-         })) && void 0 !== xm ? xm : Math.ceil(mm.rowTop - Dm)
-       }))
-     }
-     const sm = 36,
-       pm = new WeakMap,
-       Mm = new WeakMap;
- 
-     function Km(mm) {
-       let {
-         inGame: Hm = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
- ... (105 more removed lines; see GitHub link above)
+         "object" === typeof xm && null !== xm && this.domains.set(xm, Fm(null === (Qm = xm.getTargeting) || void 0 === Qm ? void 0 : Qm.call(xm, "hb_adomain")))
+       }
+       rendered(mm) {
+         var xm;
+         if ("object" !== typeof mm || null === mm) return "";
+         const Qm = this.domains.get(mm);
+         return this.domains.delete(mm), null !== Qm && void 0 !== Qm ? Qm : Fm(null === (xm = mm.getTargeting) || void 0 === xm ? void 0 : xm.call(mm, "hb_adomain"))
```

#### 17. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L644-L652` → after: `L102-L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L102-L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L102-L107) · [Before (L644-L652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L644-L652)

```diff
-       var Um;
-       const dm = `${Hm.x},${Hm.y}`;
-       if ((null !== (Um = hm.get(mm)) && void 0 !== Um ? Um : "0,0") !== dm) {
-         hm.set(mm, dm);
-         for (const [Um, xm] of [
-             [bm[0], 0 === Hm.x ? "" : `${Hm.x}px`],
-             [bm[1], 0 === Hm.y ? "" : `${Hm.y}px`],
-             [bm[2], "0,0" === dm ? "" : "1"]
-           ]) "" === xm ? mm.style.removeProperty(Um) : mm.style.setProperty(Um, xm)
+       return Qm => {
+         try {
+           xm(Qm)
+         } catch (am) {
+           console.error(`AD: couldn't count ${mm}`, am)
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L662-L715` → after: `L111-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L111-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L111-L140) · [Before (L662-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L662-L715)

```diff
-     function pm(mm) {
-       const {
-         classList: Hm,
-         style: Um
-       } = mm, dm = Hm.contains("Resting") || Hm.contains("AutorunHome");
-       return [Hm.contains("Resting"), dm, Um.display, Um.width, dm ? Um.transform : "" !== Um.transform].join("|")
-     }
- 
-     function Mm(mm) {
-       var Hm;
-       const Um = mm.documentElement.classList,
-         Pm = mm.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         hm = null === Pm || void 0 === Pm ? void 0 : Pm.closest(".BottomMiddleElements"),
-         bm = null !== hm && void 0 !== hm ? hm : mm.querySelector(".BottomMiddleElements"),
-         Rm = mm.defaultView,
-         Nm = (0, Am.i)(mm.documentElement, "shop"),
- ... (38 more removed lines; see GitHub link above)
+     function tm() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
+       const xm = new Dm,
+         Qm = new um;
+       let am = !1;
+       const Xm = Pm("a GPT request", (mm => {
+           Qm.requested(mm)
+         })),
+         Om = Pm("a GPT render", (mm => {
+           am || function(mm, xm, Qm) {
+             var am, Xm;
+             !1 === (null === Qm || void 0 === Qm ? void 0 : Qm.isEmpty) && mm.add({
+               ...Vm(null === (am = Qm.slot) || void 0 === am || null === (Xm = am.getSlotElementId) || void 0 === Xm ? void 0 : Xm.call(am)),
+               source: "gpt",
+               advertiserDomain: xm.rendered(Qm.slot),
+               gptAdvertiserId: bm(Qm.advertiserId),
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L717-L719` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L142) · [Before (L717-L719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L717-L719)

```diff
-         }(Um, Lm) : null;
-         if (Fm) return Fm;
-         if ("drawn" === Pm) {
+         }("googletag.cmd", (() => {
```

#### 20. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L721-L886` → after: `L144-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L144-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L144-L158) · [Before (L721-L886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L721-L886)

```diff
-           const mm = (null !== (hm = Um.querySelector(".JoystickBase")) && void 0 !== hm ? hm : Um).getBoundingClientRect();
-           return mm.width > 0 ? (0, dm.i)(mm) : null
-         }
-         const bm = parseFloat(Um.style.width);
-         if (!(bm > 0)) return null;
-         const am = Lm.left + .15 * Hm.innerWidth,
-           km = Lm.top + .5 * Hm.innerHeight;
-         return {
-           left: am,
-           top: km,
-           right: am + bm,
-           bottom: km + bm
-         }
-       }(mm, Rm);
-       if ("hold" === pm) return;
-       am(hm, {
- ... (150 more removed lines; see GitHub link above)
+           return null === (xm = mm.googletag) || void 0 === xm ? void 0 : xm.cmd
+         }), Pm("GPT's events: no listeners", (() => {
+           var xm, Qm, am, nm;
+           const gm = null === (xm = mm.googletag) || void 0 === xm || null === (Qm = xm.pubads) || void 0 === Qm ? void 0 : Qm.call(xm);
+           null === gm || void 0 === gm || null === (am = gm.addEventListener) || void 0 === am || am.call(gm, "slotRequested", Xm), null === gm || void 0 === gm || null === (nm = gm.addEventListener) || void 0 === nm || nm.call(gm, "slotRenderEnded", Om)
+         }))),
+         gm = setInterval((() => {
+           xm.send()
+         }), 3e5),
+         Ym = (0, em.onFlushingClientAnalyticsEvents)((() => {
+           xm.send()
+         }));
+       return () => {
+         am || (am = !0, nm(), clearInterval(gm), Ym(), xm.send())
+       }
```

#### 21. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L890-L941` → after: `L166-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR166) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L166-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L166-L196) · [Before (L890-L941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L890-L941)

```diff
-       const mm = (0, Dm.l)(((mm, Hm) => `${mm}:${(0,Bm.i)(mm,Hm)?"portrait":"landscape"}`)),
-         {
-           left: Hm,
-           right: Um
-         } = (0, xm.l)(["notchSize"]).notchSize,
-         Fm = (0, Lm.j)(),
-         [bm, am] = (0, dm.useState)((() => Nm(Fm))),
-         km = (0, dm.useCallback)((() => {
-           Am.c.heldHudSize() || am(Nm(Fm))
-         }), [Fm]);
-       return (0, dm.useLayoutEffect)(km, [km, mm, Hm, Um]), (0, Pm.e)(hm.f, km), (0, dm.useEffect)((() => Am.c.onRelease(km)), [km]), bm
-     }
-   },
-   8368: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => bm,
- ... (36 more removed lines; see GitHub link above)
+       const mm = document.getElementById(Jm.g);
+       if (null === mm) return () => {};
+       let xm = !1,
+         Qm = null;
+       const am = () => {
+           if (xm) return;
+           ! function(mm) {
+             const xm = mm.ownerDocument.defaultView;
+             if (null === xm) return;
+             const Qm = (mm, am) => {
+               const Xm = am * (0, Am.d)(mm, xm),
+                 Om = Xm < Am.h;
+               Om !== mm.hasAttribute(km) && (Om ? mm.setAttribute(km, "") : mm.removeAttribute(km));
+               for (const xm of mm.children) Qm(xm, Xm)
+             };
+             Qm(mm, 1)
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L944-L989` → after: `L199-L219`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L199-L219)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L199-L219) · [Before (L944-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L944-L989)

```diff
-     const am = `.TouchInventoryKey, .TouchSprintKey, ${Dm.d}`;
- 
-     function km(mm, Hm) {
-       const Um = Hm.map((Hm => {
-         const Um = mm.ownerDocument.createElement("div");
-         return Um.className = `TouchSlotProbe TouchSlot${Hm}`, {
-           slot: Hm,
-           probe: Um
-         }
-       }));
-       mm.append(...Um.map((mm => {
-         let {
-           probe: Hm
-         } = mm;
-         return Hm
-       })));
- ... (30 more removed lines; see GitHub link above)
+     var Sm = Qm(822),
+       Tm = Qm(102);
+     const rm = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
+       dm = Jm.l;
+     class sm extends am.e {
+       constructor() {
+         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = rm, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
+       }
+       static async setup() {
+         return (0, nm.canonicaliseZonesWhenIdle)(rm), (0, gm.setUpGtag)({
+             tcfCmp: !0
+           }), om(), await (0, Om.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
+           function() {
+             if (window.__tcfapi) return void cm(window.__tcfapi);
+             let mm = 0;
+             const xm = window.setInterval((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L991-L992` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR221) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L221) · [Before (L991-L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L991-L992)

```diff
-               slot: Hm,
-               face: Um
+               startVenatusHashedEmailId: xm
```

#### 24. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L994-L1001` → after: `L223-L226`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L223-L226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L223-L226) · [Before (L994-L1001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L994-L1001)

```diff
-             return null === Um ? Hm : Dm.shift()
-           }))
-         }(dm, [...xm, ...Dm].filter((mm => null !== mm)))
-       } finally {
-         for (const {
-             probe: mm
-           }
-           of Um) mm.remove()
+             xm()
+           })).catch((mm => {
+             console.error("AD: Failed to load the hashed email ID:", mm)
+           })), new sm
```

#### 25. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1003-L1058` → after: `L228-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L228-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L228-L239) · [Before (L1003-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1003-L1058)

```diff
-     }
- 
-     function Rm(mm, Hm) {
-       const [Um, Am] = (0, dm.useState)((() => (0, Bm.i)(mm)));
-       return (0, dm.useLayoutEffect)((() => {
-         var Um;
-         const dm = Hm.current;
-         if (!dm) return;
-         const Pm = (0, Bm.i)(mm),
-           Fm = () => {
-             const mm = km(dm, Pm);
-             Am((Hm => {
-               const Um = null !== mm && void 0 !== mm ? mm : Hm.length === Pm.length ? Hm : Pm;
-               return Um.join() === Hm.join() ? Hm : Um
-             }))
-           };
- ... (40 more removed lines; see GitHub link above)
+       playRewarded(mm, xm) {
+         if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
+           console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
+           const Qm = "video_reward";
+           window.aiptag.cmd.player.push((function() {
+             window.aiptag.adplayer.startPreRoll({
+               alias: Qm
+             })
+           })), window.adStartSoPause(mm, {
+             onFailCb: xm
+           })
+         } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), xm()
```

#### 26. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1060-L1078` → after: `L241-L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L241-L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L241-L246) · [Before (L1060-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1060-L1078)

```diff
-     }
- 
-     function Am(mm) {
-       return 0 === mm.length ? null : mm.reduce(((mm, Hm) => ({
-         left: Math.min(mm.left, Hm.left),
-         top: Math.min(mm.top, Hm.top),
-         right: Math.max(mm.right, Hm.right),
-         bottom: Math.max(mm.bottom, Hm.bottom)
-       })))
-     }
- 
-     function Dm(mm, Hm) {
-       const Um = Math.max(0, (Hm - (mm.right - mm.left)) / 2),
-         dm = Math.max(0, (Hm - (mm.bottom - mm.top)) / 2);
-       return {
-         left: mm.left - Um,
- ... (3 more removed lines; see GitHub link above)
+       playVideoAd(mm, xm) {
+         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (xm ? ` (alias: ${xm})` : "")), window.aiptag.cmd.player.push((function() {
+           window.aiptag.adplayer.startPreRoll({
+             alias: xm
+           })
+         })), window.adStartSoPause(mm)) : (mm(), console.error("AIP ad lib not loaded, no ad playing"))
```

#### 27. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1080-L1087` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L248-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L248-L249) · [Before (L1080-L1087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1080-L1087)

```diff
-     }
- 
-     function Bm(mm, Hm) {
-       return {
-         left: mm.left - Hm,
-         top: mm.top - Hm,
-         right: mm.right + Hm,
-         bottom: mm.bottom + Hm
+       whenVideoAdShows(mm) {
+         return (0, Jm.b)(mm)
```

#### 28. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1089-L1111` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L251-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L251-L253) · [Before (L1089-L1111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1089-L1111)

```diff
-     }
- 
-     function Pm(mm) {
-       return Array.from(mm).flatMap((mm => {
-         const Hm = mm.getBoundingClientRect();
-         return Hm.width > 0 && Hm.height > 0 ? [dm(Hm)] : []
-       }))
-     }
- 
-     function Lm(mm, Hm) {
-       return Hm.x >= mm.left && Hm.x <= mm.right && Hm.y >= mm.top && Hm.y <= mm.bottom
-     }
- 
-     function Fm(mm, Hm, Um) {
-       let dm = null,
-         Am = 1 / 0;
- ... (7 more removed lines; see GitHub link above)
+       isVideoAdLayerShowing() {
+         const mm = document.getElementById(Jm.g);
+         return null !== mm && mm.childElementCount > 0 && "none" !== getComputedStyle(mm).display
```

#### 29. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1113-L1117` → after: `L255-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L255-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L255-L271) · [Before (L1113-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1113-L1117)

```diff
-       if (null !== dm) return dm;
-       let Bm = 1 / 0;
-       for (const {
-           id: Pm,
-           box: Fm
+       clearUnseenVideoAd() {
+         const mm = document.getElementById(Jm.g);
+         if (null === mm) return;
+         const xm = () => {
+           null !== mm.firstChild && mm.replaceChildren(), "none" !== mm.style.display && (mm.style.display = "none")
+         };
+         xm(), this.stopKeepingCleared();
+         const Qm = new MutationObserver(xm);
+         Qm.observe(mm, {
+           childList: !0,
+           attributeFilter: ["style"]
+         });
+         const am = setTimeout((() => {
+           this.stopKeepingCleared()
+         }), dm);
+         this.stopKeepingCleared = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1125-L1133` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L274-L275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L274-L275) · [Before (L1125-L1133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1125-L1133)

```diff
-       return dm
-     }
- 
-     function hm(mm, Hm, Um) {
-       return {
-         left: Um.left,
-         top: Um.top,
-         right: mm - Um.right,
-         bottom: Hm - Um.bottom
+       willRequestBanner() {
+         return "undefined" !== typeof window.aiptag.adplayer
```

#### 31. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1135-L1141` → after: `L277-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L277-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L277-L288) · [Before (L1135-L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1135-L1141)

```diff
-     }
- 
-     function bm(mm, Hm, Um, dm) {
-       const xm = (mm, Hm, Um) => Math.max(Math.min(Hm, 0), Math.min(Math.max(Um, 0), mm));
-       return {
-         x: xm(Hm, dm.left - mm.left, dm.right - mm.right),
-         y: xm(Um, dm.top - mm.top, dm.bottom - mm.bottom)
+       renderBanner(mm) {
+         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
+         const {
+           divId: xm,
+           alias: Qm
+         } = mm;
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.display({
+             adUnitName: xm,
+             alias: Qm
+           })
+         })), console.log("AD: Requested aip banner", document.getElementById(mm.divId), Qm ? `(alias: ${Qm})` : "")
```

#### 32. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1143-L1151` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L290-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L290-L293) · [Before (L1143-L1151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1143-L1151)

```diff
-     }
- 
-     function am(mm, Hm, Um, dm, xm) {
-       const Am = mm.dx * dm + Hm,
-         Dm = mm.dy * xm + Um,
-         Bm = mm => Math.max(-1, Math.min(1, mm));
-       return {
-         dx: Bm(Am / dm),
-         dy: Bm(Dm / xm)
+       clearBanner(mm) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(mm.divId)
+         })), console.log(`AD: Clearing aip banner ad ${mm.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
```

#### 33. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1153-L1167` → after: `L295-L305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L295-L305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L295-L305) · [Before (L1153-L1167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1153-L1167)

```diff
-     }
- 
-     function km(mm, Hm, Um, dm) {
-       return Hm <= 0 || Um <= 0 ? 1 : Math.max(.05, Math.min(1, mm / Hm, dm / Um))
-     }
- 
-     function Rm(mm, Hm, Um) {
-       return Math.min(mm.right, Hm.right) - Math.max(mm.left, Hm.left) > Um && Math.min(mm.bottom, Hm.bottom) - Math.max(mm.top, Hm.top) > Um
-     }
- 
-     function lm(mm, Hm) {
-       const Um = (mm, Hm, Um, dm) => Hm - mm > dm - Um ? Um - mm > Hm - dm ? dm - Hm : Um - mm : mm < Um ? Um - mm : Hm > dm ? dm - Hm : 0;
-       return {
-         x: Um(mm.left, mm.right, Hm.left, Hm.right),
-         y: Um(mm.top, mm.bottom, Hm.top, Hm.bottom)
+       setBannerAutoRefreshEnabled(mm, xm) {
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.setAutoRefresh(mm.divId, xm)
+         }))
+       }
+       newPageSession() {
+         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
+           window.__VM.push((function(mm, xm) {
+             xm.Instances.pageManager.newPageSession(!1)
+           }))
+         }))
```

#### 34. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1180` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L309) · [Before (L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1180)

```diff
-   8386: (mm, Hm, Um) => {
+   8293: (mm, xm, Qm) => {
```

#### 35. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1189-L1194` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L316) · [Before (L1189-L1194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1189-L1194)

```diff
-       n: () => km,
-       r: () => qm,
-       u: () => jm,
-       x: () => tm,
-       y: () => am,
-       z: () => Im
+       l: () => Dm
```

#### 36. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1196-L1286` → after: `L318-L325`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR318) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L318-L325)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L318-L325) · [Before (L1196-L1286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1196-L1286)

```diff
-     var dm = Um(8360),
-       xm = Um(5024);
-     const Am = {
-         sprint: "joystick",
-         quickChat: "chat",
-         jump: "cluster",
-         crouch: "cluster",
-         attack: "cluster",
-         use: "cluster",
-         extra: "cluster",
-         game: "cluster",
-         zoom: "cluster",
-         drop: "cluster",
-         inventory: "hotbar",
-         shop: "inventory",
-         bag: "inventory",
- ... (75 more removed lines; see GitHub link above)
+     var am = Qm(8298);
+     const Xm = "preroll",
+       Om = "data-preroll-waiting",
+       nm = 1e4,
+       gm = /click the play icon/i,
+       Ym = 200;
+     let cm = 0,
+       Km = null;
```

#### 37. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1288-L1296` → after: `L327-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L327-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L327-L331) · [Before (L1288-L1296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1288-L1296)

```diff
-     function tm(mm, Hm, Um, dm) {
-       const xm = Um(function(mm, Hm) {
-           return "attack" !== mm || Hm ? cm[mm].label : "hudLayout:attackContext"
-         }(mm, Hm)),
-         Am = dm[mm];
-       return Am ? Um("hudLayout:slotWithKey", {
-         slot: xm,
-         key: Am
-       }) : xm
+     function ym() {
+       return {
+         waiting: cm > 0,
+         newest: Km
+       }
```

#### 38. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1299-L1300` → after: `L334-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L334-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L334-L341) · [Before (L1299-L1300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1299-L1300)

```diff
-     function jm(mm, Hm, Um, dm) {
-       return mm.map((mm => tm(mm, Hm, Um, dm))).join(", ")
+     function em() {
+       const mm = document.getElementById(Xm);
+       return null === mm ? null : Fm(mm).filter(bm).map((mm => ({
+         width: mm.clientWidth,
+         height: mm.clientHeight,
+         state: mm.ended ? "ended" : Vm(mm) ? "playing" : "paused",
+         playedS: mm.currentTime
+       })))
```

#### 39. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1329` → after: `L345-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L345-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L345-L353) · [Before (L1329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1329)

```diff
-       return mm ? ["X"] : ["P", "X"]
+       const xm = [...mm.querySelectorAll("video")];
+       for (const Qm of mm.querySelectorAll("iframe")) {
+         let mm = null;
+         try {
+           mm = Qm.contentDocument
+         } catch {}
+         null !== mm && xm.push(...Fm(mm))
+       }
+       return xm
```

#### 40. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1341-L1366` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR357) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L357) · [Before (L1341-L1366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1341-L1366)

```diff
-       const Hm = mm.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!Hm) return Dm;
-       const Um = {},
-         xm = {};
-       for (const Dm of dm) {
-         const mm = Hm.querySelector(`.TouchSlot${Dm} > .TouchKey`);
-         if (mm) {
-           var Am, Bm;
-           Um[Dm] = mm.cloneNode(!0);
-           const Hm = (null !== (Am = null === (Bm = mm.querySelector(".TouchKeyLabel")) || void 0 === Bm ? void 0 : Bm.textContent) && void 0 !== Am ? Am : "").split(/\s+/).filter((mm => !/[\d\xd7]/.test(mm))).join(" ");
-           Hm && (xm[Dm] = Hm)
-         }
-       }
-       const Pm = Hm => {
-           const Um = mm.querySelector(`.InGameUi ${Hm}`);
-           return null !== Um && !Um.classList.contains("Hidden")
- ... (10 more removed lines; see GitHub link above)
+       return mm.clientWidth > 1 && mm.clientHeight > 1
```

#### 41. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1369-L1373` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L360-L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L360-L361) · [Before (L1369-L1373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1369-L1373)

```diff
-     function Pm(mm, Hm) {
-       const {
-         faces: Um
-       } = mm;
-       return null === Um || dm.some((mm => xm[mm] === Hm && void 0 !== Um[mm]))
+     function Vm(mm) {
+       return !mm.paused && mm.currentTime > 0
```

#### 42. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1376-L1380` → after: `L367-L471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L367-L471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L367-L471) · [Before (L1376-L1380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1376-L1380)

```diff
-     function Lm(mm, Hm) {
-       const Um = {};
-       for (const dm of [...Am(Hm), "G"]) {
-         const Hm = mm.names[dm];
-         Hm && (Um[xm[dm]] = Hm)
+     function tm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm,
+         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dm;
+       const ym = document.getElementById(Xm);
+       if (null === ym) return mm(!0), () => {};
+       const em = {
+         opened: null,
+         shown: null
+       };
+       Km = em;
+       let tm = !1;
+       const Jm = mm => {
+         tm || (tm = !0, em.opened = {
+           why: mm,
+           at: performance.now()
+         }, clearTimeout(pm), cm--, 0 === cm && ym.removeAttribute(Om))
+ ... (89 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1398` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L475) · [Before (L1398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1398)

```diff
-   8383: (mm, Hm, Um) => {
+   8298: (mm, xm, Qm) => {
```

#### 44. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1401` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L479) · [Before (L1401)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1401)

```diff
-       g: () => Fm
+       h: () => am
```

#### 45. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1403-L1417` → after: `L481-L487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L481-L487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L481-L487) · [Before (L1403-L1417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1403-L1417)

```diff
-     var dm = Um(8360),
-       xm = Um(8386),
-       Am = Um(5024),
-       Dm = Um(5081);
-     const Bm = 2,
-       Pm = new Set(["effects"]),
-       Lm = (mm, Hm, Um, dm) => {
-         const Bm = (0, xm.n)(Hm, dm).includes(mm) ? mm : (0, xm.n)(mm, dm).includes(Hm) ? Hm : null;
-         if (null === Bm || "joystick" === Bm || "chat" === Bm) return !1;
-         const Pm = Bm === mm ? Hm : mm;
-         if ((0, Am.X)(Bm)) return (0, Dm.v)(Pm, Um.hudElements[Pm], dm);
-         if ("hotbar" !== Bm || !(0, xm.y)(Pm)) return !0;
-         if ((0, Am.S)(Um.hudElements[Pm]) || (0, Am.S)(Um.hudElements.inventory)) return !1;
-         return !(Um.hudLocked.includes(Pm) || Um.hudLocked.includes("inventory")) || (0, Am.R)(Um.hudElements.hotbar)
-       };
+     const am = .05,
+       Xm = .25;
+ 
+     function Om(mm, xm) {
+       const Qm = Number.parseFloat(xm.getComputedStyle(mm).opacity);
+       return Number.isNaN(Qm) ? 1 : Qm
+     }
```

#### 46. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1420-L1442` → after: `L490-L493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR490) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L490-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L490-L493) · [Before (L1420-L1442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1420-L1442)

```diff
-       let Dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Fm = mm => (0, xm.E)(mm, Dm).some((mm => (0, Am.t)(Um.hudElements, mm)));
-       if (Fm(mm) || Pm.has(mm)) return [];
-       const hm = mm => {
-           var Hm, dm;
-           return "shop" === mm && 1 !== (null !== (Hm = null === (dm = Um.hudElements.bag) || void 0 === dm ? void 0 : dm[2]) && void 0 !== Hm ? Hm : 1) || (0, xm.E)(mm, Dm).some((mm => void 0 !== Um.hudElements[mm]))
-         },
-         bm = xm.k.get(mm),
-         am = Hm.filter((Hm => {
-           let {
-             id: Um
-           } = Hm;
-           return bm ? bm.has(Um) && !Fm(Um) : Um === mm
-         })),
-         km = new Set;
-       for (const xm of Hm) xm.id === mm || null !== bm && void 0 !== bm && bm.has(xm.id) || km.has(xm.id) || Fm(xm.id) || Pm.has(xm.id) || am.some((mm => {
- ... (7 more removed lines; see GitHub link above)
+       let am = 1,
+         Xm = mm;
+       for (; null !== Xm;) am *= Om(Xm, Qm), Xm = Xm === xm ? null : Xm.parentElement;
+       return am
```

#### 47. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L1444-L1454` → after: `L495-L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L495-L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/109.js#L495-L506) · [Before (L1444-L1454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/109.js#L1444-L1454)

```diff
-   },
-   8319: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm
-     });
-     const dm = {
-       minTarget: 44,
-       minFrequent: 60,
-       minGap: 8,
-       minText: 11,
-       reachPx: 360
+ 
+     function gm(mm) {
+       const xm = mm.ownerDocument.defaultView;
+       if (null === xm) return !1;
+       const Qm = xm.innerWidth * xm.innerHeight * Xm;
+       for (const Xm of mm.querySelectorAll("iframe")) {
+         var Om;
+         if (!(Xm.clientWidth * Xm.clientHeight < Qm || !1 === (null === (Om = Xm.checkVisibility) || void 0 === Om ? void 0 : Om.call(Xm, {
+             visibilityProperty: !0
+           }))) && nm(Xm, mm, xm) >= am) return !0
+       }
+       return !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L2)

```diff
- export const ids = [110, 134];
+ export const ids = [110];
```

#### 2. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L119` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L4-L40) · [Before (L4-L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L4-L119)

```diff
-     8451: (mm, Hm, Um) => {
-         Um.r(Hm), Um.d(Hm, {
-           default: () => LB
-         });
-         var dm = Um(50),
-           xm = Um(1319),
-           Am = Um.n(xm),
-           Dm = Um(2e3),
-           Bm = Um(2008),
-           Pm = Um(14),
-           Lm = Um(65),
-           Fm = Um(8455),
-           hm = Um(8470),
-           bm = Um(8474),
-           am = Um(6100),
-           km = Um(1361);
- ... (100 more removed lines; see GitHub link above)
+   8383: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Km,
+       h: () => cm,
+       j: () => bm,
+       k: () => ym
+     });
+     var am = Qm(7577),
+       Xm = Qm(8356),
+       Om = Qm(5222);
+     const nm = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L121-L169` → after: `L42-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L42-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L42-L49) · [Before (L121-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L121-L169)

```diff
-           const xm = mm.slice(Hm),
-             Am = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(xm);
-           if (Am) return Am[0].length;
-           const Dm = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(xm);
-           if (Dm) return Dm[0].length;
-           Mm.lastIndex = 0;
-           const Bm = Mm.exec(xm);
-           if (Bm) return Bm[0].length + cm(xm, Bm[0].length);
-           const Pm = /^!?([A-Za-z_]\w*)/.exec(xm);
-           if (!Pm) return 0;
-           const Lm = Pm[1],
-             Fm = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(Lm);
-           let hm = Pm[0].length;
-           if ((Fm || /^[a-z]/.test(Lm)) && "*" === xm[hm] && !/\w/.test(null !== (dm = xm[hm + 1]) && void 0 !== dm ? dm : "")) return hm + 1;
-           const bm = /^<[\w<>, ]*>/.exec(xm.slice(hm)),
-             am = hm + (bm && Um.has(Lm) ? bm[0].length : 0),
- ... (33 more removed lines; see GitHub link above)
+           const Qm = Ym(mm),
+             am = null === (xm = mm.parentElement) || void 0 === xm ? void 0 : xm.style;
+           return Qm && am ? {
+             x: parseFloat(am.getPropertyValue(Qm.x)) || 0,
+             y: parseFloat(am.getPropertyValue(Qm.y)) || 0
+           } : {
+             x: 0,
+             y: 0
```

#### 4. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L171-L173` → after: `L51-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L51-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L51-L100) · [Before (L171-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L171-L173)

```diff
-           return Dm(), Bm(), Um.join("\n\n")
-         }
-         Fm.e.registerLanguage("javascript", hm.b), Fm.e.registerLanguage("typescript", bm.e), Fm.e.registerLanguage("wgsl", (function(mm) {
+         }(mm);
+       return {
+         left: xm.left - Qm.x,
+         top: xm.top - Qm.y,
+         right: xm.right - Qm.x,
+         bottom: xm.bottom - Qm.y,
+         width: xm.width,
+         height: xm.height,
+         move: Qm
+       }
+     }
+ 
+     function ym(mm, xm) {
+       return mm.classList.contains((0, Om.M)(xm))
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L175-L179` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L102-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L102-L105) · [Before (L175-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L175-L179)

```diff
-             name: "WGSL",
-             keywords: {
-               keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
-               type: "bool f16 f32 i32 u32 array atomic ptr",
-               literal: ["true", "false"]
+             vars: xm,
+             was: null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.move) && void 0 !== Qm ? Qm : {
+               x: 0,
+               y: 0
```

#### 6. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L181-L193` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L107-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L107-L109) · [Before (L181-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L181-L193)

```diff
-             contains: [mm.C_LINE_COMMENT_MODE, mm.C_BLOCK_COMMENT_MODE, {
-               scope: "meta",
-               match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
-             }, {
-               scope: "type",
-               match: new RegExp(`\\b(?:${pm}|Bloxd\\w*)\\b`)
-             }, {
-               scope: "number",
-               match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
-             }, {
-               scope: "title.function",
-               match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
-             }]
+             box: Xm && Xm.width > 0 && Xm.height > 0 ? Xm : null,
+             placed: em(mm.documentElement, xm.id),
+             ownMove: ym(mm.documentElement, xm.id)
```

#### 7. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L195-L202` → after: `L111-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L111-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L111-L128) · [Before (L195-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L195-L202)

```diff
-         }));
-         const tm = {
-             js: "javascript",
-             ts: "typescript",
-             javascript: "javascript",
-             typescript: "typescript",
-             wgsl: "wgsl"
-           },
+         })),
+         [Pm, tm] = um,
+         Jm = Pm.box && tm.box && !Pm.ownMove && !tm.ownMove && (Pm.placed || tm.placed) && Pm.box.left < tm.box.right && tm.box.left < Pm.box.right ? (0, Xm.I)([Pm.box, tm.box]) : null;
+       for (const {
+           vars: am,
+           was: nm,
+           box: gm,
+           placed: Km
+         }
+         of um) {
+         let mm = {
+           x: 0,
+           y: 0
+         };
+         if (Km && !gm) continue;
+         const xm = null !== Jm && void 0 !== Jm ? Jm : Km ? gm : null;
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L204-L276` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L130-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L130-L131) · [Before (L204-L276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L204-L276)

```diff
-             javascript: "JavaScript",
-             typescript: "TypeScript",
-             wgsl: "WGSL"
-           },
-           Zm = 24;
- 
-         function Cm(mm) {
-           let {
-             code: Hm,
-             lang: Um,
-             compact: xm = !1
-           } = mm;
-           const Dm = (0, dm.useMemo)((() => function(mm, Hm) {
-               const Um = tm[Hm];
-               return Um ? Fm.e.highlight(mm, {
-                 language: Um
- ... (57 more removed lines; see GitHub link above)
+             x: Fm(Qm.x),
+             y: Fm(Qm.y)
```

#### 9. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L323-L357` → after: `L134-L231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L134-L231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L134-L231) · [Before (L323-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L323-L357)

```diff
-         const Om = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;
- 
-         function fm(mm) {
-           return /^fn\b/.test(mm) ? "fn" : /^struct\b/.test(mm) ? "struct" : "const"
-         }
-         const Gm = /^fn (bloxd\w+)\(/;
- 
-         function wm(mm) {
-           return mm.replace(/^\/\/ ?/, "")
-         }
- 
-         function Ym(mm) {
-           const Hm = mm.replace(/\r\n/g, "\n").split("\n"),
-             Um = {
-               intro: [],
-               declarations: [],
- ... (19 more removed lines; see GitHub link above)
+         mm.x === nm.x && mm.y === nm.y || (0 === mm.x && 0 === mm.y ? (Ym.style.removeProperty(am.x), Ym.style.removeProperty(am.y), am.on && Ym.style.removeProperty(am.on)) : (Ym.style.setProperty(am.x, `${mm.x}px`), Ym.style.setProperty(am.y, `${mm.y}px`), am.on && Ym.style.set … [truncated]
+       }
+     }
+     const Vm = new WeakMap
+   },
+   8381: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Ym,
+       G: () => tm,
+       H: () => Vm,
+       J: () => Fm,
+       N: () => cm,
+       Q: () => bm,
+       R: () => km,
+       U: () => om,
+       Y: () => Km,
+ ... (82 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L359-L417` → after: `L233-L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L233-L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L233-L344) · [Before (L359-L417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L359-L417)

```diff
-           for (; Bm < Hm.length;) {
-             const mm = Hm[Bm];
-             if (mm.startsWith("//")) {
-               var Lm;
-               const mm = Bm,
-                 Am = [];
-               for (; Bm < Hm.length && Hm[Bm].startsWith("//");) Am.push(wm(Hm[Bm])), Bm++;
-               if (Am.every((mm => Gm.test(mm)))) {
-                 Am.forEach(((Hm, Um) => {
-                   Pm("hook", Gm.exec(Hm)[1], [Hm], mm + Um, mm + Um)
-                 }));
-                 continue
-               }
-               const Dm = null !== (Lm = Hm[Bm]) && void 0 !== Lm ? Lm : "";
-               "" === Dm.trim() || Dm.startsWith("#") ? 0 === Um.declarations.length && 0 === dm.length && "" === Dm.trim() ? Um.intro.push(Am) : dm.push(Am) : xm = Am;
-               continue
- ... (43 more removed lines; see GitHub link above)
+         for (const am of mm) Qm(am, 0);
+         return xm
+       }(Fm(mm).flatMap((mm => mm.classList.contains("AuraBarWrapper") ? [] : mm.classList.contains("BottomScreenStatBarList") ? Array.from(mm.children) : [mm]))).filter((mm => !mm.matches(Dm)))
+     }
+     const Dm = "[data-over-keys]",
+       um = 8;
+ 
+     function Pm(mm, xm, Qm) {
+       const am = (mm.top + mm.bottom) / 2;
+       let Xm = mm.bottom;
+       for (let nm = 0; nm <= xm.length; nm++) {
+         const Qm = Xm - (mm.bottom - mm.top),
+           Om = xm.filter((xm => xm.left < mm.right && xm.right > mm.left && xm.top < Xm + um && xm.bottom > Qm));
+         if (0 === Om.length) break;
+         const nm = Om.reduce(((mm, xm) => xm.top < mm.top ? xm : mm));
+         if (nm.top < am && nm.bottom < mm.bottom) return 0;
+ ... (96 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L419-L432` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L346-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L346-L349) · [Before (L419-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L419-L432)

```diff
-             title: null !== (Hm = null === (Um = /^# (.+)$/m.exec(xm)) || void 0 === Um || null === (dm = Um[1]) || void 0 === dm ? void 0 : dm.trim()) && void 0 !== Hm ? Hm : "",
-             intro: xm.replace(/^# .+\n/m, "").trim(),
-             groups: Am.map((mm => {
-               var Hm;
-               const Um = mm.indexOf("\n"),
-                 dm = mm.slice(3, -1 === Um ? void 0 : Um).trim();
-               let xm = -1 === Um ? "" : mm.slice(Um + 1);
-               const Am = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(xm);
-               return Am && (xm = xm.slice(Am[0].length)), {
-                 heading: dm,
-                 from: Am ? null !== (Hm = Am[1]) && void 0 !== Hm ? Hm : "end" : null,
-                 prose: xm.trim()
-               }
-             }))
+             left: Math.min(...am.map((mm => mm.left))),
+             top: Math.min(...am.map((mm => mm.top))),
+             right: Math.max(...am.map((mm => mm.right))),
+             bottom: Math.max(...am.map((mm => mm.bottom)))
```

#### 12. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L434-L436` → after: `L351-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L351-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L351-L546) · [Before (L434-L436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L434-L436)

```diff
-         }
- 
-         function HH(mm) {
+         }(bm, em),
+         tm = Ym.get(Vm),
+         Jm = {
+           shift: 0,
+           rise: null
+         };
+       let Am = 0;
+       if (Pm) {
+         var Zm;
+         const xm = um.getBoundingClientRect(),
+           Qm = Pm.right - Pm.left,
+           Om = Pm.bottom - Pm.top;
+         Jm.shift = (0, am.Y)({
+           start: xm.left,
+           end: xm.right,
+           width: Qm,
+ ... (180 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L438-L468` → after: `L548-L565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L548-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L548-L565) · [Before (L438-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L438-L468)

```diff
-           const {
-             guide: Um,
-             declarations: dm,
-             functionNames: xm
-           } = mm, Am = mm => mm.map((mm => Xm(mm, xm))), Dm = new Map;
-           let Bm = -1;
-           for (const bm of Um.groups) {
-             if (null === bm.from || "end" === bm.from) continue;
-             const mm = dm.findIndex((mm => mm.names.includes(bm.from)));
-             if (-1 === mm) throw new Error(`"${Um.title}" starts its group "${bm.heading}" at ${bm.from}, which it doesn't show`);
-             if (mm <= Bm) throw new Error(`"${Um.title}"'s group "${bm.heading}" starts before the group above it`);
-             Dm.set(bm.heading, mm), Bm = mm
-           }
-           if (dm.length > 0 && (0 === Dm.size || 0 !== Math.min(...Dm.values()))) throw new Error(`"${Um.title}" has no group for ${dm[0].names[0]}`);
-           const Pm = [...Dm.values()].sort(((mm, Hm) => mm - Hm)),
-             Lm = [];
- ... (15 more removed lines; see GitHub link above)
+           return !(!mm.contains("TouchHotbar") || !mm.contains("TouchHotbarBagOnly")) && (nm.q.some((xm => mm.contains(xm))) || mm.contains("HudMove-shop") && !0 === (null === xm || void 0 === xm || null === (Qm = xm.matchMedia) || void 0 === Qm ? void 0 : Qm.call(xm, Om.g).match … [truncated]
+         }(Xm, mm.defaultView)) return om(em, bm, {
+         shift: 0,
+         rise: null,
+         overSlots: !1
+       });
+       if (!(0, nm.C)(Xm) || cm && (null === (xm = mm.defaultView) || void 0 === xm || null === (Qm = xm.matchMedia) || void 0 === Qm || !Qm.call(xm, Om.e).matches)) return !1;
+       const Dm = Km.getBoundingClientRect(),
+         um = function(mm) {
+           const xm = mm.querySelector(".BagKey"),
+             Qm = xm.offsetHeight;
+           if (0 === Qm) return null;
+           const am = mm.getBoundingClientRect(),
+             Xm = Math.max(0, xm.getBoundingClientRect().height - Qm);
+           return {
+             right: am.right,
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L470-L474` → after: `L567-L588`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L567-L588)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L567-L588) · [Before (L470-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L470-L474)

```diff
-           const hm = [Um.intro, ...Am(null !== (Hm = mm.intro) && void 0 !== Hm ? Hm : [])];
-           return [`# ${Um.title}`, hm.filter(Boolean).join("\n\n"), ...Lm].join("\n\n") + "\n"
-         }
- 
-         function UH(mm, Hm, Um) {
+         }(ym);
+       if (0 === Dm.width || null === um) return !1;
+       const Pm = Fm.getBoundingClientRect(),
+         tm = ym.getBoundingClientRect().top,
+         Zm = (0, nm.H)(em),
+         km = Vm({
+           slotsLeft: Pm.left,
+           slotsRight: Pm.right,
+           width: Dm.width,
+           height: Dm.height,
+           roomWidth: Km.offsetWidth || Dm.width,
+           roomHeight: Km.offsetHeight || Dm.height,
+           zoneRight: (0, nm.x)(mm),
+           rowTop: tm,
+           obstacles: [],
+           endRight: um.right,
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L476-L493` → after: `L590-L715`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L590-L715)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L590-L715) · [Before (L476-L493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L476-L493)

```diff
-           const Am = null !== (dm = null === (xm = Um.source) || void 0 === xm ? void 0 : xm.call(Um, mm)) && void 0 !== dm ? dm : im(mm),
-             Dm = [mm.doc, ...Hm].filter((mm => mm.length > 0)).map((mm => Xm(mm, Um.functionNames)));
-           return [`### ${mm.names.join(", ")}`, `\`\`\`wgsl\n${Am}\n\`\`\``, ...Dm].join("\n\n")
-         }
-         const dH = new WeakMap;
- 
-         function xH(mm) {
-           let Hm = dH.get(mm);
-           if (!Hm) {
-             Hm = {
-               intro: [],
-               cards: []
-             };
-             for (const Um of mm.blocks) "heading" === Um.kind && 3 === Um.level ? Hm.cards.push({
-               heading: Um,
-               blocks: []
- ... (2 more removed lines; see GitHub link above)
+           return (0, nm.y)(Am, em, {
+             ...mm,
+             rowTop: tm,
+             obstacles: Zm
+           }, `end ${Math.round(um.bottom-mm.besideBottom)}:${Math.round(mm.right-mm.left)}x${Math.round(mm.height)}`, !(null !== (xm = mm.judge) && void 0 !== xm && xm) && !(null !== (Qm = null === bm || void 0 === bm ? void 0 : bm.overSlots) && void 0 !== Qm && Qm))
+         }));
+       return om(em, bm, km)
+     }
+ 
+     function om(mm, xm, Qm) {
+       var am;
+       Jm.set(mm, Qm), (null === xm || void 0 === xm ? void 0 : xm.overSlots) !== Qm.overSlots && mm.classList.toggle("ShopOverSlots", Qm.overSlots);
+       return (0, nm.R)(mm, xm, Qm, {
+         shift: "--touch-shop-above-shift",
+         riseClass: "ShopAboveUp",
+         rise: "--touch-shop-above-rise"
+ ... (110 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L495-L1021` → after: `L717-L809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L717-L809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L717-L809) · [Before (L495-L1021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L495-L1021)

```diff
-           return Hm
-         }
- 
-         function AH(mm, Hm, Um) {
-           return mm.toLowerCase().includes(Um) || Hm.some((mm => (0, nm.p)(mm).toLowerCase().includes(Um)))
-         }
- 
-         function DH(mm, Hm) {
-           const {
-             cards: Um
-           } = xH(mm);
-           return !Hm || mm.heading.text.toLowerCase().includes(Hm) ? Um : Um.filter((mm => AH(mm.heading.text, mm.blocks, Hm)))
-         }
-         const BH = "shaders",
-           PH = "shaders";
-         let LH = null;
- ... (511 more removed lines; see GitHub link above)
+         }(Qm, cm) : null;
+         if (Km) return Km;
+         if ("drawn" === Ym) {
+           var ym;
+           const mm = (null !== (ym = Qm.querySelector(".JoystickBase")) && void 0 !== ym ? ym : Qm).getBoundingClientRect();
+           return mm.width > 0 ? (0, am.d)(mm) : null
+         }
+         const em = parseFloat(Qm.style.width);
+         if (!(em > 0)) return null;
+         const Fm = cm.left + .15 * xm.innerWidth,
+           bm = cm.top + .5 * xm.innerHeight;
+         return {
+           left: Fm,
+           top: bm,
+           right: Fm + em,
+           bottom: bm + em
+ ... (77 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1023-L1025` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L811-L812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L811-L812) · [Before (L1023-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1023-L1025)

```diff
-             title: "Systems",
-             section: "codeApi",
-             pageIds: ["meshEntities", "qte", "dialogueVoices"]
+             x: 0,
+             y: xm.bottom - mm.top
```

#### 18. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1027-L1029` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L814-L815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L814-L815) · [Before (L1027-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1027-L1029)

```diff
-             title: "Assets",
-             section: "codeApi",
-             pageIds: ["particles", "sounds", "icons", "skins", "blockNames", "itemNames"]
+             x: xm.left - mm.right,
+             y: 0
```

#### 19. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1031-L1055` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR817) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L817-L820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L817-L820) · [Before (L1031-L1055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1031-L1055)

```diff
-             title: "Shaders",
-             section: "shaders",
-             pageIds: qH.filter((mm => "shaders" === mm.section)).map((mm => mm.id))
-           }];
- 
-         function vH(mm) {
-           return qH.find((Hm => Hm.id === mm))
-         }
-         const XH = new Map;
- 
-         function tH(mm) {
-           let Hm = XH.get(mm.id);
-           return Hm || (Hm = (0, nm.E)(mm.markdown, "changelog" === mm.layout ? 3 : 2), XH.set(mm.id, Hm)), Hm
-         }
- 
-         function jH(mm, Hm) {
- ... (9 more removed lines; see GitHub link above)
+             x: xm.right - mm.left,
+             y: 0
+           }])).sort(((mm, xm) => Math.abs(mm.x) + Math.abs(mm.y) - (Math.abs(xm.x) + Math.abs(xm.y)))),
+           Fm = mm => {
```

#### 20. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1057-L1276` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L822) · [Before (L1057-L1276)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1057-L1276)

```diff
-             if (mm.sourceAnchor === xm) return {
-               page: mm,
-               anchor: ""
-             };
-             if (jH(mm, xm)) return {
-               page: mm,
-               anchor: xm
-             }
-           }
-           return {
-             page: dm,
-             anchor: xm
-           }
-         }
-         const CH = {
-           Examples: {
- ... (204 more removed lines; see GitHub link above)
+             return xm.left >= Qm.left && xm.top >= Qm.top && xm.right <= Qm.right && xm.bottom <= Qm.bottom
```

#### 21. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1278-L1402` → after: `L824-L961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR824) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L824-L961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L824-L961) · [Before (L1278-L1402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1278-L1402)

```diff
-           iH = new Map;
- 
-         function mU() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
-             Hm = iH.get(mm);
-           if (!Hm) {
-             Hm = new Map;
-             const Um = (mm, Um) => {
-               Hm.has(mm) || Hm.set(mm, Um)
-             };
-             for (const Hm of qH)
-               if (Hm.section === mm)
-                 for (const mm of tH(Hm).sections)
-                   if (lH(Hm.layout)) Um(mm.heading.text, {
-                     pageId: Hm.id,
-                     anchor: mm.heading.anchor
- ... (109 more removed lines; see GitHub link above)
+           bm = null !== (nm = null !== (gm = null !== (Ym = em.find((mm => ym(cm, mm) && Fm(mm) && ym(Xm, mm) && ym(Om, mm)))) && void 0 !== Ym ? Ym : em.find((mm => ym(cm, mm) && Fm(mm) && ym(Xm, mm)))) && void 0 !== gm ? gm : em.find(Fm)) && void 0 !== nm ? nm : em[0];
+         return {
+           x: Math.round(bm.x),
+           y: Math.round(bm.y)
+         }
+       }(Zm, (Jm ? [(sm = Jm, {
+         box: sm,
+         gap: Xm.e
+       })] : []).concat((0, am.s)(mm.querySelectorAll(Dm)).map(Km)), dm, Sm, rm.concat((0, am.s)(mm.querySelectorAll(um)))))
+     }
+   },
+   8401: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       f: () => Fm,
+       j: () => bm,
+ ... (122 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1404` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L963-L964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L963-L964) · [Before (L1404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1404)

```diff
-             text: Hm
+             slot: xm,
+             probe: Qm
```

#### 23. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1406-L1422` → after: `L966-L968`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L966-L968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L966-L968) · [Before (L1406-L1422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1406-L1422)

```diff
-           const Um = [];
-           let xm = 0;
-           for (const dm of Hm.matchAll(nm.l)) {
-             dm.index > xm && Um.push(...hU(Hm.slice(xm, dm.index)));
-             const [, mm, Am, Dm, Bm, Pm] = dm;
-             mm ? Um.push((0, km.jsx)(aU, {
-               code: (0, nm.u)(mm, Am)
-             })) : Dm ? Um.push((0, km.jsx)("strong", {
-               children: (0, km.jsx)(kU, {
-                 text: Dm
-               })
-             })) : Um.push((0, km.jsx)(bU, {
-               href: Pm,
-               children: (0, km.jsx)(kU, {
-                 text: Bm
-               })
- ... (1 more removed lines; see GitHub link above)
+           return {
+             slot: xm,
+             face: Km(Qm)
```

#### 24. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1424-L1437` → after: `L970-L981`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR970) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L970-L981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L970-L981) · [Before (L1424-L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1424-L1437)

```diff
-           return xm < Hm.length && Um.push(...hU(Hm.slice(xm))), (0, km.jsx)(km.Fragment, {
-             children: Um.map(((mm, Hm) => (0, km.jsx)(dm.Fragment, {
-               children: mm
-             }, Hm)))
-           })
-         }
-         const RU = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
-           lU = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);
- 
-         function IU(mm) {
-           let {
-             type: Hm
-           } = mm;
-           const Um = wH(),
+         }));
+         if (am.every((mm => {
+             let {
+               face: xm
+             } = mm;
+             return null === xm
+           }))) return null;
+         const Xm = [...mm.querySelectorAll(":scope > .TouchKeyHit")].filter((mm => mm.classList.contains("BoostKey") || !xm.some((xm => mm.classList.contains(`TouchSlot${xm}`))))).map(em),
+           nm = [...mm.ownerDocument.querySelectorAll(Fm)].map(ym);
+         return function(mm, xm) {
+           const Qm = [...xm],
+             am = [],
```

#### 25. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1439-L1502` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR983) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L983-L985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L983-L985) · [Before (L1439-L1502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1439-L1502)

```diff
-           for (const dm of Hm.trim().matchAll(RU)) {
-             const [mm, Hm, Am, Dm, Bm] = dm;
-             Hm ? xm.push((0, km.jsx)("span", {
-               className: "DocsTypeString",
-               children: mm
-             })) : Am && Um.has(Am) ? xm.push((0, km.jsx)(MU, {
-               name: Am,
-               definition: Um.get(Am)
-             })) : Am ? xm.push((0, km.jsx)("span", {
-               className: lU.has(Am) ? "DocsTypeKeyword" : "DocsTypeName",
-               children: mm
-             })) : Dm ? xm.push((0, km.jsx)("span", {
-               className: "DocsTypeNumber",
-               children: mm
-             })) : Bm ? xm.push(" ") : xm.push((0, km.jsx)("span", {
-               className: "DocsTypePunctuation",
- ... (48 more removed lines; see GitHub link above)
+           for (const {
+               face: gm,
+               slot: cm
```

#### 26. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1504-L1658` → after: `L987-L999`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR987) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L987-L999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L987-L999) · [Before (L1504-L1658)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1504-L1658)

```diff
-           }), [hm]), (0, dm.useEffect)((() => () => {
-             clearTimeout(Im.current)
-           }), []), (0, dm.useLayoutEffect)((() => {
-             if (!hm || !Bm.current || !Pm.current) return void Rm(null);
-             const mm = Bm.current.getBoundingClientRect(),
-               Hm = Pm.current.offsetHeight,
-               Um = Math.min(NU, window.innerWidth - 32),
-               dm = Math.min(Math.max(16, mm.left), window.innerWidth - Um - 16),
-               xm = mm.bottom + sU + Hm < window.innerHeight;
-             Rm({
-               left: dm,
-               top: xm ? mm.bottom + sU : Math.max(16, mm.top - sU - Hm)
-             })
-           }), [hm]), (0, km.jsxs)(km.Fragment, {
-             children: [(0, km.jsx)("button", {
-               type: "button",
- ... (139 more removed lines; see GitHub link above)
+             of mm) null !== gm && (Qm.some((mm => (0, Om.k)(gm, mm, Ym.b))) ? Xm.push(cm) : (am.push(cm), Qm.push(gm)));
+           const nm = [...am, ...Xm];
+           return mm.map((mm => {
+             let {
+               slot: xm,
+               face: Qm
+             } = mm;
+             return null === Qm ? xm : nm.shift()
+           }))
+         }(am, [...Xm, ...nm].filter((mm => null !== mm)))
+       } finally {
+         for (const {
+             probe: mm
```

#### 27. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1660-L1838` → after: `L1001-L1017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1001) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1001-L1017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L1001-L1017) · [Before (L1660-L1838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1660-L1838)

```diff
-         };
-         var tU = Um(483),
-           jU = Um(2678);
- 
-         function ZU(mm) {
-           return mm.startsWith("fa-")
-         }
-         const CU = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           nU = {
-             text: "Text",
- ... (163 more removed lines; see GitHub link above)
+           of Qm) mm.remove()
+       }
+     }
+ 
+     function Vm(mm, xm) {
+       const [Qm, Om] = (0, am.useState)((() => (0, gm.i)(mm)));
+       return (0, am.useLayoutEffect)((() => {
+         var Qm;
+         const am = xm.current;
+         if (!am) return;
+         const Ym = (0, gm.i)(mm),
+           Km = () => {
+             const mm = bm(am, Ym);
+             Om((xm => {
+               const Qm = null !== mm && void 0 !== mm ? mm : xm.length === Ym.length ? xm : Ym;
+               return Qm.join() === xm.join() ? xm : Qm
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1840-L1876` → after: `L1019-L1252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1019) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1019-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L1019-L1252) · [Before (L1840-L1876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1840-L1876)

```diff
-           return function(mm) {
-             const Hm = Object.keys(mm);
-             return "string" === typeof mm.str && 1 === Hm.length ? mm.str : mm
-           }(dm(uU(mm), 0))
-         }
- 
-         function SU(mm, Hm) {
-           const Um = oU(mm),
-             dm = JU[Um].find((mm => mm.path.join(".") === Hm.join("."))),
-             xm = null !== dm && void 0 !== dm && dm.isRequired && "other" !== Um ? TU(nU[Um], Hm) : void 0;
-           return eU(mm, Hm, xm)
-         }
- 
-         function rU(mm) {
-           switch (oU(mm)) {
-             case "text":
- ... (21 more removed lines; see GitHub link above)
+         Km(), window.addEventListener("resize", Km);
+         const ym = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Km);
+         null === ym || void 0 === ym || ym.observe(null !== (Qm = am.closest(".BottomRightElements")) && void 0 !== Qm ? Qm : am);
+         const em = [(0, Xm.n)(nm.g, Km), (0, Xm.n)(cm.e, Km), (0, Xm.n)(nm.x, Km)];
+         return () => {
+           window.removeEventListener("resize", Km), null === ym || void 0 === ym || ym.disconnect();
+           for (const mm of em) mm()
+         }
+       }), [mm, xm]), Qm.length === (0, gm.i)(mm).length ? Qm : (0, gm.i)(mm)
+     }
+   },
+   8356: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => bm,
+       C: () => ym,
+       F: () => Dm,
+ ... (218 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L1891-L2117` → after: `L1255-L1428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1255-L1428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L1255-L1428) · [Before (L1891-L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L1891-L2117)

```diff
- 
-         function WU(mm) {
-           let Hm = "";
-           for (let xm = 0; xm < mm.length; xm++) {
-             const Am = mm[xm];
-             if ("\\" === Am) {
-               var Um;
-               const dm = null !== (Um = mm[xm + 1]) && void 0 !== Um ? Um : "";
-               Hm += "'" === dm ? "'" : Am + dm, xm++
-             } else if ('"' === Am) Hm += '\\"';
-             else {
-               var dm;
-               Hm += null !== (dm = VU[Am]) && void 0 !== dm ? dm : Am
-             }
-           }
-           return `"${Hm}"`
- ... (211 more removed lines; see GitHub link above)
+         return mm.flatMap((mm => {
+           const nm = xm[mm];
+           if ("inventory" !== mm || !nm || nm.right - nm.left <= Qm.right - Qm.left && nm.bottom - nm.top <= Qm.bottom - Qm.top) return [mm];
+           const [gm, Ym] = [Om("shop"), Om("bag")];
+           return gm && Ym && !(0, am.k)(gm, Ym, 0) ? ["shop", "bag"].filter(Xm) : [mm]
+         }))
+       },
+       Pm = new Map([
+         ["cluster", ym],
+         ["inventory", em]
+       ]),
+       tm = function(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return {
+           id: mm,
+           label: `hudLayout:${mm}`,
+ ... (158 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L2119-L2122` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1430) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L1430) · [Before (L2119-L2122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L2119-L2122)

```diff
-             level: Hm,
-             text: Um,
-             anchor: dm,
-             className: xm
+             id: Qm
```

#### 31. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L2124-L8421` → after: `L1432-L1459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR1432) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L1432-L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/110.js#L1432-L1459) · [Before (L2124-L8421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/110.js#L2124-L8421)

```diff
-           const Dm = `h${Math.min(Hm,6)}`;
-           return (0, km.jsxs)(Dm, {
-                 id: dm,
-                 className: Am()("DocsHeading", xm),
-                 children: [(0, km.jsx)(kU, {
-                       text: Um
-                     }), (0, km.jsx)("a", {
-                         className: "DocsHeadingAnchor",
-                         href: `#${dm}`,
-                         "aria-label": `Link to ${Um.replace(/`/g,"")}`,children:"#"})]})}function Ud(mm){let{items:Hm,ordered:Um}=mm;const dm=Um?"ol":"ul";return(0,km.jsx)(dm,{className:"DocsList",children:Hm.map(((mm,Hm)=>(0,km.jsxs)("li",{children:[(0,km.jsx)(kU,{text:mm.text}) … [truncated]
-                           1,
-                           2
-                         })\ s * ([ ^ `]+?)\s*\1$/);return Hm?Hm[2]:null}function Rd(mm){return"paragraph"===mm.kind&&""===mm.text.trim()}function ld(mm){const Hm={name:mm.heading.text,description:[],params:[],returns:null};let Um="description";for(const xm of mm.blocks)if(!Rd(xm) … [truncated]
-                               name: mm.trim()
-                             }))))): "table" === mm.kind && null !== (Hm = mm.header[0]) && void 0 !== Hm && Hm.startsWith("Song") ? mm.rows.map((mm => {
-                               let [Hm, Um] = mm;
- ... (6282 more removed lines; see GitHub link above)
+           return em ? em.has(Qm) && !Km(Qm) : Qm === mm
+         })),
+         bm = new Set;
+       for (const Xm of xm) Xm.id === mm || null !== em && void 0 !== em && em.has(Xm.id) || bm.has(Xm.id) || Km(Xm.id) || Ym.has(Xm.id) || Fm.some((mm => {
+         let {
+           id: xm,
+           box: Om
+         } = mm;
+         return !cm(xm, Xm.id, Qm, nm) && (ym(xm) || ym(Xm.id)) && (0, am.k)(Om, Xm.box, gm)
+       })) && bm.add(Xm.id);
+       return [...bm]
+     }
+   },
+   8308: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111];
+ export const ids = [111, 135];
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L480` → after: `L4-L1103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4-L1103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/111.js#L4-L1103) · [Before (L4-L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/111.js#L4-L480)

```diff
-   43242: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => xm,
-       g: () => dm
-     });
-     const dm = 3,
-       xm = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   43245: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Am,
- ... (461 more removed lines; see GitHub link above)
+     8433: (mm, xm, Qm) => {
+         Qm.r(xm), Qm.d(xm, {
+           default: () => Kg
+         });
+         var am = Qm(54),
+           Xm = Qm(1349),
+           Om = Qm.n(Xm),
+           nm = Qm(2012),
+           gm = Qm(2014),
+           Ym = Qm(16),
+           cm = Qm(63),
+           Km = Qm(8440),
+           ym = Qm(8450),
+           em = Qm(8453),
+           Fm = Qm(5129),
+           bm = Qm(1375);
+ ... (1084 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L482-L495` → after: `L1105-L1889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1105) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1105-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/111.js#L1105-L1889) · [Before (L482-L495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/111.js#L482-L495)

```diff
-           xm !== Hm && (Hm = xm, mm(dm.j.UiCapture, dm.z.Keyboard, 0, 0, xm ? dm.z.Keyboard : 0))
-         },
-         xm = mm => {
-           Um(mm.target)
-         },
-         Am = mm => {
-           Um(mm.relatedTarget)
-         },
-         Bm = () => {
-           Um(document.activeElement)
-         },
-         Pm = {
-           capture: !0,
-           passive: !0
+           if (null === (xm = Qm.at(-1)) || void 0 === xm || !xm.trimEnd().endsWith("*/")) return {
+             lines: Qm,
+             doc: ""
+           };
+           const am = Qm.findLastIndex((mm => mm.startsWith("/**")));
+           return -1 === am ? {
+             lines: Qm,
+             doc: ""
+           } : {
+             lines: Ix(Qm.slice(0, am)),
+             doc: Qm.slice(am).join("\n")
+           }
+         }
+ 
+         function Bx(mm) {
+           var xm;
+ ... (769 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L497-L523` → after: `L1891-L8423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R1891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L1891-L8423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/111.js#L1891-L8423) · [Before (L497-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/111.js#L497-L523)

```diff
-       return document.addEventListener("focusin", xm, Pm), document.addEventListener("focusout", Am, Pm), document.addEventListener("keydown", Bm, Pm), Um(document.activeElement), () => {
-         document.removeEventListener("focusin", xm, Pm), document.removeEventListener("focusout", Am, Pm), document.removeEventListener("keydown", Bm, Pm)
-       }
-     }
-     const Pm = new Map;
- 
-     function Lm(mm, Hm) {
-       var Um;
-       let dm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       Pm.set(dm, (null !== (Um = Pm.get(dm)) && void 0 !== Um ? Um : 0) & ~mm | Hm & mm);
-       let Am = 0;
-       for (const xm of Pm.values()) Am |= xm;
-       return (0, xm.r)(mm, Am & mm)
-     }
-   },
-   10594: (mm, Hm, Um) => {
- ... (11 more removed lines; see GitHub link above)
+ 
+         function jQ(mm) {
+           let xm = "";
+           for (let Xm = 0; Xm < mm.length; Xm++) {
+             const Om = mm[Xm];
+             if ("\\" === Om) {
+               var Qm;
+               const am = null !== (Qm = mm[Xm + 1]) && void 0 !== Qm ? Qm : "";
+               xm += "'" === am ? "'" : Om + am, Xm++
+             } else if ('"' === Om) xm += '\\"';
+             else {
+               var am;
+               xm += null !== (am = WQ[Om]) && void 0 !== am ? am : Om
+             }
+           }
+           return `"${xm}"`
+ ... (6517 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [90, 112, 282];
+ export const ids = [112];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L4)

```diff
-   43434: (mm, Hm, Um) => {
+   42873: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L7-L21526` → after: `L7-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L7-L14) · [Before (L7-L21526)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L7-L21526)

```diff
-       f: () => tm,
-       i: () => Xm,
-       k: () => Mm,
-       n: () => qm,
-       o: () => cm
-     });
-     var dm = Um(50),
-       xm = Um(65),
-       Am = Um(3431),
-       Dm = Um(3511),
-       Bm = Um(13705),
-       Pm = Um(2704),
-       Lm = Um(5640),
-       Fm = Um(2342),
-       hm = Um(14),
-       bm = Um(483),
- ... (21504 more removed lines; see GitHub link above)
+       d: () => am
+     });
+     const am = 3,
+       Xm = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21530` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR17) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L17) · [Before (L21530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21530)

```diff
-   43450: (mm, Hm, Um) => {
+   42876: (mm, xm, Qm) => {
```

#### 5. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21533-L21534` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L20) · [Before (L21533-L21534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21533-L21534)

```diff
-       i: () => Am,
-       l: () => xm
+       g: () => Xm
```

#### 6. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21536-L21540` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR22) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L22) · [Before (L21536-L21540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21536-L21540)

```diff
-     const dm = [9];
- 
-     function xm(mm) {
-       return dm.includes(mm)
-     }
+     let am = () => null;
```

#### 7. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21543` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L25) · [Before (L21543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21543)

```diff
-       return null !== mm && mm >= 3 && mm < dm[0]
+       am = mm
```

#### 8. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21555-L21565` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L29) · [Before (L21555-L21565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21555-L21565)

```diff
-       const Um = dm;
-       let xm = Um.indexOf(mm);
-       return -1 === xm && (xm = Um.findIndex((Hm => Hm >= mm)), -1 === xm && (xm = Um.length - 1)), "up" === Hm ? Um[Math.min(xm + 1, Um.length - 1)] : Um[Math.max(xm - 1, 0)]
-     }
- 
-     function Am(mm) {
-       return mm <= dm[0]
-     }
- 
-     function Dm(mm) {
-       return mm >= dm[dm.length - 1]
+       return am(mm, xm)
```

#### 9. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21568` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR32) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L32) · [Before (L21568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21568)

```diff
-   43087: (mm, Hm, Um) => {
+   8514: (mm, xm, Qm) => {
```

#### 10. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21577` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L44-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L44-L46) · [Before (L21577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21577)

```diff
-       u: () => Im,
+       r: () => rm,
+       t: () => dm,
+       v: () => Pm,
```

#### 11. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21581-L21592` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L50-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L50-L56) · [Before (L21581-L21592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21581-L21592)

```diff
-     var dm = Um(17),
-       xm = Um(1762);
-     const Am = "clientGameKillfeedChanged";
-     let Dm = null;
- 
-     function Bm() {
-       return (0, xm.d)() ? null : Dm
-     }
- 
-     function Pm() {
-       dm.l.Oh(Am)
-     }
+     var am = Qm(8522);
+     const Xm = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let Om = Xm;
```

#### 12. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21595-L21609` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L59) · [Before (L21595-L21609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21595-L21609)

```diff
-       return Dm = mm, Pm(), () => {
-         Dm === mm && (Dm = null, Pm())
-       }
-     }
-     const Fm = "clientGameBesideCornerChanged";
-     let hm = !1;
- 
-     function bm() {
-       return !(0, xm.d)() && hm
-     }
- 
-     function am() {
-       return hm = !0, dm.l.Oh(Fm), () => {
-         hm = !1, dm.l.Oh(Fm)
-       }
+       Om = null !== mm && void 0 !== mm ? mm : Xm
```

#### 13. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21615` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR63) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L63)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L63) · [Before (L21615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21615)

```diff
-       return (0, xm.d)() ? null : Rm
+       return Om
```

#### 14. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21619-L21620` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L76-L77) · [Before (L21619-L21620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21619-L21620)

```diff
-       return Rm = mm, dm.l.Oh(km), () => {
-         Rm === mm && (Rm = null, dm.l.Oh(km))
+       return Ym.add(mm), () => {
+         Ym.delete(mm)
```

#### 15. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21650-L21655` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L82-L86)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L82-L86) · [Before (L21650-L21655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21650-L21655)

```diff
-       const Um = Dm(Hm);
-       return mm.then(Um, Um), mm
-     }
- 
-     function Pm() {
-       return dm > 0
+       for (const am of Ym) try {
+         am(mm)
+       } catch (Qm) {
+         xm(Qm)
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21858-L21861` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L95-L101) · [Before (L21858-L21861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21858-L21861)

```diff
-     function tm(mm) {
-       if (mm !== cm) {
-         cm = mm;
-         for (const mm of Xm) mm()
+     function Jm(mm, xm) {
+       const Qm = Km < 0 ? 0 : mm - Km;
+       Km = mm;
+       for (const Xm of cm) try {
+         Xm(Qm)
+       } catch (am) {
+         xm(am)
```

#### 17. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21885-L21950` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L112-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L112-L113) · [Before (L21885-L21950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21885-L21950)

```diff
-       xm = mm
-     }
- 
-     function Dm() {
-       const mm = xm;
-       if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.xW)) return null;
-       if ((0, dm.i)(mm)) return !1;
-       try {
-         return mm.xW()
-       } catch (Hm) {
-         return (0, dm.j)(mm, Hm), !1
-       }
-     }
-   },
-   42356: (mm, Hm, Um) => {
-     Um.d(Hm, {
- ... (50 more removed lines; see GitHub link above)
+       return em.add(mm), () => {
+         em.delete(mm)
```

#### 18. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21955-L21971` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L119) · [Before (L21955-L21971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21955-L21971)

```diff
-       mm && !bm && (bm = !0, am = performance.now())
-     }
- 
-     function Km() {
-       return am
-     }
- 
-     function Qm(mm) {
-       km = mm
-     }
- 
-     function qm() {
-       return km
-     }
- 
-     function cm(mm) {
- ... (1 more removed lines; see GitHub link above)
+       km += mm
```

#### 19. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21975` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L123-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L123-L124) · [Before (L21975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21975)

```diff
-       return Lm > 0
+       const mm = km;
+       return km = 0, mm
```

#### 20. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21979-L21983` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L128-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L128-L129) · [Before (L21979-L21983)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21979-L21983)

```diff
-       if ((0, dm.c)(mm), Lm + Fm.length > 0) {
-         const Hm = Zm() ? Im.length < Pm ? 0 : Math.min(...Im) : 0;
-         if (hm || mm - Rm < function(mm, Hm) {
-             return Math.max(1e3 / mm, Dm * Hm)
-           }(Math.min(Lm > 0 ? xm : 1 / 0, ...Fm.map((mm => mm.fps))), Hm) - Am) return !1
+       return Vm.add(mm), () => {
+         Vm.delete(mm)
```

#### 21. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21989` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L134-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L134-L136) · [Before (L21989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21989)

```diff
-       return mm.costAware
+       return Dm.add(mm), () => {
+         Dm.delete(mm)
+       }
```

#### 22. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21993` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L140) · [Before (L21993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21993)

```diff
-       return 0 === Lm && Fm.length > 0 && Fm.every(jm)
+       Fm = 0, bm = 0, Km = -1
```

#### 23. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L21996-L22002` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L143-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L143-L147) · [Before (L21996-L22002)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L21996-L22002)

```diff
-     function Cm() {
-       const mm = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return Nm.push(mm), () => (Nm = Nm.filter((Hm => Hm !== mm)), mm)
+     function sm(mm, xm) {
+       if ("paced" === mm) return bm += xm, null;
+       if ("drawn" !== mm && "skipped" !== mm) return null;
+       const Qm = xm + bm;
+       return bm = 0, Qm
```

#### 24. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22005-L22007` → after: `L150-L174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L150-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L150-L174) · [Before (L22005-L22007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L22005-L22007)

```diff
-     function nm(mm) {
-       return lm.push(mm), () => {
-         lm = lm.filter((Hm => Hm !== mm))
+     function Gm(mm, xm, Qm, Xm) {
+       const Om = (0, am.i)(xm),
+         nm = mm > 0 ? performance.now() : 0;
+       for (let am = 0; am < mm; am++)
+         for (const mm of Vm) try {
+           mm()
+         } catch (gm) {
+           Xm(gm)
+         }
+       if (mm > 0 && om(performance.now() - nm), null !== Qm) {
+         for (const mm of ym) try {
+           mm(Qm)
+         } catch (gm) {
+           Xm(gm)
+         }
+         Fm += Qm
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22018` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L177) · [Before (L22018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L22018)

```diff
-         dm()
+         am(mm, Om)
```

#### 26. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22020` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L179) · [Before (L22020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L22020)

```diff
-         console.warn("[bloxd-previews] an after-draw callback threw", Um)
+         Xm(gm)
```

#### 27. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22024-L22027` → after: `L183-L472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L183-L472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L183-L472) · [Before (L22024-L22027)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L22024-L22027)

```diff
-   43430: (mm, Hm, Um) => {
-     function dm(mm) {
-       return mm.includes("Leaf Bed")
-     }
+   8546: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       h: () => Om,
+       j: () => nm,
+       l: () => am,
+       n: () => gm
+     });
+     const am = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+ ... (274 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22030` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L475) · [Before (L22030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L22030)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(mm) && !dm(mm)
+       return mm instanceof HTMLElement && (!!(mm.isContentEditable || mm instanceof HTMLTextAreaElement || mm instanceof HTMLSelectElement) || mm instanceof HTMLInputElement && !Om.has(mm.type))
```

#### 29. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22034` → after: `L479-L499`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L479-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L479-L499) · [Before (L22034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L22034)

```diff
-       return mm.includes(" Strongbed")
+       let xm = null;
+       const Qm = Qm => {
+           const Xm = nm(Qm);
+           Xm !== xm && (xm = Xm, mm(am.i.UiCapture, am.t.Keyboard, 0, 0, Xm ? am.t.Keyboard : 0))
+         },
+         Xm = mm => {
+           Qm(mm.target)
+         },
+         Om = mm => {
+           Qm(mm.relatedTarget)
+         },
+         gm = () => {
+           Qm(document.activeElement)
+         },
+         Ym = {
+           capture: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22037-L22038` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR503) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L503-L509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L503-L509) · [Before (L22037-L22038)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L22037-L22038)

```diff
-     function Dm(mm) {
-       return dm(mm) || xm(mm) || Am(mm)
+     function cm(mm, xm) {
+       var Qm;
+       let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       Ym.set(am, (null !== (Qm = Ym.get(am)) && void 0 !== Qm ? Qm : 0) & ~mm | xm & mm);
+       let Om = 0;
+       for (const Xm of Ym.values()) Om |= Xm;
+       return (0, Xm.w)(mm, Om & mm)
```

#### 31. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22047` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L512) · [Before (L22047)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L22047)

```diff
-   43426: (mm, Hm, Um) => {
+   10575: (mm, xm, Qm) => {
```

#### 32. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22049` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L514-L515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L514-L515) · [Before (L22049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L22049)

```diff
-       c: () => Bm
+       e: () => Xm,
+       i: () => Om
```

#### 33. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L22051-L22108` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L517-L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/112.js#L517-L519) · [Before (L22051-L22108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/112.js#L22051-L22108)

```diff
-     var dm = Um(43430),
-       xm = Um(10466);
-     let Am = null;
- 
-     function Dm() {
-       if (null !== Am) return Am;
-       const mm = [],
-         Hm = [],
-         Um = [],
-         Dm = [];
-       for (const Am of Object.keys(xm.q))(0, dm.g)(Am) ? mm.push(Am) : (0, dm.m)(Am) && Hm.push(Am), (0, dm.k)(Am) && Um.push(Am), (Am.includes(" Bed Head") || Am.includes(" Strongbed Head")) && Dm.push(Am);
-       return Am = {
-         leafBeds: mm,
-         woolBeds: Hm,
-         strongBeds: Um,
-         beds: [...mm, ...Hm, ...Um],
- ... (42 more removed lines; see GitHub link above)
+     var am = Qm(10480);
+     const Xm = "Air",
+       Om = new am.g(Xm, 0, "", (0, am.n)(""))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (160 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2)

```diff
- export const ids = [113, 296, 315];
+ export const ids = [90, 113, 284];
```

#### 2. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L4)

```diff
-   8430: (mm, Hm, Um) => {
+   43052: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L9-L11) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L9-L11)

```diff
-       l: () => Dm,
-       o: () => am,
-       s: () => km
+       j: () => Am,
+       n: () => om,
+       o: () => Sm
```

#### 4. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L13-L15` → after: `L13-L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L13-L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L13-L29) · [Before (L13-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L13-L15)

```diff
-     var dm = Um(1762),
-       xm = Um(8435);
-     const Am = "skyblock_hub";
+     var am = Qm(54),
+       Xm = Qm(63),
+       Om = Qm(3400),
+       nm = Qm(3474),
+       gm = Qm(13607),
+       Ym = Qm(2695),
+       cm = Qm(5820),
+       Km = Qm(2338),
+       ym = Qm(16),
+       em = Qm(454),
+       Fm = Qm(1361),
+       bm = Qm(1920),
+       Vm = Qm(13611),
+       Dm = (Qm(42732), Qm(1929)),
+       um = Qm(1375);
+     const Pm = Object.entries(Om.c),
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L17-L33` → after: `L31-L43`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L31-L43)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L31-L43) · [Before (L17-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L17-L33)

```diff
-     function Dm() {
-       var mm;
-       const Hm = (0, dm.b)();
-       return Hm.gameNameWithVariation !== Am || null === Hm.websocketUrl ? null : `${Hm.websocketUrl} ${null!==(mm=Hm.lobbyName)&&void 0!==mm?mm:""}`
-     }
-     const Bm = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
-       ]),
-       Pm = "other",
-       Lm = new Map;
-     let Fm = null,
- ... (1 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       const xm = nm.o.has(mm) && (0, nm.m)() ? " light" : "",
+         Qm = "profileEffect_candyCanes2026" === mm && (0, nm.h)() ? " from pictures" : "";
+       return (0, cm.d)(`${mm}${xm}${Qm}`)
+     }
+ 
+     function Am(mm) {
+       return {
+         index: mm,
+         look: Jm(Pm[mm][0]),
+         asTile: !1
+       }
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L36` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L46) · [Before (L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L36)

```diff
-       Lm.clear(), Fm = null
+       return null === Ym.gameBridge.untilState("players") ? Ym.gameBridge.latest("players") : null
```

#### 7. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L39-L51` → after: `L49-L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R49) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L49-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L49-L73) · [Before (L39-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L39-L51)

```diff
-     function am(mm, Hm, Um, dm) {
-       var Am, bm;
-       const am = Dm();
-       if (null === am) return;
-       am !== Fm && (Lm.clear(), Fm = am);
-       const km = (0, xm.l)(mm, {}),
-         Rm = "string" === typeof km.opts ? km.opts : null,
-         lm = "string" === typeof km.top ? km.top : null,
-         Im = JSON.stringify(null !== (Am = km.around) && void 0 !== Am ? Am : null),
-         Nm = function(mm) {
-           var Hm;
-           const Um = null === (Hm = (0, xm.l)(mm, null)) || void 0 === Hm ? void 0 : Hm.leaderboard;
-           return "string" === typeof Um ? Um : ""
+     function km(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zm();
+       if ("all" === mm || Ym.gameBridge.latest("connectedGame").replay) return Pm.map((mm => {
+         let [xm] = mm;
+         return xm
+       }));
+       if (null === xm) return [];
+       const Qm = new Set;
+       for (const Om of xm.ids) {
+         var am, Xm;
+         Qm.add(null === (am = xm.byId[Om]) || void 0 === am || null === (Xm = am.cosmetics) || void 0 === Xm ? void 0 : Xm.profileEffect)
+       }
+       return Pm.flatMap((mm => {
+         let [xm] = mm;
+         return Qm.has(xm) ? [xm] : []
+       }))
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L53-L70` → after: `L75-L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L75-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L75-L79) · [Before (L53-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L53-L70)

```diff
-         sm = null !== (bm = Bm.get(Nm)) && void 0 !== bm ? bm : Pm;
-       let pm = hm.get(sm);
-       void 0 === pm && (pm = {
-         rasters: 0,
-         first: 0,
-         same: 0,
-         top: 0,
-         around: 0,
-         opts: 0,
-         pixels: 0,
-         ms: 0
-       }, hm.set(sm, pm)), pm.rasters++, pm.pixels += Hm * Um, pm.ms += dm;
-       const Mm = Lm.get(Nm);
-       void 0 === Mm ? pm.first++ : Mm.text === mm ? pm.same++ : Mm.top !== lm ? pm.top++ : Mm.around !== Im ? pm.around++ : pm.opts++, Lm.set(Nm, {
-         text: mm,
-         top: lm,
- ... (2 more removed lines; see GitHub link above)
+         Om = null !== (xm = am.find((mm => mm === Xm))) && void 0 !== xm ? xm : am[0];
+       return void 0 === Om ? void 0 : Pm.findIndex((mm => {
+         let [xm] = mm;
+         return xm === Om
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L74-L75` → after: `L83-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L83-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L83-L93) · [Before (L74-L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L74-L75)

```diff
-       const mm = hm;
-       return hm = new Map, mm
+       for (const [mm, [xm]] of Pm.entries()) {
+         const Qm = (0, cm.d)(xm),
+           am = (0, cm.p)(Qm) || (0, cm.p)((0, cm.i)(xm)),
+           Xm = Am(mm);
+         if (Xm.look === Qm ? !am : !(0, cm.p)(Xm.look)) return Xm;
+         if (!am) return {
+           index: mm,
+           look: Qm,
+           asTile: !0
+         }
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L88-L105` → after: `L97-L169`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L97-L169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L97-L169) · [Before (L88-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L88-L105)

```diff
-       return Am ??= Um.e(309).then((() => Um(42346))).then((mm => {
-         let {
-           ITEM_SPRITES: Hm,
-           ITEM_SPRITES_WITHOUT_FILE: Um,
-           ITEM_FILES_WITHOUT_SPRITE: Am
-         } = mm;
-         xm = function(mm, Hm, Um) {
-           const xm = new Set,
-             Am = (0, dm.x)(Hm);
-           let Dm = 0;
-           for (const [dm, Bm] of mm.entries()) dm === Am[Dm] ? Dm++ : xm.add(Bm);
-           if ("" !== Um)
-             for (const Bm of Um.split(dm.q)) xm.add(Bm);
-           return xm
-         }(Hm.split(dm.q), Um, Am)
-       }), (mm => {
- ... (2 more removed lines; see GitHub link above)
+       const [mm, xm] = (0, am.useState)(null), Qm = (0, am.useRef)((() => {})), Xm = (0, gm.k)("chat effect", (mm => {
+         const am = "all" === (0, Km.k)("chatWarm") ? "all" : "present",
+           Xm = (0, gm.g)(Object.values(nm.b), tm, {
+             lowPriority: !0
+           });
+         let Om = "drew",
+           Ym = null,
+           bm = !1,
+           Dm = !1,
+           um = !1,
+           Jm = !1,
+           Zm = !1;
+         const Tm = () => {
+             var mm;
+             if (Jm) return;
+             Jm = !0;
+ ... (57 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L109-L110` → after: `L173-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L173-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L173-L197) · [Before (L109-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L109-L110)

```diff
-       var Hm, Um;
-       return null !== (Hm = null === (Um = xm) || void 0 === Um ? void 0 : Um.has(mm)) && void 0 !== Hm && Hm
+       let {
+         index: xm,
+         asTile: Qm
+       } = mm;
+       const am = Pm[xm];
+       if (void 0 === am) return null;
+       const [, Om] = am;
+       return (0, Xm.createPortal)((0, um.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, um.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, um.jsx)(Om, {
+             className: Qm ? void 0 : "ChatMessageBackground",
+             simple: !0,
+             row: !Qm
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L113` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L200) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L113)

```diff
-   8435: (mm, Hm, Um) => {
+   42764: (mm, xm, Qm) => {
```

#### 13. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L121-L129` → after: `L210-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L210-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L210-L218) · [Before (L121-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L121-L129)

```diff
-     var dm = Um(4714),
-       xm = Um(151);
-     const Am = 1024,
-       Dm = 1536,
-       Bm = 2 * dm.f + 1,
-       Pm = new Intl.NumberFormat("en", {
-         maximumSignificantDigits: 15
-       }),
-       Lm = 1.5;
+     var am = Qm(39728),
+       Xm = Qm(5094),
+       Om = Qm(5102),
+       nm = Qm(13482),
+       gm = Qm(1920),
+       Ym = Qm(7331),
+       cm = Qm(54),
+       Km = Qm(63),
+       ym = Qm(1375);
```

#### 14. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L131-L138` → after: `L220-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L220-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L220-L224) · [Before (L131-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L131-L138)

```diff
-     function Fm(mm, Hm, Um) {
-       if ("string" !== typeof mm) return Hm;
-       try {
-         const Um = JSON.parse(mm);
-         return Um && "object" === typeof Um ? Um : Hm
-       } catch (dm) {
-         return void 0 !== Um && console.error(`Couldn't parse ${Um}`, dm), Hm
-       }
+     function em() {
+       var mm;
+       return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
+         children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
+       })
```

#### 15. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L142-L273` → after: `L228-L241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R228) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L228-L241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L228-L241) · [Before (L142-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L142-L273)

```diff
-       return Fm(mm, null, "a leaderboard's rows")
-     }
- 
-     function bm(mm, Hm) {
-       var Um, dm;
-       return null !== Hm && void 0 !== Hm ? Hm : {
-         status: null !== (Um = mm.status) && void 0 !== Um ? Um : "loading",
-         entries: null !== (dm = mm.entries) && void 0 !== dm ? dm : []
-       }
-     }
- 
-     function am(mm, Hm) {
-       return "number" === typeof mm && Number.isFinite(mm) && mm > 0 ? mm : Hm
-     }
- 
-     function km(mm, Hm) {
- ... (116 more removed lines; see GitHub link above)
+       var xm;
+       let {
+         show: Qm
+       } = mm;
+       (0, gm.h)(Xm.f, (0, Xm.D)());
+       const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
+       return (0, cm.useEffect)((() => {
+         var mm;
+         Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
+       }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
+         showing: Qm,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Ym || void 0 === Ym ? void 0 : Ym.content
+       })
```

#### 16. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L276-L283` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L245-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L245-L247) · [Before (L276-L283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L276-L283)

```diff
-     function Im(mm, Hm) {
-       const Um = [];
-       let dm = !1;
-       return mm.forEach(((xm, Am) => {
-         if (null !== Hm && xm.value === Hm.value) return void Um.push(Hm.rank);
-         const Dm = Am > 0 && xm.value === mm[Am - 1].value;
-         Dm || (dm = 0 === Am && 1 !== xm.rank), Um.push(Dm && !dm ? Um[Am - 1] : xm.rank)
-       })), Um
+     function Vm(mm) {
+       let xm = bm.get(mm);
+       return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
```

#### 17. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L333-L347` → after: `L251-L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R251) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L251-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L251-L260) · [Before (L333-L347)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L333-L347)

```diff
-       return `team-${mm.iconName}`
-     }
-     const qm = new Map;
-     for (const [Cm, nm] of Object.entries(Mm)) {
-       const mm = Qm(nm),
-         Hm = pm.q[Cm];
-       Hm && qm.set(Hm.toLowerCase(), {
-         icon: mm,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
+       let {
+         placement: xm = "bottom"
+       } = mm;
+       const Qm = (0, cm.useRef)(null);
+       return (0, cm.useLayoutEffect)((() => Vm(xm).claim(Qm.current)), [xm]), (0, ym.jsx)("div", {
+         ref: Qm,
+         id: `clientGameHud-${xm}`,
+         style: {
+           display: "contents"
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L354-L357` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L265) · [Before (L354-L357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L354-L357)

```diff
-       if (mm !== cm) {
-         cm = mm;
-         for (const mm of Xm) mm()
-       }
+       return (0, Ym.d)(Vm(mm))
```

#### 19. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L361-L362` → after: `L269-L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L269-L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L269-L274) · [Before (L361-L362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L361-L362)

```diff
-       var Hm;
-       return "string" === typeof mm && cm && null !== (Hm = qm.get(mm.toLowerCase())) && void 0 !== Hm ? Hm : null
+       let {
+         children: xm,
+         placement: Qm = "bottom"
+       } = mm;
+       const am = um(Qm);
+       return am ? (0, Km.createPortal)(xm, am) : null
```

#### 20. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L365-L368` → after: `L278-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L278-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L278-L288) · [Before (L365-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L365-L368)

```diff
-     function Zm(mm) {
-       return Xm.add(mm), () => {
-         Xm.delete(mm)
-       }
+     function Jm() {
+       const mm = (0, Ym.d)(tm);
+       return (0, ym.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === mm ? void 0 : {
+           "--top-hud-floor": `${mm}px`
+         },
+         children: (0, ym.jsx)(Dm, {
+           placement: "topCentre"
+         })
+       })
```

#### 21. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L371` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L291) · [Before (L371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L371)

```diff
-   42409: (mm, Hm, Um) => {
+   42663: (mm, xm, Qm) => {
```

#### 22. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L373` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L293-L294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L293-L294) · [Before (L373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L373)

```diff
-       e: () => Bm,
+       d: () => sm,
+       h: () => Tm,
```

#### 23. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L376-L377` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L297) · [Before (L376-L377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L376-L377)

```diff
-       n: () => hm,
-       o: () => am
+       n: () => Sm
```

#### 24. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L379-L404` → after: `L299-L319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L299-L319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L299-L319) · [Before (L379-L404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L379-L404)

```diff
-     var dm = Um(12658),
-       xm = Um(10451),
-       Am = Um(42411),
-       Dm = Um(1859);
- 
-     function Bm(mm) {
-       const [Hm, Um, , , dm] = mm.icon;
-       return {
-         width: Hm,
-         height: Um,
-         path: "string" === typeof dm ? dm : dm.join(" ")
-       }
-     }
-     const Pm = new Map([
-       ["trophy", Bm(dm.e)]
-     ]);
- ... (10 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(5871),
+       gm = Qm(5067),
+       Ym = Qm(7107),
+       cm = Qm(23),
+       Km = Qm(2724),
+       ym = Qm(32),
+       em = Qm(42671),
+       Fm = Qm(2762),
+       bm = Qm(16),
+       Vm = Qm(2659),
+       Dm = Qm(1851),
+       um = Qm(13638),
+       Pm = Qm(2683),
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L407` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L322-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L322-L326) · [Before (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L407)

```diff
-       return void 0 !== (0, Dm.f)("brands") && void 0 !== (0, Dm.f)("solid")
+       const {
+         loadingOverlayVisible: mm,
+         menuStack: xm
+       } = (0, bm.s)(["loadingOverlayVisible", "menuStack"]), Qm = (0, Ym.h)(), am = (0, Am.d)();
+       return mm || xm.length > 0 || Qm || am
```

#### 26. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L410-L412` → after: `L329-L350`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L329-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L329-L350) · [Before (L410-L412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L410-L412)

```diff
-     function am(mm) {
-       const Hm = (0, Dm.d)(mm, (0, Dm.g)(mm));
-       return Hm ? Bm(Hm) : null
+     function Sm(mm, xm, Qm) {
+       const Xm = (0, am.useRef)(Qm);
+       Xm.current = Qm;
+       const Om = (0, am.useRef)({
+         card: mm,
+         ms: 0
+       });
+       (0, am.useEffect)((() => {
+         if (xm || null === mm) return;
+         Om.current.card !== mm && (Om.current = {
+           card: mm,
+           ms: 0
+         });
+         const Qm = Om.current,
+           am = performance.now(),
+           nm = setTimeout((() => {
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L414-L425` → after: `L352-L397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L352-L397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L352-L397) · [Before (L414-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L414-L425)

```diff
-   },
-   42483: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Fm,
-       d: () => Pm,
-       f: () => Bm,
-       g: () => Lm
-     });
-     var dm = Um(2714);
-     let xm = null,
-       Am = 0;
-     const Dm = new Set;
+     const Tm = (0, am.memo)((function() {
+       const {
+         isTouchScreen: mm
+       } = (0, bm.s)(["isTouchScreen"]), xm = (0, Dm.x)();
+       (0, nm.d)();
+       const Qm = (0, gm.j)("showBasicMovementControls"),
+         [Xm, Ym] = (0, am.useState)("movement"),
+         Km = "movement" === Xm,
+         ym = xm && !1 !== Qm;
+       (0, am.useEffect)((() => {
+         "padActions" !== Xm || ym || Ym("done")
+       }), [Xm, ym]);
+       const Fm = om();
+       Sm("done" === Xm ? null : Xm, Fm, (() => {
+         Ym("movement" === Xm && (0, Dm.k)() ? "padActions" : "done")
+       }));
+ ... (30 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L428` → after: `L400-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R400) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L400-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L400-L425) · [Before (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L428)

```diff
-       return xm
+       const mm = (0, Dm.x)();
+       return (0, Zm.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, Zm.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), mm && (0, Zm.jsx)(Vm.d, {
+           noaAction: "forward"
+         }), !mm && (0, Zm.jsxs)(Zm.Fragment, {
+           children: [(0, Zm.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, Zm.jsx)(Vm.d, {
+               noaAction: "forward"
+             })
+           }), (0, Zm.jsxs)("div", {
+             className: "WasdKeysBottomRow",
+ ... (10 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L431-L432` → after: `L428-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L428-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L428-L452) · [Before (L431-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L431-L432)

```diff
-     function Pm() {
-       return Am
+     function dm(mm) {
+       let {
+         covered: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, tm.A)(), am = (0, gm.j)("useInventory");
+       return (0, Zm.jsxs)("div", {
+         className: Om()("ControlsTutorialDiv", {
+           Covered: xm
+         }),
+         children: [(0, Zm.jsx)(sm, {
+           header: Qm("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, Zm.jsx)(sm, {
+           header: Qm("controller:tutorialPlace"),
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L436-L437` → after: `L456-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L456-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L456-L468) · [Before (L436-L437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L436-L437)

```diff
-       xm = mm, Am++, (0, dm.d)();
-       for (const Hm of Dm) Hm()
+       let {
+         header: xm,
+         noaAction: Qm
+       } = mm;
+       return (0, Zm.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, Zm.jsx)("div", {
+           className: "KeyHeader",
+           children: xm
+         }), (0, Zm.jsx)(Vm.d, {
+           noaAction: Qm
+         })]
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L441` → after: `L472-L516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L472-L516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L472-L516) · [Before (L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L441)

```diff
-       Dm.add(mm)
+       let {
+         showingMovementControls: xm
+       } = mm;
+       const {
+         isTouchScreen: Qm
+       } = (0, bm.s)(["isTouchScreen"]), Xm = (0, Dm.x)(), Om = (0, Pm.d)("OpenShop"), nm = (0, Am.d)(), [Ym, em] = (0, am.useState)(!1);
+       Sm(Ym ? "shop" : null, nm, (() => {
+         em(!1)
+       }));
+       const Vm = `SeenShopControls|${(0,Fm.h)("connectedGame",(mm=>mm.gameNameWithVariation))}`,
+         tm = () => (!(0, Dm.k)() || null !== (0, um.b)("OpenShop")) && !ym.f.getItem(Vm) && Km.d.get("shopInfo") && !xm,
+         Jm = Ym && !nm;
+       return (0, am.useEffect)((() => {
+         Jm && !ym.f.getItem(Vm) && (ym.f.setItem(Vm, !0), (0, Dm.k)() || cm.k.LK("showShopTouchTutorial"))
+       }), [Jm, Vm]), (0, am.useEffect)((() => {
+         const mm = cm.k.subscribe("showShopTutorial", (() => {
+ ... (29 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L444` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L519) · [Before (L444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L444)

```diff
-   42512: (mm, Hm, Um) => {
+   42647: (mm, xm, Qm) => {
```

#### 33. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L446-L447` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L521) · [Before (L446-L447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L446-L447)

```diff
-       c: () => Dm,
-       f: () => Bm
+       b: () => pu
```

#### 34. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L449-L451` → after: `L523-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L523-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L523-L532) · [Before (L449-L451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L449-L451)

```diff
-     var dm = Um(42515);
-     let xm = null,
-       Am = null;
+     Qm(42641);
+     var am = Qm(2574),
+       Xm = Qm(1969),
+       Om = Qm(54),
+       nm = Qm(1349),
+       gm = Qm.n(nm),
+       Ym = Qm(42654),
+       cm = Qm(1920),
+       Km = Qm(2653),
+       ym = Qm(1375);
```

#### 35. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L454-L456` → after: `L535-L570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L535-L570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L535-L570) · [Before (L454-L456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L454-L456)

```diff
-       return xm ??= Um.e(87).then((() => Um(45405))).catch((mm => {
-         throw xm = null, mm
-       })), xm
+       const mm = 2e3,
+         [xm, Qm] = (0, Om.useState)(null),
+         [am, Xm] = (0, Om.useState)(null),
+         nm = (0, Om.useRef)(null);
+       (0, cm.d)("showBottomMessage", (xm => {
+         let {
+           message: Qm,
+           timeoutLength: am = mm,
+           type: Om,
+           raised: gm
+         } = xm;
+         Xm({
+           message: Qm,
+           type: Om,
+           raised: gm
+         }), clearTimeout(nm.current), nm.current = setTimeout((() => {
+ ... (20 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L460-L512` → after: `L578-L590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L578-L590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L578-L590) · [Before (L460-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L460-L512)

```diff
-       return Am ??= Promise.all([Dm(), (0, dm.f)()]).then((mm => {
-         let [Hm] = mm;
-         return Hm
-       }), (mm => {
-         throw Am = null, mm
-       })), Am
-     }
-   },
-   42476: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => UH,
-       f: () => LH,
-       j: () => wm,
-       l: () => im,
-       o: () => AH,
-       s: () => mH,
- ... (37 more removed lines; see GitHub link above)
+       let mm;
+       const xm = () => {
+           clearTimeout(mm), mm = setTimeout((() => {
+             bm.gameBridge.latest("connectedGame").replay || (Fm.k.LK("kickedForAfk"), bm.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, Vm.navigatePreserveSearch)("/"))
+           }), 3e5)
+         },
+         Qm = () => {
+           clearTimeout(mm)
+         };
+       return window.addEventListener("focus", Qm), window.addEventListener("blur", xm), () => {
+         window.removeEventListener("blur", xm), window.removeEventListener("focus", Qm), clearTimeout(mm)
```

#### 37. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L515-L555` → after: `L593-L598`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L593-L598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L593-L598) · [Before (L515-L555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L515-L555)

```diff
-     const Qm = ["latin", "rest"];
-     const qm = new Set,
-       cm = new Set;
-     let Xm = !1;
-     var tm = Um(42512),
-       jm = Um(12980),
-       Zm = Um(12352),
-       Cm = Um(12559),
-       nm = Um(12685),
-       om = Um(12825),
-       zm = Um(12839),
-       Jm = Um(12860),
-       um = Um(42409);
-     const Tm = {
-         youtube: jm.i,
-         "person-military-pointing": Zm.g,
- ... (25 more removed lines; see GitHub link above)
+     var Pm = Qm(42663),
+       tm = Qm(16),
+       Jm = Qm(5067),
+       Am = Qm(32),
+       Zm = Qm(1469);
+     const km = "SeenSurvivalTouchArm";
```

#### 38. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L558` → after: `L601-L610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L601-L610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L601-L610) · [Before (L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L558)

```diff
-       return Wm
+       return (0, ym.jsx)("svg", {
+         className: "TouchHand",
+         viewBox: "0 0 64 64",
+         "aria-hidden": !0,
+         children: (0, ym.jsx)("path", {
+           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
+           strokeWidth: "3",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 39. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L560` → after: `L612-L655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L612-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L612-L655) · [Before (L560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L560)

```diff
-     const Gm = new Set;
+     const Sm = (0, Om.memo)((function() {
+       const {
+         t: mm
+       } = (0, Zm.A)(), xm = (0, Pm.m)(), [Qm, am] = (0, Om.useState)((() => !Am.f.getItem(km))), Xm = (0, Om.useRef)(0);
+       if ((0, Om.useEffect)((() => {
+           if (!Qm || xm) return;
+           Am.f.setItem(km, !0);
+           const mm = performance.now(),
+             Om = setTimeout((() => {
+               am(!1)
+             }), 9e3 - Xm.current);
+           return () => {
+             clearTimeout(Om), Xm.current += performance.now() - mm
+           }
+         }), [Qm, xm]), !Qm) return null;
+       const nm = [
+ ... (28 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L562-L565` → after: `L657-L660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L657-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L657-L660) · [Before (L562-L565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L562-L565)

```diff
-     function wm(mm) {
-       return Gm.add(mm), () => {
-         Gm.delete(mm)
-       }
+     function sm() {
+       var mm;
+       const xm = null === (mm = document.querySelector(".JoystickZone")) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
+       return xm && xm.width > 0 ? xm : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
```

#### 41. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L568-L577` → after: `L788-L831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L788-L831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L788-L831) · [Before (L568-L577)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L568-L577)

```diff
-     function Ym() {
-       Wm++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (qm.clear(), cm.clear(), Xm = !1, Om = "all") : "none" === Om && (Om = "notBoards");
-       for (const mm of Gm) mm()
-     }(0, bm.k)((() => {
-       Ym(!1)
-     })), (0, Pm.j)((() => {
-       (function() {
-         const mm = Sm;
-         return Sm = !1, mm
-       })() && Ym(!1)
+     function Um(mm) {
+       let {
+         goals: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Zm.A)(), {
+         steps: am,
+         current: Xm
+       } = xm, Om = am.filter((mm => mm.done)).length, nm = am[Xm];
+       return (0, ym.jsxs)("div", {
+         className: gm()("StarterGoalsCard", {
+           AllDone: void 0 === nm
+         }),
+         children: [(0, ym.jsxs)("div", {
+           className: "StarterGoalsHeader",
+ ... (28 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L579` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L833) · [Before (L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L579)

```diff
-     const im = new class {
+     class Im extends Om.Component {
```

#### 43. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L581-L601` → after: `L835-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L835-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L835-L838) · [Before (L581-L601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L581-L601)

```diff
-         this.loaded = mm, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
-       load() {
-         if (null === this.latin) {
-           this.latin = new FontFace(lm, `url(${(0,Rm.h)()}) format("woff2")`, {
-             unicodeRange: Im
-           }).load().then((mm => {
-             document.fonts.add(mm), this.land("latin")
-           }), Km("Latin"));
-           const mm = new FontFace(lm, `url(${(0,Rm.l)()}) format("woff2")`, {
-             unicodeRange: Nm,
-             display: "swap"
-           });
-           document.fonts.add(mm), mm.loaded.then((() => {
-             this.land("rest")
-           }), Km("rest")), this.rest = mm, this.restWanted && mm.load()
- ... (5 more removed lines; see GitHub link above)
+         super(mm), this.showQueue = [], this.slideDuration = 1, this.state = {
+           showQueue: [],
+           currState: null
+         }, this.currMessage = null, this.justShowed = !1
```

#### 44. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L603-L604` → after: `L840-L845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L840-L845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L840-L845) · [Before (L603-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L603-L604)

```diff
-       drawsWithout(mm, Hm) {
-         return !this.landed.has(mm) && ("latin" === mm || Mm.test(Hm) || Hm.includes("\\u"))
+       componentDidMount() {
+         this.sub = Fm.k.subscribe("TopRightHelper", (mm => {
+           this.showQueue.push(mm), this.setState({
+             showQueue: this.showQueue
+           })
+         }))
```

#### 45. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L606-L608` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L847-L848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L847-L848) · [Before (L606-L608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L606-L608)

```diff
-       loadRest() {
-         var mm;
-         this.restWanted || (this.restWanted = !0, null === (mm = this.rest) || void 0 === mm || mm.load())
+       componentWillUnmount() {
+         Fm.k.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
```

#### 46. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L610-L613` → after: `L850-L862`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R850) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L850-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L850-L862) · [Before (L610-L613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L610-L613)

```diff
-       async untilLoadedFor(mm) {
-         await this.load(), this.loadFor(mm), await document.fonts.load(`16px '${lm}'`, mm).catch((Hm => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", mm, Hm)
-         }))
+       componentDidUpdate(mm, xm) {
+         this.justShowed && (this.justShowed = !1, this.setState({
+           currState: "slideIn"
+         }), this.slideOutTimeout = setTimeout((() => {
+           this.setState({
+             currState: "slideOut"
+           })
+         }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
+           this.showQueue.shift(), this.currMessage = null, this.setState({
+             showQueue: this.showQueue,
+             currState: null
+           })
+         }), 1e3 * (this.currMessage.duration || 8)))
```

#### 47. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L615-L616` → after: `L864-L902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L864-L902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L864-L902) · [Before (L615-L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L615-L616)

```diff
-       loadFor(mm) {
-         !this.restWanted && Mm.test(mm) && this.loadRest()
+       render() {
+         let mm, xm, Qm, am, Xm, Om = !0;
+         if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, mm = "slideIn") : "slideOut" === this.state.currState ? mm = "slideOut" : null === this.currMessage && (Om = !1), this.currMessage) {
+           const Om = this.currMessage.color || "rgb(102, 102, 102)";
+           xm = {
+             width: this.currMessage.width || "250px",
+             height: this.currMessage.height || "70px",
+             animation: "1s " + ("slideOut" === mm ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
+           }, Qm = {
+             backgroundColor: Om
+           }, am = {
+             animation: "2s " + ("slideOut" === mm ? "CloseNotification" : "ExpandNotification")
+           }, Xm = {
+             fontSize: this.currMessage.fontSize || "16px",
+             animation: "2s " + ("slideOut" === mm ? "textDisappear" : "textAppear")
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L629-L639` → after: `L938-L955`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L938-L955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L938-L955) · [Before (L629-L639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L629-L639)

```diff
-       if (mm === Vm) return;
-       const Hm = Vm;
-       Vm = mm,
-         function(mm) {
-           if (Xm) return !0;
-           const Hm = mm.flatMap((mm => null === mm ? [] : [(0, km.ac)(mm)]));
-           for (const Um of cm)
-             for (const mm of Hm)
-               if (Um.includes(mm)) return !0;
-           return !1
-         }([Hm, mm]) && Ym()
+       let {
+         idx: xm,
+         draggedInfo: Qm,
+         specialItemInfo: am,
+         craftFlyHoldbackInfo: Xm,
+         ...Om
+       } = mm;
+       const nm = xm === zm ? am : null;
+       return (0, ym.jsx)(Qx, {
+         idx: xm,
+         draggedHeld: Rm(Qm, xm),
+         specialHeld: Rm(am, xm),
+         craftHeld: Rm(Xm, xm),
+         specialName: null === nm || void 0 === nm ? void 0 : nm.name,
+         specialAmount: null === nm || void 0 === nm ? void 0 : nm.amount,
+         specialAttributes: null === nm || void 0 === nm ? void 0 : nm.attributes,
+ ... (2 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L643-L644` → after: `L1036-L1139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1036-L1139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1036-L1139) · [Before (L643-L644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L643-L644)

```diff
-       if ("none" === Om || null === mm) return;
-       mm(gm, "all" === Om ? 0 : ym, new Uint8Array(0)) && (Om = "none")
+       var xm, Qm, am, Xm;
+       let {
+         slotIdx: nm
+       } = mm;
+       const Ym = (0, qm.h)("hotbar", (mm => {
+           var xm;
+           return null !== (xm = mm.items[nm]) && void 0 !== xm ? xm : null
+         })),
+         em = (0, qm.h)("hotbar", (mm => mm.ammo)),
+         Fm = (0, Jm.g)("maxAuraLevel"),
+         bm = (0, Mm.h)(),
+         Vm = (0, Em.d)(),
+         Dm = (0, Om.useMemo)((() => {
+           if (Ym) {
+             var mm, xm, Qm, am;
+             const gm = Ym.displayName,
+ ... (88 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L646-L647` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1141) · [Before (L646-L647)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L646-L647)

```diff
-     const dH = new Map,
-       xH = new Map;
+     let nx = 0;
```

#### 51. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L650-L654` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1144) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1144) · [Before (L650-L654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L650-L654)

```diff
-       xH.clear();
-       for (const [mm, {
-           image: Hm
-         }] of dH) null !== Hm && xH.set(mm, Hm);
-       dH.clear(), Ym(!1)
+       return nx += 1, nx
```

#### 52. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L657-L693` → after: `L1147-L1153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1147-L1153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1147-L1153) · [Before (L657-L693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L657-L693)

```diff
-     function DH(mm, Hm, Um) {
-       var dm;
-       const xm = Um ? `${mm}#${Um.join(",")}` : mm,
-         Am = dH.get(xm);
-       if (Am) return Am.image;
-       const Dm = {
-         image: null !== (dm = xH.get(xm)) && void 0 !== dm ? dm : null
-       };
-       return dH.set(xm, Dm), Hm().then((async mm => {
-         if (null === mm) return null;
-         const Hm = new Image;
-         Hm.crossOrigin = "anonymous", Hm.src = mm, await Hm.decode();
-         const dm = await createImageBitmap(Hm);
-         if (!Um) return dm;
-         try {
-           return function(mm, Hm) {
- ... (21 more removed lines; see GitHub link above)
+     function Yx(mm, xm) {
+       let Qm = 0;
+       for (const am of mm) "ingredient" !== am.kind && am.ZY === xm && (Qm += am.amount);
+       return Qm > 0 ? {
+         idx: xm,
+         amount: Qm
+       } : null
```

#### 53. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L697-L758` → after: `L1157-L1204`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1157-L1204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1157-L1204) · [Before (L697-L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L697-L758)

```diff
-       return BH.has(mm) ? DH(`icon:${mm}`, (async () => {
-         var Hm, Um;
-         return null !== (Hm = null === (Um = (0, am.f)()) || void 0 === Um ? void 0 : Um.textureUrl(mm)) && void 0 !== Hm ? Hm : (await (0, tm.c)()).ingameIconUrl(mm)
-       })) : null
-     }
-     let hH = "unasked";
-     const bH = {
-       get canSeeRealPlayerNames() {
-         return Fm.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return Fm.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return Vm
-       },
- ... (46 more removed lines; see GitHub link above)
+       var xm, Qm;
+       let {
+         anim: am,
+         onComplete: Xm
+       } = mm;
+       const nm = null !== (xm = am.delayMs) && void 0 !== xm ? xm : 0,
+         Ym = null !== (Qm = am.durationMs) && void 0 !== Qm ? Qm : 350,
+         [cm, Km] = (0, Om.useState)(am.from),
+         [em, Fm] = (0, Om.useState)(0 === nm),
+         [bm, Vm] = (0, Om.useState)(!1),
+         Dm = (0, Om.useRef)(!1);
+       return (0, Om.useEffect)((() => {
+         let mm, xm;
+         const Qm = () => {
+             Dm.current = !0, Fm(!0), mm = requestAnimationFrame((() => {
+               xm = requestAnimationFrame((() => {
+ ... (32 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L760-L763` → after: `L1206-L1246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1206-L1246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1206-L1246) · [Before (L760-L763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L760-L763)

```diff
-   },
-   42488: (mm, Hm, Um) => {
-     function dm() {
-       return Um(42496)
+     var cx = Qm(1351),
+       Kx = Qm(1361),
+       yx = Qm(447),
+       ex = Qm(8405),
+       Fx = Qm(8401),
+       bx = Qm(5222),
+       Vx = Qm(7065),
+       Dx = Qm(8381),
+       ux = Qm(8349),
+       Px = Qm(8392);
+     var tx = Qm(8362),
+       Jx = Qm(1391);
+     const Ax = "--touch-hotbar-moved-keys-reach";
+ 
+     function Zx(mm) {
+       var xm, Qm, am;
+ ... (25 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L767` → after: `L1274-L1275`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1274-L1275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1274-L1275) · [Before (L767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L767)

```diff
-       return Um(42504)
+       var mm, xm;
+       return null !== (mm = null === (xm = Ux) || void 0 === xm ? void 0 : xm.state) && void 0 !== mm ? mm : null
```

#### 56. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L771-L787` → after: `L1279-L1291`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1279) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1279-L1291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1279-L1291) · [Before (L771-L787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L771-L787)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(mm)
-     }
-     Um.d(Hm, {
-       e: () => Am,
-       h: () => dm,
-       l: () => xm
-     })
-   },
-   42386: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm
-     });
-     const dm = {
-       Nametag: 1,
-       MultilineText: 2,
-       Board: 3,
- ... (1 more removed lines; see GitHub link above)
+       const xm = function(mm) {
+           return hx.flatMap((xm => {
+             if ("draggedInfo" !== xm && "specialItemInfo" !== xm) return [mm[xm]];
+             const Qm = mm[xm];
+             return [Qm, ...fx.map((mm => null === Qm || void 0 === Qm ? void 0 : Qm[mm]))]
+           }))
+         }(mm),
+         Qm = null === Ux || (am = Ux.key, Xm = xm, !am.every(((mm, xm) => Object.is(mm, Xm[xm]))));
+       var am, Xm;
+       Ux = {
+         state: mm,
+         key: xm
+       }, Qm && Fm.k.LK("inventoryDraggedItemUpdated", mm)
```

#### 57. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L802-L803` → after: `L1294-L1295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1294-L1295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1294-L1295) · [Before (L802-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L802-L803)

```diff
-     function Pm(mm) {
-       return Array.from(mm).length
+     function Ix() {
+       Ux = null
```

#### 58. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L807-L840` → after: `L1583-L1586`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1583-L1586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1583-L1586) · [Before (L807-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L807-L840)

```diff
-       const Hm = [""];
-       let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         dm = "";
-       const xm = () => {
-         Hm.push(""), Um = 0, dm = ""
-       };
-       for (const Am of mm.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(Am)) xm();
-         else if (/^\s+$/.test(Am)) dm += Am;
-       else if (Am.length > 0) {
-         const mm = Array.from(Am);
-         Um > 0 && Um + dm.length + mm.length > Bm && xm(), Hm[Hm.length - 1] += dm, Um += dm.length, dm = "";
-         for (const dm of mm) Um >= Bm && xm(), Hm[Hm.length - 1] += dm, Um++
-       }
-       return Hm[Hm.length - 1] += dm, Hm
-     }
- ... (18 more removed lines; see GitHub link above)
+       let {
+         player: xm
+       } = mm;
+       return xm.some((mm => null !== mm && im.sc.includes(mm.name)))
```

#### 59. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L844` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1590) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1590) · [Before (L844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L844)

```diff
-       return "object" === typeof mm && null !== mm
+       mm.creative || Am.f.getItem("LogInInventoryRedDotTutorialComplete") || (lx(mm) ? (Fm.k.LK("RedDotOpenInventoryIcon", !0), Fm.k.LK("TouchTutorialOpenInventoryIcon", !0)) : (Fm.k.LK("RedDotOpenInventoryIcon", !1), Fm.k.LK("TouchTutorialOpenInventoryIcon", !1)))
```

#### 60. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L847-L849` → after: `L1593-L1594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1593-L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1593-L1594) · [Before (L847-L849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L847-L849)

```diff
-     function sm(mm, Hm) {
-       const Um = "number" === typeof mm ? mm : "string" === typeof mm ? Number(mm.replace("px", "")) : NaN;
-       return Number.isFinite(Um) && Um > 0 ? Um : Hm
+     function ix() {
+       (0, ox.q)(), cx.d.toggleDialog("inventory")
```

#### 61. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L853` → after: `L1636-L1656`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1636-L1656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1636-L1656) · [Before (L853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L853)

```diff
-       return Nm(mm) ? mm : void 0
+       const [xm, Qm, am] = function(mm) {
+         const xm = parseInt(mm.substring(1), 16),
+           Qm = (xm >> 16) / 255,
+           am = (xm >> 8 & 255) / 255,
+           Xm = (255 & xm) / 255,
+           Om = Math.max(Qm, am, Xm),
+           nm = Math.min(Qm, am, Xm),
+           gm = (Om + nm) / 2,
+           Ym = Om - nm;
+         if (0 === Ym) return [0, 0, gm];
+         const cm = Ym / (1 - Math.abs(2 * gm - 1));
+         let Km;
+         Km = Om === Qm ? (am - Xm) / Ym % 6 : Om === am ? (Xm - Qm) / Ym + 2 : (Qm - am) / Ym + 4;
+         return [(60 * Km + 360) % 360, cm, gm]
+       }(mm), Xm = 0 === Qm ? 0 : Math.min(.6, Qm + .03), Om = am > .5 ? -1 : 1, nm = Cx(am + .09 * Om);
+       return {
+ ... (5 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L857-L858` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1660) · [Before (L857-L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L857-L858)

```diff
-       const Hm = "number" === typeof mm ? Fm.x[mm] : mm;
-       return "string" === typeof Hm && Object.hasOwn(Fm.k, Hm) ? Fm.k[Hm] : void 0
+       return Math.min(1, Math.max(0, mm))
```

#### 63. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L861-L862` → after: `L1663-L1670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1663-L1670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1663-L1670) · [Before (L861-L862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L861-L862)

```diff
-     function Km(mm, Hm) {
-       return "string" === typeof mm ? mm : Nm(mm) ? "string" === typeof mm.translationKey ? Hm.translate(mm.translationKey, mm.params).map((mm => "string" === typeof mm ? mm : mm.icon)).join("") : "string" === typeof mm.entityName ? Hm.shownPlayerName(mm.entityName) : "" : void 0 … [truncated]
+     function Rx(mm, xm, Qm) {
+       const am = (1 - Math.abs(2 * Qm - 1)) * xm,
+         Xm = am * (1 - Math.abs(mm / 60 % 2 - 1)),
+         Om = Qm - am / 2;
+       let nm;
+       return nm = mm < 60 ? [am, Xm, 0] : mm < 120 ? [Xm, am, 0] : mm < 180 ? [0, am, Xm] : mm < 240 ? [0, Xm, am] : mm < 300 ? [Xm, 0, am] : [am, 0, Xm], "#" + nm.map((mm => function(mm) {
+         return Math.round(255 * mm).toString(16).padStart(2, "0")
+       }(mm + Om))).join("")
```

#### 64. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L865-L925` → after: `L1676-L1692`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1676-L1692)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1676-L1692) · [Before (L865-L925)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L865-L925)

```diff
-     function Qm(mm, Hm, Um, dm) {
-       if (!Array.isArray(mm)) return [];
-       const xm = [];
-       for (const Fm of mm) {
-         var Am, Dm, Bm, Pm, Lm;
-         if (Nm(Fm) && "chatTag" in Fm) {
-           xm.push({
-             kind: "rank",
-             rank: Fm
-           });
-           continue
-         }
-         if (Nm(Fm) && "icon" in Fm && !("mainRGB" in Fm)) {
-           const mm = pm(Fm.style);
-           xm.push({
-             kind: "icon",
- ... (45 more removed lines; see GitHub link above)
+     function QQ() {
+       (0, Om.useEffect)((() => function(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           Qm = null,
+           am = -1 / 0,
+           Xm = null;
+         const Om = () => {
+           Xm = null;
+           const Om = (0, mQ.h)((0, xQ.c)());
+           Om !== Qm && (Qm = Om, am = xm(), mm(Om))
+         };
+         Om();
+         const nm = (0, xQ.h)((() => {
+           null === Xm && (Xm = setTimeout(Om, Math.max(0, am + 500 - xm())))
+         }));
+         return () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L927-L933` → after: `L1694-L1697`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1694) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1694-L1697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1694-L1697) · [Before (L927-L933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L927-L933)

```diff
-         xm.push({
-           kind: "text",
-           text: Km(mm, Um),
-           size: km,
-           colour: lm,
-           face: Im,
-           opacity: Mm
+       }((mm => {
+         bm.gameBridge.send("setServerCookie", {
+           key: Hx.d,
+           value: mm
```

#### 66. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L935-L940` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1699) · [Before (L935-L940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L935-L940)

```diff
-       }
-       return xm
-     }
- 
-     function qm(mm) {
-       return void 0 !== mm && "rank" !== mm.kind
+       }))), [])
```

#### 67. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L944-L946` → after: `L1717-L1719`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1717) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1717-L1719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1717-L1719) · [Before (L944-L946)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L944-L946)

```diff
-       const Um = qm(mm),
-         dm = qm(Hm);
-       return void 0 === mm && !dm || !Um && void 0 === Hm ? 0 : Um !== dm ? .5 * Rm.HORIZONTAL_PADDING : 0
+       for (let Qm = 0; Qm < mm.length; Qm++)
+         if (mm[Qm].identifier === xm) return mm[Qm];
+       return null
```

#### 68. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L949-L950` → after: `L1722-L1723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1722-L1723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1722-L1723) · [Before (L949-L950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L949-L950)

```diff
-     function Xm(mm) {
-       return "bar" === mm.kind ? mm.height : "rank" === mm.kind ? Rm.DEFAULT_FONT_SIZE : mm.size
+     function uQ(mm, xm) {
+       return null !== DQ(mm, xm)
```

#### 69. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L952-L972` → after: `L1725-L1759`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1725-L1759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1725-L1759) · [Before (L952-L972)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L952-L972)

```diff
- 
-     function tm(mm, Hm, Um) {
-       return "icon" === mm.kind ? mm.size : "bar" === mm.kind ? mm.width : "rank" === mm.kind ? mm.rank.icon === Fm.o ? am.e + Rm.HORIZONTAL_PADDING : function(mm, Hm) {
-         const Um = Hm.rankIcon(mm.rank.icon);
-         return Um ? lm * (Um.width / Um.height) : lm
-       }(mm, Um) + Rm.HORIZONTAL_PADDING : (Um.glyphsShown(mm.text), Hm.font = Im(mm), Hm.measureText(mm.text).width)
-     }
- 
-     function jm(mm, Hm, Um) {
-       if (0 === mm.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let dm = 0;
-       for (const Dm of mm) dm = Math.max(dm, Xm(Dm));
- ... (5 more removed lines; see GitHub link above)
+     var PQ = Qm(7577),
+       tQ = Qm(1546);
+     const JQ = ["touchstart", "touchend", "touchcancel"];
+     const AQ = new class {
+       constructor() {
+         this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = mm => {
+           this.touchesDown = mm.touches.length, this.due && 0 === this.touchesDown && this.putBack()
+         }
+       }
+       keyboardUp() {
+         if (!this.saved) {
+           this.saved = {
+             x: window.scrollX,
+             y: window.scrollY,
+             viewportTop: window.visualViewport.offsetTop,
+             viewportLeft: window.visualViewport.offsetLeft
+ ... (19 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L974-L975` → after: `L1761-L1770`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1761-L1770)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1761-L1770) · [Before (L974-L975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L974-L975)

```diff
-           width: Am - dm
-         })
+           y: xm,
+           viewportTop: Qm,
+           viewportLeft: am
+         } = this.saved, Xm = window.visualViewport;
+         if (window.scrollX === mm && window.scrollY === xm && Xm.offsetTop === Qm && Xm.offsetLeft === am || window.scrollTo(mm, xm), this.settled) {
+           this.saved = null, this.settled = !1;
+           for (const mm of JQ) window.removeEventListener(mm, this.countTouches, {
+             capture: !0
+           })
+         }
```

#### 71. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L977-L980` → after: `L1772-L1927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1772) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1772-L1927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1772-L1927) · [Before (L977-L980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L977-L980)

```diff
-       return {
-         width: Am,
-         height: dm + Rm.VERTICAL_PADDING,
-         sizes: xm
+     };
+     PQ.d.onRelease((() => {
+       AQ.keyboardSettled()
+     }));
+     var ZQ = Qm(13565),
+       kQ = Qm(13558),
+       oQ = Qm(1136);
+ 
+     function SQ() {
+       const {
+         t: mm
+       } = (0, Zm.A)(), [xm, Qm] = (0, Om.useState)(!1), [am, Xm] = (0, Om.useState)(0), [nm, Ym] = (0, Om.useState)(null), cm = (0, Om.useRef)(null), Km = (0, Om.useRef)(null), em = (0, ZQ.p)(), Fm = (0, ZQ.l)();
+       (0, Om.useEffect)((() => {
+         if (!xm) return;
+         const mm = mm => {
+           var xm;
+ ... (140 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L984-L989` → after: `L1934-L1941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1934) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1934-L1941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1934-L1941) · [Before (L984-L989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L984-L989)

```diff
-     function Zm(mm, Hm, Um, dm, xm, Am, Dm) {
-       Hm += cm(void 0, mm[0]);
-       for (let Bm = 0; Bm < mm.length; Bm++) {
-         const Pm = Cm(mm[Bm], Hm, Um, dm, xm, Am, Dm);
-         Hm += 0 === Pm ? 0 : Pm + cm(mm[Bm], mm[Bm + 1])
-       }
+     function IQ() {
+       var mm, xm;
+       (0, KQ.b)();
+       const Qm = null !== (mm = null === (xm = (0, qx.d)()) || void 0 === xm ? void 0 : xm.getBoundButton("keyboardChannel")) && void 0 !== mm ? mm : null;
+       return Qm ? (0, ym.jsx)(cQ.b, {
+         className: "ChatInputChannelGlyph",
+         glyph: Qm
+       }) : null
```

#### 73. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L992` → after: `L1944-L1958`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1944-L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1944-L1958) · [Before (L992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L992)

```diff
-     function Cm(mm, Hm, Um, dm, xm, Am, Dm, Bm) {
+     function EQ() {
+       const {
+         t: mm
+       } = (0, Zm.A)(), {
+         isTouchScreen: xm,
+         isChatFoldedByPostMatch: Qm,
+         isUiHiddenByPostMatch: am,
+         isUiHiddenByCamera: Xm
+       } = (0, tm.s)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), nm = (0, UQ.c)("experimentalNewHud"), Ym = nm && xm && !am && !Qm, em = (0, Gx.b)(), Fm = xm && em, Vm = (0, Cm.x)(), [um, Pm] = (0, Om.useState)(!1), Jm = (0, Om.use … [truncated]
+         Am.current = mm, Pm(mm)
+       }, om = (0, Om.useRef)(null), Sm = (0, GQ.e)(om), {
+         messages: Tm,
+         reportedPlayers: dm,
+         channel: sm
+       } = (0, eQ.i)(), Gm = (0, Om.useRef)(0), fm = (0, Om.useRef)(""), hm = (0, Om.useRef)(null);
```

#### 74. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L994-L1005` → after: `L1960-L1984`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1960-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1960-L1984) · [Before (L994-L1005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L994-L1005)

```diff
-       if ("icon" === mm.kind) {
-         var Lm;
-         const dm = Um + Rm.VERTICAL_PADDING / 2,
-           Bm = null !== (Lm = mm.opacity) && void 0 !== Lm ? Lm : 1,
-           Pm = (0, km.i)(mm.icon);
-         var hm;
-         if (Pm) return Jm(Pm, Hm, dm, mm.size, null !== (hm = mm.colour) && void 0 !== hm ? hm : "white", Bm, xm), mm.size;
-         if ((0, km.n)(mm.icon, Am.isItemName)) {
-           const Um = Am.rankIcon(mm.icon);
-           var Nm;
-           if (Um) Jm(Um, Hm, dm, mm.size, null !== (Nm = mm.colour) && void 0 !== Nm ? Nm : "white", Bm, xm);
-           return mm.size
+       Um = hm, (0, Om.useEffect)((() => {
+         if (!(0, nQ.isIOS)()) return;
+         const mm = Um.current;
+         let xm = null;
+         const Qm = Qm => {
+             const am = Qm.changedTouches[0];
+             xm = "none" === getComputedStyle(mm).pointerEvents ? {
+               id: am.identifier,
+               y: am.clientY
+             } : null
+           },
+           am = Qm => {
+             const am = xm,
+               Xm = am && DQ(Qm.changedTouches, am.id);
+             Xm && (Qm.preventDefault(), mm.scrollBy({
+               top: am.y - Xm.clientY,
+ ... (9 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1007-L1014` → after: `L1986-L1992`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1986-L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1986-L1992) · [Before (L1007-L1014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1007-L1014)

```diff
-         const Fm = Am.iconImage(mm.icon);
-         return Fm && Dm.push({
-           image: Fm,
-           x: Hm,
-           y: dm,
-           size: mm.size,
-           opacity: Bm
-         }), mm.size
+       }), [Um]);
+       const [wm, Im] = (0, Om.useState)(!1), [Em, Bm] = (0, Om.useState)(!1), pm = (0, Om.useRef)(wm), lm = (0, Om.useRef)(null), Mm = (0, Om.useRef)(!1), Wm = (0, Om.useRef)(null), jm = (0, Om.useRef)(null), qm = (0, Om.useRef)(null), zm = (0, Om.useRef)(null), Lm = (0, Om.useRe … [truncated]
+       Lm.current = Qx;
+       const Rm = (0, Dm.h)();
+ 
+       function Hm() {
+         km(!0), zm.current.style.display = "flex", (0, nQ.isIOS)() && qm.current.focus()
```

#### 76. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1016-L1039` → after: `L1994-L1996`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1994-L1996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1994-L1996) · [Before (L1016-L1039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1016-L1039)

```diff
-       if ("bar" === mm.kind) return (0, bm.n)(xm, mm.bar, {
-         x: Hm,
-         y: Um + (dm - mm.height) / 2,
-         width: mm.width,
-         height: mm.height
-       }), mm.width;
-       if ("rank" === mm.kind) {
-         const Dm = null !== Bm && void 0 !== Bm ? Bm : tm(mm, xm, Am);
-         return function(mm, Hm, Um, dm, xm, Am, Dm) {
-           var Bm, Pm;
-           const {
-             rank: Lm
-           } = mm;
-           if (Lm.icon === Fm.o) return void(0, am.i)(Am, Hm, Um, dm, xm, ((mm, Hm, Um, dm, xm, Dm) => {
-             um(Am, mm, Hm, Um, dm, xm, Dm)
-           }));
- ... (8 more removed lines; see GitHub link above)
+ 
+       function mx() {
+         Jm.current = !1, km(!1), qm.current.blur()
```

#### 77. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1041-L1045` → after: `L1998-L2020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R1998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L1998-L2020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L1998-L2020) · [Before (L1041-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1041-L1045)

```diff
-       if (0 === mm.text.length) return 0;
-       const sm = Im(mm);
-       xm.font = sm;
-       const pm = null !== Bm && void 0 !== Bm ? Bm : xm.measureText(mm.text).width;
-       return (0, bm.t)(xm, null !== (Pm = mm.opacity) && void 0 !== Pm ? Pm : 1, (() => {
+ 
+       function xx(mm) {
+         pm.current = mm, Im(mm)
+       }
+ 
+       function Qx() {
+         const mm = qm.current.value;
+         qm.current.value = "", ax(mm)
+       }
+ 
+       function ax(mm) {
+         (0, eQ.h)(mm), (0, TQ.g)(), Gm.current = 0, xx(!1)
+       }
+ 
+       function Xx(mm, xm) {
+         0 === Gm.current && (fm.current = qm.current.value);
+ ... (7 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1047-L1054` → after: `L2022-L2246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2022) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2022-L2246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2022-L2246) · [Before (L1047-L1054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1047-L1054)

```diff
-         ! function(mm, Hm, Um, dm, xm, Am) {
-           const Dm = Rm.TEXT_SHADOW_WIDTH;
-           Am.font = dm, Am.fillStyle = "black";
-           for (const Bm of [-1, 1])
-             for (const dm of [-1, 1]) Am.fillText(mm, Hm + Dm * Bm, Um + Dm * dm);
-           Am.fillStyle = xm, Am.fillText(mm, Hm, Um)
-         }(mm.text, Hm, nm(Um, dm), sm, null !== (Am = mm.colour) && void 0 !== Am ? Am : "white", xm)
-       })), pm
+         let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         null === (mm = Wm.current) || void 0 === mm || mm.scroll(xm)
+       }
+       return (0, OQ.e)(!0, um, "ChatComponent", !0), (0, sQ.b)("ChatOpen", um), (0, Om.useEffect)((() => ((0, TQ.p)(um), () => {
+           (0, TQ.p)(!1)
+         })), [um]), (0, rQ.r)(), (0, cm.d)("appManagerUpdated|menuStack", (() => {
+           (0, YQ.v)() && km(!1)
+         })), (0, Om.useEffect)((() => {
+           qm.current.addEventListener("blur", (mm => {
+             if (null === qm.current) return;
+             Array.from(document.querySelectorAll(":hover")).some((mm => mm.classList.contains("ChatInputChannel") || mm.classList.contains("ChatMsgSelectWrapper"))) || ((0, nQ.isMobile)() && Jm.current && "" !== qm.current.value && Lm.current(), km(!1))
+           }));
+           const mm = mm => {
+             om.current.contains(mm.target) || (0, vQ.j)(mm.target) || km(!1)
+           };
+           document.addEventListener("touchstart", mm, {
+ ... (209 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1057-L1058` → after: `L2256-L2269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2256) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2256-L2269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2256-L2269) · [Before (L1057-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1057-L1058)

```diff
-     function nm(mm, Hm) {
-       return mm + Hm - Rm.VERTICAL_PADDING + 5
+     function qQ(mm, xm, Qm, am) {
+       mm.style.display = "";
+       const Xm = mm.offsetWidth,
+         Om = mm.offsetHeight,
+         nm = Math.min(Math.max((xm.left + xm.right) / 2 - Xm / 2, 8), window.innerWidth - 8 - Xm);
+       let gm = xm.top - Qm - Om;
+       const Ym = [...am].sort(((mm, xm) => xm.top - mm.top));
+       for (const cm of Ym) nm < cm.right && nm + Xm > cm.left && gm < cm.bottom && gm + Om > cm.top && (gm = cm.top - 8 - Om);
+       return gm < 8 ? (mm.style.display = "none", null) : (mm.style.transform = `translate(${nm-xm.left}px, ${gm-xm.top}px)`, {
+         left: nm,
+         top: gm,
+         right: nm + Xm,
+         bottom: gm + Om
+       })
```

#### 80. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1061-L1064` → after: `L2272-L2277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2272-L2277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2272-L2277) · [Before (L1061-L1064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1061-L1064)

```diff
-     function om(mm, Hm, Um, dm) {
-       const xm = nm(Hm, Um);
-       let Am = Hm + Um;
-       for (const Dm of mm) "text" === Dm.kind && Dm.text.length > 0 && (dm.font = Im(Dm), Am = Math.max(Am, xm + Math.ceil(dm.measureText(Dm.text).actualBoundingBoxDescent) + Rm.TEXT_SHADOW_WIDTH + 1));
+     function zQ(mm) {
+       const xm = [];
+       for (const Qm of document.querySelectorAll(mm)) {
+         const mm = Qm.getBoundingClientRect();
+         mm.width > 0 && "visible" === getComputedStyle(Qm).visibility && xm.push(mm)
+       }
```

#### 81. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1069-L1078` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2282) · [Before (L1069-L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1069-L1078)

```diff
-       for (const {
-           image: Um,
-           x: dm,
-           y: xm,
-           size: Am,
-           opacity: Dm
-         }
-         of mm) Hm.imageSmoothingEnabled = !1, (0, bm.t)(Hm, Dm, (() => {
-         Hm.drawImage(Um, dm, xm, Am, Am)
-       }))
+       return mm.clientX >= xm.left - 8 && mm.clientX <= xm.right + 8 && mm.clientY >= xm.top - 8 && mm.clientY <= xm.bottom + 8
```

#### 82. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1080-L1085` → after: `L2284-L2324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2284) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2284-L2324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2284-L2324) · [Before (L1080-L1085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1080-L1085)

```diff
- 
-     function Jm(mm, Hm, Um, dm, xm, Am, Dm) {
-       const Bm = dm / Math.max(mm.width, mm.height);
-       (0, bm.t)(Dm, Am, (() => {
-         um(Dm, new Path2D(mm.path), Hm + (dm - mm.width * Bm) / 2, Um + (dm - mm.height * Bm) / 2, Bm, xm, "black")
-       }))
+     var CQ = Qm(13700);
+     const RQ = 1e3;
+     class HQ {
+       constructor(mm) {
+         this.deps = mm, this.phase = "idle", this.armTimer = null, this.suspended = !1
+       }
+       get locked() {
+         return "locked" === this.phase
+       }
+       get offered() {
+         return "armed" === this.phase || "ready" === this.phase
+       }
+       target(mm) {
+         mm && "armed" === this.phase ? this.setPhase("ready") : mm || "ready" !== this.phase || this.setPhase("armed")
+       }
+       lift() {
+ ... (25 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1088-L1092` → after: `L2347-L2356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2347) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2347-L2356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2347-L2356) · [Before (L1088-L1092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1088-L1092)

```diff
-     function um(mm, Hm, Um, dm, xm, Am, Dm) {
-       const Bm = Rm.TEXT_SHADOW_WIDTH;
-       for (const Pm of [-1, 1])
-         for (const Am of [-1, 1]) Tm(mm, Hm, Um + Bm * Pm, dm + Bm * Am, xm, Dm);
-       Tm(mm, Hm, Um, dm, xm, Am)
+     function Xa(mm) {
+       return mm.animate([{
+         strokeDashoffset: 1
+       }, {
+         strokeDashoffset: 0
+       }], {
+         delay: 400,
+         duration: 600,
+         fill: "forwards"
+       })
```

#### 84. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1095-L1096` → after: `L2380-L2423`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2380-L2423)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2380-L2423) · [Before (L1095-L1096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1095-L1096)

```diff
-     function Tm(mm, Hm, Um, dm, xm, Am) {
-       mm.save(), mm.translate(Um, dm), mm.scale(xm, xm), mm.fillStyle = Am, mm.fill(Hm), mm.restore()
+     function ga(mm, xm) {
+       const Qm = (0, Om.useRef)(xm);
+       Qm.current = xm;
+       const am = (0, Om.useRef)(mm);
+       am.current = mm, (0, Om.useEffect)((() => {
+         if (!mm) return;
+         const xm = mm => {
+             Qm.current(mm)
+           },
+           am = () => {
+             "hidden" === document.visibilityState && xm({
+               cause: "hidden"
+             })
+           },
+           Xm = () => {
+             xm({
+ ... (28 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1099-L1180` → after: `L2426-L2451`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2426) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2426-L2451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2426-L2451) · [Before (L1099-L1180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1099-L1180)

```diff
-     function em(mm, Hm, Um) {
-       const dm = "object" === typeof mm && null !== mm ? mm : {},
-         xm = function(mm, Hm, Um) {
-           if (!Array.isArray(mm) || 0 === mm.length) return [];
-           const dm = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const Am of Qm(mm, Rm.DEFAULT_FONT_SIZE, Um)) {
-             if ("text" !== Am.kind) {
-               dm[dm.length - 1].items.push({
-                 content: Am,
-                 chars: 1,
-                 size: {
- ... (66 more removed lines; see GitHub link above)
+     function Ya(mm, xm) {
+       const Qm = (0, Om.useRef)(null),
+         am = (0, Om.useRef)(xm);
+       return am.current = xm, (0, Om.useEffect)((() => {
+         if (!mm) return;
+         const {
+           create: xm,
+           elementRef: Xm,
+           ringRef: Om,
+           classPrefix: nm
+         } = am.current, gm = {
+           charging: `${nm}Charging`,
+           armed: `${nm}Armed`,
+           ready: `${nm}Ready`,
+           locked: `${nm}Locked`
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 86. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1183` → after: `L2458-L2460`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2458-L2460)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2458-L2460) · [Before (L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1183)

```diff
-           zm(dm, mm)
+         });
+         return Qm.current = cm, () => {
+           cm.cancel(), Qm.current = null
```

#### 87. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1185` → after: `L2462-L2470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2462) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2462-L2470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2462-L2470) · [Before (L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1185)

```diff
-       }
+       }), [mm]), ga(mm, (mm => {
+         const xm = Qm.current;
+         if (null === xm) return;
+         const {
+           keptBehindMovementPanels: Xm,
+           resizeEnds: Om
+         } = am.current;
+         "unlock" === mm.cause && mm.keepsMovement && Xm || "resize" === mm.cause && !(Om && mm.widthChanged) ? xm.suspendArming() : xm.suspend()
+       })), Qm
```

#### 88. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1187-L1196` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2472) · [Before (L1187-L1196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1187-L1196)

```diff
-     const Sm = [{
-       healthFraction: .25,
-       colour: "#ff0000"
-     }, {
-       healthFraction: .5,
-       colour: "#ffaa00"
-     }, {
-       healthFraction: 1,
-       colour: "#00ff00"
-     }];
+     const va = "data-joystick-tap";
```

#### 89. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1198-L1203` → after: `L2474-L2477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2474-L2477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2474-L2477) · [Before (L1198-L1203)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1198-L1203)

```diff
-     function rm(mm, Hm) {
-       const Um = null === mm || void 0 === mm ? void 0 : mm.foregroundColour;
-       if ("string" === typeof Um) return Um;
-       const dm = [...Array.isArray(Um) && Um.length > 0 ? Um : Sm].sort(((mm, Hm) => mm.healthFraction - Hm.healthFraction)),
-         xm = dm.find((mm => Hm <= mm.healthFraction));
-       return (null !== xm && void 0 !== xm ? xm : dm[dm.length - 1]).colour
+     function ca(mm) {
+       var xm, Qm;
+       const am = null === (xm = (Qm = mm).closest) || void 0 === xm ? void 0 : xm.call(Qm, `[${va}]`);
+       return am instanceof HTMLElement ? am : null
```

#### 90. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1205-L1208` → after: `L2479-L2509`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2479) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2479-L2509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2479-L2509) · [Before (L1205-L1208)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1205-L1208)

```diff
- 
-     function gm(mm, Hm) {
-       const Um = ["#000000", "#ffffff"].map((Um => (Hm.fillStyle = Um, Hm.fillStyle = mm, Hm.fillStyle)));
-       return Um[0] === Um[1] && /^#[0-9a-f]{6}$/.test(Um[0]) ? parseInt(`${Um[0].slice(1)}ff`, 16) : null
+     class Ka {
+       constructor() {
+         this.tap = null
+       }
+       get landed() {
+         const mm = this.tap;
+         return mm && {
+           identifier: mm.id,
+           clientX: mm.x,
+           clientY: mm.y
+         }
+       }
+       land(mm, xm) {
+         null === this.tap && (this.tap = {
+           key: mm,
+           id: xm.identifier,
+ ... (15 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1211-L1212` → after: `L2513-L2546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2513-L2546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2513-L2546) · [Before (L1211-L1212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1211-L1212)

```diff
-     function ym(mm) {
-       return "number" === typeof mm ? Math.max(0, Math.min(1, mm)) : null
+     function ea(mm, xm, Qm) {
+       const am = function(mm, xm, Qm) {
+         const am = Qm.map((Qm => ({
+             left: Math.max(0, Qm.left),
+             top: Math.max(0, Qm.top),
+             right: Math.min(mm, Qm.right),
+             bottom: Math.min(xm, Qm.bottom)
+           }))).filter((mm => mm.right > mm.left && mm.bottom > mm.top)),
+           Xm = [...new Set([0, xm, ...am.flatMap((mm => [mm.top, mm.bottom]))])].sort(((mm, xm) => mm - xm)),
+           Om = [];
+         for (let nm = 0; nm < Xm.length - 1; nm++) {
+           const xm = Xm[nm],
+             Qm = Xm[nm + 1],
+             gm = am.filter((mm => mm.top <= xm && mm.bottom >= Qm)).map((mm => [mm.left, mm.right])).sort(((mm, xm) => mm[0] - xm[0]));
+           let Ym = 0;
+           for (const [mm, am] of gm) mm > Ym && Om.push({
+ ... (18 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1228-L1229` → after: `L2549-L2565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2549) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2549-L2565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2549-L2565) · [Before (L1228-L1229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1228-L1229)

```diff
-     function xH(mm) {
-       return "object" !== typeof mm || null === mm || Array.isArray(mm) ? void 0 : mm
+     function Fa(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
+       const Xm = [],
+         Om = 2 * Qm / am;
+       for (let nm = 0; nm < am; nm++) {
+         const am = xm - Qm + nm * Om,
+           gm = am + Om,
+           Ym = Math.min(Math.max(xm, am), gm) - xm,
+           cm = Math.sqrt(Math.max(0, Qm * Qm - Ym * Ym));
+         Xm.push({
+           left: mm - cm,
+           top: am,
+           right: mm + cm,
+           bottom: gm
+         })
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1231` → after: `L2567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2567) · [Before (L1231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1231)

```diff
-     const AH = new Set(Vm.b);
+     var ba = Qm(8356);
```

#### 94. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1233-L1234` → after: `L2569-L2608`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2569) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2569-L2608)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2569-L2608) · [Before (L1233-L1234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1233-L1234)

```diff
-     function DH(mm, Hm) {
-       return "string" === typeof mm ? sm(mm, Hm) : Hm
+     function Va(mm) {
+       const xm = mm.getBoundingClientRect(),
+         Qm = {
+           left: xm.left,
+           top: xm.top,
+           right: xm.right,
+           bottom: xm.bottom
+         },
+         am = (0, MQ.h)(mm);
+       if (am.whole) return [Qm];
+       const Xm = function(mm) {
+           const xm = mm.right - mm.left,
+             Qm = mm.bottom - mm.top,
+             am = Math.min(xm, Qm) / 2,
+             Xm = (mm.left + mm.right) / 2,
+             Om = (mm.top + mm.bottom) / 2;
+ ... (24 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1238` → after: `L2612-L2613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2612) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2612-L2613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2612-L2613) · [Before (L1238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1238)

```diff
-       return DH(mm.width, Ym)
+       const xm = mm.getBoundingClientRect();
+       return 0 === xm.width && 0 === xm.height || "visible" !== getComputedStyle(mm).visibility ? [] : [(0, ba.p)(xm, 44)]
```

#### 96. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1242-L1244` → after: `L2617-L2654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2617-L2654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2617-L2654) · [Before (L1242-L1244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1242-L1244)

```diff
-       var Um;
-       const dm = null !== (Um = mm.applyTo) && void 0 !== Um ? Um : "both";
-       return "both" === dm || dm === Hm
+       (0, Om.useEffect)((() => {
+         const Qm = mm.current;
+         if (!xm || !Qm) return;
+         const am = () => {
+           const mm = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
+             xm = mm.find((mm => mm.classList.contains("TouchInteractHit")));
+           xm !== Xm && (Xm && Om.unobserve(Xm), Xm = xm, xm && Om.observe(xm));
+           const am = Array.from(document.querySelectorAll(bx.c)),
+             nm = [...mm.flatMap((mm => Va(mm))), ...am.flatMap(Da)],
+             gm = function(mm, xm) {
+               const Qm = xm.map((xm => ({
+                 left: xm.left - mm.left,
+                 top: xm.top - mm.top,
+                 right: xm.right - mm.left,
+                 bottom: xm.bottom - mm.top
+               })));
+ ... (22 more added lines; see GitHub link above)
```

#### 97. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1248-L1250` → after: `L2659-L2721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2659) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2659-L2721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2659-L2721) · [Before (L1248-L1250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1248-L1250)

```diff
-       const Hm = BH(mm);
-       return "glow" === mm.style ? Hm * im : Math.ceil(Hm / 2) + 1
-     }
+       let {
+         onMove: xm,
+         mode: Qm,
+         speedCurve: am,
+         autorun: Xm = !1,
+         keys: nm
+       } = mm;
+       const gm = (0, Om.useRef)(null),
+         Ym = (0, Om.useRef)(null),
+         cm = (0, Om.useRef)(null),
+         Km = (0, Om.useRef)(null),
+         em = (0, Om.useRef)(null),
+         Vm = (0, Om.useRef)(null),
+         Dm = (0, Om.useRef)(null),
+         um = (0, Om.useRef)(new Ka).current,
+         Pm = (0, Om.useRef)(null),
+ ... (47 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1252-L1281` → after: `L2723-L2725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2723-L2725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2723-L2725) · [Before (L1252-L1281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1252-L1281)

```diff
-     function FH(mm, Hm, Um) {
-       var dm, xm;
-       const Am = null !== (dm = xH(mm.info)) && void 0 !== dm ? dm : {},
-         Dm = "string" === typeof mm.name ? mm.name : "",
-         Bm = Am.subtitle;
-       if (Array.isArray(Am.content) && 0 === Am.content.length && !(Array.isArray(Bm) && Bm.length > 0)) return null;
-       const Pm = "number" === typeof mm.hideNameSeed ? mm.hideNameSeed : null,
-         Lm = "" === Dm || !0 === mm.mesh ? Dm : (0, Wm.c)(Dm, !Um.canSeeRealPlayerNames, Pm);
-       if (!Lm && !Am.content) return null;
-       const hm = "string" === typeof mm.colour ? mm.colour : "default",
-         am = Object.hasOwn(Fm.w, hm) ? Fm.w[hm] : void 0,
-         km = Am.content ? Qm(Am.content, Rm.DEFAULT_FONT_SIZE, Um, am) : [{
-           kind: "text",
-           text: Lm,
-           size: Rm.DEFAULT_FONT_SIZE,
-           colour: am
- ... (14 more removed lines; see GitHub link above)
+       function Bm() {
+         const mm = cm.current.getBoundingClientRect();
+         Am.current = qQ(Jm.current, mm, 80, zQ(`.TouchInventoryKey, .TouchSprintKey, ${bx.c}`)), km.current = null !== Am.current && LQ(om.current, Am.current)
```

#### 99. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1283-L1419` → after: `L2727-L2801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2727-L2801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2727-L2801) · [Before (L1283-L1419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1283-L1419)

```diff
-       lm.push(...km);
-       const sm = Im && "" !== Dm ? Um.socialBadge(Dm) : null;
-       null !== sm && lm.push({
-         kind: "rank",
-         rank: mH.g[sm]
-       }), "number" === typeof mm.EB && lm.push({
-         kind: "text",
-         text: ` ${mm.EB}m`,
-         size: Rm.DEFAULT_FONT_SIZE,
-         colour: "#cef3ff"
-       });
-       const pm = Bm ? Qm(Bm, Rm.DEFAULT_SUBTITLE_FONT_SIZE, Um) : null,
-         Km = xH(Am.healthbar),
-         qm = xH(Am.border),
-         cm = Array.isArray(mm.effects) ? mm.effects.filter((mm => "string" === typeof mm && AH.has(mm))) : [],
-         Xm = jm(lm, Hm, Um),
- ... (121 more removed lines; see GitHub link above)
+ 
+       function pm() {
+         const {
+           innerWidth: mm,
+           innerHeight: xm
+         } = window, Qm = (0, bx.Q)(wm, mm, xm, (0, bx.X)(rm, mm, xm), sm.current);
+         return {
+           left: Qm[3],
+           bottom: Qm[2]
+         }
+       }
+ 
+       function lm() {
+         const {
+           innerWidth: mm,
+           innerHeight: xm
+ ... (59 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1421-L1437` → after: `L2803-L2842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2803-L2842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2803-L2842) · [Before (L1421-L1437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1421-L1437)

```diff
-         },
-         bar: (mm, Hm) => {
-           const {
-             y: Um
-           } = aH, dm = Math.round(hH);
-           if (!RH || qm || "never" === (null === Km || void 0 === Km ? void 0 : Km.display) || Math.abs(dm - hH) > 1e-6 || !Number.isInteger(Um) || !Number.isInteger(Em)) return null;
-           if (Jm <= 0 || dm > 0 || dm + FH < Math.ceil(ym)) return null;
-           if (NH ??= Math.max(om(lm, bH, Xm.height, Hm), om(null !== pm && void 0 !== pm ? pm : [], bH + Xm.height, tm.height, Hm)), !(NH <= Um)) return null;
-           const xm = {
-             top: Um,
-             rows: Jm
-           };
-           if (null === mm) return {
-             ...xm,
-             split: 0,
-             fill: 0,
- ... (1 more removed lines; see GitHub link above)
+         } else {
+           em.current = {
+             x: mm.clientX,
+             y: mm.clientY
+           }, cm.current.classList.remove("Resting", "Returning", "AutorunHome"), cm.current.style.display = "block";
+           const xm = gm.current.getBoundingClientRect();
+           Mm({
+             x: mm.clientX - xm.left,
+             y: mm.clientY - xm.top
+           }), Xm && (om.current = {
+             clientX: mm.clientX,
+             clientY: mm.clientY
+           }, Bm())
+         }
+       }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1439-L1447` → after: `L2844-L2845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R2844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L2844-L2845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L2844-L2845) · [Before (L1439-L1447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1439-L1447)

```diff
-           const Am = kH(mm),
-             Dm = gm(Am.fill, Hm),
-             Bm = Am.back ? gm(Am.back, Hm) : 0;
-           return null === Dm || null === Bm ? null : {
-             ...xm,
-             split: Math.max(0, dm + Am.filled),
-             fill: Dm,
-             back: Bm
-           }
+           const mm = km.current;
+           km.current = LQ(Xm, Am.current), km.current !== mm && Om.target(km.current)
```

#### 102. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1451` → after: `L3003-L3004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3003-L3004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3003-L3004) · [Before (L1451)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1451)

```diff
-     var hH = Um(780);
+     const Ja = .35,
+       Aa = .22;
```

#### 103. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1454-L1455` → after: `L3007-L3036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3007-L3036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3007-L3036) · [Before (L1454-L1455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1454-L1455)

```diff
-       const Hm = /(\d*\.?\d+)px/.exec(mm);
-       return Hm ? Number(Hm[1]) : null
+       if (mm < .1) return 0;
+       if (mm < Ja) {
+         const xm = (mm - .1) / (Ja - .1);
+         return .06 + .16 * xm * xm
+       }
+       return mm < .85 ? Aa + .78 * (mm - Ja) / .5 : 1
+     }
+     var ka = Qm(42751);
+     class oa extends HQ {
+       constructor() {
+         super(...arguments), this.start = {
+           x: 0,
+           y: 0
+         }, this.moved = !1
+       }
+       press(mm, xm) {
+ ... (14 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1458-L1459` → after: `L3040-L3041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3040-L3041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3040-L3041) · [Before (L1458-L1459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1458-L1459)

```diff
-     function aH(mm) {
-       return mm.split(/[\s,]+/).pop()
+     function Ta(mm, xm) {
+       return null === xm ? null : DQ(mm.nativeEvent.changedTouches, xm.id)
```

#### 105. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1461-L1475` → after: `L3043-L3065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3043-L3065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3043-L3065) · [Before (L1461-L1475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1461-L1475)

```diff
-     let kH = !1;
-     const RH = {
-         debug: !1,
-         align: "center",
-         vAlign: "middle",
-         fontSize: 14,
-         fontWeight: "",
-         fontStyle: "",
-         fontVariant: "",
-         font: "Arial",
-         lineHeight: null,
-         justify: !1,
-         drawText: function(mm, Hm, Um, dm, xm, Am) {
-           if (xm <= 0 || Am <= 0 || this.fontSize <= 0) return {
-             height: 0
+ 
+     function ra(mm) {
+       let {
+         lockable: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Zm.A)(), am = (0, Om.useRef)(!1);
+       (0, ka.t)(pQ.q.Jump, am);
+       const Xm = (0, Om.useRef)(null),
+         nm = (0, Om.useRef)(null),
+         gm = (0, Om.useRef)(null),
+         Ym = (0, Om.useRef)(null),
+         cm = (0, Om.useRef)(null),
+         Km = (0, Om.useRef)(null),
+         em = (0, Om.useRef)(!1),
+ ... (7 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1477-L1489` → after: `L3067-L3099`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3067-L3099)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3067-L3099) · [Before (L1477-L1489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1477-L1489)

```diff
-           const {
-             contextPx: Dm,
-             scale: Bm
-           } = this.setFont(mm);
-           if (1 !== Bm) {
-             mm.save();
-             try {
-               return mm.scale(Bm, Bm), {
-                 height: this.drawLines(mm, Hm, Um / Bm, dm / Bm, xm / Bm, Am / Bm, Dm).height * Bm
-               }
-             } finally {
-               mm.restore()
-             }
+           am.current && (Xm.current && (0, kx.j)(Xm.current, !1), Fm(!1, mm))
+         },
+         Vm = Ya(xm, {
+           create: mm => new oa(mm),
+           elementRef: Xm,
+           ringRef: nm,
+           classPrefix: "JumpLock",
+           keptBehindMovementPanels: !1,
+           resizeEnds: !1,
+           onArmed: () => {
+             const mm = Xm.current.getBoundingClientRect(),
+               xm = gm.current.parentElement,
+               Qm = xm.getBoundingClientRect(),
+               am = {
+                 left: Qm.left + xm.clientLeft,
+                 top: Qm.top + xm.clientTop,
+ ... (17 more added lines; see GitHub link above)
```

#### 107. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1491` → after: `L3101-L3104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3101-L3104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3101-L3104) · [Before (L1491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1491)

```diff
-           return this.drawLines(mm, Hm, Um, dm, xm, Am, Dm)
+         }),
+         Dm = mm => {
+           var xm;
+           Ym.current = null, null === (xm = Vm.current) || void 0 === xm || xm.cancel(), bm(mm)
```

#### 108. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1493-L1529` → after: `L3106-L3136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3106-L3136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3106-L3136) · [Before (L1493-L1529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1493-L1529)

```diff
-         setFont: function(mm) {
-           const {
-             fontStyle: Hm,
-             fontVariant: dm,
-             fontWeight: xm,
-             fontSize: Am,
-             font: Dm
-           } = this, Bm = [Hm, dm, xm, `${Am}px`, Dm].filter(Boolean).join(" "), Pm = [
-             [xm, `${Am}px`, aH(Dm)].filter(Boolean).join(" "), `${Am}px sans-serif`
-           ], Lm = mm.font, Fm = function(mm, Hm, Um) {
-             for (const dm of Hm) {
-               mm.font = dm;
-               const Hm = bH(mm.font),
-                 xm = aH(dm);
-               if (null !== Hm && Math.abs(Hm - Um) <= .5 && mm.font.toLowerCase().includes(xm.toLowerCase())) return dm
-             }
- ... (21 more removed lines; see GitHub link above)
+         um = (0, Sa.e)((() => {
+           Dm()
+         })),
+         Pm = mm => {
+           const xm = Ym.current;
+           var Qm;
+           return null === xm ? null !== (Qm = Vm.current) && void 0 !== Qm && Qm.locked ? null : "lifted" : Ta(mm, xm) ? "lifted" : uQ(mm.nativeEvent.touches, xm.id) ? null : "dropped"
+         };
+       return (0, ym.jsxs)(ka.e, {
+         ref: Xm,
+         slot: ka.h.Jump,
+         className: "JumpKey",
+         onTouchStart: mm => {
+           um.onTouchStart(mm), (0, kx.j)(mm.currentTarget, !0), null === Ym.current || uQ(mm.nativeEvent.touches, Ym.current.id) || Dm();
+           const xm = mm.changedTouches[0];
+           var Qm;
+ ... (15 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1532-L1536` → after: `L3140-L3206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3140-L3206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3140-L3206) · [Before (L1532-L1536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1532-L1536)

```diff
-         shrinkToFit: function(mm, Hm, Um, dm) {
-           const {
-             scale: xm
-           } = this.setFont(mm), Am = Hm => Hm.split("\n").reduce(((Hm, Um) => Math.max(Hm, mm.measureText(Um).width * xm)), 0);
-           if (Am((0, hH.N)(Hm)) <= Um) return 1;
+         onTouchEnd: mm => {
+           var xm;
+           um.onTouchEnd(mm);
+           const Qm = Pm(mm);
+           null !== Qm && ("dropped" !== Qm ? (Ym.current = null, null !== (xm = Vm.current) && void 0 !== xm && xm.lift() ? (0, kx.j)(mm.currentTarget, !1) : bm(mm.nativeEvent)) : Dm(mm.nativeEvent))
+         },
+         onTouchCancel: mm => {
+           um.onTouchCancel(mm), null !== Pm(mm) && Dm(mm.nativeEvent)
+         },
+         children: [(0, ym.jsx)(Nm.d, {
+           name: "arrow-up-from-line"
+         }), xm && (0, ym.jsxs)(ym.Fragment, {
+           children: [(0, ym.jsx)("span", {
+             className: "JumpLockBadge",
+             children: (0, ym.jsx)(Nm.d, {
+               name: "lock"
+ ... (51 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1538-L1550` → after: `L3208-L3221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3208-L3221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3208-L3221) · [Before (L1538-L1550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1538-L1550)

```diff
-             text: Dm,
-             rows: Bm,
-             rowHeight: Pm
-           } = this.wrapLines(mm, Hm, Um / xm), Lm = Dm.split("\n"), Fm = mm => (mm + 1) * Pm * xm, hm = mm => "" !== mm.trim(), bm = Bm.findIndex(hm), am = [...Bm].reverse().findIndex(hm), km = Fm(Bm.length - 2 * bm) > dm + .8 * this.fontSize, Rm = Fm(Bm.length - 2 * am - 2) > dm … [truncated]
-           if (Bm.length === Lm.length || !km && !Rm) return 1;
-           const lm = Lm.map((mm => mm.trim()));
-           return 1 === new Set(lm.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * Um / Am(Dm), dm / Fm(Lm.length)))
-         },
-         drawLines: function(mm, Hm, Um, dm, xm, Am, Dm) {
-           const Bm = Um + xm,
-             Pm = dm + Am;
-           let Lm, Fm = dm + Am / 2 + Dm / 2;
-           "right" === this.align ? (Lm = Bm, mm.textAlign = "right") : "left" === this.align ? (Lm = Um, mm.textAlign = "left") : (Lm = Um + xm / 2, mm.textAlign = "center");
+             pointerId: Qm
+           } = xm, am = mm => {
+             mm.pointerId !== Qm && cm()
+           };
+           window.addEventListener("pointerdown", am, {
+             capture: !0
+           });
+           let Xm = () => {};
+           if (null === bm.gameBridge.untilState("hotbar")) {
+             const mm = bm.gameBridge.latest("hotbar").selectedSlot;
+             Xm = bm.gameBridge.subscribe("hotbar", (xm => {
+               xm.selectedSlot !== mm && cm()
+             }))
+           }
```

#### 111. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1552-L1560` → after: `L3223-L3238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3223-L3238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3223-L3238) · [Before (L1552-L1560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1552-L1560)

```diff
-             rows: hm,
-             rowHeight: bm
-           } = this.wrapLines(mm, Hm, xm), am = bm * (hm.length - 1), km = am / 2;
-           let Rm = dm;
-           "top" === this.vAlign ? Fm = dm + Dm : "bottom" === this.vAlign ? (Fm = Pm - am, Rm = Pm) : (Rm = dm + Am / 2, Fm -= km), hm.forEach((Hm => {
-             Hm = Hm.trim(), mm.fillText(Hm, Lm, Fm), Fm += bm
-           })), this.debug && (mm.lineWidth = 3, mm.strokeStyle = "#00909e", mm.strokeRect(Um, dm, xm, Am), mm.lineWidth = 2, mm.strokeStyle = "#f6d743", mm.beginPath(), mm.moveTo(Lm, dm), mm.lineTo(Lm, Pm), mm.stroke(), mm.strokeStyle = "#ff6363", mm.beginPath(), mm.moveTo(Um, Rm … [truncated]
-           return {
-             height: am + bm
+             isTrusted: Om
+           } = xm;
+           gm.current = {
+             pointerId: Qm,
+             ring: Xa(nm.current),
+             stopWatching: () => {
+               window.removeEventListener("pointerdown", am, {
+                 capture: !0
+               }), Xm()
+             },
+             timer: setTimeout((() => {
+               Ym(), (0, lQ.d)(pQ.q.DropStack, {
+                 isTrusted: Om,
+                 timeStamp: performance.now()
+               }) && CQ.f.play("lockLocked")
+             }), RQ)
```

#### 112. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1563-L1565` → after: `L3241-L3280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3241-L3280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3241-L3280) · [Before (L1563-L1565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1563-L1565)

```diff
-         wrapLines: function(mm, Hm, Um) {
-           for (const Dm of Hm) {
-             mm.measureText(Dm).width >= Um && (Hm = Hm.replace(Dm, ""))
+         onPointerUp: Km,
+         onPointerCancel: Km,
+         onPointerMove: mm => {
+           null !== gm.current && (gm.current.pointerId !== mm.pointerId || LQ(mm, mm.currentTarget.getBoundingClientRect()) || cm())
+         },
+         children: [(0, ym.jsx)(Nm.d, {
+           name: "hand-holding-box"
+         }), (0, ym.jsx)(Oa, {
+           ref: nm,
+           className: "DropKeyRing"
+         })]
+       }) : null
+     }
+     var Ga = Qm(13691);
+ 
+     function fa(mm) {
+ ... (24 more added lines; see GitHub link above)
```

#### 113. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1567-L1589` → after: `L3282-L3343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3282-L3343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3282-L3343) · [Before (L1567-L1589)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1567-L1589)

```diff
-           Hm = (0, hH.N)(Hm);
-           const dm = [],
-             xm = Hm.split("\n"),
-             Am = this.justify ? mm.measureText("\u200a").width : 0;
-           return xm.forEach((Hm => {
-             let xm = mm.measureText(Hm).width;
-             if (xm <= Um) dm.push(Hm);
-             else {
-               let Dm = Hm;
-               const Bm = Um;
-               let Pm, Lm, Fm;
-               for (xm = mm.measureText(Dm).width; xm > Bm;) {
-                 for (Pm = 0, Lm = 0, Fm = ""; Lm < Bm;) Pm++, Fm = Dm.substr(0, Pm), Lm = mm.measureText(Fm).width;
-                 Pm--, Fm = Fm.substr(0, Pm);
-                 const Hm = Pm;
-                 if (" " !== Dm.substr(Pm, 1)) {
- ... (7 more removed lines; see GitHub link above)
+         }), [xm, mm]), [xm, () => {
+           Qm(!0)
+         }]
+       }(em);
+       return (0, Om.useEffect)((() => {
+         am && !Xm || (0, Ga.i)(!0)
+       }), [am, Xm]), (0, Om.useEffect)((() => () => {
+         (0, Ga.i)(!0)
+       }), []), Km || Fm ? (0, ym.jsx)("div", {
+         ref: em,
+         className: Km ? gm()("TouchSprintHit", {
+           AtHome: xm
+         }) : void 0,
+         role: "switch",
+         "data-click-sound": "off",
+         "aria-checked": nm,
+ ... (46 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1591-L1594` → after: `L3345-L3353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3345) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3345-L3353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3345-L3353) · [Before (L1591-L1594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1591-L1594)

```diff
-           })), {
-             text: Hm,
-             rows: dm,
-             rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(mm, Hm)
+         }, this.onMove = mm => {
+           this.releaseMissing(mm.touches);
+           for (let xm = 0; xm < mm.changedTouches.length; xm++) {
+             const {
+               identifier: Qm,
+               clientX: am,
+               clientY: Xm
+             } = mm.changedTouches[xm], Om = this.followed.get(Qm);
+             Om && Na(Om, am, Xm)
```

#### 115. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1596-L1619` → after: `L3355-L3358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3355-L3358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3355-L3358) · [Before (L1596-L1619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1596-L1619)

```diff
-         },
-         getTextHeight: function(mm, Hm) {
-           const Um = mm.textBaseline;
-           mm.textBaseline = "bottom";
-           const {
-             actualBoundingBoxAscent: dm
-           } = mm.measureText(Hm);
-           return mm.textBaseline = Um, dm
-         },
-         justifyLine: function(mm, Hm, Um, dm, xm) {
-           const Am = Hm.trim(),
-             Dm = mm.measureText(Am).width,
-             Bm = Am.split(/\s+/).length - 1,
-             Pm = Math.floor((xm - Dm) / Um);
-           if (Bm <= 0 || Pm <= 0) return Am;
-           const Lm = Math.floor(Pm / Bm);
- ... (8 more removed lines; see GitHub link above)
+         }, this.onEnd = mm => {
+           for (let xm = 0; xm < mm.changedTouches.length; xm++) this.release(mm.changedTouches[xm].identifier)
+         }, this.onVisibilityChange = () => {
+           document.hidden && this.releaseAll()
```

#### 116. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1621-L1623` → after: `L3360-L3407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3360-L3407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3360-L3407) · [Before (L1621-L1623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1621-L1623)

```diff
-       },
-       lH = 256,
-       IH = 1024,
+       }
+       start() {
+         const mm = {
+           passive: !0
+         };
+         return document.addEventListener("touchstart", this.onStart, mm), document.addEventListener("touchmove", this.onMove, mm), document.addEventListener("touchend", this.onEnd, mm), document.addEventListener("touchcancel", this.onEnd, mm), document.addEventListener("visibilit … [truncated]
+           document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychang … [truncated]
+         }
+       }
+       releaseMissing(mm) {
+         for (const xm of [...this.followed.keys()]) uQ(mm, xm) || this.release(xm)
+       }
+       releaseAll() {
+         for (const mm of [...this.followed.keys()]) this.release(mm)
+       }
+       release(mm) {
+ ... (32 more added lines; see GitHub link above)
```

#### 117. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1625-L1626` → after: `L3409-L3410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3409-L3410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3409-L3410) · [Before (L1625-L1626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1625-L1626)

```diff
-         width: 1,
-         height: 7 / 8
+         android: "touchHint:threeFingerAndroid",
+         ios: "touchHint:threeFingerIos"
```

#### 118. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1628-L1630` → after: `L3412-L3470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3412-L3470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3412-L3470) · [Before (L1628-L1630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1628-L1630)

```diff
-     var sH = Um(8435);
-     const pH = {
-       leaderboard: ""
+     let Ba = 0,
+       pa = !1;
+ 
+     function la() {
+       const mm = new Set;
+       let xm = -1 / 0,
+         Qm = -1 / 0,
+         am = null,
+         Om = 0;
+       const nm = () => {
+           mm.clear()
+         },
+         gm = nm => {
+           if (nm.touches.length > 0) return;
+           for (let xm = 0; xm < nm.changedTouches.length; xm++) mm.add(nm.changedTouches[xm].identifier);
+           const gm = mm.size;
+ ... (43 more added lines; see GitHub link above)
```

#### 119. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1632-L1645` → after: `L3472-L3605`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3472) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3472-L3605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3472-L3605) · [Before (L1632-L1645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1632-L1645)

```diff
-     var MH = Um(42476),
-       KH = Um(42386);
-     const QH = 2048,
-       qH = 256,
-       cH = 10,
-       vH = 4,
-       XH = 65536,
-       tH = new TextDecoder;
-     let jH = MH.x,
-       ZH = -1;
-     const CH = new Map,
-       nH = new Map;
-     let oH = 0;
-     const zH = new TextEncoder;
+ 
+     function Wa(mm) {
+       (0, MQ.n)(mm.x, mm.y), 0 === mm.x && 0 === mm.y || Fm.k.LK("stickMoved")
+     }
+     const ja = (0, Om.memo)((function() {
+         const mm = ia(),
+           xm = (0, Gx.b)(),
+           {
+             joystickMode: Qm,
+             touchSpeedCurve: am,
+             autorun: Xm
+           } = (0, tm.s)(["clientEscMenuOptions"]).clientEscMenuOptions;
+         return (0, Om.useEffect)((() => ((0, iQ.e)(pQ.t.TouchControls, pQ.t.TouchControls), () => {
+           (0, iQ.e)(pQ.t.TouchControls, 0), (0, MQ.n)(0, 0)
+         })), []), (0, Om.useEffect)(la, []), (0, ym.jsx)("div", {
+           className: gm()("TouchMovementWrapper", {
+ ... (118 more added lines; see GitHub link above)
```

#### 120. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1648-L1650` → after: `L3608-L22126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R3608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L3608-L22126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L3608-L22126) · [Before (L1648-L1650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1648-L1650)

```diff
-       const Um = zH.encode(JSON.stringify(Hm)),
-         dm = new Uint8Array(Um.length + 1);
-       return dm[0] = mm, dm.set(Um, 1), dm
+       return {
+         id: "fly",
+         render: Qm => (0, ym.jsx)(OX, {
+           slot: Qm,
+           flying: mm,
+           label: xm
+         })
+       }
+     }
+ 
+     function OX(mm) {
+       let {
+         slot: xm,
+         flying: Qm,
+         label: am
+       } = mm;
+ ... (18503 more added lines; see GitHub link above)
```

#### 121. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1653-L1660` → after: `L22155-L22171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22155-L22171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22155-L22171) · [Before (L1653-L1660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1653-L1660)

```diff
-         name: "Ag",
-         info: null,
-         colour: "default",
-         ranks: [],
-         effects: [],
-         health: .5,
-         EB: null,
-         hideNameSeed: null
+         redTeam: Om.e,
+         blueTeam: Dm.c,
+         greenTeam: tm.h,
+         yellowTeam: um.g,
+         cyanTeam: Ym.i,
+         whiteTeam: Fm.faPlus,
+         pinkTeam: Km.e,
+         grayTeam: ym.e,
+         blackTeam: Vm.g,
+         orangeTeam: Pm.g,
+         lilacTeam: nm.f,
+         purpleTeam: em.d,
+         magentaTeam: gm.g,
+         brownTeam: am.h,
+         limeTeam: Xm.faBolt,
+         lightGrayTeam: cm.h,
+ ... (1 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1662-L1682` → after: `L22173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22173) · [Before (L1662-L1682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1662-L1682)

```diff
-       TH = [JH(KH.c.Nametag, uH), JH(KH.c.Nametag, {
-         ...uH,
-         info: {
-           content: [{
-             str: "Ag"
-           }],
-           subtitle: ["Ag"]
-         }
-       }), JH(KH.c.MultilineText, {
-         box: {
-           content: ["Ag"]
-         },
-         shown: null
-       }), ...dm.c.map(((mm, Hm) => JH(KH.c.Board, {
-         shared: {
-           text: "Ag",
- ... (5 more removed lines; see GitHub link above)
+       Zm = Object.fromEntries(Object.values(Am).map((mm => [km(mm), mm])));
```

#### 123. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1685-L1710` → after: `L22176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22176) · [Before (L1685-L1710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1685-L1710)

```diff
-       MH.l.load().then((() => {
-         if (mm()) return;
-         const Hm = "undefined" === typeof document ? (0, Dm.h)(1, 1, {
-           willReadFrequently: !0
-         }) : document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         });
-         Hm && function(mm) {
-           const Hm = TH.map((Hm => fH(Hm, mm)));
-           YH(TH[0], GH())
-         }(Hm.canvas)
-       }))
-     }
-     let SH = MH.C;
- 
-     function rH() {
- ... (10 more removed lines; see GitHub link above)
+       return `team-${mm.iconName}`
```

#### 124. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1712-L1734` → after: `L22178-L22191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22178-L22191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22178-L22191) · [Before (L1712-L1734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1712-L1734)

```diff
- 
-     function EH(mm, Hm) {
-       const {
-         rest: Um,
-         health: dm
-       } = function(mm) {
-         const Hm = mm.lastIndexOf(Em) + Em.length,
-           Um = mm.indexOf(",", Hm),
-           dm = mm.slice(Hm, Um),
-           xm = "null" === dm ? null : Number(dm);
-         return Hm < Em.length || Um < 0 || Number.isNaN(xm) ? {
-           rest: mm,
-           health: ym(JSON.parse(mm).health)
-         } : {
-           rest: mm.slice(0, Hm) + mm.slice(Um),
-           health: ym(xm)
- ... (7 more removed lines; see GitHub link above)
+     const om = new Map;
+     for (const [Gm, fm] of Object.entries(Am)) {
+       const mm = km(fm),
+         xm = Jm.s[Gm];
+       xm && om.set(xm.toLowerCase(), {
+         icon: mm,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
+       })
```

#### 125. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1737-L1766` → after: `L22196-L22199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22196-L22199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22196-L22199) · [Before (L1737-L1766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1737-L1766)

```diff
-     function VH(mm, Hm, Um) {
-       if (mm === KH.c.Nametag) {
-         const {
-           layout: mm,
-           health: dm
-         } = EH(Hm, Um);
-         return mm && {
-           width: mm.width,
-           height: mm.height,
-           draw: Hm => {
-             mm.draw(Hm, dm)
-           }
-         }
-       }
-       if (mm === KH.c.MultilineText) {
-         var xm;
- ... (14 more removed lines; see GitHub link above)
+     function rm(mm) {
+       if (mm !== Sm) {
+         Sm = mm;
+         for (const mm of Tm) mm()
```

#### 126. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1829-L1830` → after: `L22203-L22205`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22203-L22205)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22203-L22205) · [Before (L1829-L1830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1829-L1830)

```diff
-     function WH(mm, Hm) {
-       oH < cH && (oH++, console.warn(`[bloxd-wasm-client] ${mm}`, Hm))
+     function dm(mm) {
+       var xm;
+       return "string" === typeof mm && Sm && null !== (xm = om.get(mm.toLowerCase())) && void 0 !== xm ? xm : null
```

#### 127. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1834-L1884` → after: `L22208-L22210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22208) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22208-L22210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22208-L22210) · [Before (L1834-L1884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1834-L1884)

```diff
-     function fH(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       try {
-         if (mm.length < 2) return [0, 0];
-         const Pm = (0, Dm.e)(Hm);
-         if (!Pm) return [0, 0];
-         const Lm = SH();
-         Lm !== ZH && (ZH = Lm, rH());
-         const [Fm] = mm, hm = tH.decode(mm.subarray(1));
-         Fm !== KH.c.Board && Fm !== KH.c.Leaderboard || (jH.boardDrawn(hm, Fm === KH.c.Leaderboard), jH.canSeePlayerWrittenText && jH.glyphsShown(hm));
-         const bm = Fm === KH.c.Leaderboard && (0, Am.q)("boards") ? performance.now() : null;
-         let am;
-         Pm.save();
-         try {
-           am = VH(Fm, hm, Pm)
- ... (35 more removed lines; see GitHub link above)
+     function sm(mm) {
+       return Tm.add(mm), () => {
+         Tm.delete(mm)
```

#### 128. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1888-L1889` → after: `L22222-L22223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22222-L22223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22222-L22223) · [Before (L1888-L1889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1888-L1889)

```diff
-     function GH() {
-       return SH() >>> 0
+     function Om(mm) {
+       Xm = mm
```

#### 129. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1893` → after: `L22226-L22229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22226) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22226-L22229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22226-L22229) · [Before (L1893)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1893)

```diff
-     function YH(mm, Hm) {
+     function nm() {
+       const mm = Xm;
+       if (void 0 === (null === mm || void 0 === mm ? void 0 : mm.Qp)) return null;
+       if ((0, am.j)(mm)) return !1;
```

#### 130. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1895-L1903` → after: `L22231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22231) · [Before (L1895-L1903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1895-L1903)

```diff
-         if (Hm !== GH() || Hm !== ZH >>> 0) return null;
-         if (wH ??= (0, Dm.h)(1, 1), !wH) return null;
-         const {
-           layout: Um,
-           health: dm
-         } = EH(tH.decode(mm.subarray(1)), wH);
-         if (!Um || Um.width > QH || Um.height > QH) return null;
-         const xm = Um.bar(dm, wH);
-         return xm && Uint32Array.of(xm.top, xm.rows, xm.split, xm.fill, xm.back)
+         return mm.Qp()
```

#### 131. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1905-L1917` → after: `L22233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22233) · [Before (L1905-L1917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1905-L1917)

```diff
-         return WH("could not work out a health bar", Um), null
-       }
-     }
-     fH.barRows = YH, fH.textStamp = GH
-   },
-   10457: (mm, Hm, Um) => {
-     function dm(mm) {
-       let Hm = Am[mm];
-       const Um = mm.split(" ");
-       if (Um.splice(Um.length - 2, 2), Um.length > 0) {
-         const mm = Um.join(" "),
-           dm = xm[mm];
-         dm && (Hm = dm)
+         return (0, am.l)(mm, xm), !1
```

#### 132. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1951` → after: `L22237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22237) · [Before (L1951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1951)

```diff
-   42467: (mm, Hm, Um) => {
+   41957: (mm, xm, Qm) => {
```

#### 133. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1953` → after: `L22239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22239) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22239) · [Before (L1953)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1953)

```diff
-       B: () => Im,
+       A: () => rm,
```

#### 134. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1955` → after: `L22241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22241) · [Before (L1955)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1955)

```diff
-       H: () => Mm,
+       G: () => om,
```

#### 135. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1958` → after: `L22244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22244) · [Before (L1958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1958)

```diff
-       k: () => Dm,
+       i: () => Gm,
```

#### 136. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1961-L1964` → after: `L22247-L22248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22247) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22247-L22248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22247-L22248) · [Before (L1961-L1964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1961-L1964)

```diff
-       q: () => bm,
-       r: () => Km,
-       u: () => Am,
-       v: () => Fm,
+       o: () => km,
+       s: () => Jm,
```

#### 137. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1966` → after: `L22250`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22250) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22250) · [Before (L1966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1966)

```diff
-       y: () => sm
+       z: () => Tm
```

#### 138. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1968-L1984` → after: `L22252-L22290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22252) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22252-L22290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22252-L22290) · [Before (L1968-L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1968-L1984)

```diff
-     var dm = Um(2658);
-     const xm = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(7826);
+     const Xm = 30,
+       Om = 4,
+       nm = 10,
+       gm = 5,
+       Ym = 3;
+     let cm = 0,
+       Km = [],
+       ym = !1,
+       em = !1,
+       Fm = null,
+       bm = !1,
+       Vm = Number.NEGATIVE_INFINITY,
+       Dm = [],
+       um = [],
+       Pm = [];
+ ... (23 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1987` → after: `L22293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22293) · [Before (L1987)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1987)

```diff
-       return (0, dm.n)(mm.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+       mm && !em && (em = !0, Fm = performance.now())
```

#### 140. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L1990-L1995` → after: `L22296-L22297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22296) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22296-L22297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22296-L22297) · [Before (L1990-L1995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L1990-L1995)

```diff
-     function Dm(mm, Hm) {
-       const {
-         numLines: Um,
-         charsPerLine: dm
-       } = xm[Hm];
-       return qm(mm, Um, dm, !1)
+     function Zm() {
+       return Fm
```

#### 141. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2001-L2005` → after: `L22300-L22301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22300-L22301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22300-L22301) · [Before (L2001-L2005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2001-L2005)

```diff
-     function Fm(mm, Hm) {
-       return {
-         width: Math.min(mm, Lm) - 2 * Pm,
-         height: Math.min(Hm, Lm) - 2 * Pm
-       }
+     function km(mm) {
+       bm = mm
```

#### 142. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2008-L2017` → after: `L22304-L22305`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22304-L22305)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22304-L22305) · [Before (L2008-L2017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2008-L2017)

```diff
-     function hm(mm, Hm, Um) {
-       const dm = Fm(mm, Hm),
-         {
-           numLines: Am,
-           charsPerLine: Dm
-         } = xm[Um];
-       return {
-         numLines: Math.max(1, Math.floor(Am / Bm * dm.height)),
-         charsPerLine: Math.max(1, Math.floor(Dm * dm.width))
-       }
+     function om() {
+       return bm
```

#### 143. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2020-L2025` → after: `L22308-L22313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22308-L22313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22308-L22313) · [Before (L2020-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2020-L2025)

```diff
-     function bm(mm, Hm, Um, dm) {
-       const {
-         numLines: xm,
-         charsPerLine: Am
-       } = hm(Um, dm, Hm);
-       return qm(mm, xm, Am, !1)
+     function Sm(mm) {
+       ym = mm
+     }
+ 
+     function Tm() {
+       return cm > 0
```

#### 144. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2037` → after: `L22317-L22323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22317-L22323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22317-L22323) · [Before (L2037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2037)

```diff
-       return mm.slice(0, km)
+       if ((0, am.c)(mm), cm + Km.length > 0) {
+         const xm = sm() ? um.length < Ym ? 0 : Math.min(...um) : 0;
+         if (ym || mm - Vm < function(mm, xm) {
+             return Math.max(1e3 / mm, nm * xm)
+           }(Math.min(cm > 0 ? Xm : 1 / 0, ...Km.map((mm => mm.fps))), xm) - Om) return !1
+       }
+       return Vm = mm, !0
```

#### 145. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2044-L2045` → after: `L22327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22327) · [Before (L2044-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2044-L2045)

```diff
-       const Hm = Math.max(0, Nm - mm);
-       return Math.min(lm, Hm)
+       return mm.costAware
```

#### 146. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2048-L2049` → after: `L22330-L22331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22330-L22331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22330-L22331) · [Before (L2048-L2049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2048-L2049)

```diff
-     function pm(mm, Hm) {
-       return mm.slice(0, sm(Hm))
+     function sm() {
+       return 0 === cm && Km.length > 0 && Km.every(dm)
```

#### 147. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2069-L2074` → after: `L22334-L22340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22334-L22340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22334-L22340) · [Before (L2069-L2074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2069-L2074)

```diff
-     function Km(mm, Hm) {
-       const {
-         numLines: Um,
-         charsPerLine: dm
-       } = Mm[Hm];
-       return qm(mm, Um, dm, !1)
+     function Gm() {
+       const mm = {
+         draws: 0,
+         costMs: 0,
+         maxMs: 0
+       };
+       return Pm.push(mm), () => (Pm = Pm.filter((xm => xm !== mm)), mm)
```

#### 148. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2077-L2079` → after: `L22343-L22346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22343-L22346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22343-L22346) · [Before (L2077-L2079)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2077-L2079)

```diff
-     function Qm(mm, Hm) {
-       var Um;
-       return (null !== (Um = mm.codePointAt(Hm)) && void 0 !== Um ? Um : 0) > 65535
+     function fm(mm) {
+       return Dm.push(mm), () => {
+         Dm = Dm.filter((xm => xm !== mm))
+       }
```

#### 149. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2082-L2093` → after: `L22349-L22359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22349-L22359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22349-L22359) · [Before (L2082-L2093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2082-L2093)

```diff
-     function qm(mm, Hm, Um, dm, xm) {
-       (xm || dm) && (mm = mm.slice(0, null !== xm && void 0 !== xm ? xm : Hm * Um));
-       const Am = mm.split("\n");
-       if (Am.length > Hm && Am.splice(Hm, Am.length - Hm), !dm)
-         for (let Dm = 0; Dm < Am.length; Dm++) {
-           const mm = Am[Dm];
-           if (mm.length > Um) {
-             const dm = Um > 1 && Qm(mm, Um - 1) ? Um - 1 : Um;
-             Am[Dm] = mm.substring(0, dm), Am.length < Hm && Am.splice(Dm + 1, 0, mm.substring(dm))
-           }
-         }
-       return Am.join("\n")
+     function hm(mm) {
+       sm() && (um.push(mm), um.length > gm && um.shift());
+       for (const am of Pm) am.draws++, am.costMs += mm, am.maxMs = Math.max(am.maxMs, mm);
+       if (0 === Dm.length) return;
+       const xm = Dm;
+       Dm = [];
+       for (const am of xm) try {
+         am()
+       } catch (Qm) {
+         console.warn("[bloxd-previews] an after-draw callback threw", Qm)
+       }
```

#### 150. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2096-L2115` → after: `L22362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22362) · [Before (L2096-L2115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2096-L2115)

```diff
-   42411: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => xm,
-       i: () => Rm,
-       m: () => km,
-       o: () => hm
-     });
-     var dm = Um(40201);
-     const xm = !1,
-       Am = 12e3,
-       Dm = 101,
-       Bm = dm.b,
-       Pm = (() => {
-         const mm = (Am / 1e3) ** (1 / (Dm - 2)),
-           Hm = 1e3 / Bm,
-           Um = [0, 0];
- ... (4 more removed lines; see GitHub link above)
+   43048: (mm, xm, Qm) => {
```

#### 151. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2117` → after: `L22364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22364) · [Before (L2117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2117)

```diff
-       return mm < Dm ? Pm[mm + 1] - Pm[mm] : Am
+       return mm.includes("Leaf Bed")
```

#### 152. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2121` → after: `L22368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22368) · [Before (L2121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2121)

```diff
-       return mm <= Dm ? Pm[Math.max(mm, 1)] : Pm[Dm] + (mm - Dm) * Am
+       return / Bed(?: Head)?(?:\||$)/.test(mm) && !am(mm)
```

#### 153. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2125-L2154` → after: `L22372-L22373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22372-L22373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22372-L22373) · [Before (L2125-L2154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2125-L2154)

```diff
-       let Hm;
-       if (mm >= Pm[Dm]) Hm = Dm + Math.floor((mm - Pm[Dm]) / Am);
-       else
-         for (Hm = 1; Pm[Hm + 1] <= mm;) Hm++;
-       return {
-         level: Hm,
-         xpIntoLevel: mm - Fm(Hm),
-         xpForNextLevel: Lm(Hm)
-       }
-     }
-     const bm = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
- ... (14 more removed lines; see GitHub link above)
+       return mm.includes(" Strongbed")
+     }
```

#### 154. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2157-L2163` → after: `L22376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22376) · [Before (L2157-L2163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2157-L2163)

```diff
-       return am[function(mm) {
-         var Hm;
-         return (null !== (Hm = bm.findLast((Hm => {
-           let [, Um] = Hm;
-           return mm >= Um
-         }))) && void 0 !== Hm ? Hm : bm[0])[0]
-       }(mm)]
+       return am(mm) || Xm(mm) || Om(mm)
```

#### 155. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2169-L2173` → after: `L22379-L22383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22379) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22379-L22383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22379-L22383) · [Before (L2169-L2173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2169-L2173)

```diff
-       e: () => dm,
-       g: () => xm
-     });
-     const dm = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       xm = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+       d: () => nm,
+       f: () => am,
+       j: () => Om,
+       k: () => Xm
+     })
```

#### 156. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2175` → after: `L22385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22385) · [Before (L2175)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2175)

```diff
-   40201: (mm, Hm, Um) => {
+   43046: (mm, xm, Qm) => {
```

#### 157. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2179` → after: `L22389-L22425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22389-L22425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22389-L22425) · [Before (L2179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2179)

```diff
-     const dm = 10
+     var am = Qm(43048),
+       Xm = Qm(10442);
+     let Om = null;
+ 
+     function nm() {
+       if (null !== Om) return Om;
+       const mm = [],
+         xm = [],
+         Qm = [],
+         nm = [];
+       for (const Om of Object.keys(Xm.m))(0, am.f)(Om) ? mm.push(Om) : (0, am.k)(Om) && xm.push(Om), (0, am.j)(Om) && Qm.push(Om), (Om.includes(" Bed Head") || Om.includes(" Strongbed Head")) && nm.push(Om);
+       return Om = {
+         leafBeds: mm,
+         woolBeds: xm,
+         strongBeds: Qm,
+         beds: [...mm, ...xm, ...Qm],
+ ... (21 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2181-L2185` → after: `L22427-L22440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22427-L22440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22427-L22440) · [Before (L2181-L2185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2181-L2185)

```diff
-   8615: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => dm
-     });
-     const dm = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "R … [truncated]
+   14783: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
+   },
+   22884: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   24780: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   24789: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   24794: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
```

#### 159. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2187-L2188` → after: `L22442-L22443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22442-L22443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22442-L22443) · [Before (L2187-L2188)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2187-L2188)

```diff
-   42496: (mm, Hm, Um) => {
-     mm.exports = Um.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   24798: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
```

#### 160. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L2190-L2191` → after: `L22445-L22446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22445-L22446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/113.js#L22445-L22446) · [Before (L2190-L2191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/113.js#L2190-L2191)

```diff
-   42504: (mm, Hm, Um) => {
-     mm.exports = Um.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   24800: mm => {
+     mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/114.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/114.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731)

#### 1. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/114.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/114.js#L2)

```diff
- export const ids = [114];
+ export const ids = [114, 298, 317];
```

#### 2. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L6` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L4-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/114.js#L4-L24) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/114.js#L4-L6)

```diff
-   8443: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       reportCarriedGlLossWait: () => xm
+   42086: (mm, xm, Qm) => {
+     function am(mm) {
+       return "CubeBlock" === mm || "SlabBlock" === mm || "StairsBlock" === mm
+     }
+ 
+     function Xm(mm) {
+       return am(mm) || "TwoDBlock" === mm
+     }
+     Qm.d(xm, {
+       e: () => am,
+       f: () => Xm
+     })
+   },
+   8415: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm,
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L8` → after: `L26-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L26-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/114.js#L26-L128) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/114.js#L8)

```diff
-     var dm = Um(7511);
+     var am = Qm(1747),
+       Xm = Qm(8420);
+     const Om = "skyblock_hub";
+ 
+     function nm() {
+       var mm;
+       const xm = (0, am.e)();
+       return xm.gameNameWithVariation !== Om || null === xm.websocketUrl ? null : `${xm.websocketUrl} ${null!==(mm=xm.lobbyName)&&void 0!==mm?mm:""}`
+     }
+     const gm = new Map([
+         ["richest", "rich"],
+         ["skill_level_v2_foraging", "forag"],
+         ["skill_level_v2_combat", "combat"],
+         ["skill_level_v2_mining", "mining"],
+         ["skill_level_v2_farming", "farm"],
+         ["skill_level_v2_fishing", "fish"]
+ ... (87 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L12` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L192-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/114.js#L192-L193) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/114.js#L12)

```diff
-         (0, dm.d)(mm.message, mm.code, void 0, {}, {})
+         const Qm = JSON.parse(mm);
+         return Qm && "object" === typeof Qm ? Qm : xm
```

#### 5. `bundles/bloxd.io/chunks/js/114.js` (Changed code · before: `L14` → after: `L195-L425`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-4262cce187d172d3718e72fb40d1650ca708d5faefc7c22893f5d8516aa93731) · [After (L195-L425)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/114.js#L195-L425) · [Before (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/114.js#L14)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", Hm)
+         return void 0 !== Qm && console.error(`Couldn't parse ${Qm}`, am), xm
+       }
+     }
+ 
+     function ym(mm) {
+       return Km(mm, null, "a leaderboard's rows")
+     }
+ 
+     function em(mm, xm) {
+       var Qm, am;
+       return null !== xm && void 0 !== xm ? xm : {
+         status: null !== (Qm = mm.status) && void 0 !== Qm ? Qm : "loading",
+         entries: null !== (am = mm.entries) && void 0 !== am ? am : []
+       }
+     }
+ 
+ ... (215 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L332` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/115.js#L4-L6) · [Before (L4-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/115.js#L4-L332)

```diff
-   8463: mm => {
-     function Hm(mm) {
-       return mm instanceof Map ? mm.clear = mm.delete = mm.set = function() {
-         throw new Error("map is read-only")
-       } : mm instanceof Set && (mm.add = mm.clear = mm.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(mm), Object.getOwnPropertyNames(mm).forEach((Um => {
-         const dm = mm[Um],
-           xm = typeof dm;
-         "object" !== xm && "function" !== xm || Object.isFrozen(dm) || Hm(dm)
-       })), mm
-     }
-     class Um {
-       constructor(mm) {
-         void 0 === mm.data && (mm.data = {}), this.data = mm.data, this.isMatchIgnored = !1
-       }
- ... (313 more removed lines; see GitHub link above)
+   8429: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       reportCarriedGlLossWait: () => Xm
```

#### 2. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L334-L450` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/115.js#L8) · [Before (L334-L450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/115.js#L334-L450)

```diff
- 
-     function rm(mm, Hm) {
-       "." === mm.input[mm.index - 1] && Hm.ignoreMatch()
-     }
- 
-     function gm(mm, Hm) {
-       void 0 !== mm.className && (mm.scope = mm.className, delete mm.className)
-     }
- 
-     function ym(mm, Hm) {
-       Hm && mm.beginKeywords && (mm.Lb = "\\b(" + mm.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", mm.__beforeBegin = rm, mm.keywords = mm.keywords || mm.beginKeywords, delete mm.beginKeywords, void 0 === mm.relevance && (mm.relevance = 0))
-     }
- 
-     function Em(mm, Hm) {
-       Array.isArray(mm.illegal) && (mm.illegal = Rm(...mm.illegal))
-     }
- ... (101 more removed lines; see GitHub link above)
+     var am = Qm(7534);
```

#### 3. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L453-L477` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11-L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/115.js#L11-L14) · [Before (L453-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/115.js#L453-L477)

```diff
-       function Hm(Hm, Um) {
-         return new RegExp(Fm(Hm), "m" + (mm.case_insensitive ? "i" : "") + (mm.unicodeRegex ? "u" : "") + (Um ? "g" : ""))
-       }
-       class Um {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(mm, Hm) {
-           Hm.position = this.position++, this.matchIndexes[this.matchAt] = Hm, this.regexes.push([Hm, mm]), this.matchAt += lm(mm) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const mm = this.regexes.map((mm => mm[1]));
-           this.matcherRe = Hm(Nm(mm, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
- ... (9 more removed lines; see GitHub link above)
+       try {
+         (0, am.b)(mm.message, mm.code, void 0, {}, {})
+       } catch (xm) {
+         console.warn("Couldn't report the last page's WebGL context wait", xm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/116.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/116.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6)

#### 1. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L4) · [Before (L4-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L4-L18)

```diff
-   8483: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => Rm
-     });
-     const dm = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       xm = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       Am = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       Dm = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       Bm = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       Pm = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var Lm = Um(8488),
-       Fm = Um(8491);
-     const hm = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       bm = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
+   8443: mm => {
```

#### 2. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L20` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L6-L22) · [Before (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L20)

```diff
-       return mm.split("\n").filter((mm => mm.startsWith("## "))).map((mm => mm.replace(/^## (.+)$/gm, "$1").trim()))
+       return mm instanceof Map ? mm.clear = mm.delete = mm.set = function() {
+         throw new Error("map is read-only")
+       } : mm instanceof Set && (mm.add = mm.clear = mm.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(mm), Object.getOwnPropertyNames(mm).forEach((Qm => {
+         const am = mm[Qm],
+           Xm = typeof am;
+         "object" !== Xm && "function" !== Xm || Object.isFrozen(am) || xm(am)
+       })), mm
+     }
+     class Qm {
+       constructor(mm) {
+         void 0 === mm.data && (mm.data = {}), this.data = mm.data, this.isMatchIgnored = !1
+       }
+       ignoreMatch() {
+         this.isMatchIgnored = !0
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L24` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L26) · [Before (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L24)

```diff
-       return mm.split("\n").map(((mm, Hm) => 0 === Hm ? mm.trim() : mm.trim().replace(/^# ?/gm, " "))).join("\n\n")
+       return mm.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
```

#### 4. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L131-L134` → after: `L30-L140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L30-L140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L30-L140) · [Before (L131-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L131-L134)

```diff
-       try {
-         return decodeURIComponent(mm.slice(1))
-       } catch {
-         return mm.slice(1)
+       const xm = Object.create(null);
+       for (const Om in mm) xm[Om] = mm[Om];
+       for (var Qm = arguments.length, am = new Array(Qm > 1 ? Qm - 1 : 0), Xm = 1; Xm < Qm; Xm++) am[Xm - 1] = arguments[Xm];
+       return am.forEach((function(mm) {
+         for (const Qm in mm) xm[Qm] = mm[Qm]
+       })), xm
+     }
+     const Om = mm => !!mm.scope;
+     class nm {
+       constructor(mm, xm) {
+         this.buffer = "", this.classPrefix = xm.classPrefix, mm.walk(this)
+       }
+       addText(mm) {
+         this.buffer += am(mm)
+       }
+       openNode(mm) {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L139` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L145) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L139)

```diff
-       return mm.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+       return mm ? "string" === typeof mm ? mm : mm.source : null
```

#### 6. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L143-L144` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L148-L149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L148-L149) · [Before (L143-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L143-L144)

```diff
-     function Bm(mm, Hm) {
-       return 2 === mm.length ? Hm.replace(/^ (.*) $/, "$1") : Hm
+     function ym(mm) {
+       return bm("(?=", mm, ")")
```

#### 7. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L148` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L153) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L148)

```diff
-       return "" === mm.trim()
+       return bm("(?:", mm, ")*")
```

#### 8. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L152-L154` → after: `L157-L171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L157-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L157-L171) · [Before (L152-L154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L152-L154)

```diff
-       const Hm = [];
-       for (const Um of mm.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) Hm.length > 0 && Hm[Hm.length - 1].endsWith("\\") ? Hm[Hm.length - 1] += `|${Um}` : Hm.push(Um);
-       return Hm.map((mm => mm.trim().replaceAll("\\|", "|")))
+       return bm("(?:", mm, ")?")
+     }
+ 
+     function bm() {
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       return xm.map((mm => Km(mm))).join("")
+     }
+ 
+     function Vm() {
+       for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+       const am = function(mm) {
+         const xm = mm[mm.length - 1];
+         return "object" === typeof xm && xm.constructor === Object ? (mm.splice(mm.length - 1, 1), xm) : {}
+       }(xm);
+       return "(" + (am.capture ? "" : "?:") + xm.map((mm => Km(mm))).join("|") + ")"
```

#### 9. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L160-L170` → after: `L175-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R175) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L175-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L175-L194) · [Before (L160-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L160-L170)

```diff
-       const Hm = [],
-         Um = [{
-           indent: -1,
-           items: Hm
-         }];
-       let dm = null;
-       for (const xm of mm) {
-         const mm = xm.match(Fm);
-         if (!mm) {
-           dm && (dm.text += ` ${xm.trim()}`);
-           continue
+       return new RegExp(mm.toString() + "|").exec("").length - 1
+     }
+     const um = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
+ 
+     function Pm(mm, xm) {
+       let {
+         joinWith: Qm
+       } = xm, am = 0;
+       return mm.map((mm => {
+         am += 1;
+         const xm = am;
+         let Qm = Km(mm),
+           Xm = "";
+         for (; Qm.length > 0;) {
+           const mm = um.exec(Qm);
+           if (!mm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L172-L179` → after: `L196-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L196-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L196-L302) · [Before (L172-L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L172-L179)

```diff
-         const Hm = mm[1].replace(/\t/g, "  ").length;
-         for (; Hm <= Um[Um.length - 1].indent;) Um.pop();
-         dm = {
-           text: mm[3].trim(),
-           children: []
-         }, Um[Um.length - 1].items.push(dm), Um.push({
-           indent: Hm,
-           items: dm.children
+         return Xm
+       })).map((mm => `(${mm})`)).join(Qm)
+     }
+     const tm = "[a-zA-Z]\\w*",
+       Jm = "[a-zA-Z_]\\w*",
+       Am = "\\b\\d+(\\.\\d+)?",
+       Zm = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
+       km = "\\b(0b[01]+)",
+       om = {
+         yy: "\\\\[\\s\\S]",
+         relevance: 0
+       },
+       Sm = {
+         scope: "string",
+         yy: "'",
+         end: "'",
+ ... (91 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L182` → after: `L356-L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L356-L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L356-L449) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L182)

```diff
-       return Hm
+     }
+ 
+     function jm(mm, xm) {
+       void 0 === mm.relevance && (mm.relevance = 1)
+     }
+     const qm = (mm, xm) => {
+         if (!mm.beforeMatch) return;
+         if (mm.starts) throw new Error("beforeMatch cannot be used with starts");
+         const Qm = Object.assign({}, mm);
+         Object.keys(mm).forEach((xm => {
+           delete mm[xm]
+         })), mm.keywords = Qm.keywords, mm.yy = bm(Qm.beforeMatch, ym(Qm.yy)), mm.starts = {
+           relevance: 0,
+           contains: [Object.assign(Qm, {
+             endsParent: !0
+           })]
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L186-L193` → after: `L453-L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L453-L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L453-L458) · [Before (L186-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L186-L193)

```diff
-       const Hm = mm.replace(/\r\n/g, "\n").split("\n"),
-         Um = [];
-       let dm = 0;
-       for (; dm < Hm.length;) {
-         const mm = Hm[dm];
-         if (Pm(mm)) {
-           dm++;
-           continue
+       function xm(xm, Qm) {
+         return new RegExp(Km(xm), "m" + (mm.case_insensitive ? "i" : "") + (mm.unicodeRegex ? "u" : "") + (Qm ? "g" : ""))
+       }
+       class Qm {
+         constructor() {
+           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
```

#### 13. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L195-L204` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L460-L461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L460-L461) · [Before (L195-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L195-L204)

```diff
-         const xm = mm.match(/^\s*```\s*(\w*)\s*$/);
-         if (xm) {
-           const mm = [];
-           for (dm++; dm < Hm.length && !/^\s*```\s*$/.test(Hm[dm]);) mm.push(Hm[dm]), dm++;
-           dm++, Um.push({
-             kind: "code",
-             lang: xm[1] || "text",
-             code: mm.join("\n").replace(/\s+$/, "")
-           });
-           continue
+         addRule(mm, xm) {
+           xm.position = this.position++, this.matchIndexes[this.matchAt] = xm, this.regexes.push([xm, mm]), this.matchAt += Dm(mm) + 1
```

#### 14. `bundles/bloxd.io/chunks/js/116.js` (Changed code · before: `L206-L215` → after: `L463-L468`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6R463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/bloxd.io/f61kqq.249dffbe#diff-8fb741dea4948c5cfcfbad6d2b64aee129265a17243bfcfa537e9d4d3263ead6) · [After (L463-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/116.js#L463-L468) · [Before (L206-L215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/bloxd.io/chunks/js/116.js#L206-L215)

```diff
-         const Dm = mm.match(/^(#{1,6})\s+(.+?)\s*#*$/);
-         if (Dm) {
-           const mm = Dm[2].trim();
-           Um.push({
-             kind: "heading",
-             level: Dm[1].length,
-             text: mm,
-             anchor: Am(mm)
-           }), dm++;
-           continue
+         compile() {
+           0 === this.regexes.length && (this.exec = () => null);
+           const mm = this.regexes.map((mm => mm[1]));
+           this.matcherRe = xm(Pm(mm, {
+             joinWith: "|"
+           }), !0), this.lastIndex = 0
```
