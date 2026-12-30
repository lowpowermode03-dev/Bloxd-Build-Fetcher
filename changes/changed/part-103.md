# Changed — Bundle Modifications Report (Part 103 / 182)

- **Updated at**: `2026-12-31T01:33 JST`
- **Part**: `103 / 182` (**322** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 102](part-102.md) · [Part 104 →](part-104.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/192.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/192.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07)

#### 27. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1857-L2025` → after: `L669-L711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L669-L711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L669-L711) · [Before (L1857-L2025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L1857-L2025)

```diff
-       const {
-         t: hh
-       } = (0, kh.D)(), bh = !(0, vh.shouldUseUkPrivacyPolicy)(), Bh = Th.d ? "2.7" : "2.5";
-       return (0, th.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, th.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: hh("homePage:privacyPolicy")
-         }), (0, th.jsx)("p", {
-           children: (0, th.jsxs)("em", {
-             children: ["Last updated: ", Wh.g.toLocaleDateString()]
-           })
-         }), (0, th.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, th.jsx)("h2", {
-           children: "1. Who We Are"
- ... (153 more removed lines; see GitHub link above)
+       return am
+     }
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
+ ... (27 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2028-L2045` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R725) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L725-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L725-L726) · [Before (L2028-L2045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L2028-L2045)

```diff
-     function Nh() {
-       const {
-         adMobPrivacyOptionsRequired: hh
-       } = (0, nh.m)(["adMobPrivacyOptionsRequired"]);
-       if (!hh) return null;
-       return (0, th.jsx)(Zh.c, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await oh.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (hh) {
-               console.error("Failed to open AdMob privacy options:", hh)
-             }
-           })()
-         },
- ... (2 more removed lines; see GitHub link above)
+     function Xm(mm) {
+       return "object" === typeof mm && null !== mm && mm.reason === am.reason
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L2048-L2065` → after: `L733-L743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L733-L743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/192.js#L733-L743) · [Before (L2048-L2065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/192.js#L2048-L2065)

```diff
-     function gh() {
-       return (0, Vh.useEffect)((() => {
-         const hh = window.location.hash.slice(1);
-         var bh;
-         "" !== hh && (null === (bh = document.getElementById(hh)) || void 0 === bh || bh.scrollIntoView())
-       }), []), (0, th.jsxs)(th.Fragment, {
-         children: [(0, Oh.isDiscordClient)() && (0, th.jsx)(th.Fragment, {
-           children: (0, th.jsx)(Zh.c, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, Rh.l)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, th.jsx)(Nh, {}), (0, th.jsx)(Hh.b, {
-           className: "PrivacyPolicyLinks"
- ... (2 more removed lines; see GitHub link above)
+     function cm(mm) {
+       return "string" === typeof mm && Ym.test(mm)
+     }
+     const Km = /^[0-9A-Za-z_-]{1,24}$/;
+     const ym = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
+     new RegExp(`(${Ym.source})|(${ym.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");
+ 
+     function em(mm) {
+       return cm(mm) || function(mm) {
+         return "string" === typeof mm && ym.test(mm)
+       }(mm)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/193.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/193.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081)

#### 1. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/193.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/193.js#L2)

```diff
- export const ids = [193];
+ export const ids = [193, 194];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L4` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/193.js#L4-L27) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/193.js#L4)

```diff
-   10790: (hh, bh, Bh) => {
+   10986: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm
+     });
+     var am = Qm(1375);
+ 
+     function Xm(mm) {
+       let {
+         href: xm,
+         children: Qm
+       } = mm;
+       return (0, am.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: xm,
+         target: "_blank",
+         rel: "noreferrer noopener",
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L10-L13` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R34) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L34-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/193.js#L34-L36) · [Before (L10-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/193.js#L10-L13)

```diff
-       h: () => nh,
-       i: () => Rh,
-       m: () => Zh,
-       q: () => vh
+       g: () => cm,
+       j: () => Ym,
+       k: () => gm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L15-L17` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/193.js#L38-L40) · [Before (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/193.js#L15-L17)

```diff
-     var xh = Bh(1467),
-       Vh = Bh(10796),
-       kh = Bh(1364);
+     var am = Qm(1469),
+       Xm = Qm(10986),
+       Om = Qm(1375);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L27` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/193.js#L50) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/193.js#L27)

```diff
-       } = (0, xh.D)();
+       } = (0, am.A)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L42` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R65) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/193.js#L65) · [Before (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/193.js#L42)

```diff
-       } = (0, xh.D)();
+       } = (0, am.A)();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L54` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/193.js#L77) · [Before (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/193.js#L54)

```diff
-       } = (0, xh.D)();
+       } = (0, am.A)();
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/194.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/194.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67)

#### 1. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/194.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/194.js#L2)

```diff
- export const ids = [193, 194, 712];
+ export const ids = [194];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L27` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/194.js#L4) · [Before (L4-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L27)

```diff
-   10796: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Vh
-     });
-     var xh = Bh(1364);
- 
-     function Vh(hh) {
-       let {
-         href: bh,
-         children: Bh
-       } = hh;
-       return (0, xh.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: bh,
-         target: "_blank",
-         rel: "noreferrer noopener",
- ... (8 more removed lines; see GitHub link above)
+   10979: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L33-L36` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L11-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/194.js#L11-L13) · [Before (L33-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/194.js#L33-L36)

```diff
-       h: () => nh,
-       i: () => Rh,
-       m: () => Zh,
-       q: () => vh
+       g: () => cm,
+       j: () => Ym,
+       k: () => gm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L38-L40` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L15-L17)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/194.js#L15-L17) · [Before (L38-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/194.js#L38-L40)

```diff
-     var xh = Bh(1467),
-       Vh = Bh(10796),
-       kh = Bh(1364);
+     var am = Qm(1469),
+       Xm = Qm(10986),
+       Om = Qm(1375);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L50` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/194.js#L27) · [Before (L50)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/194.js#L50)

```diff
-       } = (0, xh.D)();
+       } = (0, am.A)();
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L65` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/194.js#L42) · [Before (L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/194.js#L65)

```diff
-       } = (0, xh.D)();
+       } = (0, am.A)();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L77` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R54) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L54)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/194.js#L54) · [Before (L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/194.js#L77)

```diff
-       } = (0, xh.D)();
+       } = (0, am.A)();
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/195.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/195.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359)

#### 1. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/195.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/195.js#L2)

```diff
- export const ids = [195];
+ export const ids = [194, 195, 714];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/195.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/195.js#L4-L6)

```diff
-   10803: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       default: () => kh
+   10986: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L8-L9` → after: `L8-L45`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L8-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/195.js#L8-L45) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/195.js#L8-L9)

```diff
-     var xh = Bh(1467),
-       Vh = Bh(1364);
+     var am = Qm(1375);
+ 
+     function Xm(mm) {
+       let {
+         href: xm,
+         children: Qm
+       } = mm;
+       return (0, am.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: xm,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Qm, " ", (0, am.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L14-L244` → after: `L50-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R50) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L50-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/195.js#L50-L84) · [Before (L14-L244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/195.js#L14-L244)

```diff
-       } = (0, xh.D)();
-       return (0, Vh.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, Vh.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: hh("homePage:termsOfService")
-         }), (0, Vh.jsx)("p", {
-           children: (0, Vh.jsx)("em", {
-             children: "Last updated: December 22, 2026"
-           })
-         }), (0, Vh.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, Vh.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, Vh.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
- ... (215 more removed lines; see GitHub link above)
+       } = (0, am.A)();
+       return (0, Om.jsxs)(Om.Fragment, {
+         children: [mm("aiHelperSafetyCheck:notice"), " ", (0, Om.jsx)(Xm.e, {
+           href: cm,
+           children: mm("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, Om.jsx)(Xm.e, {
+           href: Km,
+           children: mm("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
+     }
+ 
+     function em() {
+       const {
+         t: mm
+       } = (0, am.A)();
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/196.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/196.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/196.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/196.js#L4)

```diff
-   10807: (hh, bh, Bh) => {
+   10988: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L13` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/196.js#L8-L9) · [Before (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/196.js#L8-L13)

```diff
-     var xh = Bh(1937),
-       Vh = Bh(52),
-       kh = Bh(93),
-       Oh = Bh(1986),
-       vh = Bh(2521),
-       Zh = Bh(1364);
+     var am = Qm(1469),
+       Xm = Qm(1375);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L16-L36` → after: `L12-L245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L12-L245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/196.js#L12-L245) · [Before (L16-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/196.js#L16-L36)

```diff
-       const hh = (0, Oh.t)();
-       return (0, Vh.useEffect)((() => {
-         const bh = kh.currentUrl.getSearchParam("code");
-         kh.currentUrl.removeSearchParam("code"), null === bh && (console.error("No authorization code found in the URL"), window.close());
-         const Bh = {
-           type: `oauth_authentication_${hh.providerName}`,
-           code: bh
-         };
-         for (const hh of (0, vh.h)(window.location.origin)) {
-           var xh;
-           null === (xh = window.opener) || void 0 === xh || xh.postMessage(Bh, hh)
-         }
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       }), [hh.providerName]), (0, Zh.jsx)("div", {
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: mm
+       } = (0, am.A)();
+       return (0, Xm.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, Xm.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: mm("homePage:termsOfService")
+         }), (0, Xm.jsx)("p", {
+           children: (0, Xm.jsx)("em", {
+             children: "Last updated: December 22, 2026"
+           })
+         }), (0, Xm.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, Xm.jsx)("h3", {
+           children: "1. General Information"
+ ... (218 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/197.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/197.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/197.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/197.js#L4)

```diff
-   10809: (hh, bh, Bh) => {
+   10991: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L8-L173` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L8-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/197.js#L8-L13) · [Before (L8-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/197.js#L8-L173)

```diff
-     var xh = Bh(7724),
-       Vh = Bh(52),
-       kh = Bh(1986),
-       Oh = Bh(1326),
-       vh = Bh.n(Oh),
-       Zh = Bh(10820),
-       Rh = Bh(1835),
-       nh = Bh(1974),
-       oh = Bh(7534),
-       Wh = Bh(1924),
-       Th = Bh(5858),
-       Hh = Bh(7543),
-       th = Bh(2240),
-       fh = Bh(7526),
-       Xh = Bh(1388),
-       Kh = Bh(1965),
- ... (150 more removed lines; see GitHub link above)
+     var am = Qm(1949),
+       Xm = Qm(54),
+       Om = Qm(102),
+       nm = Qm(2014),
+       gm = Qm(2564),
+       Ym = Qm(1375);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L176-L210` → after: `L16-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR16) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L16-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/197.js#L16-L35) · [Before (L176-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/197.js#L176-L210)

```diff
-       var hh, bh, Bh, Oh;
-       const {
-         t: Ch
-       } = (0, lh.D)(), ih = (0, nh.useNavigatePreserveSearch)(), Qh = (0, kh.q)(), {
-         userContext: Lh,
-         isUserContextUpdating: dh
-       } = (0, Xh.e)(), [Sh, sh] = (0, Ih.f)(), [qh, zh] = (0, Ih.c)(), ch = (0, Vh.useRef)(!1), [Dh, jh] = (0, oh.l)(), eh = (0, Yh.H)(Dh), [Gh, yh] = (0, Vh.useState)(null !== (hh = eh.searchQuery) && void 0 !== hh ? hh : ""), Ph = (0, Vh.useRef)(null), {
-         searchQuery: rh
-       } = eh;
-       (0, Vh.useEffect)((() => {
-         yh(null !== rh && void 0 !== rh ? rh : ""), Ph.current && (Ph.current.value = null !== rh && void 0 !== rh ? rh : "")
-       }), [rh]);
-       const [Uh, Ah] = (0, Vh.useState)(null), [Mh, Eh] = (0, Vh.useState)(!1), [uh, hb] = (0, Vh.useState)(!1), [bb, Bb] = (0, Vh.useState)(0), xb = (0, Vh.useRef)(0), Vb = JSON.stringify(eh), {
-         label: kb,
-         goBack: Ob
-       } = (0, ah.l)();
- ... (19 more removed lines; see GitHub link above)
+       const mm = (0, nm.C)();
+       return (0, Xm.useEffect)((() => {
+         const xm = Om.currentUrl.getSearchParam("code");
+         Om.currentUrl.removeSearchParam("code"), null === xm && (console.error("No authorization code found in the URL"), window.close());
+         const Qm = {
+           type: `oauth_authentication_${mm.providerName}`,
+           code: xm
+         };
+         for (const mm of (0, gm.f)(window.location.origin)) {
+           var am;
+           null === (am = window.opener) || void 0 === am || am.postMessage(Qm, mm)
+         }
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       }), [mm.providerName]), (0, Ym.jsx)("div", {
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/198.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/198.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L4-L6)

```diff
-   10827: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => vh
+   11e3: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Im
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L8-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L8-L11) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L8)

```diff
-     var xh = Bh(1326),
+     var am = Qm(7907),
+       Xm = Qm(54),
+       Om = Qm(2014),
+       nm = Qm(1349),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L10-L11` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L13-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L13-L32) · [Before (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L10-L11)

```diff
-       kh = Bh(1467),
-       Oh = Bh(1364);
+       Ym = Qm(11011),
+       cm = Qm(1835),
+       Km = Qm(2007),
+       ym = Qm(7712),
+       em = Qm(1934),
+       Fm = Qm(6111),
+       bm = Qm(7715),
+       Vm = Qm(2307),
+       Dm = Qm(7705),
+       um = Qm(1394),
+       Pm = Qm(1994),
+       tm = Qm(1485),
+       Jm = Qm(89),
+       Am = Qm(1469),
+       Zm = Qm(1949),
+       km = Qm(715),
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L15-L16` → after: `L36-L113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L36-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L36-L113) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L15-L16)

```diff
-         item: bh,
-         className: Bh
+         pack: xm,
+         view: Qm,
+         favourite: am,
+         notice: Xm
+       } = mm;
+       const {
+         width: Om,
+         height: nm
+       } = Ym.w.thumb, {
+         live: ym
+       } = xm;
+       return (0, rm.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, rm.jsx)(Tm.e, {
+           level: 3,
+           size: "medium",
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L20-L26` → after: `L117-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L117-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L117-L161) · [Before (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L20-L26)

```diff
-       } = (0, kh.D)();
-       return null === bh.renderId || bh.previewsOutdated ? (0, Oh.jsx)("div", {
-         className: Vh()("ShaderPackPreviewsNotice", Bh),
-         children: (0, Oh.jsx)("span", {
-           children: xh(null === bh.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       } = (0, Am.A)(), cm = (0, sm.g)(), Km = Date.now(), ym = null === xm ? 0 : "owned" === xm.kind ? xm.packs.length : xm.page.results.length;
+       return (0, rm.jsxs)("div", {
+         className: gm()("ShaderPackBrowseResults", {
+           Loading: Qm && null !== xm
+         }),
+         children: [Qm && null === xm && (0, rm.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, rm.jsx)(Zm.c, {})
+         }), am && (0, rm.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [Ym("shaderPackListing:loadFailed"), (0, rm.jsx)(em.f, {
+             onClick: Xm,
+             children: Ym("general:tryAgain")
+           })]
+         }), "listing" === (null === xm || void 0 === xm ? void 0 : xm.kind) && ym > 0 && (0, rm.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+ ... (29 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L41-L45` → after: `L165-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L165-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L165-L176) · [Before (L41-L45)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L41-L45)

```diff
-       let {
-         selected: bh,
-         onSelect: Bh,
-         imageUrl: xh
-       } = hh;
+       return "mine" === mm.section ? "shaderPackListing:noOwnPacks" : (0, om.r)(mm) ? "general:noResults" : "favourites" === mm.section ? "shaderPackListing:noFavourites" : "general:noResults"
+     }
+     var hm = Qm(7966),
+       Um = Qm(11025);
+     const Nm = 24,
+       wm = {
+         favourites: "general:favourites",
+         mine: "shaderPackListing:mine"
+       };
+ 
+     function Im() {
+       var mm, xm, Qm, nm;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L48-L101` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L179) · [Before (L48-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L48-L101)

```diff
-       } = (0, Oh.D)();
-       return (0, Zh.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: kh.z.map((hh => {
-           const kh = xh(hh);
-           return (0, Zh.jsxs)("button", {
-             type: "button",
-             "aria-pressed": hh === bh,
-             className: Vh()("ShaderPackViewOption", {
-               Selected: hh === bh
-             }),
-             onClick: () => {
-               Bh(hh)
-             },
-             children: [null !== kh && (0, Zh.jsx)("img", {
-               src: kh,
- ... (38 more removed lines; see GitHub link above)
+       } = (0, Am.A)(), km = (0, Km.useNavigatePreserveSearch)(), Sm = (0, Om.s)(), {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L104-L106` → after: `L182-L193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L182-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L182-L193) · [Before (L104-L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L104-L106)

```diff
-       } = (0, vh.e)(), [Bh, Vh] = (0, xh.useState)(null), Oh = (0, xh.useRef)(new Set);
- 
-       function Zh(hh, bh) {
+       } = (0, um.d)(), [fm, Im] = (0, sm.d)(), [Em, Bm] = (0, sm.c)(), pm = (0, Xm.useRef)(!1), [lm, Mm] = (0, ym.p)(), im = (0, om.A)(lm), [Wm, jm] = (0, Xm.useState)(null !== (mm = im.searchQuery) && void 0 !== mm ? mm : ""), qm = (0, Xm.useRef)(null), {
+         searchQuery: zm
+       } = im;
+       (0, Xm.useEffect)((() => {
+         jm(null !== zm && void 0 !== zm ? zm : ""), qm.current && (qm.current.value = null !== zm && void 0 !== zm ? zm : "")
+       }), [zm]);
+       const [Lm, Cm] = (0, Xm.useState)(null), [Rm, Hm] = (0, Xm.useState)(!1), [mx, xx] = (0, Xm.useState)(!1), [Qx, ax] = (0, Xm.useState)(0), Xx = (0, Xm.useRef)(0), Ox = JSON.stringify(im), {
+         label: nx,
+         goBack: gx
+       } = (0, hm.l)();
+ 
+       function Yx(mm) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L108-L109` → after: `L195-L199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L195-L199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L195-L199) · [Before (L108-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L108-L109)

```diff
-           const xh = new Set(Bh);
-           return bh ? xh.add(hh) : xh.delete(hh), xh
+           (0, om.ab)(xm, {
+             ...im,
+             pageNumber: 1,
+             ...mm
+           })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L112` → after: `L202-L212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR202) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L202-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L202-L212) · [Before (L112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L112)

```diff
-       return (0, xh.useEffect)((() => {
+ 
+       function vx() {
+         const mm = Wm.trim() || null;
+         Yx({
+           searchQuery: mm,
+           ...null !== mm && !pm.current && (0, om.k)(im) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, Dm.c)(gx), (0, Xm.useEffect)((() => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L114-L116` → after: `L214-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L214-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L214-L238) · [Before (L114-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L114-L116)

```diff
-         let Bh = !1;
-         return kh.c.getFavouriteShaderPacks(hh).then((hh => {
-           Bh || Vh(new Set(hh))
+         const mm = ++Xx.current,
+           xm = JSON.parse(Ox);
+         Hm(!0), xx(!1), async function(mm) {
+           if ("mine" === mm.section) return {
+             kind: "owned",
+             packs: await Pm.b.getOwnedShaderPacks(Tm)
+           };
+           const xm = "favourites" === mm.section,
+             Qm = xm && (0, om.k)(mm),
+             am = await Pm.b.getShaderPacks(Tm, {
+               sort: xm ? om.g : mm.sort,
+               features: Qm ? [] : mm.withFeatures,
+               withoutFeatures: Qm ? [] : mm.withoutFeatures,
+               searchQuery: mm.searchQuery,
+               pageNumber: mm.pageNumber,
+               pageSize: Nm,
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L118-L131` → after: `L240-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L240-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L240-L253) · [Before (L118-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L118-L131)

```diff
-           console.error("Failed to get favourite shader packs", hh), Bh || Vh(new Set)
-         })), () => {
-           Bh = !0
-         }
-       }), [hh, bh]), {
-         isFavourite: hh => null === Bh ? null : Bh.has(hh),
-         toggle: function(bh) {
-           if (null === Bh || Oh.current.has(bh)) return;
-           Oh.current.add(bh);
-           const xh = !Bh.has(bh);
-           Zh(bh, xh), (xh ? kh.c.favouriteShaderPack(hh, bh) : kh.c.unfavouriteShaderPack(hh, bh)).catch((hh => {
-             console.error("Failed to change a favourite shader pack", hh), Zh(bh, !xh)
-           })).finally((() => {
-             Oh.current.delete(bh)
+           Xx.current === mm && (console.error("Failed to get shader packs", xm), Cm(null), xx(!0))
+         })).finally((() => {
+           Xx.current === mm && Hm(!1)
+         }))
+       }), [Ox, Tm, dm, Qx]);
+       const [cx, Kx] = (0, Xm.useState)(null), yx = null !== (Qm = null === (nm = ("listing" === (null === Lm || void 0 === Lm ? void 0 : Lm.kind) ? Lm.page.results : (null !== (xm = null === Lm || void 0 === Lm ? void 0 : Lm.packs) && void 0 !== xm ? xm : []).flatMap((mm => mm.l … [truncated]
+       (0, Xm.useEffect)((() => {
+         null !== yx && Kx(yx)
+       }), [yx]);
+       const ex = "mine" === im.section,
+         Fx = (0, om.n)(Tm),
+         bx = mm => {
+           "explore" !== im.section && (mm.stopPropagation(), mm.preventDefault(), Yx({
+             section: "explore"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L133-L428` → after: `L255-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L255-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/198.js#L255-L432) · [Before (L133-L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/198.js#L133-L428)

```diff
-         }
-       }
-     }
-   },
-   10815: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       A: () => oh,
-       E: () => Hh,
-       H: () => Yh,
-       I: () => Lh,
-       K: () => Wh,
-       O: () => gh,
-       R: () => ah,
-       V: () => Nh,
-       Z: () => Rh,
-       _: () => vh,
- ... (280 more removed lines; see GitHub link above)
+         };
+       return (0, rm.jsxs)("div", {
+         className: gm()("ShaderPackBrowse AnimFadeIn", (0, am.o)()),
+         children: [(0, rm.jsx)(em.e, {
+           padBack: !0,
+           onClick: gx,
+           children: nx
+         }), (0, rm.jsxs)("div", {
+           className: "ShaderPackBrowseHeader",
+           children: [(0, rm.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, rm.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: Zm("shaderPackListing:title")
+             }), (0, rm.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+ ... (162 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/199.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/199.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df)

#### 1. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L2)

```diff
- export const ids = [199, 206];
+ export const ids = [199];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L4-L6) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L4-L6)

```diff
-   45039: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       ShaderPackCategory: () => ob
+   11013: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => gm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L8-L192` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L8) · [Before (L8-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L8-L192)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1924),
-       kh = Bh(1467),
-       Oh = Bh(87),
-       vh = Bh(10883),
-       Zh = Bh(979),
-       Rh = Bh(6292),
-       nh = Bh(10913),
-       oh = Bh(10905),
-       Wh = Bh(10922),
-       Th = Bh(10911),
-       Hh = Bh(6275),
-       th = Bh(6304),
-       fh = Bh(7786),
-       Xh = Bh(10928),
-       Kh = Bh(10949),
- ... (169 more removed lines; see GitHub link above)
+     var am = Qm(1349),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L194-L271` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L10-L11) · [Before (L194-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L194-L271)

```diff
-       Uh = Bh(8612),
-       Ah = Bh(1835),
-       Mh = Bh(10869);
-     const Eh = {
-         ready: "shaderPack:statusReady",
-         readyAfterReload: "shaderPack:statusReadyAfterReload",
-         noWebGpu: "shaderPack:statusNoWebGpu",
-         offNoWebGpu: "shaderPack:statusOffNoWebGpu",
-         failed: "shaderPack:statusFailed",
-         failedRecheck: "shaderPack:statusFailedRecheck",
-         wrongApiVersion: "shaderPack:statusWrongApiVersion",
-         checking: "shaderPack:statusChecking",
-         unchecked: "shaderPack:statusUnchecked",
-         noCompiler: "shaderPack:statusNoCompiler"
-       },
-       uh = {
- ... (62 more removed lines; see GitHub link above)
+       Om = Qm(1469),
+       nm = Qm(1375);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L275-L375` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L15-L16) · [Before (L275-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L275-L375)

```diff
-         webGpuUsable: bh,
-         changePending: Bh,
-         t: xh
-       } = hh;
-       const Vh = function(hh) {
-         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return !1 !== hh || Ch.g ? bh ? "readyAfterReload" : "ready" : "offNoWebGpu"
-       }(bh, Bh);
-       return (0, dh.jsxs)("div", {
-         className: rh()("ShaderPackStatus", {
-           Ready: "ready" === Vh
-         }),
-         children: ["ready" === Vh && (0, dh.jsx)(Ah.b, {
-           name: "circle-check"
-         }), xh(Eh[Vh])]
-       })
- ... (85 more removed lines; see GitHub link above)
+         item: xm,
+         className: Qm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L379-L624` → after: `L20-L26`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L20-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L20-L26) · [Before (L379-L624)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L379-L624)

```diff
-       } = (0, kh.D)(), wh = Gh(jh()), [lh, Ch] = (0, xh.useState)(null), ih = Rb(th.shaderPackPresetV2ShowsLow) && null === lh, Lh = Rb(th.shaderPackPresetV2OffersLow), Ih = (0, xh.useRef)(!1);
-       (0, xh.useEffect)((() => {
-         ih && (Ih.current = !0)
-       }), [ih]);
-       const [ah, Nh] = (0, xh.useState)(null), [gh, Fh] = (0, xh.useState)(null), [sh, qh] = (0, xh.useState)(null), [zh] = (0, xh.useState)(Zh.m), [ch, Dh] = (0, xh.useState)(!1), [eh, Ph] = (0, xh.useState)(!0), [rh, Uh] = (0, xh.useState)(!1), Ah = (0, Vb.e)(), [Mh, Eh] = (0,  … [truncated]
-         loading: uh,
-         error: hb,
-         setError: kb,
-         onFiles: ob
-       } = (0, Sh.d)((async hh => {
-         const bh = await (0, vh.loadPageShaderPackCompiler)();
-         if (!bh) return void kb(mh("shaderPack:compilerUnavailable"));
-         Fh(bh);
-         const Bh = (0, nh.toStoredShaderPack)(hh, await (0, oh.i)(bh, hh.files));
-         await (0, nh.saveShaderPack)(Bh, bh) ? (Nh(null), Ch(Bh), Wb(lh, Bh, bh)) : kb(mh("shaderPack:saveFailed"))
-       }));
- ... (230 more removed lines; see GitHub link above)
+       } = (0, Om.A)();
+       return null === xm.renderId || xm.previewsOutdated ? (0, nm.jsx)("div", {
+         className: Xm()("ShaderPackPreviewsNotice", Qm),
+         children: (0, nm.jsx)("span", {
+           children: am(null === xm.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L627` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR29) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L29)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L29) · [Before (L627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L627)

```diff
-   10871: (hh, bh, Bh) => {
+   11025: (mm, xm, Qm) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L629-L630` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR31) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L31) · [Before (L629-L630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L629-L630)

```diff
-       b: () => th,
-       d: () => fh
+       b: () => cm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L632-L633` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR33) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L33) · [Before (L632-L633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L632-L633)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1326),
+     var am = Qm(1349),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L635-L643` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L35-L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L35-L38) · [Before (L635-L643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L635-L643)

```diff
-       Oh = Bh(8563),
-       vh = Bh(1937),
-       Zh = Bh(1835),
-       Rh = Bh(1467),
-       nh = Bh(10877),
-       oh = Bh(6666),
-       Wh = Bh(8606),
-       Th = Bh(8624),
-       Hh = Bh(1364);
+       Om = Qm(11011),
+       nm = Qm(1469),
+       gm = Qm(11007),
+       Ym = Qm(1375);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L647-L650` → after: `L42-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR42) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L42-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L42-L44) · [Before (L647-L650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L647-L650)

```diff
-         busy: bh,
-         disabled: Bh,
-         onFiles: xh,
-         footer: Vh
+         selected: xm,
+         onSelect: Qm,
+         imageUrl: am
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L654-L691` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR48) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L48-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L48-L69) · [Before (L654-L691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L654-L691)

```diff
-       } = (0, Rh.D)(), {
-         getRootProps: oh,
-         getInputProps: Wh,
-         isDragActive: th,
-         open: fh
-       } = (0, Oh.b)({
-         onDrop: xh,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: Bh
-       });
-       return (0, Hh.jsxs)("div", {
-         ...oh({
-           className: kh()("ShaderPackDropZone", {
-             ActiveDrag: th,
- ... (22 more removed lines; see GitHub link above)
+       } = (0, nm.A)();
+       return (0, Ym.jsx)("div", {
+         className: "ShaderPackViewPicker",
+         children: Om.K.map((mm => {
+           const Om = am(mm);
+           return (0, Ym.jsxs)("button", {
+             type: "button",
+             "aria-pressed": mm === xm,
+             className: Xm()("ShaderPackViewOption", {
+               Selected: mm === xm
+             }),
+             onClick: () => {
+               Qm(mm)
+             },
+             children: [null !== Om && (0, Ym.jsx)("img", {
+               src: Om,
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L693-L700` → after: `L71-L72`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L71-L72)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L71-L72) · [Before (L693-L700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L693-L700)

```diff
-           })]
-         }), Vh && (0, Hh.jsx)("div", {
-           className: "ShaderPackDropZoneFooter",
-           onDrop: hh => {
-             hh.preventDefault()
-           },
-           children: Vh
-         })]
+           }, mm)
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L727` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR76) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L76) · [Before (L727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L727)

```diff
-   10928: (hh, bh, Bh) => {
+   11018: (mm, xm, Qm) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L729` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR78) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L78-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L78-L80) · [Before (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L729)

```diff
-       e: () => Wh
+       c: () => ym,
+       d: () => Km,
+       g: () => em
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L731-L738` → after: `L82-L88`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR82) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L82-L88)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L82-L88) · [Before (L731-L738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L731-L738)

```diff
-     var xh = Bh(52),
-       Vh = Bh(10820),
-       kh = Bh(1467),
-       Oh = Bh(10815),
-       vh = Bh(1364);
-     const Zh = "\ue000",
-       Rh = "\ue001",
-       nh = new RegExp(`([${Zh}${Rh}])`);
+     var am = Qm(54),
+       Xm = Qm(11011),
+       Om = Qm(1994),
+       nm = Qm(11022),
+       gm = Qm(1394);
+     const Ym = "shaderPackListingView",
+       cm = "shaderPackListingFilterOpen";
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L740-L751` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR90) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L90-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L90-L93) · [Before (L740-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L740-L751)

```diff
-     function oh(hh) {
-       let {
-         href: bh,
-         text: Bh
-       } = hh;
-       return (0, vh.jsx)("a", {
-         className: "ShaderPackHelpLink",
-         href: bh,
-         target: "_blank",
-         rel: "noopener noreferrer",
-         children: Bh
-       })
+     function Km() {
+       var mm;
+       const [xm, Qm] = (0, nm.b)(Ym, Xm.K[0]);
+       return [null !== (mm = Xm.K.find((mm => mm === xm))) && void 0 !== mm ? mm : Xm.K[0], Qm]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L754-L757` → after: `L96-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR96) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L96-L100) · [Before (L754-L757)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L754-L757)

```diff
-     function Wh(hh) {
-       let {
-         className: bh
-       } = hh;
+     function ym() {
+       return (0, nm.b)(cm, !1)
+     }
+ 
+     function em() {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L759-L775` → after: `L102-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L102-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L102-L134) · [Before (L759-L775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L759-L775)

```diff
-         t: Bh
-       } = (0, kh.D)(), Wh = Bh("shaderPackListing:bloxdhubHelp", {
-         site: Zh,
-         docs: Rh
-       }).split(nh);
-       return (0, vh.jsx)("p", {
-         className: bh,
-         children: Wh.map(((hh, bh) => hh === Zh ? (0, vh.jsx)(oh, {
-           href: Vh.f,
-           text: Vh.d
-         }, bh) : hh === Rh ? (0, vh.jsx)(oh, {
-           href: Oh.c,
-           text: Bh("shaderPackListing:docsLinkText")
-         }, bh) : (0, vh.jsx)(xh.Fragment, {
-           children: hh
-         }, bh)))
- ... (1 more removed lines; see GitHub link above)
+         userContext: mm,
+         isUserContextUpdating: xm
+       } = (0, gm.d)(), [Qm, Xm] = (0, am.useState)(null), nm = (0, am.useRef)(new Set);
+ 
+       function Ym(mm, xm) {
+         Xm((Qm => {
+           const am = new Set(Qm);
+           return xm ? am.add(mm) : am.delete(mm), am
+         }))
+       }
+       return (0, am.useEffect)((() => {
+         if (xm) return;
+         let Qm = !1;
+         return Om.b.getFavouriteShaderPacks(mm).then((mm => {
+           Qm || Xm(new Set(mm))
+         })).catch((mm => {
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L778` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR137) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L137) · [Before (L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L778)

```diff
-   10815: (hh, bh, Bh) => {
+   11007: (mm, xm, Qm) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L781-L783` → after: `L140-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L140-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L140-L142) · [Before (L781-L783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L781-L783)

```diff
-       E: () => Hh,
-       H: () => Yh,
-       I: () => Lh,
+       C: () => Tm,
+       F: () => em,
+       G: () => Nm,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L787-L792` → after: `L147-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L147-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L147-L152) · [Before (L787-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L787-L792)

```diff
-       V: () => Nh,
-       Z: () => Rh,
-       _: () => vh,
-       bb: () => Jh,
-       c: () => Zh,
-       cb: () => Sh,
+       T: () => Gm,
+       X: () => fm,
+       Y: () => Dm,
+       ab: () => Sm,
+       d: () => Ym,
+       e: () => Vm,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L794-L796` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L154-L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L154-L155) · [Before (L794-L796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L794-L796)

```diff
-       gb: () => fh,
-       j: () => Ch,
-       kb: () => Qh,
+       h: () => Fm,
+       k: () => rm,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L798-L799` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L157-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L157-L158) · [Before (L798-L799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L798-L799)

```diff
-       p: () => ph,
-       s: () => nh,
+       r: () => dm,
+       t: () => wm,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L801` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L160) · [Before (L801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L801)

```diff
-       w: () => Fh
+       x: () => bm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L803-L807` → after: `L162-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L162-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L162-L166) · [Before (L803-L807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L803-L807)

```diff
-     var xh = Bh(10820),
-       Vh = Bh(395),
-       kh = Bh(7534),
-       Oh = Bh(7786);
-     const vh = `${Oh.g}/publish`,
+     var am = Qm(11011),
+       Xm = Qm(433),
+       Om = Qm(7712),
+       nm = Qm(7966);
+     const gm = `${nm.f}/publish`,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L811` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L170) · [Before (L811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L811)

```diff
-       return `${Oh.g}/${encodeURIComponent(hh)}`
+       return `${nm.f}/${encodeURIComponent(mm)}`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L858` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L217) · [Before (L858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L858)

```diff
-         vh = (null !== (bh = hh.get(mh)) && void 0 !== bh ? bh : ih).split(","),
+         gm = (null !== (xm = mm.get(tm)) && void 0 !== xm ? xm : km).split(","),
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L861-L866` → after: `L220-L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L220-L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L220-L225) · [Before (L861-L866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L861-L866)

```diff
-         section: "favourites" === Oh || "mine" === Oh ? Oh : "explore",
-         sort: null !== (Bh = xh.t.find((bh => bh === hh.get(Kh)))) && void 0 !== Bh ? Bh : Ch,
-         withFeatures: oh.filter((hh => vh.includes(hh) && !vh.includes(`-${hh}`))),
-         withoutFeatures: oh.filter((hh => vh.includes(`-${hh}`))),
-         searchQuery: (null === (Vh = hh.get(wh)) || void 0 === Vh ? void 0 : Vh.slice(0, xh.F)) || null,
-         pageNumber: (0, kh.f)(hh.get(kh.d)),
+         section: "favourites" === nm || "mine" === nm ? nm : "explore",
+         sort: null !== (Qm = am.D.find((xm => xm === mm.get(Pm)))) && void 0 !== Qm ? Qm : Zm,
+         withFeatures: ym.filter((mm => gm.includes(mm) && !gm.includes(`-${mm}`))),
+         withoutFeatures: ym.filter((mm => gm.includes(`-${mm}`))),
+         searchQuery: (null === (Xm = mm.get(Jm)) || void 0 === Xm ? void 0 : Xm.slice(0, am.R)) || null,
+         pageNumber: (0, Om.h)(mm.get(Om.e)),
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L874` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR233) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L233) · [Before (L874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L874)

```diff
-       (0, kh.j)(hh, Xh, "explore" === bh.section ? null : bh.section), (0, kh.j)(hh, Kh, bh.sort === Ch ? null : bh.sort), (0, kh.j)(hh, mh, xh === ih ? null : xh), (0, kh.j)(hh, wh, bh.searchQuery), (0, kh.j)(hh, lh, null !== (Bh = th(bh.banned)) && void 0 !== Bh ? Bh : null), ( … [truncated]
+       (0, Om.j)(mm, um, "explore" === xm.section ? null : xm.section), (0, Om.j)(mm, Pm, xm.sort === Zm ? null : xm.sort), (0, Om.j)(mm, tm, am === km ? null : am), (0, Om.j)(mm, Jm, xm.searchQuery), (0, Om.j)(mm, Am, null !== (Qm = Vm(xm.banned)) && void 0 !== Qm ? Qm : null), ( … [truncated]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L887` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L246) · [Before (L887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L887)

```diff
-       }), `${Oh.g}?${bh.toString()}`
+       }), `${nm.f}?${xm.toString()}`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L901` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L260) · [Before (L901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L901)

```diff
-         return "with" === Bh ? [bh] : "without" === Bh ? [`-${bh}`] : []
+         return "with" === Qm ? [xm] : "without" === Qm ? [`-${xm}`] : []
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L938` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L297) · [Before (L938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L938)

```diff
-         detail: (0, xh.j)(Oh.error) ? null : Oh.error
+         detail: (0, am.k)(nm.error) ? null : nm.error
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L967` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L326) · [Before (L967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L967)

```diff
-   10894: (hh, bh, Bh) => {
+   11022: (mm, xm, Qm) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L969-L970` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR328) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L328) · [Before (L969-L970)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L969-L970)

```diff
-       d: () => Oh,
-       shaderPackTextures: () => vh
+       b: () => Om
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L972-L974` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L330-L331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L330-L331) · [Before (L972-L974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L972-L974)

```diff
-     var xh = Bh(8616);
-     let Vh = null,
-       kh = null;
+     var am = Qm(54),
+       Xm = Qm(32);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L976-L1006` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR333) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L333) · [Before (L976-L1006)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L976-L1006)

```diff
-     function Oh() {
-       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: bh,
-           textureNameToIndex: Bh,
-           textureAnimationData: kh
-         } = hh;
-         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
-       })), kh
-     }
- 
-     function vh() {
-       if (null === Vh) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return Vh
-     }
-   },
- ... (15 more removed lines; see GitHub link above)
+     function Om(mm, xm) {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1008-L1097` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR335) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L335-L338)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L335-L338) · [Before (L1008-L1097)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L1008-L1097)

```diff
-       const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
-         xh = hh.errors.length > 0 && 0 === hh.moreErrors && hh.errors.every((hh => null !== hh.file && Rh.some((bh => hh.message.includes(bh))) && Bh.some((bh => bh.file === hh.file && bh.line === hh.line))));
-       return xh ? {
-         forWarnings: xh,
-         errors: Bh,
-         warnings: []
-       } : {
-         forWarnings: xh,
-         errors: hh.errors,
-         warnings: Bh
-       }
-     }
- 
-     function oh(hh, bh, Bh) {
-       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
-       return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
- ... (74 more removed lines; see GitHub link above)
+       const [Om, nm] = (0, am.useState)(null !== (Qm = Xm.f.getItem(mm)) && void 0 !== Qm ? Qm : xm);
+       return [Om, xm => {
+         Xm.f.setItem(mm, xm), nm(xm)
+       }]
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1100` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR341) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L341) · [Before (L1100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L1100)

```diff
-   10820: (hh, bh, Bh) => {
+   11011: (mm, xm, Qm) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1102-L1108` → after: `L343-L352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L343-L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L343-L352) · [Before (L1102-L1108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L1102-L1108)

```diff
-       C: () => Wh,
-       F: () => nh,
-       G: () => lh,
-       I: () => oh,
-       L: () => Rh,
-       d: () => th,
-       e: () => Xh,
+       D: () => Om,
+       H: () => gm,
+       J: () => nm,
+       K: () => am,
+       N: () => em,
+       R: () => Km,
+       T: () => Am,
+       W: () => ym,
+       Z: () => cm,
+       b: () => Vm,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1111-L1114` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR355) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L355-L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L355-L356) · [Before (L1111-L1114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L1111-L1114)

```diff
-       j: () => wh,
-       l: () => Hh,
-       m: () => ih,
-       n: () => Zh,
+       i: () => Fm,
+       k: () => Jm,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1118-L1119` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L360) · [Before (L1118-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L1118-L1119)

```diff
-       v: () => vh,
-       x: () => Oh,
+       w: () => Xm,
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1168` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L409) · [Before (L1168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L1168)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1179` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L420) · [Before (L1179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L1179)

```diff
-       return `shaderPacks/${hh}/${bh}.json`
+       return `shaderPacks/${mm}/${xm}.json`
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1183` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR424) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L424)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L424) · [Before (L1183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L1183)

```diff
-       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
+       return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L1187` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/199.js#L428) · [Before (L1187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/199.js#L1187)

```diff
-       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
+       return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/200.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/200.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L2)

```diff
- export const ids = [200];
+ export const ids = [200, 207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L4-L6) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L4-L7)

```diff
-   44330: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Th,
-       installListedShaderPack: () => Wh
+   44990: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       ShaderPackCategory: () => yx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L9-L27` → after: `L8-L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L8-L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L8-L69) · [Before (L9-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L9-L27)

```diff
-     var xh = Bh(10820),
-       Vh = Bh(8616),
-       kh = Bh(1473),
-       Oh = Bh(10883),
-       vh = Bh(8612),
-       Zh = Bh(6292),
-       Rh = Bh(6304),
-       nh = Bh(10913),
-       oh = Bh(10905);
-     async function Wh(hh) {
-       const bh = await (0, Oh.loadPageShaderPackCompiler)();
-       if (null === bh) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const Bh = await Th(hh, bh);
- ... (3 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(1934),
+       Om = Qm(16),
+       nm = Qm(1469),
+       gm = Qm(89),
+       Ym = Qm(11064),
+       cm = Qm(989),
+       Km = Qm(6493),
+       ym = Qm(11093),
+       em = Qm(11082),
+       Fm = Qm(11097),
+       bm = Qm(11086),
+       Vm = Qm(6464),
+       Dm = Qm(6511),
+       um = Qm(7966),
+       Pm = Qm(11101),
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L30-L31` → after: `L110-L132`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L110-L132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L110-L132) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L30-L31)

```diff
-     async function Th(hh, bh) {
-       const Bh = await async function(hh) {
+     var hm = Qm(11048),
+       Um = Qm(2014),
+       Nm = Qm(2007),
+       wm = Qm(2695),
+       Im = Qm(2162),
+       Em = Qm(1351),
+       Bm = Qm(1361),
+       pm = Qm(102),
+       lm = Qm(10909);
+ 
+     function Mm() {
+       const {
+         gameState: mm
+       } = (0, Om.s)(["gameState"]);
+       return "landingPage" === mm || "studio" === mm ? "inPlace" : gm.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+     }
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L33-L35` → after: `L134-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L134-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L134-L405) · [Before (L33-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L33-L35)

```diff
-           packId: bh,
-           sourceHash: Bh
-         } = hh;
+           returnPath: Qm = `${mm}${xm}`,
+           leavesGame: am = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         (0, um.c)(Qm, !am && (0, Bm.q)(Em.d.stack())), (0, Im.k)()
+       }
+     }
+ 
+     function Wm(mm) {
+       const xm = im(),
+         Qm = (0, Nm.useNavigatePreserveSearch)(),
+         Xm = (0, am.useRef)(!1);
+       return am => {
+         if ("newTab" !== mm) return "inPlace" === mm ? (xm(), void Qm(am)) : void(Xm.current || (Xm.current = !0, async function() {
+           const mm = "shaderPackListing:leaveGameToBrowse";
+           return wm.gameBridge.latest("connectedGame").replay ? (0, lm.c)(mm) : (0, lm.e)(mm)
+         }().then((mm => {
+ ... (256 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L37-L44` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L407) · [Before (L37-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L37-L44)

```diff
-           const hh = await fetch(`${kh.clientSideServerUrls.s3Url}/${(0,xh.G)(bh,Bh)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!hh.ok) return console.error(`Failed to download shader pack ${bh} (${hh.status})`), null;
-           const Vh = await hh.json();
-           return "object" !== typeof Vh || null === Vh ? (console.error(`Shader pack ${bh}'s source isn't an object`), null) : Vh
+           await xm()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L46` → after: `L409-L411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR409) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L409-L411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L409-L411) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L46)

```diff
-           return console.error(`Failed to download shader pack ${bh}`, Vh), null
+           console.error("Failed to change the shader pack", Qm), ex(Jm("shaderPack:unexpectedError"))
+         } finally {
+           Lm(!1), xx(null)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L48-L55` → after: `L413-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR413) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L413-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L413-L579) · [Before (L48-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L48-L55)

```diff
-       }(hh);
-       if (null === Bh) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: Oh,
-         keepCircleShadows: Zh
+       }(0, am.useEffect)((() => {
+         let mm = !1;
+         return async function() {
+           const xm = (0, gm.hasUsableWebGpuAdapter)(),
+             [Qm, am] = await Promise.all([(0, Fm.d)(), (0, ym.loadOwnShaderPack)()]);
+           if (mm) return;
+           km(Qm), wm(am), Rm(!0), Lm(!1);
+           const Xm = null !== Qm ? (0, Ym.loadPageShaderPackCompiler)() : null,
+             Om = await xm;
+           if (mm) return;
+           pm(Om), Om || (0, Yx.d)().then((xm => {
+             mm || qm(xm)
+           }));
+           const nm = await Xm;
+           if (mm) return;
+           if (Em(nm), null === Qm || null === nm) return;
+ ... (151 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L57-L74` → after: `L581-L673`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR581) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L581-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L581-L673) · [Before (L57-L74)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L57-L74)

```diff
-       if (!(0, vh.k)(Oh)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const Rh = (0, Vh.s)(Bh.files);
-       if ("string" === typeof Rh) return console.error(`A listed shader pack breaks the pack rules: ${Rh}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const Wh = await (0, oh.i)(bh, Rh);
-       if (!1 === (null === Wh || void 0 === Wh ? void 0 : Wh.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const Th = {
-         manifest: (0, xh.l)(hh, {
- ... (2 more removed lines; see GitHub link above)
+       return (0, Om.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [xm.map(((mm, xm) => {
+           const Qm = (0, Xm.f)(mm),
+             gm = function(mm, xm) {
+               const Qm = (0, Xm.d)(null !== mm && void 0 !== mm ? mm : []);
+               if (0 === Qm.length) return null;
+               return Qm.map((mm => mm.map((mm => xm(nm[mm]))).join(", "))).join("; ")
+             }(mm.variants, am);
+           return (0, Om.jsxs)("li", {
+             children: [Qm && (0, Om.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: Qm
+             }), mm.message, gm && (0, Om.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: am("shaderPack:onlyIn", {
+ ... (77 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L76-L77` → after: `L675-L709`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR675) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L675-L709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L675-L709) · [Before (L76-L77)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L76-L77)

```diff
-         files: Rh
-       };
+         children: [(0, bm.jsx)("input", {
+           ...em({
+             webkitdirectory: "true"
+           })
+         }), (0, bm.jsxs)("div", {
+           className: "ShaderPackDropZoneBody",
+           children: [xm && (0, bm.jsx)(gm.c, {}), !xm && (0, bm.jsxs)(bm.Fragment, {
+             children: [(0, bm.jsx)("div", {
+               className: "ShaderPackDropZoneIcon",
+               children: (0, bm.jsx)(Ym.d, {
+                 name: "up-from-bracket"
+               })
+             }), (0, bm.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: Km((0, Fm.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+             }), (0, bm.jsx)(Fm.c, {
+ ... (19 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L79-L83` → after: `L711-L725`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L711-L725)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L711-L725) · [Before (L79-L83)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L79-L83)

```diff
-         kind: "loaded",
-         stored: (0, nh.toStoredShaderPack)(Th, Wh, {
-           packId: hh.packId,
-           sourceHash: hh.sourceHash
-         })
+         loading: Qm,
+         error: Om,
+         setError: nm,
+         onFiles: async function(Qm) {
+           if (!gm.current) {
+             gm.current = !0, Xm(!0), nm(null);
+             try {
+               await mm(await (0, Km.d)(Qm))
+             } catch (am) {
+               am instanceof ym.c ? nm((0, em.i)(xm, am.translationKey, am.params)) : (console.error("Failed to load the shader pack", am), nm(xm("shaderPack:unexpectedError")))
+             } finally {
+               gm.current = !1, Xm(!1)
+             }
+           }
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L87` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L729) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L87)

```diff
-   55191: (hh, bh, Bh) => {
+   11101: (mm, xm, Qm) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L89` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L731) · [Before (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L89)

```diff
-       followListingUpdates: () => Hh
+       e: () => em
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L91-L182` → after: `L733-L777`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L733-L777)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L733-L777) · [Before (L91-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L91-L182)

```diff
-     var xh = Bh(119),
-       Vh = Bh(19),
-       kh = Bh(1965),
-       Oh = Bh(1391),
-       vh = Bh(10883),
-       Zh = Bh(8612),
-       Rh = Bh(6292),
-       nh = Bh(44330),
-       oh = Bh(10913),
-       Wh = Bh(10922);
-     const Th = ["apiVersion", "invalid", "errors"];
-     async function Hh(hh, bh) {
-       const Bh = await Oh.userContextManager.getCurrentUserContext(),
-         Hh = await kh.c.getShaderPackVersions(Bh, [bh.packId]),
-         th = function(hh, bh, Bh) {
-           var xh;
- ... (76 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(11011),
+       Om = Qm(1469),
+       nm = Qm(11007),
+       gm = Qm(1375);
+     const Ym = "\ue000",
+       cm = "\ue001",
+       Km = new RegExp(`([${Ym}${cm}])`);
+ 
+     function ym(mm) {
+       let {
+         href: xm,
+         text: Qm
+       } = mm;
+       return (0, gm.jsx)("a", {
+         className: "ShaderPackHelpLink",
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L185` → after: `L780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L780) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L185)

```diff
-   10905: (hh, bh, Bh) => {
+   11007: (mm, xm, Qm) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L189` → after: `L798-L998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L798-L998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L798-L998) · [Before (L189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L189)

```diff
-       i: () => oh
+       k: () => rm,
+       n: () => Km,
+       r: () => dm,
+       t: () => wm,
+       v: () => ym,
+       x: () => bm
+     });
+     var am = Qm(11011),
+       Xm = Qm(433),
+       Om = Qm(7712),
+       nm = Qm(7966);
+     const gm = `${nm.f}/publish`,
+       Ym = "/docs/shaders";
+ 
+     function cm(mm) {
+       return `${nm.f}/${encodeURIComponent(mm)}`
+ ... (185 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L191-L195` → after: `L1000-L1004`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1000-L1004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1000-L1004) · [Before (L191-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L191-L195)

```diff
-     var xh = Bh(6306),
-       Vh = Bh(10911),
-       kh = Bh(10913),
-       Oh = Bh(10894),
-       vh = Bh(765);
+     var am = Qm(6520),
+       Xm = Qm(11086),
+       Om = Qm(11093),
+       nm = Qm(11074),
+       gm = Qm(774);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L201` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1010) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1010) · [Before (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L201)

```diff
-       const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
+       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L215-L216` → after: `L1024-L1025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1024-L1025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1024-L1025) · [Before (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L215-L216)

```diff
-       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
-       return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
+       return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L222` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1031) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1031) · [Before (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L222)

```diff
-         return (0, vh.e)(hh, "validate the shader pack")
+         return (0, gm.c)(mm, "validate the shader pack")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L225` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1034) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1034)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1034) · [Before (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L225)

```diff
-       if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
+       if (void 0 !== Qm && (0, am.x)(Qm)) return bm(mm, [], xm);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L258` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1067) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1067) · [Before (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L258)

```diff
-         return Zh ? null : Hh(hh, hh.uG(Bh.flat()), bh)
+         return Ym ? null : bm(mm, mm.qB(Qm.flat()), xm)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L267` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1076) · [Before (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L267)

```diff
-       let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
+       let Ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => xm.jB((0, Om.storedShaderPackFiles)(mm), (0, nm.shaderPackTextures)());
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L269` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1078) · [Before (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L269)

```diff
-       const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
+       const cm = await em(xm, Ym(), (0, Xm.shippedPresetOf)(mm), (0, gm.I)());
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L274` → after: `L1083`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1083) · [Before (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L274)

```diff
-           validation: nh ? Rh : {
+           validation: Km ? cm : {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L293` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1102)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1102) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L293)

```diff
-   10820: (hh, bh, Bh) => {
+   11011: (mm, xm, Qm) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L295-L301` → after: `L1104-L1113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1104-L1113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1104-L1113) · [Before (L295-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L295-L301)

```diff
-       C: () => Wh,
-       F: () => nh,
-       G: () => lh,
-       I: () => oh,
-       L: () => Rh,
-       d: () => th,
-       e: () => Xh,
+       D: () => Om,
+       H: () => gm,
+       J: () => nm,
+       K: () => am,
+       N: () => em,
+       R: () => Km,
+       T: () => Am,
+       W: () => ym,
+       Z: () => cm,
+       b: () => Vm,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L304-L307` → after: `L1116-L1117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1116) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1116-L1117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1116-L1117) · [Before (L304-L307)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L304-L307)

```diff
-       j: () => wh,
-       l: () => Hh,
-       m: () => ih,
-       n: () => Zh,
+       i: () => Fm,
+       k: () => Jm,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L311-L312` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1121) · [Before (L311-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L311-L312)

```diff
-       v: () => vh,
-       x: () => Oh,
+       w: () => Xm,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L361` → after: `L1170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1170) · [Before (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L361)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L372` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1181) · [Before (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L372)

```diff
-       return `shaderPacks/${hh}/${bh}.json`
+       return `shaderPacks/${mm}/${xm}.json`
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L376` → after: `L1185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1185) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L376)

```diff
-       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
+       return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L380` → after: `L1189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR1189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L1189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/200.js#L1189) · [Before (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/200.js#L380)

```diff
-       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
+       return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/201.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/201.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L4) · [Before (L4-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L90)

```diff
-   55182: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       startHarnessShaderPack: () => oh
-     });
-     var xh = Bh(10820),
-       Vh = Bh(8616),
-       kh = Bh(6322),
-       Oh = Bh(10883),
-       vh = Bh(8612),
-       Zh = Bh(42699),
-       Rh = Bh(10894),
-       nh = Bh(10905);
-     async function oh(hh, bh) {
-       const {
-         stored: Bh,
-         info: oh
- ... (71 more removed lines; see GitHub link above)
+   44316: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L93-L94` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L7) · [Before (L93-L94)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L93-L94)

```diff
-       h: () => Th,
-       i: () => oh
+       installListedShaderPack: () => em
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L96-L100` → after: `L9-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L9-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L9-L195) · [Before (L96-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L96-L100)

```diff
-     var xh = Bh(6306),
-       Vh = Bh(10911),
-       kh = Bh(10913),
-       Oh = Bh(10894),
-       vh = Bh(765);
+     var am = Qm(11011),
+       Xm = Qm(8762),
+       Om = Qm(1485),
+       nm = Qm(11064),
+       gm = Qm(8753),
+       Ym = Qm(6493),
+       cm = Qm(6511),
+       Km = Qm(11093),
+       ym = Qm(11082);
+     async function em(mm) {
+       const xm = await (0, nm.loadPageShaderPackCompiler)();
+       if (null === xm) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Qm = await Fm(mm, xm);
+ ... (171 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L106` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L201) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L106)

```diff
-       const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
+       const Qm = null !== (xm = mm.warnings) && void 0 !== xm ? xm : [],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L120-L121` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L215-L216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L215-L216) · [Before (L120-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L120-L121)

```diff
-       let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
-       return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gm.I)();
+       return em(mm, mm.jB(xm, (0, nm.shaderPackTextures)()), Qm, am)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L127` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R222) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L222) · [Before (L127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L127)

```diff
-         return (0, vh.e)(hh, "validate the shader pack")
+         return (0, gm.c)(mm, "validate the shader pack")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L130` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L225) · [Before (L130)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L130)

```diff
-       if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
+       if (void 0 !== Qm && (0, am.x)(Qm)) return bm(mm, [], xm);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L163` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L258) · [Before (L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L163)

```diff
-         return Zh ? null : Hh(hh, hh.uG(Bh.flat()), bh)
+         return Ym ? null : bm(mm, mm.qB(Qm.flat()), xm)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L172` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L267) · [Before (L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L172)

```diff
-       let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
+       let Ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => xm.jB((0, Om.storedShaderPackFiles)(mm), (0, nm.shaderPackTextures)());
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L174` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L269) · [Before (L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L174)

```diff
-       const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
+       const cm = await em(xm, Ym(), (0, Xm.shippedPresetOf)(mm), (0, gm.I)());
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L179` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L274) · [Before (L179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L179)

```diff
-           validation: nh ? Rh : {
+           validation: Km ? cm : {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L198` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R293) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L293) · [Before (L198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L198)

```diff
-   10820: (hh, bh, Bh) => {
+   11011: (mm, xm, Qm) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L200-L206` → after: `L295-L304`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R295) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L295-L304)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L295-L304) · [Before (L200-L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L200-L206)

```diff
-       C: () => Wh,
-       F: () => nh,
-       G: () => lh,
-       I: () => oh,
-       L: () => Rh,
-       d: () => th,
-       e: () => Xh,
+       D: () => Om,
+       H: () => gm,
+       J: () => nm,
+       K: () => am,
+       N: () => em,
+       R: () => Km,
+       T: () => Am,
+       W: () => ym,
+       Z: () => cm,
+       b: () => Vm,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L209-L212` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R307) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L307-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L307-L308) · [Before (L209-L212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L209-L212)

```diff
-       j: () => wh,
-       l: () => Hh,
-       m: () => ih,
-       n: () => Zh,
+       i: () => Fm,
+       k: () => Jm,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L216-L217` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L312) · [Before (L216-L217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L216-L217)

```diff
-       v: () => vh,
-       x: () => Oh,
+       w: () => Xm,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L266` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L361) · [Before (L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L266)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L277` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L372) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L277)

```diff
-       return `shaderPacks/${hh}/${bh}.json`
+       return `shaderPacks/${mm}/${xm}.json`
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L281` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R376) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L376) · [Before (L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L281)

```diff
-       return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
+       return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L285` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/201.js#L380) · [Before (L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/201.js#L285)

```diff
-       return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
+       return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/202.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/202.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783)

#### 1. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/202.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/202.js#L2)

```diff
- export const ids = [202, 210];
+ export const ids = [202];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/202.js#L4-L6) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/202.js#L4-L12)

```diff
-   10911: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       SHADER_PACK_PRESETS: () => Zh,
-       isShaderPackPreset: () => Rh,
-       loadShaderPackPreset: () => oh,
-       shippedPresetOf: () => nh,
-       toStoredPreset: () => Wh,
-       turnOffFailedPreset: () => Hh,
-       withCurrentPreset: () => Th
+   55013: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       startHarnessShaderPack: () => ym
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L14-L28` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L8-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/202.js#L8-L16) · [Before (L14-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/202.js#L14-L28)

```diff
-     var xh = Bh(10877),
-       Vh = Bh(10913),
-       kh = Bh(10922),
-       Oh = Bh(1204),
-       vh = Bh(6306);
-     const Zh = ["low", "high", "ultra"];
- 
-     function Rh(hh) {
-       return Zh.includes(hh)
-     }
- 
-     function nh(hh) {
-       return Rh(hh.preset) ? hh.preset : void 0
-     }
-     async function oh(hh) {
+     var am = Qm(11011),
+       Xm = Qm(8762),
+       Om = Qm(6538),
+       nm = Qm(11064),
+       gm = Qm(8753),
+       Ym = Qm(42585),
+       cm = Qm(11074),
+       Km = Qm(11082);
+     async function ym(mm, xm) {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L30-L32` → after: `L18-L184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L18-L184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/202.js#L18-L184) · [Before (L30-L32)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/202.js#L30-L32)

```diff
-         PRESET_SOURCES: bh
-       } = await Bh.e(341).then((() => Bh(44324)));
-       return (0, xh.d)(bh[hh])
+         stored: Qm,
+         info: ym
+       } = await async function(mm, xm) {
+         const Qm = await async function(mm) {
+           const xm = await fetch(mm);
+           if (!xm.ok) throw new Error(`Couldn't fetch the shader pack at ${mm}: HTTP ${xm.status}`);
+           const Qm = await xm.json();
+           if (!(0, am.i)(Qm)) throw new Error(`The shader pack at ${mm} isn't a shader pack listing source`);
+           return Qm
+         }(mm);
+         if (!(0, gm.j)(Qm.apiVersion)) throw new Error(`The pack is for shader pack API version ${Qm.apiVersion}; this build runs version ${gm.d}`);
+         const Ym = {
+             manifest: {
+               apiVersion: Qm.apiVersion,
+               name: Qm.name,
+               author: Qm.author,
+ ... (151 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L37-L73` → after: `L189-L238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L189-L238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/202.js#L189-L238) · [Before (L37-L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/202.js#L37-L73)

```diff
-         ...(0, Vh.toStoredShaderPack)(hh, bh),
-         preset: Bh
-       }
-     }
-     async function Th(hh, bh) {
-       if (!Rh(hh.preset)) return hh;
-       const Bh = await th(hh.preset);
-       return null === Bh || fh(hh, Bh) && !(0, vh.s)(hh.validation) ? hh : await (0, Vh.replaceShaderPack)(hh, Bh, bh) ? Bh : (console.warn("Didn't update the shader pack preset: the stored pack changed or couldn't be written"), hh)
-     }
-     async function Hh(hh) {
-       var bh, Bh;
-       if (!Rh(hh.preset)) return;
-       const xh = null !== (0, vh.o)(hh),
-         Zh = xh ? await th(hh.preset) : null,
-         nh = await (0, kh.e)(!0);
-       if ((null === nh || void 0 === nh ? void 0 : nh.preset) !== hh.preset) return;
- ... (21 more removed lines; see GitHub link above)
+         headerVersion: (0, Om.pageShaderPackValidationVersion)(mm),
+         ok: 0 === xm.length,
+         errors: xm.slice(0, Ym),
+         moreErrors: Math.max(0, xm.length - Ym),
+         offInStrict: Qm.offInStrict,
+         warnings: Qm.warnings
+       }
+     }
+   },
+   11011: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       D: () => Om,
+       H: () => gm,
+       J: () => nm,
+       K: () => am,
+       N: () => em,
+ ... (34 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L76-L197` → after: `L241-L253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L241-L253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/202.js#L241-L253) · [Before (L76-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/202.js#L76-L197)

```diff
-       const Bh = Object.keys(hh.files);
-       return JSON.stringify(hh.manifest) === JSON.stringify(bh.manifest) && Bh.length === Object.keys(bh.files).length && Bh.every((Bh => Object.hasOwn(bh.files, Bh) && hh.files[Bh] === bh.files[Bh]))
-     }
-   },
-   10877: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Rh,
-       d: () => nh
-     });
-     var xh = Bh(8616),
-       Vh = Bh(8612),
-       kh = Bh(6666);
-     const Oh = 33554432,
-       vh = 1024,
-       Zh = 65536;
-     async function Rh(hh) {
- ... (106 more removed lines; see GitHub link above)
+       return mm.slice(0, xm).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Km = 64,
+       ym = 512,
+       em = 18e5;
+ 
+     function Fm(mm) {
+       const xm = mm,
+         Qm = null === xm || void 0 === xm ? void 0 : xm.files;
+       return "number" === typeof(null === xm || void 0 === xm ? void 0 : xm.apiVersion) && "string" === typeof xm.name && (null === xm.author || "string" === typeof xm.author) && (void 0 === xm.keepCircleShadows || "boolean" === typeof xm.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function bm(mm, xm) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L199-L201` → after: `L255-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R255) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L255-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/202.js#L255-L273) · [Before (L199-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/202.js#L199-L201)

```diff
-         manifest: Rh,
-         files: Th
-       }
+         apiVersion: xm.apiVersion,
+         name: mm.name,
+         author: mm.ownerName,
+         description: mm.description || null,
+         keepCircleShadows: !0 === xm.keepCircleShadows
+       }
+     }
+     const Vm = "Bloxdhub",
+       Dm = "https://bloxdhub.com/shaders";
+ 
+     function um(mm) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(mm)}`
+     }
+     const Pm = "Screenshot generation failed.",
+       tm = "Its screenshots couldn't be generated:";
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L205-L391` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L277-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/202.js#L277-L285) · [Before (L205-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/202.js#L205-L391)

```diff
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(hh)
-       } catch (Bh) {
-         throw new kh.e("shaderPack:loadNotUtf8", {
-           path: bh
-         }, {
-           cause: Bh
-         })
-       }
-     }
-   },
-   10913: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       forgetOwnShaderPack: () => lh,
- ... (171 more removed lines; see GitHub link above)
+       return `shaderPacks/${mm}/${xm}.json`
+     }
+ 
+     function Zm(mm, xm, Qm, am) {
+       return null === xm.renderId ? km(mm, xm.baselineVersion, Qm, am) : `${mm}/${function(mm,xm,Qm,am){return`shaderPacks/${mm}/${xm}/${Qm}-${am}.webp`}(xm.packId,xm.renderId,Qm,am)}`
+     }
+ 
+     function km(mm, xm, Qm, am) {
+       return `${mm}/${function(mm,xm,Qm){return`shaderPacks/baseline/${mm}/${xm}-${Qm}.webp`}(xm,Qm,am)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/203.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/203.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [203];
+ export const ids = [203, 211];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/203.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/203.js#L4)

```diff
-   10883: (hh, bh, Bh) => {
+   11086: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L6-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/203.js#L6-L12) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/203.js#L6)

```diff
-       loadPageShaderPackCompiler: () => Hb
+       SHADER_PACK_PRESETS: () => Ym,
+       isShaderPackPreset: () => cm,
+       loadShaderPackPreset: () => ym,
+       shippedPresetOf: () => Km,
+       toStoredPreset: () => em,
+       turnOffFailedPreset: () => bm,
+       withCurrentPreset: () => Fm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L8` → after: `L14-L218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L14-L218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/203.js#L14-L218) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/203.js#L8)

```diff
-     var xh = {};
+     var am = Qm(11055),
+       Xm = Qm(11093),
+       Om = Qm(11097),
+       nm = Qm(1210),
+       gm = Qm(6520);
+     const Ym = ["low", "high", "ultra"];
+ 
+     function cm(mm) {
+       return Ym.includes(mm)
+     }
+ 
+     function Km(mm) {
+       return cm(mm.preset) ? mm.preset : void 0
+     }
+     async function ym(mm) {
+       const {
+ ... (189 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L10-L23` → after: `L220-L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L220-L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/203.js#L220-L236) · [Before (L10-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/203.js#L10-L23)

```diff
-       ahh: () => Vh,
-       rG: () => kh,
-       default: () => yh,
-       kBh: () => Oh,
-       OBh: () => vh,
-       initSync: () => Gh,
-       MB: () => Zh,
-       uG: () => Rh,
-       vBh: () => nh,
-       ZBh: () => oh,
-       yN: () => Wh,
-       RBh: () => Th,
-       Qq: () => Hh,
-       nBh: () => th
+       forgetOwnShaderPack: () => Am,
+       forgetShaderPackActiveHint: () => Um,
+       isOtherApiVersion: () => sm,
+       isShaderPackActive: () => rm,
+       loadOwnShaderPack: () => Jm,
+       pageShaderPackValidationVersion: () => Gm,
+       reconcileStoredShaderPackHint: () => hm,
+       removeShaderPack: () => Sm,
+       removeShaderPackIf: () => Tm,
+       replaceShaderPack: () => Zm,
+       restoreOwnShaderPack: () => tm,
+       saveShaderPack: () => um,
+       shaderPackNeedsCheck: () => fm,
+       storedPackOutcome: () => dm,
+       storedShaderPackFiles: () => bm,
+       switchShaderPack: () => Pm,
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L25-L44` → after: `L238-L255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L238-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/203.js#L238-L255) · [Before (L25-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/203.js#L25-L44)

```diff
-     class Vh {
-       static __wrap(hh) {
-         const bh = Object.create(Vh.prototype);
-         return bh.__wbg_ptr = hh, Xh.register(bh, bh.__wbg_ptr, bh), bh
-       }
-       __destroy_into_raw() {
-         const hh = this.__wbg_ptr;
-         return this.__wbg_ptr = 0, Xh.unregister(this), hh
-       }
-       free() {
-         const hh = this.__destroy_into_raw();
-         Dh.Hlti(hh, 0)
-       }
-       get oBh() {
-         let hh, bh;
-         try {
- ... (4 more removed lines; see GitHub link above)
+     var am = Qm(8762),
+       Xm = Qm(8753),
+       Om = Qm(32),
+       nm = Qm(6520),
+       gm = Qm(1067),
+       Ym = Qm(6464),
+       cm = Qm(11097),
+       Km = Qm(11074);
+     const ym = "shaderPackOwn";
+     let em = null;
+ 
+     function Fm(mm, xm, Qm) {
+       return {
+         manifest: mm.manifest,
+         files: (0, am.v)(mm.files),
+         validation: xm,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L47-L131` → after: `L258-L296`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L258-L296)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/203.js#L258-L296) · [Before (L47-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/203.js#L47-L131)

```diff
-       get features() {
-         const hh = Dh.Q89s(this.__wbg_ptr);
-         var bh = mh(hh[0], hh[1]);
-         return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
-       }
-       get hooks() {
-         const hh = Dh.zC6m(this.__wbg_ptr);
-         var bh = wh(hh[0], hh[1]).slice();
-         return Dh.gtt1(hh[0], 1 * hh[1], 1), bh
-       }
-       mapValidationMessage(hh, bh, Bh, xh, Vh) {
-         let kh, Oh;
-         try {
-           const Rh = Dh.A7pO(this.__wbg_ptr, hh, bh, Bh, Kh(xh), Kh(Vh));
-           var vh = Rh[0],
-             Zh = Rh[1];
- ... (69 more removed lines; see GitHub link above)
+     }
+ 
+     function bm(mm) {
+       return Object.keys(mm.files).map((xm => ({
+         path: xm,
+         source: mm.files[xm]
+       })))
+     }
+     let Vm = Promise.resolve();
+ 
+     function Dm(mm) {
+       const xm = Vm.then(mm);
+       return Vm = xm.catch((() => {})), xm
+     }
+ 
+     function um(mm, xm) {
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L135-L137` → after: `L300-L313`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L300-L313)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/203.js#L300-L313) · [Before (L135-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/203.js#L135-L137)

```diff
-       const hh = Dh.gXAt();
-       var bh = mh(hh[0], hh[1]);
-       return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
+       return Dm((async () => {
+         await Om.e.removeItem(ym)
+       }))
+     }
+ 
+     function Zm(mm, xm, Qm) {
+       return Dm((async () => JSON.stringify(await (0, cm.d)()) === JSON.stringify(mm) && (null === xm ? (await om(), !0) : km(xm, Qm))))
+     }
+     async function km(mm, xm) {
+       const Qm = await Om.e.setItem(cm.b, mm);
+       return Qm && Nm(mm, xm), Qm
+     }
+     async function om() {
+       await Om.e.removeItem(cm.b), (0, gm.k)(null)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L141-L143` → after: `L317-L381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L317-L381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/203.js#L317-L381) · [Before (L141-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/203.js#L141-L143)

```diff
-       const hh = Dh.mRhr();
-       var bh = mh(hh[0], hh[1]);
-       return Dh.gtt1(hh[0], 4 * hh[1], 4), bh
+       return Dm(om)
+     }
+ 
+     function Tm(mm) {
+       return Dm((async () => {
+         const xm = await (0, cm.d)(!0);
+         return !(null === xm || !mm(xm)) && (await om(), !0)
+       }))
+     }
+ 
+     function rm(mm, xm) {
+       return "active" === dm(mm, xm).kind
+     }
+ 
+     function dm(mm, xm) {
+       var Qm;
+ ... (49 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L147-L768` → after: `L385-L391`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L385-L391)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/203.js#L385-L391) · [Before (L147-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/203.js#L147-L768)

```diff
-       Dh.Xyaf()
-     }
- 
-     function Rh(hh, bh, Bh, xh, Vh) {
-       let kh, Oh;
-       try {
-         const Rh = ah(hh, Dh.wQ2i),
-           nh = jh,
-           oh = Sh(bh, Dh.wQ2i),
-           Wh = jh,
-           Th = ah(Bh, Dh.wQ2i),
-           Hh = jh,
-           th = Sh(xh, Dh.wQ2i),
-           fh = jh,
-           Xh = function(hh, bh) {
-             const Bh = bh(1 * hh.length, 1) >>> 0;
- ... (606 more removed lines; see GitHub link above)
+       return Dm((async () => {
+         (0, gm.k)(null)
+       }))
+     }
+ 
+     function Nm(mm, xm) {
+       null !== mm && rm(mm, xm) && !(0, Ym.shaderPackPresetTestStopsForcing)(mm) ? (0, gm.k)(null !== (0, nm.n)(mm) ? "builtIn" : "active") : (0, gm.k)(null)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/204.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/204.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L2)

```diff
- export const ids = [204, 304];
+ export const ids = [204];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L4)

```diff
-   41994: (hh, bh, Bh) => {
+   11064: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L6) · [Before (L6-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L6-L10)

```diff
-       CAPPED_COUNTS_VISIT_CAP: () => kh,
-       reportCappedWasmFailure: () => Zh,
-       reportUncappedWasmFailure: () => vh,
-       reportWasmCrash: () => Vh,
-       reportWasmFailure: () => Oh
+       loadPageShaderPackCompiler: () => bx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L12-L15` → after: `L8-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L8-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L8-L111) · [Before (L12-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L12-L15)

```diff
-     var xh = Bh(2419);
- 
-     function Vh(hh) {
-       (0, xh.reportClientError)("wasm_load", hh.message, hh.code)
+     var am = {};
+     Qm.r(am), Qm.d(am, {
+       v_: () => Xm,
+       jB: () => Om,
+       default: () => jm,
+       axm: () => nm,
+       Xxm: () => gm,
+       initSync: () => Wm,
+       XQ: () => Ym,
+       qB: () => cm,
+       Oxm: () => Km,
+       nxm: () => ym,
+       WU: () => em,
+       gxm: () => Fm,
+       oN: () => bm,
+       Yxm: () => Vm
+ ... (88 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L19-L22` → after: `L114-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L114-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L114-L131) · [Before (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L19-L22)

```diff
-     function Oh(hh, bh, Bh, Vh) {
-       (0, xh.reportClientError)(hh, bh, Bh, !1, xh.MAX_ERRORS_PER_VISIT, {
-         context: Vh
-       })
+     function Om(mm, xm, Qm, am, Om, nm, gm) {
+       const Ym = hm(mm, lm.mICS),
+         cm = Mm,
+         Km = hm(xm, lm.mICS),
+         ym = Mm,
+         em = hm(Qm, lm.mICS),
+         Fm = Mm,
+         bm = fm(am, lm.mICS),
+         Vm = Mm,
+         Dm = hm(Om, lm.mICS),
+         um = Mm,
+         Pm = hm(nm, lm.mICS),
+         tm = Mm,
+         Jm = hm(gm, lm.mICS),
+         Am = Mm,
+         Zm = lm.t3C7(Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm, Am);
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L25-L28` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L134-L137)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L134-L137) · [Before (L25-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L25-L28)

```diff
-     function vh(hh, bh, Bh, Vh) {
-       (0, xh.reportClientError)(hh, bh, Bh, !1, 1 / 0, {
-         context: Vh
-       })
+     function nm() {
+       const mm = lm.VEPC();
+       var xm = tm(mm[0], mm[1]);
+       return lm.kOj4(mm[0], 4 * mm[1], 4), xm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L31-L34` → after: `L140-L143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L140-L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L140-L143) · [Before (L31-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L31-L34)

```diff
-     function Zh(hh, bh, Bh, Vh) {
-       (0, xh.reportClientError)(hh, bh, Bh, !1, kh, {
-         context: Vh
-       })
+     function gm() {
+       const mm = lm.XKN1();
+       var xm = tm(mm[0], mm[1]);
+       return lm.kOj4(mm[0], 4 * mm[1], 4), xm
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L47` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L147) · [Before (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L47)

```diff
-       return Oh()('(()=>{var hh={d:(bh,Bh)=>{for(var xh in Bh)hh.o(Bh,xh)&&!hh.o(bh,xh)&&Object.defineProperty(bh,xh,{enumerable:!0,get:Bh[xh]})},o:(hh,bh)=>Object.prototype.hasOwnProperty.call(hh,bh),r:hh=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(h … [truncated]
+       lm.EWLc()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L54-L61` → after: `L150-L173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L150-L173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L150-L173) · [Before (L54-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L54-L61)

```diff
-     function Wh() {
-       return oh ??= (async () => (0, Rh.c)((() => (0, Zh.F)(new URL(new URL(new Bh.U(Bh(42011)).href, globalThis.location?.href).href), (0, nh.c)("bloxd_wasm_textures", "optional")))))().catch((hh => {
-         throw function(hh, bh) {
-           return new Error(`${hh}: ${bh instanceof Error?`${bh.name}: ${bh.message}`:String(bh)}`, {
-             cause: bh
-           })
-         }((0, Zh.L)(hh), hh)
-       })), oh
+     function cm(mm, xm, Qm, am, Xm) {
+       let Om, nm;
+       try {
+         const cm = hm(mm, lm.mICS),
+           Km = Mm,
+           ym = fm(xm, lm.mICS),
+           em = Mm,
+           Fm = hm(Qm, lm.mICS),
+           bm = Mm,
+           Vm = fm(am, lm.mICS),
+           Dm = Mm,
+           um = function(mm, xm) {
+             const Qm = xm(1 * mm.length, 1) >>> 0;
+             return rm().set(mm, Qm / 1), Mm = mm.length, Qm
+           }(Xm, lm.mICS),
+           Pm = Mm,
+ ... (8 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L69` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L177-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L177-L183) · [Before (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L69)

```diff
-       return "undefined" === typeof WebAssembly
+       let mm, xm;
+       try {
+         const Qm = lm.ZF0G();
+         return mm = Qm[0], xm = Qm[1], km(Qm[0], Qm[1])
+       } finally {
+         lm.kOj4(mm, xm, 1)
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L76` → after: `L187-L196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR187) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L187-L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L187-L196) · [Before (L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L76)

```diff
-       return "" === hh ? [] : hh.split("\0")
+       let xm, Qm;
+       try {
+         const Om = lm.UDTm(mm);
+         var am = Om[0],
+           Xm = Om[1];
+         if (Om[3]) throw am = 0, Xm = 0, Um(Om[2]);
+         return xm = am, Qm = Xm, km(am, Xm)
+       } finally {
+         lm.kOj4(xm, Qm, 1)
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L79-L81` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L199-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L199-L200) · [Before (L79-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L79-L81)

```diff
-     function wh(hh) {
-       if ("" !== hh)
-         for (const bh of hh.split("\n")) console.error(bh)
+     function em() {
+       return lm.Skwe() >>> 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L84-L129` → after: `L203-L210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L203-L210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L203-L210) · [Before (L84-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L84-L129)

```diff
-     function lh(hh, bh) {
-       return async function(hh, bh) {
-         const Bh = Object.keys(hh),
-           xh = [],
-           Vh = new Map,
-           kh = new Uint32Array(Bh.length);
-         for (const [Oh, vh] of Bh.entries()) {
-           const {
-             url: bh
-           } = hh[vh];
-           Vh.has(bh) || (Vh.set(bh, xh.length), xh.push(bh)), kh[Oh] = Vh.get(bh)
-         }
-         return {
-           sources: await bh(xh),
-           names: Bh.join("\0"),
-           sourceOfName: kh
- ... (30 more removed lines; see GitHub link above)
+     function Fm() {
+       let mm, xm;
+       try {
+         const Qm = lm.kJGF();
+         return mm = Qm[0], xm = Qm[1], km(Qm[0], Qm[1])
+       } finally {
+         lm.kOj4(mm, xm, 1)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L133-L134` → after: `L214-L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L214-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L214-L227) · [Before (L133-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L133-L134)

```diff
-       const Bh = fh.o.from(hh, bh ? fh.m.Optional : fh.m.Error);
-       return Bh.code !== fh.m.Fetch && Bh.code !== fh.m.Error && (0, Hh.c)(Bh.message), Bh
+       let Qm, am;
+       try {
+         const nm = hm(mm, lm.mICS),
+           gm = Mm,
+           Ym = fm(xm, lm.mICS),
+           cm = Mm,
+           Km = lm.Dbaa(nm, gm, Ym, cm);
+         var Xm = Km[0],
+           Om = Km[1];
+         if (Km[3]) throw Xm = 0, Om = 0, Um(Km[2]);
+         return Qm = Xm, am = Om, km(Xm, Om)
+       } finally {
+         lm.kOj4(Qm, am, 1)
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L138-L144` → after: `L231-L239`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L231-L239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L231-L239) · [Before (L138-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L138-L144)

```diff
-       return hh.message ? new Error(`the texture worker failed: ${hh.message}`) : new fh.o(fh.m.Load, "the texture worker failed to start")
-     }
-     class Yh {
-       constructor(hh) {
-         this.worker = hh, this.failure = void 0, this.abandonStep = null, hh.addEventListener("error", (hh => {
-           hh.preventDefault(), this.failure ??= ih(hh)
-         }))
+       let xm, Qm;
+       try {
+         const Om = lm.KPYm(Pm(mm));
+         var am = Om[0],
+           Xm = Om[1];
+         if (Om[3]) throw am = 0, Xm = 0, Um(Om[2]);
+         return xm = am, Qm = Xm, km(am, Xm)
+       } finally {
+         lm.kOj4(xm, Qm, 1)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L146-L185` → after: `L241-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR241) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L241-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L241-L268) · [Before (L146-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L146-L185)

```diff
-       static async generateRequired(hh, bh, Bh, kh) {
-         let Oh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fh.b,
-           Zh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         const Rh = function() {
-           if (th()) return "this browser has no WebAssembly";
-           const hh = (0, Th.l)();
-           return "compile" === hh || "instantiate" === hh ? `the core wasm didn't load here (${(0,Th.d)()})` : null
-         }();
-         if (null !== Rh) throw Ch(new fh.o(fh.m.Load, Rh), !1);
-         let nh;
-         const oh = new AbortController;
-         try {
-           nh = new Yh(function() {
-             try {
-               return new vh
-             } catch (hh) {
- ... (24 more removed lines; see GitHub link above)
+     }
+ 
+     function Dm() {
+       return {
+         __proto__: null,
+         fXLj: {
+           __proto__: null,
+           f6ei: function(mm, xm) {
+             return Pm(Error(km(mm, xm)))
+           },
+           qRwx: function(mm) {
+             return null === dm(mm)
+           },
+           ZapX: function(mm) {
+             return "string" === typeof dm(mm)
+           },
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L187-L204` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR270) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L270-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L270-L273) · [Before (L187-L204)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L187-L204)

```diff
-                 for (const Th in hh) {
-                   const bh = hh[Th];
-                   Oh.push(kh(Th));
-                   const Bh = (bh.transTex ? 1 : 0) | (bh.DW ? 2 : 0) | (bh.particlesIgnoreBlack ? 4 : 0),
-                     xh = "string" === typeof bh.itemTexture ? kh(bh.itemTexture) : 4294967295,
-                     Vh = `${Bh},${xh}`,
-                     oh = bh.textureInfo,
-                     Wh = Zh.get(oh);
-                   if ((null === Wh || void 0 === Wh ? void 0 : Wh.fields) !== Vh)
-                     if (Zh.set(oh, {
-                         entry: nh++,
-                         fields: Vh
-                       }), Oh.push(1, Bh, xh), "string" === typeof oh) Oh.push(1, kh(oh));
-                     else if (Array.isArray(oh)) {
-                     Oh.push(3, oh.length);
-                     for (const hh of oh) "string" === typeof hh ? Oh.push(0, kh(hh)) : "number" === typeof hh ? (Oh.push(2, vh.length), vh.push(hh)) : (Oh.push(1), Rh(hh, Th))
- ... (2 more removed lines; see GitHub link above)
+                 for (; nm < am; nm++) {
+                   const xm = mm.charCodeAt(nm);
+                   if (xm > 127) break;
+                   Om[Xm + nm] = xm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L206-L214` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR275) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L275-L278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L275-L278) · [Before (L206-L214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L206-L214)

```diff
-                 const oh = [];
-                 for (const Th in bh) oh.push(kh(Th), bh[Th]);
-                 const Wh = new Uint32Array(Bh.map(kh));
-                 return {
-                   strings: xh.join("\0"),
-                   blocks: new Uint32Array(Oh),
-                   numbers: new Float64Array(vh),
-                   index: new Uint32Array(oh),
-                   armour: Wh
+                 if (nm !== am) {
+                   0 !== nm && (mm = mm.slice(nm)), Xm = Qm(Xm, am, am = nm + 3 * mm.length, 1) >>> 0;
+                   const xm = rm().subarray(Xm + nm, Xm + am);
+                   nm += Em.encodeInto(mm, xm).written, Xm = Qm(Xm, am, nm, 1) >>> 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L216-L255` → after: `L280-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L280-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L280-L301) · [Before (L216-L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L216-L255)

```diff
-               }(hh, bh, xh.e.map(Vh.e));
-               return {
-                 inputs: kh,
-                 sources: await lh(Bh, oh.signal)
-               }
-             })(),
-             [Hh, {
-               inputs: th,
-               sources: Kh
-             }] = await Promise.all([Rh, Th]),
-             mh = [th.blocks.buffer, th.numbers.buffer, th.index.buffer, th.armour.buffer, Kh.sourceOfName.buffer];
-           for (const hh of Kh.sources) mh.push(hh.buffer);
-           const Ch = [],
-             {
-               assets: ih,
-               layerCap: Qh,
- ... (24 more removed lines; see GitHub link above)
+                 return Mm = nm, Xm
+               }(am, lm.mICS, lm.dmIa),
+               nm = Mm;
+             Zm().setInt32(mm + 4, nm, !0), Zm().setInt32(mm + 0, Om, !0)
+           },
+           C6TX: function(mm, xm) {
+             throw new Error(km(mm, xm))
+           },
+           mztD: function(mm, xm) {
+             return dm(mm).charCodeAt(xm >>> 0)
+           },
+           C7Eq: function(mm, xm) {
+             console.error(km(mm, xm))
+           },
+           LyLp: function(mm) {
+             return dm(mm).length
+ ... (6 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L262-L336` → after: `L305-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR305) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L305-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L305-L315) · [Before (L262-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L262-L336)

```diff
-       async generateOptional() {
-         let hh;
-         try {
-           hh = await this.request({
-             type: "optional"
-           }, [])
-         } catch (bh) {
-           throw Ch(bh, !0)
-         } finally {
-           this.terminate()
-         }
-         return wh(hh.warnings),
-           function(hh) {
-             let {
-               blocks: bh,
-               counts: Bh,
- ... (59 more removed lines; see GitHub link above)
+     }
+     Symbol.dispose && (Xm.prototype[Symbol.dispose] = Xm.prototype.free);
+     const um = "undefined" === typeof FinalizationRegistry ? {
+       register: () => {},
+       unregister: () => {}
+     } : new FinalizationRegistry((mm => lm.momH(mm, 1)));
+ 
+     function Pm(mm) {
+       Gm === sm.length && sm.push(sm.length + 1);
+       const xm = Gm;
+       return Gm = sm[xm], sm[xm] = mm, xm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L340` → after: `L319-L323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L319-L323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L319-L323) · [Before (L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L340)

```diff
-       return bh > 0 ? `${hh}, its module's memory ${Math.round(bh/2**20)} MiB` : hh
+       mm >>>= 0;
+       const Qm = Zm(),
+         am = [];
+       for (let Xm = mm; Xm < mm + 4 * xm; Xm += 4) am.push(Um(Qm.getUint32(Xm, !0)));
+       return am
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L352-L353` → after: `L326-L349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L326-L349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L326-L349) · [Before (L352-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L352-L353)

```diff
-     function kh(hh) {
-       return (hh / Vh).toFixed(1)
+     function Jm(mm, xm) {
+       return mm >>>= 0, rm().subarray(mm / 1, mm / 1 + xm)
+     }
+     let Am = null;
+ 
+     function Zm() {
+       return null !== Am && Am.buffer === lm.memory.buffer || (Am = new DataView(lm.memory.buffer)), Am
+     }
+ 
+     function km(mm, xm) {
+       return function(mm, xm) {
+         Im += xm, Im >= wm && (Nm = new TextDecoder("utf-8", {
+           ignoreBOM: !0,
+           fatal: !0
+         }), Nm.decode(), Im = xm);
+         return Nm.decode(rm().subarray(mm, mm + xm))
+ ... (8 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L366-L368` → after: `L353-L368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR353) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L353-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L353-L368) · [Before (L366-L368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L366-L368)

```diff
-       if (hh instanceof WebAssembly.RuntimeError) return !0;
-       const bh = hh instanceof Error ? hh.stack : void 0;
-       return "string" === typeof bh && Vh.test(bh)
+       return sm[mm]
+     }
+     let sm = new Array(1024).fill(void 0);
+     sm.push(void 0, null, !0, !1);
+     let Gm = sm.length;
+ 
+     function fm(mm, xm) {
+       const Qm = xm(4 * mm.length, 4) >>> 0;
+       return (null !== Sm && 0 !== Sm.byteLength || (Sm = new Uint32Array(lm.memory.buffer)), Sm).set(mm, Qm / 4), Mm = mm.length, Qm
+     }
+ 
+     function hm(mm, xm) {
+       const Qm = xm(4 * mm.length, 4) >>> 0,
+         am = Zm();
+       for (let Xm = 0; Xm < mm.length; Xm++) am.setUint32(Qm + 4 * Xm, Pm(mm[Xm]), !0);
+       return Mm = mm.length, Qm
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L373-L380` → after: `L372-L389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR372) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L372-L389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L372-L389) · [Before (L373-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L373-L380)

```diff
-       var bh;
-       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(hh instanceof Error) || !Oh.test(hh.message)) return {};
-       if (!("detached" in Bh)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, xh.Z)(null === (bh = (0, xh.R)(Bh, "detached")) || void 0 === bh ? void 0 : bh.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       const xm = dm(mm);
+       return function(mm) {
+         mm < 1028 || (sm[mm] = Gm, Gm = mm)
+       }(mm), xm
+     }
+     let Nm = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
+     });
+     Nm.decode();
+     const wm = 2146435072;
+     let Im = 0;
+     const Em = new TextEncoder;
+     "encodeInto" in Em || (Em.encodeInto = function(mm, xm) {
+       const Qm = Em.encode(mm);
+       return xm.set(Qm), {
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L386-L396` → after: `L399-L405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L399-L405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L399-L405) · [Before (L386-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L386-L396)

```diff
-       let bh = "[object Object]";
-       try {
-         bh = String(hh)
-       } catch {}
-       if ("[object Object]" !== bh) return bh;
-       try {
-         var Bh, xh;
-         return null !== (Bh = null === (xh = JSON.stringify(hh)) || void 0 === xh ? void 0 : xh.slice(0, Zh)) && void 0 !== Bh ? Bh : bh
-       } catch {
-         return bh
-       }
+       if (void 0 !== lm) return lm;
+       void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
+         module: mm
+       } = mm) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const xm = Dm();
+       mm instanceof WebAssembly.Module || (mm = new WebAssembly.Module(mm));
+       return im(new WebAssembly.Instance(mm, xm), mm)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L398-L406` → after: `L407-L421`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L407-L421)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L407-L421) · [Before (L398-L406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L398-L406)

```diff
-   },
-   41990: hh => {
-     hh.exports = function(hh, bh, Bh, xh) {
-       var Vh = self || window;
-       try {
-         try {
-           var kh;
-           try {
-             kh = new Vh.Blob([hh])
+     async function jm(mm) {
+       if (void 0 !== lm) return lm;
+       void 0 !== mm && (Object.getPrototypeOf(mm) === Object.prototype ? ({
+         module_or_path: mm
+       } = mm) : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
+       const xm = Dm();
+       ("string" === typeof mm || "function" === typeof Request && mm instanceof Request || "function" === typeof URL && mm instanceof URL) && (mm = fetch(mm));
+       const {
+         instance: Qm,
+         module: am
+       } = await async function(mm, xm) {
+         if ("function" === typeof Response && mm instanceof Response) {
+           if (!mm.ok) throw new Error(`failed to fetch Wasm: ${mm.status} ${mm.statusText} fetching '${mm.url}'`);
+           if ("function" === typeof WebAssembly.instantiateStreaming) try {
+             return await WebAssembly.instantiateStreaming(mm, xm)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L408` → after: `L423-L432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR423) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L423-L432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L423-L432) · [Before (L408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L408)

```diff
-             (kh = new(Vh.BlobBuilder || Vh.WebKitBlobBuilder || Vh.MozBlobBuilder || Vh.MSBlobBuilder)).append(hh), kh = kh.getBlob()
+             if (! function(mm) {
+                 switch (mm) {
+                   case "basic":
+                   case "cors":
+                   case "default":
+                     return !0
+                 }
+                 return !1
+               }(mm.type) || "application/wasm" === mm.headers.get("Content-Type")) throw Qm;
+             console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", Qm)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L410-L415` → after: `L434-L441`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L434-L441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L434-L441) · [Before (L410-L415)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L410-L415)

```diff
-           var Oh = Vh.URL || Vh.webkitURL,
-             vh = Oh.createObjectURL(kh),
-             Zh = new Vh[bh](vh, Bh);
-           return Oh.revokeObjectURL(vh), Zh
-         } catch (Rh) {
-           return new Vh[bh]("data:application/javascript,".concat(encodeURIComponent(hh)), Bh)
+           const am = await mm.arrayBuffer();
+           return await WebAssembly.instantiate(am, xm)
+         } {
+           const Qm = await WebAssembly.instantiate(mm, xm);
+           return Qm instanceof WebAssembly.Instance ? {
+             instance: Qm,
+             module: mm
+           } : Qm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L417-L419` → after: `L443-L453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR443) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L443-L453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L443-L453) · [Before (L417-L419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L417-L419)

```diff
-       } catch (Rh) {
-         if (!xh) throw Error("Inline worker is not supported");
-         return new Vh[bh](xh, Bh)
+       }(await mm, xm);
+       return im(Qm, am)
+     }
+     var qm = Qm(4176),
+       zm = Qm(11069);
+     class Lm extends Error {
+       stage;
+       constructor(mm, xm) {
+         super((0, qm.y)(mm, xm), {
+           cause: xm
+         }), this.name = "BloxdShaderPackWasmLoadError", this.stage = mm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L422-L434` → after: `L456-L457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L456-L457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L456-L457) · [Before (L422-L434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L422-L434)

```diff
-   },
-   42011: (hh, bh, Bh) => {
-     hh.exports = Bh.p + "static/media/bloxd_wasm_textures_bg.f9d66138d35e0f927900.wasm"
-   },
-   42003: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Zh,
-       d: () => Rh,
-       f: () => nh,
-       g: () => kh
-     });
-     var xh = Bh(4049);
-     let Vh = null;
+     let Cm = null,
+       Rm = null;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L437-L443` → after: `L460-L465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR460) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L460-L465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L460-L465) · [Before (L437-L443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L437-L443)

```diff
-       if (null === Vh) {
-         const hh = (0, xh.h)((hh => {
-           hh()
-         }));
-         Vh = {
-           core: hh,
-           optional: hh
+       return Cm ? Promise.resolve(Cm) : (Rm || (Rm = async function() {
+         let mm;
+         try {
+           mm = await (0, qm.B)(new Qm.U(Qm(11072)), (0, zm.d)("bloxd_wasm_shader_pack", "optional"))
+         } catch (xm) {
+           throw new Lm((0, qm.D)(xm), xm)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L445` → after: `L467-L477`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L467-L477)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L467-L477) · [Before (L445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L445)

```diff
-       }
+         try {
+           await jm({
+             module_or_path: mm
+           })
+         } catch (xm) {
+           throw new Lm("instantiate", xm)
+         }
+         return Cm = am, Cm
+       }(), Rm.then(void 0, (() => {
+         Rm = null
+       }))), Rm)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L449-L454` → after: `L482-L492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L482-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L482-L492) · [Before (L449-L454)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L449-L454)

```diff
-       return (0, xh.h)((bh => {
-         const Bh = () => {
-           bh()
-         };
-         (0, xh.u)(hh, Bh, Bh)
-       }))
+       let [xm, Qm, am, Xm] = mm;
+       const Om = {
+         file: xm,
+         line: Qm,
+         message: am
+       };
+       return Xm && (Om.variants = Xm.map(mx.j)), Om
+     }
+ 
+     function Qx(mm) {
+       return JSON.parse(mm).map(xx)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L458-L468` → after: `L496-L497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L496-L497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L496-L497) · [Before (L458-L468)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L458-L468)

```diff
-       return (0, xh.h)(((Bh, Vh) => {
-         const kh = () => {
-           let hh;
-           try {
-             hh = bh()
-           } catch (kh) {
-             return void Vh(kh)
-           }(0, xh.u)(hh, Bh, Vh)
-         };
-         (0, xh.u)(hh, kh, kh)
-       }))
+       if (!Number.isInteger(mm) || mm < 0 || mm > 4294967295) throw new Error(`${xm} ${mm} is not a whole number from 0 to 4294967295`);
+       return mm
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L472-L474` → after: `L501-L513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR501) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L501-L513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L501-L513) · [Before (L472-L474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L472-L474)

```diff
-       if (null === Vh) return hh();
-       const bh = vh(Vh.core, hh);
-       return Vh.core = Oh(bh), bh
+       return [mm.named.map((mm => mm.name)), Uint32Array.from(mm.named, (mm => ax(mm.id, "Texture ID")))]
+     }
+     const Ox = new WeakMap;
+     const nx = new WeakMap,
+       gx = new WeakSet;
+ 
+     function Yx(mm, xm) {
+       if (gx.has(mm)) throw new Error("The shader pack compiler crashed earlier on this page, so it can't run again until a reload");
+       try {
+         return xm()
+       } catch (Qm) {
+         throw Qm instanceof WebAssembly.RuntimeError && gx.add(mm), Qm
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L478-L492` → after: `L517-L536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L517-L536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L517-L536) · [Before (L478-L492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L478-L492)

```diff
-       if (null === Vh) return hh();
-       const bh = Vh.optional,
-         Bh = vh((0, xh.h)((hh => {
-           const Bh = () => {
-               hh()
-             },
-             kh = () => {
-               (0, xh.u)((0, xh.h)((hh => {
-                 const bh = () => {
-                   const Bh = Vh?.core;
-                   if (void 0 === Bh) return void hh();
-                   const kh = () => {
-                     Vh?.core === Bh ? hh() : bh()
-                   };
-                   (0, xh.u)(Bh, kh, kh)
+       let xm = nx.get(mm);
+       if (!xm) {
+         let Qm, am;
+         xm = {
+           jB: (xm, Qm) => Yx(mm, (() => function(mm, xm, Qm) {
+             const am = mm.jB(xm.map((mm => mm.path)), xm.map((mm => mm.source)), ...Xx(Qm), Qm.aliases.map((mm => mm.name)), Qm.aliases.map((mm => mm.texture)), Qm.aliases.map((mm => mm.kind)));
+             let Xm = !1;
+             try {
+               const mm = am.validationModuleCodes,
+                 xm = Array.from(am.validationModuleKeys, ((xm, Qm) => ({
+                   key: (0, mx.j)(xm),
+                   code: mm[Qm]
+                 }))),
+                 Qm = {
+                   errors: Qx(am.vxm),
+                   offInStrict: Qx(am.cxm),
+ ... (4 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L494-L499` → after: `L538-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L538-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L538-L579) · [Before (L494-L499)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L494-L499)

```diff
-                 bh()
-               })), Bh, Bh)
-             };
-           (0, xh.u)(bh, kh, kh)
-         })), hh);
-       return Vh.optional = Oh(Bh), Bh
+               return xm.forEach(((mm, xm) => {
+                 Ox.set(mm, {
+                   pack: am,
+                   index: xm
+                 })
+               })), Xm = xm.length > 0, Qm
+             } finally {
+               Xm || am.free()
+             }
+           }(mm, xm, Qm))),
+           mapValidationMessage: (xm, Qm) => {
+             const am = Ox.get(xm);
+             if (!am) throw new Error("mapValidationMessage takes a validation module this compiler made");
+             return xx(JSON.parse(Yx(mm, (() => am.pack.mapValidationMessage(am.index, Qm.lineNum, Qm.linePos, Qm.message, Qm.type)))))
+           },
+           qB: xm => Yx(mm, (() => function(mm, xm) {
+ ... (26 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L503` → after: `L588-L606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR588) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L588-L606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L588-L606) · [Before (L503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L503)

```diff
-       return null !== Vh
+       return Fx ??= async function() {
+         if ("undefined" === typeof WebAssembly) return Vx("unsupported", "This browser has no WebAssembly"), null;
+         const mm = (0, yx.c)().then((() => !0), (mm => (console.error("Could not load the shader pack textures, so shader packs can't run", mm), !1)));
+         try {
+           await (0, Kx.k)();
+           const xm = await async function() {
+             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hm;
+             return vx(await mm())
+           }();
+           return await mm ? xm : null
+         } catch (xm) {
+           const mm = xm instanceof Error ? xm.message : String(xm);
+           return Vx(cx.b[xm instanceof Lm ? xm.stage : "instantiate"], mm), null
+         }
+       }(), Fx
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L506` → after: `L609-L612`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L609-L612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L609-L612) · [Before (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L506)

```diff
-   10888: (hh, bh, Bh) => {
+   11072: (mm, xm, Qm) => {
+     mm.exports = Qm.p + "static/media/bloxd_wasm_shader_pack_bg.666b819fef0d3785aba7.wasm"
+   },
+   11069: (mm, xm, Qm) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L508` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L614)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L614) · [Before (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L508)

```diff
-       c: () => Oh
+       d: () => nm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L510` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L616) · [Before (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L510)

```diff
-     var xh = Bh(4039);
+     var am = Qm(4176);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L512-L523` → after: `L618-L629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR618) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L618-L629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L618-L629) · [Before (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L512-L523)

```diff
-       bloxd_wasm: () => "f3a0cb5b65978d6a5b81c33463cfa84e7848be6337498e9eb1fed6b4906e1cbb",
-       bloxd_wasm_client: () => "1ad084aa2782ff2dfc6a27e837e4462ccd3267a2b6ca1c85b94c4744c2bf48c6",
-       bloxd_wasm_workers: () => "318fa6f5eef158ef63c9cfa23340fe0e412ef8ea1a144a43e2b99b05a11bcf40",
-       bloxd_wasm_models: () => "9936a6f874235bc422b2869b6b50a92eca8b2f498dfe1b6f9900e69d404d9fea",
-       bloxd_wasm_webgpu: () => "4e8d2ea538cc18875d6149e1f0e8681f56fe2d2b1c72261698da3c5abbdd903d",
-       bloxd_wasm_webgl: () => "b36e61e9c24fb3af4080ab2a146a40643a7c7e87cb3ff1c7391af7b73bad02cd",
-       bloxd_wasm_webgl1: () => "8dc1751b8ccfc80e7ba53d3f036e63194ecda975663f9ed6d92798e320fb5d3b",
-       bloxd_wasm_replay: () => "854a75fb4c5e84aa1d430cb33a5dc9d113d2fd877107b642b6e80374291cdbfe",
-       bloxd_wasm_recorder: () => "f43902b686ce39ea6e9d8037ab2eb7bf24f9d0686bdfd310e51a59413d92cf59",
-       bloxd_wasm_anim: () => "8de4fab54e03dcafa49eff076c407aeeaee2017b44bb262085860a7ba3fe70da",
-       bloxd_wasm_textures: () => "91fdbcab2f77381a55639cb21824888820bbdba54523b2d4c03fc00edef11900",
-       bloxd_wasm_shader_pack: () => "cbdbbe832300b9b2a79f910c7ae033666cfc49e860e9004a177cea17570c1d20"
+       bloxd_wasm: () => "322627dcd18ed9f5187fcd654a44696aa56bc474c4c7f3d77d111ea4e4bc6ef2",
+       bloxd_wasm_client: () => "83b73ae97fa9fb1271c2edbb583493976ce846b9e946979e3306c290b2f723b6",
+       bloxd_wasm_workers: () => "6f724ba16b49b043c32a2f47e75d3e35b65afa513bfa6cbaacbce7cb3fd8af88",
+       bloxd_wasm_models: () => "1ec358e5f84606ca5d427b4ef51fbccf6c64d5b312cbbe9b4f0de44d06da9bdc",
+       bloxd_wasm_webgpu: () => "b400becfde18e5bad49f30950f1ac018cec5ac378ad3908ca7875bc761c1b7d3",
+       bloxd_wasm_webgl: () => "20120ac1b09ddc62d0fe7b080febbc4c501ef97ae07b82c75495d4ac0f8ad684",
+       bloxd_wasm_webgl1: () => "8a769de1ef15ebe1c9d9f219fa7dcf2cdf1474fd7bee7b101af69ab96550e9c8",
+       bloxd_wasm_replay: () => "4b599687275f9463da17222c8dd82e12898ce899197fe8e3559739c055742fe3",
+       bloxd_wasm_recorder: () => "c6b414eb38ae8354fbcbf981a5d45e6884be2b5aee62bb43ac77f86b503dca49",
+       bloxd_wasm_anim: () => "e974d3dc478344047d0475be9d3bf84ceefb2eba62f3043f502328b4fc40d05d",
+       bloxd_wasm_textures: () => "0c46d9a17a7f7b3692f8bc1e14281a93ef62655a6a788ff5deefe242545f3bc5",
+       bloxd_wasm_shader_pack: () => "a729c00b2d3047b6338485eb9fa6eb683834e184f209428e66c201123348b328"
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L525` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR631) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L631) · [Before (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L525)

```diff
-     var kh = Bh(8124);
+     var Om = Qm(8265);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L532` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR638) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L638) · [Before (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L532)

```diff
-           (0, kh.j)(hh, bh)
+           (0, Om.o)(mm, xm)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L535` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR641) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L641) · [Before (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L535)

```diff
-           (0, kh.j)(hh, "reload")
+           (0, Om.o)(mm, "reload")
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L538` → after: `L644-L768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L644-L768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/204.js#L644-L768) · [Before (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/204.js#L538)

```diff
-       throw new xh.f(`${hh} has no release digest, so this build refuses it`)
+       throw new am.h(`${mm} has no release digest, so this build refuses it`)
+     }
+   },
+   11078: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => dm,
+       f: () => sm,
+       i: () => Sm,
+       j: () => om
+     });
+     var am = Qm(6538);
+     const Xm = 8,
+       Om = 3,
+       nm = 1,
+       gm = 2,
+       Ym = 4,
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/205.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/205.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L2)

```diff
- export const ids = [205];
+ export const ids = [205, 306];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4-L7` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L4-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L4-L10) · [Before (L4-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L4-L7)

```diff
-   44495: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => vh,
-       d: () => Zh
+   41923: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       CAPPED_COUNTS_VISIT_CAP: () => Om,
+       reportCappedWasmFailure: () => Ym,
+       reportUncappedWasmFailure: () => gm,
+       reportWasmCrash: () => Xm,
+       reportWasmFailure: () => nm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L9-L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L12) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L9-L12)

```diff
-     var xh = Bh(42003),
-       Vh = Bh(44504),
-       kh = Bh(6402),
-       Oh = Bh(3171);
+     var am = Qm(2469);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L14-L15) · [Before (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L14-L15)

```diff
-     function vh() {
-       (0, Oh.j)() && (0, xh.g)()
+     function Xm(mm) {
+       (0, am.reportClientError)("wasm_load", mm.message, mm.code)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L18-L19` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R19) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L19-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L19-L22) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L18-L19)

```diff
-     function Zh() {
-       (0, kh.l)() && (0, Vh.m)()
+     function nm(mm, xm, Qm, Xm) {
+       (0, am.reportClientError)(mm, xm, Qm, !1, am.MAX_ERRORS_PER_VISIT, {
+         context: Xm
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L21-L36` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L24-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L24-L27) · [Before (L21-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L21-L36)

```diff
-   },
-   44519: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Rh,
-       g: () => nh
-     });
-     var xh = Bh(44525),
-       Vh = Bh(44481),
-       kh = Bh(7359),
-       Oh = Bh(974),
-       vh = Bh(42262),
-       Zh = Bh(44495);
-     async function Rh(hh, bh) {
-       return await Promise.all([(0, kh.h)(void 0, !0), (0, Oh.m)()]), (0, Zh.c)(), (0, Zh.d)(), (0, xh.q)(hh, Vh.f, {
-         ...bh,
-         memoryMaximumBytes: (0, vh.n)()
+ 
+     function gm(mm, xm, Qm, Xm) {
+       (0, am.reportClientError)(mm, xm, Qm, !1, 1 / 0, {
+         context: Xm
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L39-L40` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L30-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L30-L34) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L39-L40)

```diff
-     async function nh() {
-       return await (0, kh.h)(void 0, !0), (0, xh.v)((0, vh.n)())
+ 
+     function Ym(mm, xm, Qm, Xm) {
+       (0, am.reportClientError)(mm, xm, Qm, !1, Om, {
+         context: Xm
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L43-L58` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L37-L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L37-L39) · [Before (L43-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L43-L58)

```diff
-   44488: (hh, bh, Bh) => {
-     hh.exports = Bh.p + "static/media/bloxd_wasm_models_bg.6c9204ebb9359d3b0756.wasm"
-   },
-   44483: (hh, bh, Bh) => {
-     hh.exports = Bh.p + "static/media/bloxd_wasm_workers_bg.da0cd2108cc37bcf6fdc.wasm"
-   },
-   44525: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Xh,
-       e: () => lh,
-       i: () => Qh,
-       j: () => th,
-       n: () => ih,
-       q: () => fh,
-       u: () => Kh,
-       v: () => wh
+   41916: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       WasmTextureWorker: () => om
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L60-L76` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R41) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L41-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L41-L44) · [Before (L60-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L60-L76)

```diff
-     var xh = Bh(4033),
-       Vh = Bh(4049),
-       kh = Bh(42003),
-       Oh = Bh(10888),
-       vh = Bh(8124),
-       Zh = Bh(44504);
-     let Rh = null,
-       nh = !1;
-     const oh = new Map,
-       Wh = new Map;
-     let Th = null;
- 
-     function Hh(hh) {
-       const bh = bh => hh.filter((hh => oh.get(hh)?.state === bh)).length,
-         Bh = bh("compiled");
-       return Bh > 0 && Bh === hh.length ? "compiled" : Bh + bh("compiling") > 0 ? "compiling" : "none"
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(436),
+       Xm = Qm(6842),
+       Om = Qm(41921),
+       nm = Qm.n(Om);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L79-L87` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L47) · [Before (L79-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L79-L87)

```diff
-       return Th ?? Hh([...oh.keys()])
-     }
- 
-     function fh(hh, bh, Bh) {
-       if (null === Rh) Rh = Ch(hh, bh, Bh?.memoryMaximumBytes);
-       else if (function(hh, bh, Bh) {
-           bh !== hh.build ? console.warn(`Bloxd wasm: ${bh.name} was asked for after ${hh.build.name} started loading, which this thread keeps`) : Bh.name !== hh.workers.name && console.warn(`Bloxd wasm: ${Bh.name} was asked for workers after ${hh.workers.name}, which this thread … [truncated]
-         }(Rh, hh, bh), Rh.recycled && null !== Rh.ZW.compiled) return Rh = mh(Rh.build, Rh.workers, Rh.ZW.compiled, Bh?.memoryMaximumBytes ?? Rh.memoryMaximumBytes), Rh.loaded;
-       return Bh?.reloadFailedDownload && !nh && (0, xh.P)() && (nh = !0, Rh = Ch(Rh.build, Rh.workers, Rh.memoryMaximumBytes)), Rh.loaded
+       return nm()('(()=>{var mm={d:(xm,Qm)=>{for(var am in Qm)mm.o(Qm,am)&&!mm.o(xm,am)&&Object.defineProperty(xm,am,{enumerable:!0,get:Qm[am]})},o:(mm,xm)=>Object.prototype.hasOwnProperty.call(mm,xm),r:mm=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(m … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L91` → after: `L55-L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L55-L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L55-L61) · [Before (L91)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L91)

```diff
-       return null !== Rh && !Rh.recycled && null !== Rh.ZW.compiled && "ready" === (0, xh.s)() && (0, xh.h)() === Rh.build && "function" === typeof Rh.build.bindings.hT
+       return ym ??= (async () => (0, cm.c)((() => (0, Ym.B)(new URL(new URL(new Qm.U(Qm(41949)).href, globalThis.location?.href).href), (0, Km.d)("bloxd_wasm_textures", "optional")))))().catch((mm => {
+         throw function(mm, xm) {
+           return new Error(`${mm}: ${xm instanceof Error?`${xm.name}: ${xm.message}`:String(xm)}`, {
+             cause: xm
+           })
+         }((0, Ym.D)(mm), mm)
+       })), ym
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L95-L101` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L69)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L69) · [Before (L95-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L95-L101)

```diff
-       return !(null === Rh || !Xh()) && (Rh.build.bindings.hT(), (0, xh.R)(), Wh.clear(), Rh = {
-         ...Rh,
-         loaded: (0, Vh.h)((hh => {
-           hh(!1)
-         })),
-         recycled: !0
-       }, !0)
+       return "undefined" === typeof WebAssembly
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L104-L121` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L75-L76)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L75-L76) · [Before (L104-L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L104-L121)

```diff
-     function mh(hh, bh, Bh, Vh) {
-       const kh = (0, xh.x)((() => ((0, vh.m)(), Wh.clear(), Wh.set(hh.name, {
-         path: "ZW",
-         ms: 0
-       }), Wh.set(bh.name, {
-         path: "ZW",
-         ms: 0
-       }), Promise.resolve(Bh))), hh, Vh);
-       return {
-         build: hh,
-         workers: bh,
-         memoryMaximumBytes: Vh,
-         loaded: kh,
-         ZW: {
-           compiled: Bh
-         },
- ... (2 more removed lines; see GitHub link above)
+     function tm(mm) {
+       return "" === mm ? [] : mm.split("\0")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L125-L136` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R80) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L80-L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L80-L81) · [Before (L125-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L125-L136)

```diff
-       if (null === Rh) return (0, Vh.h)((hh => {
-         hh(!1)
-       }));
-       if (!Rh.recycled && (0, xh.L)()) {
-         const {
-           build: bh,
-           workers: Bh,
-           ZW: xh
-         } = Rh, Vh = hh ?? Rh.memoryMaximumBytes;
-         Rh = null === xh.compiled ? Ch(bh, Bh, Vh) : mh(bh, Bh, xh.compiled, Vh)
-       }
-       return Rh.loaded
+       if ("" !== mm)
+         for (const xm of mm.split("\n")) console.error(xm)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L139-L156` → after: `L84-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R84) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L84-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L84-L117) · [Before (L139-L156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L139-L156)

```diff
-     function lh(hh, bh, Bh) {
-       if (null !== Rh) return (0, Vh.f)([]);
-       const xh = hh.filter((hh => !oh.has(hh.name))).map((hh => {
-         const xh = new AbortController,
-           vh = () => {
-             nh.downloaded = !1, null !== Rh && xh.abort()
-           },
-           nh = {
-             compiled: (0, kh.c)((() => (0, Zh.e)(hh, (0, Oh.c)(hh.name, "ahead"), {
-               priority: bh,
-               Zh: xh.signal,
-               onProgress: Bh,
-               onDownloaded: () => {
-                 nh.downloaded = !0
-               },
-               onRefetch: vh,
- ... (2 more removed lines; see GitHub link above)
+     function Am(mm, xm) {
+       return async function(mm, xm) {
+         const Qm = Object.keys(mm),
+           am = [],
+           Xm = new Map,
+           Om = new Uint32Array(Qm.length);
+         for (const [nm, gm] of Qm.entries()) {
+           const {
+             url: xm
+           } = mm[gm];
+           Xm.has(xm) || (Xm.set(xm, am.length), am.push(xm)), Om[nm] = Xm.get(xm)
+         }
+         return {
+           sources: await xm(am),
+           names: Qm.join("\0"),
+           sourceOfName: Om
+ ... (18 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L158-L171` → after: `L119-L129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L119-L129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L119-L129) · [Before (L158-L171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L158-L171)

```diff
-             }))),
-             cancel: xh,
-             downloaded: !1,
-             state: "compiling"
-           };
-         return oh.set(hh.name, nh), (0, Vh.h)((bh => {
-           (0, Vh.u)(nh.compiled, (() => {
-             nh.downloaded = !0, nh.state = "compiled", bh()
-           }), (Bh => {
-             nh.state = "failed", xh.signal.aborted || console.warn(`Bloxd wasm: ${hh.name}'s compile ahead of the load failed: the load compiles it afresh`, Bh), bh()
-           }))
-         }))
-       }));
-       return (0, Vh.f)(xh)
+             })));
+             return new Map(xm)
+           } finally {
+             xm.removeEventListener("abort", am)
+           }
+         }(mm.filter((mm => !mm.startsWith("data:"))), xm);
+         return Promise.all(mm.map((mm => {
+           var xm;
+           return (0, Pm.d)(null !== (xm = Qm.get(mm)) && void 0 !== xm ? xm : mm)
+         })))
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L174-L202` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R132) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L132-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L132-L134) · [Before (L174-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L174-L202)

```diff
-     function Ch(hh, bh, Bh) {
-       Th ??= Hh(bh.name === hh.name ? [hh.name] : [hh.name, bh.name]);
-       const kh = {
-           compiled: null
-         },
-         Oh = (0, xh.x)((async () => {
-           (0, vh.m)(), Wh.clear();
-           const Bh = Yh(hh),
-             xh = bh.name === hh.name ? Bh : Yh(bh);
-           for (const {
-               cancel: hh
-             }
-             of oh.values()) hh.abort();
-           oh.clear(), await (0, Vh.f)([Bh, xh]);
-           const Oh = await Bh,
-             Zh = await xh;
- ... (13 more removed lines; see GitHub link above)
+     function Zm(mm, xm) {
+       const Qm = Dm.r.from(mm, xm ? Dm.n.Optional : Dm.n.Error);
+       return Qm.code !== Dm.n.Fetch && Qm.code !== Dm.n.Error && (0, bm.c)(Qm.message), Qm
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L206` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L138) · [Before (L206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L206)

```diff
-       return Wh.get(hh)
+       return mm.message ? new Error(`the texture worker failed: ${mm.message}`) : new Dm.r(Dm.n.Load, "the texture worker failed to start")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L208-L224` → after: `L140-L312`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L140-L312)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L140-L312) · [Before (L208-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L208-L224)

```diff
- 
-     function Yh(hh) {
-       let bh = performance.now();
-       const Bh = oh.get(hh.name);
-       oh.delete(hh.name);
-       const xh = !0 === Bh?.downloaded ? Bh : void 0;
-       return void 0 !== Bh && void 0 === xh && Bh.cancel.abort(), (0, Vh.h)(((Bh, Oh) => {
-         const vh = (xh, Vh) => {
-             Wh.set(hh.name, {
-               path: Vh,
-               ms: performance.now() - bh
-             }), Bh(xh)
-           },
-           Zh = () => {
-             (0, Vh.u)(Lh(hh, "load", {}, (() => {
-               (0, kh.f)() && (bh = performance.now())
- ... (1 more removed lines; see GitHub link above)
+     class om {
+       constructor(mm) {
+         this.worker = mm, this.failure = void 0, this.abandonStep = null, mm.addEventListener("error", (mm => {
+           mm.preventDefault(), this.failure ??= km(mm)
+         }))
+       }
+       static async generateRequired(mm, xm, Qm, Om) {
+         let nm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Dm.c,
+           Ym = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const cm = function() {
+           if (Vm()) return "this browser has no WebAssembly";
+           const mm = (0, Fm.p)();
+           return "compile" === mm || "instantiate" === mm ? `the core wasm didn't load here (${(0,Fm.i)()})` : null
+         }();
+         if (null !== cm) throw Zm(new Dm.r(Dm.n.Load, cm), !1);
+         let Km;
+ ... (157 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L226-L227` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R314) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L314-L315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L314-L315) · [Before (L226-L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L226-L227)

```diff
-                 module: bh,
-                 path: Bh
+                 reason: Qm,
+                 stack: am
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L229-L230` → after: `L317-L324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R317) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L317-L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L317-L324) · [Before (L229-L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L229-L230)

```diff
-               vh(bh, Bh)
-             }), Oh)
+               const Xm = new Error(Sm(Qm, xm));
+               void 0 !== am && (Xm.stack = am);
+               return Xm
+             }(cm, nm)) : cm.type !== mm.type ? Xm(new Error(`the texture worker answered ${cm.type} to ${mm.type}`)) : am(cm))
+           }, this.worker.onerror = mm => {
+             Ym(), Xm(km(mm))
+           }, this.worker.onmessageerror = () => {
+             Ym(), Xm(new Error("the texture worker's answer couldn't be read"))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L232-L235` → after: `L326-L336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L326-L336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L326-L336) · [Before (L232-L235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L232-L235)

```diff
-         void 0 === xh ? Zh() : (0, Vh.u)(xh.compiled, (hh => {
-           vh(hh, "ahead")
-         }), Zh)
-       }))
+           try {
+             this.worker.postMessage(mm, xm), gm = (0, Dm.z)((() => {
+               Ym();
+               const xm = new Dm.r("required" === mm.type ? `${Dm.n.Stalled}${Om}` : Dm.n.Optional, Sm("the texture worker stopped responding", nm));
+               Xm(xm)
+             }))
+           } catch (cm) {
+             Ym(), Xm(cm)
+           }
+         }))
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L237-L243` → after: `L338-L340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R338) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L338-L340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L338-L340) · [Before (L237-L243)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L237-L243)

```diff
-     async function Qh(hh, bh) {
-       const {
-         module: Bh
-       } = await Lh(hh, "optional", {
-         retries: bh
-       });
-       return Bh
+ 
+     function Sm(mm, xm) {
+       return xm > 0 ? `${mm}, its module's memory ${Math.round(xm/2**20)} MiB` : mm
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L245-L249` → after: `L342-L353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L342-L353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L342-L353) · [Before (L245-L249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L245-L249)

```diff
-     async function Lh(hh, bh) {
-       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         xh = arguments.length > 3 ? arguments[3] : void 0;
-       const Vh = () => (xh?.(), (0, Zh.h)(hh, (0, Oh.c)(hh.name, bh), Bh));
-       return await ("optional" === bh ? (0, kh.d)(Vh) : (0, kh.c)(Vh))
+   },
+   41929: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => am,
+       h: () => Xm,
+       l: () => Om
+     });
+     const am = 1024,
+       Xm = 1024 * am;
+ 
+     function Om(mm) {
+       return (mm / Xm).toFixed(1)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L252` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L356) · [Before (L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L252)

```diff
-   44481: (hh, bh, Bh) => {
+   41938: (mm, xm, Qm) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L255` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L360) · [Before (L255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L255)

```diff
-       f: () => xh
+       d: () => cm
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L257-L260` → after: `L362-L380`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L362-L380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L362-L380) · [Before (L257-L260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L257-L260)

```diff
-     const xh = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new Bh.U(Bh(44483))
+     var am = Qm(10);
+     const Xm = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+ 
+     function Om(mm) {
+       if (mm instanceof WebAssembly.RuntimeError) return !0;
+       const xm = mm instanceof Error ? mm.stack : void 0;
+       return "string" === typeof xm && Xm.test(xm)
+     }
+     const nm = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+     function gm(mm) {
+       var xm;
+       let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(mm instanceof Error) || !nm.test(mm.message)) return {};
+       if (!("detached" in Qm)) return {
+         arrayBufferDetached: "absent"
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L262-L266` → after: `L382-L395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L382-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L382-L395) · [Before (L262-L266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L262-L266)

```diff
-     };
-     const Vh = {
-       name: "bloxd_wasm_models",
-       url: function() {
-         return new Bh.U(Bh(44488))
+     }
+     const Ym = 500;
+ 
+     function cm(mm) {
+       let xm = "[object Object]";
+       try {
+         xm = String(mm)
+       } catch {}
+       if ("[object Object]" !== xm) return xm;
+       try {
+         var Qm, am;
+         return null !== (Qm = null === (am = JSON.stringify(mm)) || void 0 === am ? void 0 : am.slice(0, Ym)) && void 0 !== Qm ? Qm : xm
+       } catch {
+         return xm
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L270` → after: `L399-L426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L399-L426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L399-L426) · [Before (L270)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L270)

```diff
-   42003: (hh, bh, Bh) => {
+   41921: mm => {
+     mm.exports = function(mm, xm, Qm, am) {
+       var Xm = self || window;
+       try {
+         try {
+           var Om;
+           try {
+             Om = new Xm.Blob([mm])
+           } catch (cm) {
+             (Om = new(Xm.BlobBuilder || Xm.WebKitBlobBuilder || Xm.MozBlobBuilder || Xm.MSBlobBuilder)).append(mm), Om = Om.getBlob()
+           }
+           var nm = Xm.URL || Xm.webkitURL,
+             gm = nm.createObjectURL(Om),
+             Ym = new Xm[xm](gm, Qm);
+           return nm.revokeObjectURL(gm), Ym
+         } catch (cm) {
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L273` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L429)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L429) · [Before (L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L273)

```diff
-       d: () => Rh,
+       e: () => cm,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L277` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L433) · [Before (L277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L277)

```diff
-     var xh = Bh(4049);
+     var am = Qm(4182);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L282` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R438) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L438) · [Before (L282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L282)

```diff
-         const hh = (0, xh.h)((hh => {
+         const mm = (0, am.l)((mm => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L293` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L449) · [Before (L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L293)

```diff
-       return (0, xh.h)((bh => {
+       return (0, am.l)((xm => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L302` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L458) · [Before (L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L302)

```diff
-       return (0, xh.h)(((Bh, Vh) => {
+       return (0, am.l)(((Qm, Xm) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L324` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R480) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L480) · [Before (L324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L324)

```diff
-         Bh = vh((0, xh.h)((hh => {
+         Qm = gm((0, am.l)((mm => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L329` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R485) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L485)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L485) · [Before (L329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L329)

```diff
-               (0, xh.u)((0, xh.h)((hh => {
+               (0, am.u)((0, am.l)((mm => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L350` → after: `L506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L506) · [Before (L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L350)

```diff
-   10888: (hh, bh, Bh) => {
+   11069: (mm, xm, Qm) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L352` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L508) · [Before (L352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L352)

```diff
-       c: () => Oh
+       d: () => nm
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L354` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L510) · [Before (L354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L354)

```diff
-     var xh = Bh(4039);
+     var am = Qm(4176);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L356-L367` → after: `L512-L523`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R512) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L512-L523)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L512-L523) · [Before (L356-L367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L356-L367)

```diff
-       bloxd_wasm: () => "f3a0cb5b65978d6a5b81c33463cfa84e7848be6337498e9eb1fed6b4906e1cbb",
-       bloxd_wasm_client: () => "1ad084aa2782ff2dfc6a27e837e4462ccd3267a2b6ca1c85b94c4744c2bf48c6",
-       bloxd_wasm_workers: () => "318fa6f5eef158ef63c9cfa23340fe0e412ef8ea1a144a43e2b99b05a11bcf40",
-       bloxd_wasm_models: () => "9936a6f874235bc422b2869b6b50a92eca8b2f498dfe1b6f9900e69d404d9fea",
-       bloxd_wasm_webgpu: () => "4e8d2ea538cc18875d6149e1f0e8681f56fe2d2b1c72261698da3c5abbdd903d",
-       bloxd_wasm_webgl: () => "b36e61e9c24fb3af4080ab2a146a40643a7c7e87cb3ff1c7391af7b73bad02cd",
-       bloxd_wasm_webgl1: () => "8dc1751b8ccfc80e7ba53d3f036e63194ecda975663f9ed6d92798e320fb5d3b",
-       bloxd_wasm_replay: () => "854a75fb4c5e84aa1d430cb33a5dc9d113d2fd877107b642b6e80374291cdbfe",
-       bloxd_wasm_recorder: () => "f43902b686ce39ea6e9d8037ab2eb7bf24f9d0686bdfd310e51a59413d92cf59",
-       bloxd_wasm_anim: () => "8de4fab54e03dcafa49eff076c407aeeaee2017b44bb262085860a7ba3fe70da",
-       bloxd_wasm_textures: () => "91fdbcab2f77381a55639cb21824888820bbdba54523b2d4c03fc00edef11900",
-       bloxd_wasm_shader_pack: () => "cbdbbe832300b9b2a79f910c7ae033666cfc49e860e9004a177cea17570c1d20"
+       bloxd_wasm: () => "322627dcd18ed9f5187fcd654a44696aa56bc474c4c7f3d77d111ea4e4bc6ef2",
+       bloxd_wasm_client: () => "83b73ae97fa9fb1271c2edbb583493976ce846b9e946979e3306c290b2f723b6",
+       bloxd_wasm_workers: () => "6f724ba16b49b043c32a2f47e75d3e35b65afa513bfa6cbaacbce7cb3fd8af88",
+       bloxd_wasm_models: () => "1ec358e5f84606ca5d427b4ef51fbccf6c64d5b312cbbe9b4f0de44d06da9bdc",
+       bloxd_wasm_webgpu: () => "b400becfde18e5bad49f30950f1ac018cec5ac378ad3908ca7875bc761c1b7d3",
+       bloxd_wasm_webgl: () => "20120ac1b09ddc62d0fe7b080febbc4c501ef97ae07b82c75495d4ac0f8ad684",
+       bloxd_wasm_webgl1: () => "8a769de1ef15ebe1c9d9f219fa7dcf2cdf1474fd7bee7b101af69ab96550e9c8",
+       bloxd_wasm_replay: () => "4b599687275f9463da17222c8dd82e12898ce899197fe8e3559739c055742fe3",
+       bloxd_wasm_recorder: () => "c6b414eb38ae8354fbcbf981a5d45e6884be2b5aee62bb43ac77f86b503dca49",
+       bloxd_wasm_anim: () => "e974d3dc478344047d0475be9d3bf84ceefb2eba62f3043f502328b4fc40d05d",
+       bloxd_wasm_textures: () => "0c46d9a17a7f7b3692f8bc1e14281a93ef62655a6a788ff5deefe242545f3bc5",
+       bloxd_wasm_shader_pack: () => "a729c00b2d3047b6338485eb9fa6eb683834e184f209428e66c201123348b328"
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L369` → after: `L525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R525) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L525) · [Before (L369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L369)

```diff
-     var kh = Bh(8124);
+     var Om = Qm(8265);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L376` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L532) · [Before (L376)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L376)

```diff
-           (0, kh.j)(hh, bh)
+           (0, Om.o)(mm, xm)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L379` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L535) · [Before (L379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L379)

```diff
-           (0, kh.j)(hh, "reload")
+           (0, Om.o)(mm, "reload")
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L382-L922` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/205.js#L538) · [Before (L382-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/205.js#L382-L922)

```diff
-       throw new xh.f(`${hh} has no release digest, so this build refuses it`)
-     }
-   },
-   44510: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => nh,
-       f: () => oh,
-       g: () => Rh,
-       h: () => Zh
-     });
-     var xh = Bh(4044),
-       Vh = Bh(4039),
-       kh = Bh(44512);
-     const Oh = new Map;
-     let vh = null;
- 
- ... (525 more removed lines; see GitHub link above)
+       throw new am.h(`${mm} has no release digest, so this build refuses it`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/206.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/206.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4` → after: `L4-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L4-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/206.js#L4-L49) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/206.js#L4)

```diff
-   10894: (hh, bh, Bh) => {
+   44492: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => gm,
+       g: () => Ym
+     });
+     var am = Qm(41947),
+       Xm = Qm(44496),
+       Om = Qm(6608),
+       nm = Qm(3265);
+ 
+     function gm() {
+       (0, nm.i)() && (0, am.g)()
+     }
+ 
+     function Ym() {
+       (0, Om.h)() && (0, Xm.k)()
+ ... (30 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L7` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L52-L58)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/206.js#L52-L58) · [Before (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/206.js#L7)

```diff
-       shaderPackTextures: () => vh
+       e: () => Am,
+       g: () => Sm,
+       k: () => Vm,
+       m: () => km,
+       p: () => Dm,
+       r: () => Pm,
+       t: () => Jm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L9` → after: `L60-L65`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L60-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/206.js#L60-L65) · [Before (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/206.js#L9)

```diff
-     var xh = Bh(8616);
+     var am = Qm(4168),
+       Xm = Qm(4182),
+       Om = Qm(41947),
+       nm = Qm(11069),
+       gm = Qm(8265),
+       Ym = Qm(44496);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L11-L20` → after: `L67-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R67) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L67-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/206.js#L67-L452) · [Before (L11-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/206.js#L11-L20)

```diff
-       kh = null;
- 
-     function Oh() {
-       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: bh,
-           textureNameToIndex: Bh,
-           textureAnimationData: kh
-         } = hh;
-         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+       Km = !1;
+     const ym = new Map,
+       em = new Map;
+     let Fm = null;
+ 
+     function bm(mm) {
+       const xm = xm => mm.filter((mm => ym.get(mm)?.state === xm)).length,
+         Qm = xm("compiled");
+       return Qm > 0 && Qm === mm.length ? "compiled" : Qm + xm("compiling") > 0 ? "compiling" : "none"
+     }
+ 
+     function Vm() {
+       return Fm ?? bm([...ym.keys()])
+     }
+ 
+     function Dm(mm, xm, Qm) {
+ ... (370 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L23-L26` → after: `L455-L922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L455-L922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/206.js#L455-L922) · [Before (L23-L26)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/206.js#L23-L26)

```diff
- 
-     function vh() {
-       if (null === Vh) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return Vh
+   },
+   44502: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => ym,
+       d: () => Vm,
+       h: () => Fm,
+       i: () => em,
+       l: () => Dm
+     });
+     const am = "bloxd-wasmDownloaded",
+       Xm = "bloxd-wasmFilled",
+       Om = 12;
+ 
+     function nm(mm) {
+       return mm.pathname.slice(mm.pathname.lastIndexOf("/") + 1)
+     }
+ ... (452 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/207.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/207.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/207.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/207.js#L2)

```diff
- export const ids = [206, 207, 210];
+ export const ids = [207];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L4-L180` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/207.js#L4) · [Before (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/207.js#L4-L180)

```diff
-   10913: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       forgetOwnShaderPack: () => lh,
-       forgetShaderPackActiveHint: () => Nh,
-       isOtherApiVersion: () => Ih,
-       isShaderPackActive: () => ph,
-       loadOwnShaderPack: () => wh,
-       pageShaderPackValidationVersion: () => Jh,
-       reconcileStoredShaderPackHint: () => ah,
-       removeShaderPack: () => Qh,
-       removeShaderPackIf: () => Lh,
-       replaceShaderPack: () => Ch,
-       restoreOwnShaderPack: () => mh,
-       saveShaderPack: () => Xh,
-       shaderPackNeedsCheck: () => Sh,
-       storedPackOutcome: () => dh,
- ... (161 more removed lines; see GitHub link above)
+   11074: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L182` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/207.js#L6) · [Before (L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/207.js#L182)

```diff
-       d: () => Oh,
+       c: () => nm,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L185` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/207.js#L9) · [Before (L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/207.js#L185)

```diff
-     var xh = Bh(8616);
+     var am = Qm(8762);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L190` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L14)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/207.js#L14) · [Before (L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/207.js#L190)

```diff
-       return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L196` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR20) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/207.js#L20) · [Before (L196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/207.js#L196)

```diff
-         return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/208.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/208.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/208.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/208.js#L2)

```diff
- export const ids = [208];
+ export const ids = [207, 208, 211];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/208.js#L4-L180) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/208.js#L4)

```diff
-   10897: (hh, bh, Bh) => {
+   11093: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       forgetOwnShaderPack: () => Am,
+       forgetShaderPackActiveHint: () => Um,
+       isOtherApiVersion: () => sm,
+       isShaderPackActive: () => rm,
+       loadOwnShaderPack: () => Jm,
+       pageShaderPackValidationVersion: () => Gm,
+       reconcileStoredShaderPackHint: () => hm,
+       removeShaderPack: () => Sm,
+       removeShaderPackIf: () => Tm,
+       replaceShaderPack: () => Zm,
+       restoreOwnShaderPack: () => tm,
+       saveShaderPack: () => um,
+       shaderPackNeedsCheck: () => fm,
+       storedPackOutcome: () => dm,
+ ... (161 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L6-L9` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L182-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/208.js#L182-L183) · [Before (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/208.js#L6-L9)

```diff
-       e: () => dh,
-       f: () => Ih,
-       h: () => Qh,
-       j: () => Yh
+       c: () => nm,
+       shaderPackTextures: () => gm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L11-L34` → after: `L185-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L185-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/208.js#L185-L201) · [Before (L11-L34)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/208.js#L11-L34)

```diff
-     var xh = Bh(6322);
-     const Vh = 8,
-       kh = 3,
-       Oh = 1,
-       vh = 2,
-       Zh = 4,
-       Rh = 8,
-       nh = 16,
-       oh = 32,
-       Wh = 64,
-       Th = 128,
-       Hh = 256,
-       th = 512,
-       fh = 1024,
-       Xh = 2048,
-       Kh = 4096,
- ... (8 more removed lines; see GitHub link above)
+     var am = Qm(8762);
+     let Xm = null,
+       Om = null;
+ 
+     function nm() {
+       return Om ??= Promise.all([Qm.e(103), Qm.e(102), Qm.e(179)]).then((() => Qm(44299))).then((mm => {
+         let {
+           FORMER_BLOCK_IMAGE_NAMES: xm,
+           textureNameToIndex: Qm,
+           textureAnimationData: Om
+         } = mm;
+         return Xm ??= (0, am.l)(Qm, Om, xm), Xm
+       })), Om
+     }
+ 
+     function gm() {
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/209.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/209.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4-L247`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L4-L247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/209.js#L4-L247) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/209.js#L4)

```diff
-   55163: (hh, bh, Bh) => {
+   11078: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => dm,
+       f: () => sm,
+       i: () => Sm,
+       j: () => om
+     });
+     var am = Qm(6538);
+     const Xm = 8,
+       Om = 3,
+       nm = 1,
+       gm = 2,
+       Ym = 4,
+       cm = 8,
+       Km = 16,
+       ym = 32,
+ ... (228 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L6-L8` → after: `L249-L280`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L249-L280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/209.js#L249-L280) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/209.js#L6-L8)

```diff
-       compilePagePack: () => nh,
-       prefetchCompiler: () => Zh,
-       reconcileHint: () => Rh
+       SHADER_PACK_BUILT_IN_PRESETS: () => Xm.d,
+       SHADER_PACK_INPUTS_BINDING: () => nm.e,
+       SHADER_PACK_INPUTS_GROUP: () => nm.i,
+       SHADER_PACK_INPUTS_SIZE: () => nm.m,
+       SHADER_PACK_INPUTS_VAR: () => nm.n,
+       SHADER_PACK_MODES: () => nm.o,
+       SHADER_PACK_NOISE_BINDINGS: () => nm.r,
+       SHADER_PACK_NOISE_SIZE: () => nm.s,
+       SHADER_PACK_PROGRAMS: () => am.d,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => nm.u,
+       SHADER_PACK_SKY_BINDINGS: () => nm.v,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => nm.x,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => nm.A,
+       SHADER_PACK_TEXTURES_BINDING: () => nm.B,
+       SKY_ACCESSOR: () => am.e,
+       SKY_DEFAULT_ACCESSOR: () => am.h,
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L10-L170` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L282-L285)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/209.js#L282-L285) · [Before (L10-L170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/209.js#L10-L170)

```diff
-     var xh = Bh(10883),
-       Vh = Bh(10913),
-       kh = Bh(10894),
-       Oh = Bh(10905),
-       vh = Bh(10911);
- 
-     function Zh() {
-       (0, xh.loadPageShaderPackCompiler)()
-     }
-     async function Rh() {
-       const hh = await (0, xh.loadPageShaderPackCompiler)();
-       await (hh ? (0, Vh.reconcileStoredShaderPackHint)(hh) : (0, Vh.forgetShaderPackActiveHint)())
-     }
-     async function nh(hh) {
-       var bh;
-       const Bh = await (0, xh.loadPageShaderPackCompiler)();
- ... (145 more removed lines; see GitHub link above)
+     var am = Qm(6538),
+       Xm = Qm(6531),
+       Om = Qm(11078),
+       nm = Qm(42342)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/210.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/210.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/210.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/210.js#L4)

```diff
-   10913: (hh, bh, Bh) => {
+   55e3: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L6-L22` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/210.js#L6-L8) · [Before (L6-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/210.js#L6-L22)

```diff
-       forgetOwnShaderPack: () => lh,
-       forgetShaderPackActiveHint: () => Nh,
-       isOtherApiVersion: () => Ih,
-       isShaderPackActive: () => ph,
-       loadOwnShaderPack: () => wh,
-       pageShaderPackValidationVersion: () => Jh,
-       reconcileStoredShaderPackHint: () => ah,
-       removeShaderPack: () => Qh,
-       removeShaderPackIf: () => Lh,
-       replaceShaderPack: () => Ch,
-       restoreOwnShaderPack: () => mh,
-       saveShaderPack: () => Xh,
-       shaderPackNeedsCheck: () => Sh,
-       storedPackOutcome: () => dh,
-       storedShaderPackFiles: () => Hh,
-       switchShaderPack: () => Kh,
- ... (1 more removed lines; see GitHub link above)
+       compilePagePack: () => Km,
+       prefetchCompiler: () => Ym,
+       reconcileHint: () => cm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L24-L33` → after: `L10-L159`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L10-L159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/210.js#L10-L159) · [Before (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/210.js#L24-L33)

```diff
-     var xh = Bh(8616),
-       Vh = Bh(8612),
-       kh = Bh(34),
-       Oh = Bh(6306),
-       vh = Bh(1052),
-       Zh = Bh(6275),
-       Rh = Bh(10922),
-       nh = Bh(10894);
-     const oh = "shaderPackOwn";
-     let Wh = null;
+     var am = Qm(11064),
+       Xm = Qm(11093),
+       Om = Qm(11074),
+       nm = Qm(11082),
+       gm = Qm(11086);
+ 
+     function Ym() {
+       (0, am.loadPageShaderPackCompiler)()
+     }
+     async function cm() {
+       const mm = await (0, am.loadPageShaderPackCompiler)();
+       await (mm ? (0, Xm.reconcileStoredShaderPackHint)(mm) : (0, Xm.forgetShaderPackActiveHint)())
+     }
+     async function Km(mm) {
+       var xm;
+       const Qm = await (0, am.loadPageShaderPackCompiler)();
+ ... (134 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L37-L42` → after: `L163-L168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L163-L168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/210.js#L163-L168) · [Before (L37-L42)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/210.js#L37-L42)

```diff
-         manifest: hh.manifest,
-         files: (0, xh.t)(hh.files),
-         validation: bh,
-         ...Bh && {
-           listing: Bh
-         }
+         headerVersion: (0, Om.pageShaderPackValidationVersion)(mm),
+         ok: 0 === xm.length,
+         errors: xm.slice(0, Ym),
+         moreErrors: Math.max(0, xm.length - Ym),
+         offInStrict: Qm.offInStrict,
+         warnings: Qm.warnings
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/211.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/211.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327)

#### 1. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L4-L9` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/211.js#L4-L22) · [Before (L4-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/211.js#L4-L9)

```diff
-   10949: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Xh,
-       f: () => ih,
-       i: () => Kh,
-       m: () => Ch
+   11093: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       forgetOwnShaderPack: () => Am,
+       forgetShaderPackActiveHint: () => Um,
+       isOtherApiVersion: () => sm,
+       isShaderPackActive: () => rm,
+       loadOwnShaderPack: () => Jm,
+       pageShaderPackValidationVersion: () => Gm,
+       reconcileStoredShaderPackHint: () => hm,
+       removeShaderPack: () => Sm,
+       removeShaderPackIf: () => Tm,
+       replaceShaderPack: () => Zm,
+       restoreOwnShaderPack: () => tm,
+       saveShaderPack: () => um,
+       shaderPackNeedsCheck: () => fm,
+       storedPackOutcome: () => dm,
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L11-L24` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L24-L33)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/211.js#L24-L33) · [Before (L11-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/211.js#L11-L24)

```diff
-     var xh = Bh(52),
-       Vh = Bh(10954),
-       kh = Bh(7290),
-       Oh = Bh(1815),
-       vh = Bh(5662),
-       Zh = Bh(1326),
-       Rh = Bh.n(Zh),
-       nh = Bh(19),
-       oh = Bh(2129),
-       Wh = Bh(1804),
-       Th = Bh(2374),
-       Hh = Bh(10945),
-       th = Bh(10981),
-       fh = Bh(1364);
+     var am = Qm(8762),
+       Xm = Qm(8753),
+       Om = Qm(32),
+       nm = Qm(6520),
+       gm = Qm(1067),
+       Ym = Qm(6464),
+       cm = Qm(11097),
+       Km = Qm(11074);
+     const ym = "shaderPackOwn";
+     let em = null;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L26-L803` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R35) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L35-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/211.js#L35-L41) · [Before (L26-L803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/211.js#L26-L803)

```diff
-     function Xh(hh) {
-       let {
-         label: bh,
-         onClick: Bh,
-         checked: xh,
-         circleInfoText: Vh,
-         className: vh,
-         disabled: Zh,
-         note: nh
-       } = hh;
-       return (0, fh.jsxs)("div", {
-         "aria-disabled": Zh || void 0,
-         "data-pad-focusable": !0,
-         className: Rh()("SettingBox CheckboxContainer", {
-           [vh]: vh,
-           SettingBoxDisabled: Zh
- ... (762 more removed lines; see GitHub link above)
+     function Fm(mm, xm, Qm) {
+       return {
+         manifest: mm.manifest,
+         files: (0, am.v)(mm.files),
+         validation: xm,
+         ...Qm && {
+           listing: Qm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L809-L840` → after: `L47-L82`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L47-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/211.js#L47-L82) · [Before (L809-L840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/211.js#L809-L840)

```diff
-       let {
-         packUse: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, ih.D)(), {
-         webGpuUsable: xh,
-         inUse: Vh,
-         busy: kh,
-         errorKey: Oh,
-         use: vh
-       } = bh, Zh = (0, Mh.e)(), Rh = Vh && !Zh;
-       return (0, Ih.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, Ih.jsxs)(Hh.l, {
-           disabled: !0 !== xh || Vh || Zh,
- ... (16 more removed lines; see GitHub link above)
+       return Object.keys(mm.files).map((xm => ({
+         path: xm,
+         source: mm.files[xm]
+       })))
+     }
+     let Vm = Promise.resolve();
+ 
+     function Dm(mm) {
+       const xm = Vm.then(mm);
+       return Vm = xm.catch((() => {})), xm
+     }
+ 
+     function um(mm, xm) {
+       return Dm((async () => {
+         const Qm = await km(mm, xm);
+         return Qm && void 0 === mm.preset && await Om.e.removeItem(ym), Qm
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L844-L915` → after: `L86-L103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L86-L103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/211.js#L86-L103) · [Before (L844-L915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/211.js#L844-L915)

```diff
-       var hh;
-       const {
-         t: bh
-       } = (0, ih.D)(), {
-         packId: Bh
-       } = (0, vh.t)(), {
-         userContext: xh,
-         isUserContextUpdating: Zh
-       } = (0, wh.e)(), [Rh, nh] = (0, Oh.useState)(null), [Th, th] = (0, Oh.useState)(null), [Xh, Kh] = (0, Oh.useState)(0), Ch = (0, Oh.useRef)(0), {
-         label: Yh,
-         goBack: Qh
-       } = (0, ph.h)();
-       (0, mh.c)(Qh), (0, Oh.useEffect)((() => {
-         if (Zh || void 0 === Bh) return;
-         const hh = ++Ch.current;
-         th(null), lh.c.getShaderPack(xh, Bh).then((bh => {
- ... (56 more removed lines; see GitHub link above)
+       return Dm((async () => {
+         await Om.e.removeItem(ym)
+       }))
+     }
+ 
+     function Zm(mm, xm, Qm) {
+       return Dm((async () => JSON.stringify(await (0, cm.d)()) === JSON.stringify(mm) && (null === xm ? (await om(), !0) : km(xm, Qm))))
+     }
+     async function km(mm, xm) {
+       const Qm = await Om.e.setItem(cm.b, mm);
+       return Qm && Nm(mm, xm), Qm
+     }
+     async function om() {
+       await Om.e.removeItem(cm.b), (0, gm.k)(null)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L919-L937` → after: `L107-L147`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L107-L147)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/211.js#L107-L147) · [Before (L919-L937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/211.js#L919-L937)

```diff
-       let {
-         item: bh,
-         favourites: Bh,
-         packUse: xh
-       } = hh;
-       const Vh = Bh.isFavourite(bh.packId);
-       return (0, Ih.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [Ch.featureFlags.settings.canUseShaderPacks && (0, Ih.jsx)(bb, {
-           packUse: xh
-         }), (0, Ih.jsx)(Hh.y, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             Bh.toggle(bh.packId)
-           },
-           isLiked: !0 === Vh,
- ... (3 more removed lines; see GitHub link above)
+       return Dm((async () => {
+         const xm = await (0, cm.d)(!0);
+         return !(null === xm || !mm(xm)) && (await om(), !0)
+       }))
+     }
+ 
+     function rm(mm, xm) {
+       return "active" === dm(mm, xm).kind
+     }
+ 
+     function dm(mm, xm) {
+       var Qm;
+       if (null === mm) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L941-L1029` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/211.js#L151) · [Before (L941-L1029)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/211.js#L941-L1029)

```diff
-       let {
-         item: bh,
-         ownerPreview: Bh,
-         bloxdhubSlug: xh,
-         actions: Vh
-       } = hh;
-       const {
-         t: kh
-       } = (0, ih.D)(), Oh = (0, Kh.m)(), vh = null === xh ? null : (0, Zh.e)(xh);
-       return (0, Ih.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [bh.description && (0, Ih.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: bh.description
-         }), (0, Ih.jsxs)("div", {
-           className: "ShaderPackFeatureList",
- ... (73 more removed lines; see GitHub link above)
+       return !(0, Xm.j)(mm.manifest.apiVersion)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L1033-L1058` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/211.js#L155) · [Before (L1033-L1058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/211.js#L1033-L1058)

```diff
-       let {
-         label: bh,
-         time: Bh,
-         now: xh
-       } = hh;
-       const {
-         t: Vh,
-         selectedLanguage: kh
-       } = (0, ih.D)(), Oh = new Date(Bh);
-       let vh = Oh.toLocaleDateString();
-       if (xh - Bh <= 30 * nh.g) {
-         const hh = (0, ih.p)(kh.code, "shaderPackListing:timeAgo");
-         vh = Vh("shaderPackListing:timeAgo", {
-           time: (0, nh.R)(hh, Bh, xh)
-         })
-       }
- ... (10 more removed lines; see GitHub link above)
+       return em ??= mm.oN((0, Km.shaderPackTextures)()), em
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L1077-L1119` → after: `L158-L160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L158-L160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/211.js#L158-L160) · [Before (L1077-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/211.js#L1077-L1119)

```diff
-     function oh(hh, bh, Bh) {
-       const Vh = (0, xh.useRef)(Bh);
-       Vh.current = Bh, (0, xh.useEffect)((() => {
-         const Bh = hh.current;
-         if (!bh || null === Bh) return;
-         let xh = null;
-         const kh = hh => {
-             xh = null;
-             const bh = hh.touches[0];
-             1 !== hh.touches.length || !(hh.target instanceof Element) || bh.clientX < Rh || bh.clientX > window.innerWidth - Rh || null !== hh.target.closest(nh) || (xh = {
-               x: bh.clientX,
-               y: bh.clientY,
-               time: hh.timeStamp,
-               target: hh.target
-             })
-           },
- ... (27 more removed lines; see GitHub link above)
+     function fm(mm, xm) {
+       var Qm;
+       return (null === (Qm = mm.validation) || void 0 === Qm ? void 0 : Qm.headerVersion) !== Gm(xm)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L1121-L1163` → after: `L162-L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R162) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L162-L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/211.js#L162-L177) · [Before (L1121-L1163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/211.js#L1121-L1163)

```diff
-   },
-   10945: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => kh,
-       c: () => Oh
-     });
-     var xh = Bh(52);
-     const Vh = new WeakMap,
-       kh = hh => {
-         var bh;
-         const Bh = hh.closest("[data-pad-slider]");
-         return Bh && null !== (bh = Vh.get(Bh)) && void 0 !== bh ? bh : null
-       },
-       Oh = (hh, bh) => {
-         const Bh = (0, xh.useRef)(bh);
-         Bh.current = bh, (0, xh.useEffect)((() => {
- ... (27 more removed lines; see GitHub link above)
+ 
+     function hm(mm) {
+       return Dm((async () => {
+         const xm = await (0, cm.d)(!0);
+         (null !== mm || null !== xm && null !== (0, nm.n)(xm)) && Nm(xm, mm)
+       }))
+     }
+ 
+     function Um() {
+       return Dm((async () => {
+         (0, gm.k)(null)
+       }))
+     }
+ 
+     function Nm(mm, xm) {
+       null !== mm && rm(mm, xm) && !(0, Ym.shaderPackPresetTestStopsForcing)(mm) ? (0, gm.k)(null !== (0, nm.n)(mm) ? "builtIn" : "active") : (0, gm.k)(null)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/212.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/212.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L4)

```diff
-   13656: (hh, bh, Bh) => {
+   11133: (mm, xm, Qm) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L6-L3226` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L6-L9) · [Before (L6-L3226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L6-L3226)

```diff
-       e: () => vh
-     });
-     var xh = Bh(19),
-       Vh = Bh(1467),
-       kh = Bh(10949),
-       Oh = Bh(1364);
- 
-     function vh(hh) {
-       let {
-         note: bh
-       } = hh;
-       const {
-         t: Bh
-       } = (0, Vh.D)(), {
-         clientEscMenuOptions: vh
-       } = (0, xh.m)(["clientEscMenuOptions"]);
- ... (3205 more removed lines; see GitHub link above)
+       e: () => um,
+       g: () => km,
+       h: () => Pm,
+       l: () => Zm
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3228-L3233` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L11-L16) · [Before (L3228-L3233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3228-L3233)

```diff
-     var xh = Bh(52),
-       Vh = Bh(10954),
-       kh = Bh(7290),
-       Oh = Bh(1815),
-       vh = Bh(5662),
-       Zh = Bh(1326),
+     var am = Qm(54),
+       Xm = Qm(11136),
+       Om = Qm(7469),
+       nm = Qm(1809),
+       gm = Qm(5911),
+       Ym = Qm(1349),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3235-L3241` → after: `L18-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L18-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L18-L24) · [Before (L3235-L3241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3235-L3241)

```diff
-       nh = Bh(19),
-       oh = Bh(2129),
-       Wh = Bh(1804),
-       Th = Bh(2374),
-       Hh = Bh(10945),
-       th = Bh(10981),
-       fh = Bh(1364);
+       Km = Qm(16),
+       ym = Qm(2162),
+       em = Qm(1805),
+       Fm = Qm(2403),
+       bm = Qm(11124),
+       Vm = Qm(11161),
+       Dm = Qm(1375);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3277` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R60) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L60) · [Before (L3277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3277)

```diff
-               children: (0, fh.jsx)(Oh.b, {
+               children: (0, Dm.jsx)(nm.c, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3321` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L104) · [Before (L3321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3321)

```diff
-         Sh = Ih && Kh && (!mh || ph) ? Kh : wh,
+         fm = sm && Pm && (!tm || rm) ? Pm : Jm,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3324` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R107) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L107) · [Before (L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3324)

```diff
-           children: [`${bh}: ${Wh?Wh(Yh):Yh}`, nh && (0, fh.jsx)(Oh.b, {
+           children: [`${xm}: ${em?em(om):om}`, Km && (0, Dm.jsx)(nm.c, {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3368` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R151) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L151)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L151) · [Before (L3368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3368)

```diff
-       return (null !== (bh = String(hh).split(".")[1]) && void 0 !== bh ? bh : "").length
+       return (null !== (xm = String(mm).split(".")[1]) && void 0 !== xm ? xm : "").length
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3394` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R177) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L177) · [Before (L3394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3394)

```diff
-         const xh = null !== (hh = null === (bh = Yh.current) || void 0 === bh ? void 0 : bh.querySelector(".rangeslider")) && void 0 !== hh ? hh : null;
+         const am = null !== (mm = null === (xm = om.current) || void 0 === xm ? void 0 : xm.querySelector(".rangeslider")) && void 0 !== mm ? mm : null;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3444` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L227) · [Before (L3444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3444)

```diff
-       return (0, Hh.c)(Qh, {
+       return (0, bm.f)(Sm, {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3447` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R230) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L230)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L230) · [Before (L3447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3447)

```diff
-           const xh = null !== Ch && void 0 !== Ch ? Ch : Math.max(Oh, Math.round((kh - Bh) / 20 / Oh) * Oh),
+           const am = null !== Zm && void 0 !== Zm ? Zm : Math.max(nm, Math.round((Om - Qm) / 20 / nm) * nm),
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3453` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L236)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L236) · [Before (L3453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3453)

```diff
-           const xh = ph(Bh + (Rh ? 1 - hh : hh) * (kh - Bh));
+           const am = rm(Qm + (cm ? 1 - mm : mm) * (Om - Qm));
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3465` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R248) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L248)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L248) · [Before (L3465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3465)

```diff
-         children: (0, fh.jsx)(Vh.e, {
+         children: (0, Dm.jsx)(Xm.b, {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3493-L3504` → after: `L276-L805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L276-L805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L276-L805) · [Before (L3493-L3504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3493-L3504)

```diff
-     async function Ch() {
-       const hh = Wh.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: "",
-         unlockPointerKey: "reloadToApplyPopup",
-         padStartsOn: "inGame" !== nh.d.get("gameState") || (0, oh.t)() ? "confirm" : "cancel"
-       });
-       !0 === await hh.getResult() && (0, Th.reloadBloxd)()
+     async function Zm() {
+       const mm = em.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: "",
+         unlockPointerKey: "reloadToApplyPopup",
+         padStartsOn: "inGame" !== Km.e.get("gameState") || (0, ym.s)() ? "confirm" : "cancel"
+       });
+       !0 === await mm.getResult() && (0, Fm.reloadBloxd)()
+     }
+ 
+     function km(mm) {
+       let {
+ ... (514 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3509-L3514` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R810) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L810) · [Before (L3509-L3514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3509-L3514)

```diff
-         label: bh,
-         options: Bh,
-         value: xh,
-         onChange: Vh,
-         circleInfoText: kh,
-         note: Zh
+         packUse: xm
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3517-L3528` → after: `L822-L829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R822) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L822-L829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L822-L829) · [Before (L3517-L3528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3517-L3528)

```diff
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, fh.jsxs)("div", {
-           className: "SliderText",
-           children: [bh, kh && (0, fh.jsx)(Oh.b, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: kh
-           })]
-         }), (0, fh.jsx)(vh.d, {
-           ariaLabel: bh,
-           options: Bh,
-           value: xh,
-           onChange: Vh
+         className: "ShaderPackUse",
+         children: [(0, sm.jsxs)(bm.l, {
+           disabled: !0 !== am || Xm || Ym,
+           loading: Om,
+           onClick: gm,
+           children: [(0, sm.jsx)(Sm.d, {
+             name: cm ? "check" : "download"
+           }), " ", Qm(cm ? "shaderPackListing:inUse" : "shaderPackListing:use")]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3530-L3531` → after: `L831-L838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L831-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L831-L838) · [Before (L3530-L3531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3530-L3531)

```diff
-           className: "SettingNote",
-           children: Zh
+           className: "ShaderPackUseNote",
+           children: Qm("shaderPack:pausedOnIos")
+         }), !Ym && !1 === am && (0, sm.jsx)("div", {
+           className: "ShaderPackUseNote",
+           children: Qm((0, Cm.k)() ? "shaderPack:needsWebGpuDisabledUntilRestart" : "shaderPack:needsWebGpu")
+         }), nm && (0, sm.jsx)("div", {
+           className: "ShaderPackUseNote Error",
+           children: Qm(nm)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3535-L3578` → after: `L842-L864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R842) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L842-L864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L842-L864) · [Before (L3535-L3578)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3535-L3578)

```diff
-   },
-   13409: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Xh,
-       g: () => fh,
-       h: () => nh,
-       j: () => Kh,
-       m: () => mh,
-       q: () => Wh
-     });
-     var xh = Bh(2226),
-       Vh = Bh(7411);
-     const kh = hh => hh >= 56320 && hh <= 57343,
-       Oh = hh => hh >= 55296 && hh <= 56319,
-       vh = (hh, bh) => bh >= 2 && kh(hh.charCodeAt(bh - 1)) && Oh(hh.charCodeAt(bh - 2)) ? bh - 2 : Math.max(0, bh - 1),
-       Zh = (hh, bh) => {
- ... (28 more removed lines; see GitHub link above)
+ 
+     function ax() {
+       var mm;
+       const {
+         t: xm
+       } = (0, km.A)(), {
+         packId: Qm
+       } = (0, gm.C)(), {
+         userContext: am,
+         isUserContextUpdating: Ym
+       } = (0, Jm.d)(), [cm, Km] = (0, nm.useState)(null), [Fm, Vm] = (0, nm.useState)(null), [um, Pm] = (0, nm.useState)(0), Zm = (0, nm.useRef)(0), {
+         label: om,
+         goBack: Sm
+       } = (0, rm.i)();
+       (0, tm.c)(Sm), (0, nm.useEffect)((() => {
+         if (Ym || void 0 === Qm) return;
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3580-L3615` → after: `L866-L1049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L866-L1049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L866-L1049) · [Before (L3580-L3615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3580-L3615)

```diff
-       };
-     let Hh = !1;
-     const th = (hh, bh) => !!document.execCommand(hh, !1, bh) || (Hh || (Hh = !0, console.warn(`execCommand("${hh}") failed; the on-screen keyboard is setting the value directly`)), !1),
-       fh = (hh, bh) => {
-         th("insertText", bh) || Th(hh, function(hh, bh) {
-           let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
-           const xh = hh.value.slice(0, hh.start),
-             Vh = hh.value.slice(hh.end);
-           let kh = Bh < 0 ? bh.length : Math.max(0, Bh - xh.length - Vh.length);
-           kh > 0 && kh < bh.length && Oh(bh.charCodeAt(kh - 1)) && kh--;
-           const vh = bh.slice(0, kh),
-             Zh = xh.length + vh.length;
-           return {
-             value: xh + vh + Vh,
-             start: Zh,
-             end: Zh
- ... (20 more removed lines; see GitHub link above)
+       }), [Qm, am, Ym, um]);
+       const Tm = () => {
+           Pm((mm => mm + 1))
+         },
+         Gm = (null === cm || void 0 === cm ? void 0 : cm.packId) === Qm ? cm : null,
+         hm = (0, Em.g)(),
+         Um = xx(null !== (mm = null === Gm || void 0 === Gm ? void 0 : Gm.live) && void 0 !== mm ? mm : null),
+         Nm = null !== Gm && void 0 !== Gm && Gm.live ? (0, sm.jsx)(Xx, {
+           item: Gm.live,
+           favourites: hm,
+           packUse: Um
+         }) : null;
+       return (0, sm.jsxs)("article", {
+         className: Xm()("ShaderPackInformation AnimFadeIn", (0, Om.o)()),
+         children: [null !== Gm && (0, sm.jsx)(Dm.b, {
+           meta: (0, ym.V)(Gm.name)
+ ... (168 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3618-L3638` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1063) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1063) · [Before (L3618-L3638)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3618-L3638)

```diff
-   13621: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Zh,
-       h: () => kh,
-       i: () => Oh,
-       l: () => Vh,
-       p: () => vh
-     });
-     var xh = Bh(2687);
-     const Vh = "controllerPadShopOpen",
-       kh = hh => xh.t.includes(hh),
-       Oh = hh => Object.values(hh).some((hh => !1 !== hh.canBuy && !hh.isRewardedAd)),
-       vh = (hh, bh, Bh) => {
-         var xh, Vh, Oh, vh;
-         const Zh = hh.filter((hh => !kh(hh))),
-           Rh = null !== bh && hh.includes(bh) ? bh : null;
- ... (5 more removed lines; see GitHub link above)
+   11161: (mm, xm, Qm) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3641` → after: `L1066`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1066) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1066) · [Before (L3641)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3641)

```diff
-       g: () => nh
+       e: () => ym
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3643-L3659` → after: `L1068-L1071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1068-L1071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1068-L1071) · [Before (L3643-L3659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3643-L3659)

```diff
-     var xh = Bh(52),
-       Vh = Bh(1910),
-       kh = Bh(2634),
-       Oh = Bh(1867),
-       vh = Bh(1894),
-       Zh = Bh(1364);
-     const Rh = () => {
-         const hh = (0, Oh.u)();
-         if ((0, xh.useEffect)((() => {
-             (0, Oh.m)()
-           }), []), !hh) return null;
-         const {
-           ControllerCategory: bh
-         } = hh;
-         return (0, Zh.jsx)(vh.e, {
-           children: (0, Zh.jsx)(bh, {})
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(54);
+     const Xm = "data-tab-swipe-ignore",
+       Om = {
+         [Xm]: ""
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3661-L3698` → after: `L1073-L1119`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1073) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1073-L1119)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1073-L1119) · [Before (L3661-L3698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3661-L3698)

```diff
-       nh = () => {
-         var hh;
-         const bh = (0, Oh.u)(),
-           [, Bh] = (0, xh.useReducer)((hh => hh + 1), 0);
-         return (0, Vh.h)(kh.c, Bh), null !== (hh = null === bh || void 0 === bh ? void 0 : bh.hasActivePad()) && void 0 !== hh && hh
-       }
-   },
-   13400: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       A: () => Qh,
-       C: () => nh,
-       D: () => ph,
-       G: () => ih,
-       J: () => Yh,
-       K: () => Xh,
-       O: () => Rh,
- ... (22 more removed lines; see GitHub link above)
+       nm = 60,
+       gm = 2.5,
+       Ym = 700,
+       cm = 24,
+       Km = `input, textarea, select, [contenteditable], [${Xm}]`;
+ 
+     function ym(mm, xm, Qm) {
+       const Xm = (0, am.useRef)(Qm);
+       Xm.current = Qm, (0, am.useEffect)((() => {
+         const Qm = mm.current;
+         if (!xm || null === Qm) return;
+         let am = null;
+         const Om = mm => {
+             am = null;
+             const xm = mm.touches[0];
+             1 !== mm.touches.length || !(mm.target instanceof Element) || xm.clientX < cm || xm.clientX > window.innerWidth - cm || null !== mm.target.closest(Km) || (am = {
+ ... (31 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3700-L3813` → after: `L1121-L1122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1121-L1122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1121-L1122) · [Before (L3700-L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3700-L3813)

```diff
-       },
-       oh = (hh, bh, Bh) => ({
-         bubbles: !0,
-         cancelable: !0,
-         composed: !0,
-         view: window,
-         clientX: hh.x,
-         clientY: hh.y,
-         screenX: hh.x,
-         screenY: hh.y,
-         button: bh,
-         buttons: Bh,
-         pointerId: 1,
-         pointerType: "mouse",
-         isPrimary: !0
-       }),
- ... (98 more removed lines; see GitHub link above)
+       }), [mm, xm])
+     }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3815` → after: `L1124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1124) · [Before (L3815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3815)

```diff
-   10945: (hh, bh, Bh) => {
+   11124: (mm, xm, Qm) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3817-L3818` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1126-L1127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1126-L1127) · [Before (L3817-L3818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3817-L3818)

```diff
-       b: () => kh,
-       c: () => Oh
+       d: () => Om,
+       f: () => nm
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3820` → after: `L1129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1129) · [Before (L3820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3820)

```diff
-     var xh = Bh(52);
+     var am = Qm(54);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3825` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1134) · [Before (L3825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3825)

```diff
-         return Bh && null !== (bh = Vh.get(Bh)) && void 0 !== bh ? bh : null
+         return Qm && null !== (xm = Xm.get(Qm)) && void 0 !== xm ? xm : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3846-L3861` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1155) · [Before (L3846-L3861)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3846-L3861)

```diff
-   13586: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => kh,
-       g: () => Vh
-     });
-     let xh = null;
- 
-     function Vh() {
-       xh = performance.now()
-     }
- 
-     function kh() {
-       return xh
-     }
-   },
-   13664: (hh, bh, Bh) => {
+   11097: (mm, xm, Qm) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3864-L3866` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1158) · [Before (L3864-L3866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3864-L3866)

```diff
-       f: () => Oh,
-       j: () => vh,
-       k: () => Zh
+       d: () => Om
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/212.js` (Changed code · before: `L3868-L3881` → after: `L1160-L1165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8R1160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-83c4795ecc04c86695afd81ce517d8ea408f034827f3236c0a84531c03f2afe8) · [After (L1160-L1165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/212.js#L1160-L1165) · [Before (L3868-L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/212.js#L3868-L3881)

```diff
-     var xh = Bh(23);
-     const Vh = "touchSprintChanged";
-     let kh = !0;
- 
-     function Oh() {
-       return kh
-     }
- 
-     function vh(hh) {
-       hh !== kh && (kh = hh, xh.i.OW(Vh, hh))
-     }
- 
-     function Zh(hh, bh) {
-       return null !== hh && null !== bh && hh > bh
+     var am = Qm(32);
+     const Xm = "shaderPack";
+     async function Om() {
+       var mm;
+       let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+       return null !== (mm = await am.e.getItem(Xm, xm)) && void 0 !== mm ? mm : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/213.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/213.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L2)

```diff
- export const ids = [213, 296];
+ export const ids = [213];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L4` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L4-L35)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L4-L35) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L4)

```diff
-   42519: (hh, bh, Bh) => {
+   13685: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => gm
+     });
+     var am = Qm(16),
+       Xm = Qm(1469),
+       Om = Qm(11133),
+       nm = Qm(1375);
+ 
+     function gm(mm) {
+       let {
+         note: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Xm.A)(), {
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L7-L8` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L38)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L38) · [Before (L7-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L7-L8)

```diff
-       c: () => Th,
-       g: () => th
+       e: () => va
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L10` → after: `L40-L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L40-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L40-L44) · [Before (L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L10)

```diff
-     var xh = Bh(1326),
+     var am = Qm(1469),
+       Xm = Qm(54),
+       Om = Qm(2662),
+       nm = Qm(2670),
+       gm = Qm(1349),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L12-L18` → after: `L46-L185`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR46) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L46-L185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L46-L185) · [Before (L12-L18)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L12-L18)

```diff
-       kh = Bh(5049),
-       Oh = Bh(42542),
-       vh = Bh(42566),
-       Zh = Bh(1467),
-       Rh = Bh(42527),
-       nh = Bh(42561),
-       oh = Bh(1364);
+       cm = Qm(1523),
+       Km = Qm(1934),
+       ym = Qm(16),
+       em = Qm(89),
+       Fm = Qm(765),
+       bm = Qm(11133),
+       Vm = Qm(5067),
+       Dm = Qm(2674),
+       um = Qm(2683),
+       Pm = Qm(13678),
+       tm = Qm(13685),
+       Jm = Qm(454),
+       Am = Qm(1375);
+     const Zm = {
+       floating: "settingsMenu:joystickFloating",
+       fixed_shown: "settingsMenu:joystickFixed",
+ ... (124 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L22-L23` → after: `L189-L195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L189-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L189-L195) · [Before (L22-L23)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L22-L23)

```diff
-         achievementKey: bh,
-         unlockedAt: Bh
+         id: xm,
+         elements: Qm,
+         actionButtons: Xm,
+         keyNames: Om,
+         className: nm,
+         keepPlace: gm,
+         onHidden: Ym
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L26-L37` → after: `L198-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L198-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L198-L254) · [Before (L26-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L26-L37)

```diff
-         t: xh,
-         selectedLanguage: Vh
-       } = (0, Zh.D)(), vh = (0, kh.q)(bh), Wh = Oh.e.getDefinition(bh);
-       if (!vh || !Wh) return null;
-       const Th = null === Bh ? Wh.title : `${Wh.title}\n${xh("achievements:unlockedOn",{date:(0,nh.b)(Vh.code,Bh)})}`;
-       return (0, oh.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Th,
-         children: (0, oh.jsx)(Rh.e, {
-           scope: vh.scope,
-           id: vh.name,
-           locked: !1
+         t: cm
+       } = (0, am.A)();
+       if (!Im.e[xm].hide) return (0, Am.jsx)(Em, {
+         className: nm,
+         keepPlace: gm
+       });
+       const ym = (0, Tm.E)(Qm, xm);
+       return (0, Am.jsx)(Km._, {
+         className: nm,
+         ariaLabel: cm(ym ? "hudLayout:showElement" : "hudLayout:hideElement", {
+           name: (0, Im.t)(xm, Xm, cm, Om)
+         }),
+         pressed: !ym,
+         onClick: () => {
+           Ym(xm, !ym)
+         },
+ ... (41 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L45-L46` → after: `L261-L268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR261) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L261-L268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L261-L268) · [Before (L45-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L45-L46)

```diff
-         unlock: Bh,
-         onPick: xh
+         id: xm,
+         actionButtons: Qm,
+         keyNames: Xm,
+         className: Om,
+         keepPlace: nm,
+         locked: gm,
+         lockable: Ym,
+         onLocked: cm
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L50-L59` → after: `L272-L288`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L272-L288)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L272-L288) · [Before (L50-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L50-L59)

```diff
-       } = (0, Zh.D)(), kh = null === Bh.achKey ? null : Oh.e.getDefinition(Bh.achKey);
-       if (null !== Bh.achKey && !kh) return null;
-       const vh = null !== Bh.achKey ? (0, oh.jsx)(Wh, {
-         achievementKey: Bh.achKey,
-         unlockedAt: Bh.achUnlockedAt
-       }) : (0, oh.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Vh("achievements:secretTitle"),
-         children: (0, oh.jsx)(Hh, {
-           scope: Bh.achScope
+       } = (0, am.A)();
+       return Ym || gm ? (0, Am.jsx)(Km._, {
+         className: Om,
+         ariaLabel: ym(gm ? "hudLayout:unlockElement" : "hudLayout:lockElement", {
+           name: (0, Im.t)(xm, Qm, ym, Xm)
+         }),
+         pressed: gm,
+         active: gm,
+         analyticsClick: {
+           id: "hud_layout.edit",
+           value: `${gm?"unlock":"lock"}:${xm}`
+         },
+         onClick: () => {
+           cm(xm, !gm)
+         },
+         children: (0, Am.jsx)(Um.d, {
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L61-L68` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR290) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L290-L293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L290-L293) · [Before (L61-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L61-L68)

```diff
-       });
-       return xh ? (0, oh.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (bh = null === kh || void 0 === kh ? void 0 : kh.title) && void 0 !== bh ? bh : Vh("achievements:secretTitle"),
-         onClick: xh,
-         children: vh
-       }) : vh
+       }) : (0, Am.jsx)(Em, {
+         className: Om,
+         keepPlace: nm
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L73` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L298-L301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L298-L301) · [Before (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L73)

```diff
-         scope: bh
+         className: xm,
+         open: Qm,
+         name: Xm,
+         onToggle: Om
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L75-L79` → after: `L303-L321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L303-L321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L303-L321) · [Before (L75-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L75-L79)

```diff
-       return (0, oh.jsx)(Rh.e, {
-         scope: bh,
-         id: "",
-         locked: !1,
-         hidden: !0
+       const {
+         t: nm
+       } = (0, am.A)();
+       return (0, Am.jsx)(Km._, {
+         className: xm,
+         ariaLabel: nm(Qm ? "hudLayout:hideChildren" : "hudLayout:showChildren", {
+           name: Xm
+         }),
+         pressed: Qm,
+         analyticsClick: {
+           id: "hud_layout.children",
+           value: Qm ? "close" : "open"
+         },
+         onClick: () => {
+           Om(!Qm)
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/213.js` (Changed code · before: `L84` → after: `L326-L351`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1dR326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3...build/preprod.bloxd.io/f61kqq.249dffbe#diff-3c4537942bea4755c44d5fa9273fa3f9e7c23c484bb3dbaaf875b5ab96072c1d) · [After (L326-L351)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/213.js#L326-L351) · [Before (L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/15411f3f483ecf7a1d753ceab2f4cd4e3f9936e3/bundles/preprod.bloxd.io/chunks/js/213.js#L84)

```diff
-       return Oh.e.getKnownKeys(hh)
+       const xm = mm.closest("[data-hud-row]"),
+         Qm = null === xm || void 0 === xm ? void 0 : xm.querySelector(".HudElementRowName");
+       xm && Qm && function(mm, xm) {
+         var Qm;
+         mm.contains(document.activeElement) && xm.focus({
+           preventScroll: !0
+         }), null === (Qm = (0, wm.d)()) || void 0 === Qm || Qm.handOverPadFocus(mm, xm)
+       }(xm, Qm)
+     }
+ 
+     function Wm() {
+       const {
+         t: mm
+       } = (0, am.A)();
+       return (0, Am.jsx)(Km._, {
+         className: "HudFixJoystickButton",
+ ... (10 more added lines; see GitHub link above)
```
