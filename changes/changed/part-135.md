# Changed — Bundle Modifications Report (Part 135 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `135 / 210` (**276** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 134](part-134.md) · [Part 136 →](part-136.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/214.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/214.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25)

#### 41. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L659-L660` → after: `L3201-L3442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3201) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3201-L3442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3201-L3442) · [Before (L659-L660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L659-L660)

```diff
-     function ym(mm, xm, Qm) {
-       const Xm = (0, am.useRef)(Qm);
+     function dU(UU) {
+       let {
+         label: pU,
+         value: aU,
+         swatches: EU,
+         customLabel: dU,
+         onChange: HU
+       } = UU;
+       const sU = !EU.some((UU => UU.colour === aU));
+       return (0, XU.jsxs)("div", {
+         className: "SettingBox SettingsColourRow",
+         children: [(0, XU.jsx)("div", {
+           className: "SliderText",
+           children: pU
+         }), (0, XU.jsxs)("div", {
+           className: "SettingsSwatches",
+ ... (226 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L663-L664` → after: `L3445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3445) · [Before (L663-L664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L663-L664)

```diff
-         if (!xm || null === Qm) return;
-         let am = null;
+         if (!UU) return;
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L666-L673` → after: `L3447-L3463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3447-L3463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3447-L3463) · [Before (L666-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L666-L673)

```diff
-             am = null;
-             const xm = mm.touches[0];
-             1 !== mm.touches.length || !(mm.target instanceof Element) || xm.clientX < cm || xm.clientX > window.innerWidth - cm || null !== mm.target.closest(Km) || (am = {
-               x: xm.clientX,
-               y: xm.clientY,
-               time: mm.timeStamp,
-               target: mm.target
-             })
+           var pU;
+           rU.has(UU.key) && (null === (pU = IU.current) || void 0 === pU || pU.call(IU))
+         };
+         return UU.addEventListener("keyup", pU), () => {
+           UU.removeEventListener("keyup", pU)
+         }
+       }), []);
+       const ZU = (0, EU.useRef)(null),
+         xU = (0, EU.useRef)((() => {}));
+       xU.current = () => {
+         null === DU || void 0 === DU || DU(!1), null === fU || void 0 === fU || fU()
+       }, (0, EU.useLayoutEffect)((() => {
+         const UU = ZU.current,
+           pU = lU.current;
+         let aU = !1;
+         const EU = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L676-L687` → after: `L3466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3466) · [Before (L676-L687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L676-L687)

```diff
-             const xm = am;
-             if (am = null, null === xm || mm.touches.length > 0 || mm.timeStamp - xm.time > Ym) return;
-             const Om = mm.changedTouches[0],
-               cm = Om.clientX - xm.x,
-               Km = Om.clientY - xm.y;
-             Math.abs(cm) >= nm && Math.abs(cm) >= gm * Math.abs(Km) && ! function(mm, xm) {
-               for (let Qm = mm; null !== Qm && Qm !== xm; Qm = Qm.parentElement)
-                 if (Qm.scrollWidth > Qm.clientWidth + 1) {
-                   const mm = getComputedStyle(Qm).overflowX;
-                   if ("auto" === mm || "scroll" === mm) return !0
-                 } return !1
-             }(xm.target, Qm) && Xm.current(cm < 0 ? 1 : -1)
+             aU = Array.from(UU.touches).some((UU => UU.target instanceof Node && pU.contains(UU.target))), "touchcancel" !== UU.type || aU || EU()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L690` → after: `L3469-L3472`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3469-L3472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3469-L3472) · [Before (L690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L690)

```diff
-             am = null
+             aU || document.hasFocus() || EU()
+           },
+           dU = UU => {
+             aU || UU.buttons !== 1 << [0, 2, 1][UU.button] || EU()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L692-L699` → after: `L3474-L3492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3474-L3492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3474-L3492) · [Before (L692-L699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L692-L699)

```diff
-         return Qm.addEventListener("touchstart", Om, {
-           passive: !0
-         }), Qm.addEventListener("touchend", ym, {
-           passive: !0
-         }), Qm.addEventListener("touchcancel", em, {
-           passive: !0
-         }), () => {
-           Qm.removeEventListener("touchstart", Om), Qm.removeEventListener("touchend", ym), Qm.removeEventListener("touchcancel", em)
+         return pU.addEventListener("touchstart", cU, !0), pU.addEventListener("touchend", cU, !0), pU.addEventListener("touchcancel", cU, !0), window.addEventListener("blur", XU), document.addEventListener("mousedown", dU, !0), () => {
+           pU.removeEventListener("touchstart", cU, !0), pU.removeEventListener("touchend", cU, !0), pU.removeEventListener("touchcancel", cU, !0), window.removeEventListener("blur", XU), document.removeEventListener("mousedown", dU, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const zU = (0, EU.useRef)(!1);
+       return (0, MU.f)(RU, {
+         adjust: UU => {
+           if (qU) return;
+           const EU = null !== WU && void 0 !== WU ? WU : Math.max(dU, Math.round((XU - aU) / 20 / dU) * dU),
+             cU = PU(pU + UU * EU * (hU ? -1 : 1));
+           cU !== pU && (null === CU || void 0 === CU || CU(), HU(cU), null === fU || void 0 === fU || fU())
+         },
+         setFraction: UU => {
+           if (qU) return;
+           const EU = PU(aU + (hU ? 1 - UU : UU) * (XU - aU));
+           EU !== pU && (zU.current || (zU.current = !0, null === CU || void 0 === CU || CU()), HU(EU))
+ ... (3 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L701` → after: `L3494-L3568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3494-L3568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3494-L3568) · [Before (L701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L701)

```diff
-       }), [mm, xm])
+       }), (0, VU.jsx)("div", {
+         ref: lU,
+         style: {
+           display: "contents"
+         },
+         ...KU.e,
+         children: (0, VU.jsx)(cU.b, {
+           ref: ZU,
+           value: pU,
+           min: aU,
+           max: XU,
+           step: dU,
+           onChange: (UU, pU) => {
+             if ("keydown" !== pU.type) {
+               if ("mousemove" === pU.type && 0 === pU.buttons) return void ZU.current.handleEnd();
+               if (ZU.current.state.limit <= 0) return
+ ... (59 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L704` → after: `L3571-L3675`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3571-L3675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3571-L3675) · [Before (L704)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L704)

```diff
-   13700: (mm, xm, Qm) => {
+   13749: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => rU,
+       g: () => CU,
+       h: () => AU,
+       k: () => TU,
+       o: () => fU,
+       q: () => MU
+     });
+     var EU = aU(2351),
+       cU = aU(1685);
+     const XU = UU => UU >= 56320 && UU <= 57343,
+       dU = UU => UU >= 55296 && UU <= 56319,
+       HU = (UU, pU) => pU >= 2 && XU(UU.charCodeAt(pU - 1)) && dU(UU.charCodeAt(pU - 2)) ? pU - 2 : Math.max(0, pU - 1),
+       sU = function(UU, pU) {
+         let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
+ ... (89 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L707` → after: `L3678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3678) · [Before (L707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L707)

```diff
-       f: () => Ym
+       d: () => DU
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L709-L716` → after: `L3680-L3811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3680) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3680-L3811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3680-L3811) · [Before (L709-L716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L709-L716)

```diff
-     var am = Qm(16),
-       Xm = Qm(1747),
-       Om = Qm(89);
-     const nm = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
+     var EU = aU(76),
+       cU = aU(2010),
+       XU = aU(2751),
+       dU = aU(1961),
+       HU = aU(1983),
+       sU = aU(1455);
+     const hU = () => {
+         const UU = (0, dU.t)();
+         if ((0, EU.useEffect)((() => {
+             (0, dU.l)()
+           }), []), !UU) return null;
+         const {
+           ControllerCategory: pU
+         } = UU;
+         return (0, sU.jsx)(HU.b, {
+           children: (0, sU.jsx)(pU, {})
+ ... (116 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L718-L721` → after: `L3813-L3817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3813-L3817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3813-L3817) · [Before (L718-L721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L718-L721)

```diff
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+       CU = UU => {
+         if (hU(UU)) return void bU(UU);
+         const pU = UU.hasAttribute("data-pad-focusable") ? UU.querySelector("a[href]") : null,
+           aU = null !== pU && void 0 !== pU ? pU : UU;
+         KU(aU, DU(aU))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L723-L726` → after: `L3819-L3824`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3819-L3824)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3819-L3824) · [Before (L723-L726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L723-L726)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
+       rU = ".Dropdown-root.is-open",
+       TU = UU => {
+         const pU = UU.querySelector(".Dropdown-control");
+         return (0, sU.e)((() => {
+           CU(pU)
+         })), pU
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L728-L731` → after: `L3826-L3829`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3826-L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3826-L3829) · [Before (L728-L731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L728-L731)

```diff
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
+       fU = UU => {
+         var pU;
+         const aU = null !== (pU = UU.closest(rU)) && void 0 !== pU ? pU : UU.querySelector(rU);
+         return aU ? TU(aU) : null
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L733-L736` → after: `L3831-L3832`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3831-L3832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3831-L3832) · [Before (L733-L736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L733-L736)

```diff
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
+       WU = UU => {
+         for (const pU of document.querySelectorAll(rU)) pU.contains(UU) || TU(pU)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L738-L741` → after: `L3834-L3837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3834-L3837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3834-L3837) · [Before (L738-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L738-L741)

```diff
-       lockReady: {
-         pattern: [8],
-         priority: 2,
-         minGapMs: 0
+       qU = UU => null !== UU.closest("input[type=color], input[type=file], [data-pad-mouse-only]"),
+       lU = UU => {
+         const pU = UU ? document.elementFromPoint(UU.x, UU.y) : null;
+         return !(null === pU || void 0 === pU || !pU.closest("[data-pad-repeat]"))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L743-L746` → after: `L3839-L3841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3839-L3841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3839-L3841) · [Before (L743-L746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L743-L746)

```diff
-       lockLocked: {
-         pattern: [15, 50, 15],
-         priority: 2,
-         minGapMs: 0
+       RU = UU => {
+         var pU;
+         return null !== (pU = [...UU.querySelectorAll("[data-pad-back]")].find(HU.p)) && void 0 !== pU ? pU : null
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L748-L751` → after: `L3843-L3845`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3843) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3843-L3845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3843-L3845) · [Before (L748-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L748-L751)

```diff
-       autorunLedgeStop: {
-         pattern: [40],
-         priority: 3,
-         minGapMs: 0
+       FU = UU => {
+         const pU = RU(UU);
+         return !!pU && (CU(pU), !0)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L753-L756` → after: `L3847-L3849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3847-L3849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3847-L3849) · [Before (L753-L756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L753-L756)

```diff
-       badgePickedUp: {
-         pattern: [10],
-         priority: 1,
-         minGapMs: 0
+       PU = UU => {
+         var pU, aU, EU, cU;
+         return null !== (pU = null !== (aU = null !== (EU = UU.getAttribute("data-pad-key")) && void 0 !== EU ? EU : UU.getAttribute("href")) && void 0 !== aU ? aU : null === (cU = UU.querySelector("a[href]")) || void 0 === cU ? void 0 : cU.getAttribute("href")) && void 0 !== pU  … [truncated]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L758` → after: `L3851-L3889`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3851) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3851-L3889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3851-L3889) · [Before (L758)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L758)

```diff
-     };
+   },
+   11288: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU,
+       f: () => HU
+     });
+     var EU = aU(76);
+     const cU = new WeakMap,
+       XU = (UU, pU) => (cU.set(UU, pU), () => {
+         cU.get(UU) === pU && cU.delete(UU)
+       }),
+       dU = UU => {
+         var pU;
+         const aU = UU.closest("[data-pad-slider]");
+         return aU && null !== (pU = cU.get(aU)) && void 0 !== pU ? pU : null
+       },
+ ... (23 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L761` → after: `L3892-L3896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3892) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3892-L3896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3892-L3896) · [Before (L761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L761)

```diff
-       return (0, Om.isMobile)() && "function" === typeof navigator.vibrate
+       EU = performance.now()
+     }
+ 
+     function XU() {
+       return EU
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L784` → after: `L3899`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3899) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3899) · [Before (L784)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L784)

```diff
-   39912: (mm, xm, Qm) => {
+   13999: (UU, pU, aU) => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L786` → after: `L3901-L3904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3901-L3904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3901-L3904) · [Before (L786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L786)

```diff
-       c: () => am
+       b: () => cU,
+       e: () => dU,
+       h: () => HU,
+       l: () => sU
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/214.js` (Changed code · before: `L788` → after: `L3906-L3920`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25R3906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b474f9b6a126c0c586d7c6cd259d9bf4aff33ad7646c4470a4a427464d11fc25) · [After (L3906-L3920)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/214.js#L3906-L3920) · [Before (L788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/214.js#L788)

```diff
-     const am = 10
+     var EU = aU(31);
+     const cU = "touchSprintChanged";
+     let XU = !0;
+ 
+     function dU() {
+       return XU
+     }
+ 
+     function HU(UU) {
+       UU !== XU && (XU = UU, EU.n.Ov(cU, UU))
+     }
+ 
+     function sU(UU, pU) {
+       return null !== UU && null !== pU && UU > pU
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/215.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/215.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166)

#### 1. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/215.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/215.js#L4)

```diff
-   11170: (mm, xm, Qm) => {
+   13883: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L6` → after: `L6-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L6-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/215.js#L6-L11) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/215.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => Xm
+       e: () => bU,
+       h: () => KU,
+       l: () => VU,
+       p: () => MU,
+       t: () => nU,
+       u: () => AU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L8` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L13-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/215.js#L13-L21) · [Before (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/215.js#L8)

```diff
-     var am = Qm(4226);
+     aU(76);
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(789),
+       dU = aU(3799),
+       HU = aU(1609),
+       sU = aU(5915),
+       hU = aU(13888),
+       DU = aU(1455);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L11` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/215.js#L24) · [Before (L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/215.js#L11)

```diff
-       return am.k.toBuffer(mm)
+       return (0, hU.p)(UU, XU.j, hU.c, hU.e, hU.f)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/215.js` (Changed code · before: `L13` → after: `L26-L1585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5a134c42e5c7223b64c2c3a4efb123f648cdeaceb6b23a8df997e9df2b416166) · [After (L26-L1585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/215.js#L26-L1585) · [Before (L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/215.js#L13)

```diff
-   }
+ 
+     function AU(UU) {
+       const pU = [];
+       for (let EU = 0; EU < XU.j; EU++) {
+         var aU;
+         pU.push(null !== (aU = UU[EU]) && void 0 !== aU ? aU : null)
+       }
+       return pU
+     }
+ 
+     function nU(UU) {
+       return UU.findIndex((UU => null !== UU))
+     }
+ 
+     function MU(UU) {
+       let {
+ ... (1544 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/216.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/216.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800)

#### 1. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/216.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/216.js#L2)

```diff
- export const ids = [216];
+ export const ids = [216, 299];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L4-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/216.js#L4-L131) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/216.js#L4)

```diff
-   11192: (mm, xm, Qm) => {
+   43054: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => VU,
+       f: () => nU,
+       j: () => KU
+     });
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(5320),
+       dU = aU(43069),
+       HU = aU(43092),
+       sU = aU(1609),
+       hU = aU(43058),
+       DU = aU(43085),
+       vU = aU(1455);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L6-L13` → after: `L133-L473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L133-L473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/216.js#L133-L473) · [Before (L6-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/216.js#L6-L13)

```diff
-       BloxdDiscordSDK: () => Dm,
-       DiscordLoginCancelledError: () => Vm,
-       discordPopupTimeoutMs: () => bm
-     });
-     var am = Qm(433),
-       Xm = Qm(720),
-       Om = Qm(1397),
-       nm = Qm(1416),
+       PlayerProfileAchievements: () => PU,
+       default: () => FU
+     });
+     aU(43047);
+     var EU = aU(76),
+       cU = aU(42606),
+       XU = aU(1609),
+       dU = aU(45488),
+       HU = aU(45490),
+       sU = aU(45499),
+       hU = aU(1897),
+       DU = aU(45423),
+       vU = aU(45519),
+       AU = aU(1702),
+       nU = aU(43099),
+       MU = aU(1455);
+ ... (325 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L15-L24` → after: `L475-L760`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L475-L760)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/216.js#L475-L760) · [Before (L15-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/216.js#L15-L24)

```diff
-       Ym = Qm(1485),
-       cm = Qm(32),
-       Km = Qm(447),
-       ym = Qm(2581),
-       em = Qm(1805),
-       Fm = Qm(1490);
-     const bm = 6e5;
-     class Vm extends Error {
-       constructor() {
-         super(...arguments), this.name = Om.discordLoginCancelledErrorName
+       XU = aU(76),
+       dU = aU(89),
+       HU = aU(40119),
+       sU = aU(40102),
+       hU = aU(11328),
+       DU = aU(6170),
+       vU = aU(5980),
+       AU = aU(1473),
+       nU = aU(40127),
+       MU = aU(1199),
+       KU = aU(6185),
+       VU = aU(1455);
+ 
+     function bU(UU) {
+       let {
+         tabs: pU,
+ ... (270 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L26-L37` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L762-L769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/216.js#L762-L769) · [Before (L26-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/216.js#L26-L37)

```diff
-     }
-     class Dm {
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const mm = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (xm => {
-           var Qm;
-           if (xm.origin !== mm || "oauth_authentication_discord" !== (null === (Qm = xm.data) || void 0 === Qm ? void 0 : Qm.type)) return;
-           if ("string" !== typeof xm.data.code || !xm.data.code) return void this.failPopup(new Vm("Discord authentication was cancelled on Discord"));
-           const am = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === am || void 0 === am || am(xm.data.code)
-         }))
+     };
+ 
+     function HU() {
+       return (0, XU.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const sU = new class {
+       constructor(UU) {
+         this.deps = UU, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L39-L40` → after: `L771-L778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L771-L778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/216.js#L771-L778) · [Before (L39-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/216.js#L39-L40)

```diff
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       play(UU, pU) {
+         var aU;
+         if (!this.deps.enabled()) return;
+         const EU = dU[UU],
+           cU = null !== pU && void 0 !== pU ? pU : EU.pattern;
+         if (null === cU) return void console.warn("No vibration pattern for", UU);
+         const XU = this.deps.now();
+         XU - this.lastAnyAt < 40 && EU.priority < this.playingPriority || XU - (null !== (aU = this.lastAt.get(UU)) && void 0 !== aU ? aU : -1 / 0) < EU.minGapMs || XU < this.playingUntil && EU.priority < this.playingPriority || (this.lastAt.set(UU, XU), this.lastAnyAt = XU, this … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L42-L145` → after: `L780-L792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R780) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L780-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/216.js#L780-L792) · [Before (L42-L145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/216.js#L42-L145)

```diff
-       failPopup(mm) {
-         var xm;
-         const Qm = this.popupWindowPromiseReject;
-         null === (xm = this.popupWindow) || void 0 === xm || xm.close(), this.resetPopupState(), null === Qm || void 0 === Qm || Qm(mm)
-       }
-       openDiscordOAuthWindow() {
-         const mm = Fm.b.discordClientID;
-         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${mm}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
-       }
-       async showDiscordAuthPrompt() {
-         return new Promise(((mm, xm) => {
-           em.NotificationProvider.showPromptPopup({
-             title: "Discord Login Required",
-             confirmText: "Continue",
-             confirmTooltip: "Open Discord login window",
-             cancelText: "Cancel",
- ... (88 more removed lines; see GitHub link above)
+     }({
+       vibrate: UU => {
+         navigator.vibrate([...UU])
+       },
+       now: () => performance.now(),
+       enabled: () => HU() && EU.e.get("isTouchScreen") && EU.e.get("clientEscMenuOptions").vibration && !(0, cU.f)()
+     })
+   },
+   40494: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => EU
+     });
+     const EU = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/217.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/217.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/217.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/217.js#L4)

```diff
-   11204: (mm, xm, Qm) => {
+   11336: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/217.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/217.js#L6-L7)

```diff
-       d: () => gm,
-       h: () => Ym
+       encodeBinaryMessageWithMetricsCookies: () => cU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L9-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/217.js#L8) · [Before (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/217.js#L9-L12)

```diff
-     var am = Qm(1770),
-       Xm = Qm(89);
-     const Om = "AW-16469618203",
-       nm = !(0, Xm.isMobileApp)() && !am.b;
+     var EU = aU(4291);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L14-L193` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L10-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/217.js#L10-L11) · [Before (L14-L193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/217.js#L14-L193)

```diff
-     function gm() {
-       nm && window.gtag("config", Om)
-     }
- 
-     function Ym() {
-       nm && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${Om}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
-     }
-   },
-   11197: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       BloxdFirebaseSdk: () => Fm
-     });
-     var am = Qm(1165),
-       Xm = Qm(6423),
- ... (164 more removed lines; see GitHub link above)
+     function cU(UU) {
+       return EU.l.toBuffer(UU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/218.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/218.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82)

#### 1. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/218.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/218.js#L4)

```diff
-   11210: (mm, xm, Qm) => {
+   11361: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/218.js#L6-L8) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/218.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => km
+       BloxdDiscordSDK: () => VU,
+       DiscordLoginCancelledError: () => KU,
+       discordPopupTimeoutMs: () => MU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L8-L89` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L10-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/218.js#L10-L24) · [Before (L8-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/218.js#L8-L89)

```diff
-     var am = Qm(11217),
-       Xm = Qm(720),
-       Om = Qm(447),
-       nm = Qm(2403),
-       gm = Qm(1747),
-       Ym = Qm(16),
-       cm = Qm(1490),
-       Km = Qm(110),
-       ym = Qm(1469),
-       em = Qm(1501),
-       Fm = Qm(3233);
-     const bm = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (66 more removed lines; see GitHub link above)
+     var EU = aU(434),
+       cU = aU(777),
+       XU = aU(1484),
+       dU = aU(1504),
+       HU = aU.n(dU),
+       sU = aU(1577),
+       hU = aU(43),
+       DU = aU(455),
+       vU = aU(2631),
+       AU = aU(1897),
+       nU = aU(1580);
+     const MU = 6e5;
+     class KU extends Error {
+       constructor() {
+         super(...arguments), this.name = XU.discordLoginCancelledErrorName
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L94-L95` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L28-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/218.js#L28-L37) · [Before (L94-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/218.js#L94-L95)

```diff
-       constructor(mm, xm, Qm) {
-         this.fetchCount = mm, this.subscribeToCount = xm, this.onChange = Qm, this.count = null
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const UU = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (pU => {
+           var aU;
+           if (pU.origin !== UU || "oauth_authentication_discord" !== (null === (aU = pU.data) || void 0 === aU ? void 0 : aU.type)) return;
+           if ("string" !== typeof pU.data.code || !pU.data.code) return void this.failPopup(new KU("Discord authentication was cancelled on Discord"));
+           const EU = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === EU || void 0 === EU || EU(pU.data.code)
+         }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L97-L101` → after: `L39-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L39-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/218.js#L39-L67) · [Before (L97-L101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/218.js#L97-L101)

```diff
-       async start() {
-         this.subscribeToCount((mm => {
-           this.set(mm)
-         })).catch((mm => {
-           console.error("Failed to follow the Discord Activity's participants:", mm)
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       }
+       failPopup(UU) {
+         var pU;
+         const aU = this.popupWindowPromiseReject;
+         null === (pU = this.popupWindow) || void 0 === pU || pU.close(), this.resetPopupState(), null === aU || void 0 === aU || aU(UU)
+       }
+       openDiscordOAuthWindow() {
+         const UU = nU.d.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${UU}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
+       }
+       async showDiscordAuthPrompt() {
+         return new Promise(((UU, pU) => {
+           AU.NotificationProvider.showPromptPopup({
+             title: "Discord Login Required",
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L104-L105` → after: `L114-L128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R114) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L114-L128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/218.js#L114-L128) · [Before (L104-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/218.js#L104-L105)

```diff
-           const mm = await this.fetchCount();
-           null === this.count && (this.count = mm)
+           const EU = await HU()((async () => {
+             try {
+               return await (0, XU.postJsonWithMetricsCookiesAndJsonResponse)(`${sU.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: pU
+               }, {
+                 retries: 0
+               }, UU.getMetricsCookies())
+             } catch (aU) {
+               if (bU(aU)) throw new(HU().AbortError)(aU);
+               (0, vU.h)(aU)
+             }
+           }), {
+             retries: 3
+           });
+           aU = EU.accessToken, hU.d.setItem(this.bloxdDiscordRefreshTokenKey, EU.refreshToken)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L107` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R130) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L130-L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/218.js#L130-L135) · [Before (L107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/218.js#L107)

```diff
-           console.error("Failed to get the Discord Activity's participants:", mm)
+           if (bU(EU)) return hU.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, vU.e)(EU)) throw EU;
+           return console.error("Failed to refresh Discord access token:", EU), null
+         }
+         return {
+           accessToken: aU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L110-L114` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L138-L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/218.js#L138-L139) · [Before (L110-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/218.js#L110-L114)

```diff
-       getCount() {
-         return this.count
-       }
-       set(mm) {
-         mm !== this.count && (this.count = mm, this.onChange())
+       signOut() {
+         this.failPopup(new KU("Signed out of Discord during login")), hU.d.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L117-L395` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L142-L144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/218.js#L142-L144) · [Before (L117-L395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/218.js#L117-L395)

```diff
-     var tm = Qm(2594);
-     class Jm {
-       constructor(mm) {
-         this.discordSdk = mm
-       }
-       async getSkus() {
-         const {
-           skus: mm
-         } = await (0, tm.i)("getSkus", this.discordSdk.commands.getSkus()), xm = em.g.get().getCurrentLanguageCode();
-         return mm.map((mm => {
-           let {
-             id: Qm,
-             price: Xm
-           } = mm;
-           return {
-             id: Qm,
- ... (263 more removed lines; see GitHub link above)
+ 
+     function bU(UU) {
+       return UU instanceof EU.c && 435 === UU.httpCode && !(0, vU.e)(UU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/219.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/219.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L4)

```diff
-   11217: (mm, xm, Qm) => {
+   11373: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L7-L9` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L7) · [Before (L7-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L7-L9)

```diff
-       f: () => HQ,
-       h: () => Vn,
-       k: () => LQ
+       f: () => sU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L11-L5277` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L9-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L9-L12) · [Before (L11-L5277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L11-L5277)

```diff
-     var am = {};
-     Qm.r(am), Qm.d(am, {
-       c: () => Ia,
-       g: () => pa,
-       f: () => Ba,
-       j: () => Ta,
-       l: () => Sa,
-       p: () => cX,
-       u: () => Ga,
-       s: () => fa,
-       v: () => eX,
-       z: () => XX,
-       D: () => yX,
-       F: () => ra,
-       H: () => da,
-       J: () => nX,
- ... (5251 more removed lines; see GitHub link above)
+     var EU = aU(1865),
+       cU = aU(106);
+     const XU = "AW-16469618203",
+       dU = !(0, cU.isMobileApp)() && !EU.c;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5279-L5292` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R14) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L14-L15)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L14-L15) · [Before (L5279-L5292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5279-L5292)

```diff
-     function qX(mm, xm, Qm) {
-       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
-       const Xm = ra.extend({
-         cmd: JQ(xm),
-         data: Qm
-       });
-       return async Qm => {
-         const Om = await mm({
-           cmd: xm,
-           args: Qm,
-           transfer: am(Qm)
-         });
-         return Xm.parse(Om).data
-       }
+     function HU() {
+       dU && window.gtag("config", XU)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5295-L5400` → after: `L18-L21`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L18-L21) · [Before (L5295-L5400)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5295-L5400)

```diff
-     function zX(mm) {
-       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const Qm = oa[mm].response,
-         am = ra.extend({
-           cmd: JQ(mm),
-           data: Qm
-         });
-       return Qm => async Xm => {
-         const Om = await Qm({
-           cmd: mm,
-           args: Xm,
-           transfer: xm(Xm)
-         });
-         return am.parse(Om).data
-       }
-     }
- ... (90 more removed lines; see GitHub link above)
+     function sU() {
+       dU && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${XU}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5402-L5404` → after: `L23-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R23) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L23-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L23-L41) · [Before (L5402-L5404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5402-L5404)

```diff
-     const SO = ["log", "warn", "debug", "info", "error"];
-     var TO = {
-       randomUUID: "undefined" !== typeof crypto && crypto.randomUUID && crypto.randomUUID.bind(crypto)
+   },
+   11367: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       BloxdFirebaseSdk: () => BU
+     });
+     var EU = aU(1243),
+       cU = aU(6545),
+       XU = aU(11373),
+       dU = aU(116),
+       HU = aU(106),
+       sU = aU(2395),
+       hU = aU(3013);
+     const DU = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5406-L5637` → after: `L43-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L43-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L43-L49) · [Before (L5406-L5637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5406-L5637)

```diff
-     let rO;
-     const dO = new Uint8Array(16);
-     const sO = [];
-     for (let Pn = 0; Pn < 256; ++Pn) sO.push((Pn + 256).toString(16).slice(1));
- 
-     function GO(mm, xm, Qm) {
-       if (TO.randomUUID && !xm && !mm) return TO.randomUUID();
-       const am = (mm = mm || {}).random ?? mm.rng?.() ?? function() {
-         if (!rO) {
-           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
-           rO = crypto.getRandomValues.bind(crypto)
-         }
-         return rO(dO)
-       }();
-       if (am.length < 16) throw new Error("Random bytes length must be >= 16");
-       return am[6] = 15 & am[6] | 64, am[8] = 63 & am[8] | 128,
- ... (216 more removed lines; see GitHub link above)
+     var vU = aU(1690),
+       AU = aU(945),
+       nU = aU(2700),
+       MU = aU(2042),
+       KU = aU(2052),
+       VU = aU(2044),
+       bU = aU(1821);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5640-L5649` → after: `L52-L60`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L52-L60)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L52-L60) · [Before (L5640-L5649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5640-L5649)

```diff
-       var Qm, am, Xm, Om, nm, gm, Ym, cm, Km = mm.constructor,
-         ym = Km.precision;
-       if (!mm.s || !xm.s) return xm.s || (xm = new Km(mm)), IO ? nn(xm, ym) : xm;
-       if (Ym = mm.d, cm = xm.d, nm = mm.e, Xm = xm.e, Ym = Ym.slice(), Om = nm - Xm) {
-         for (Om < 0 ? (am = Ym, Om = -Om, gm = cm.length) : (am = cm, Xm = nm, gm = Ym.length), Om > (gm = (nm = Math.ceil(ym / 7)) > gm ? nm + 1 : gm + 1) && (Om = gm, am.length = 1), am.reverse(); Om--;) am.push(0);
-         am.reverse()
-       }
-       for ((gm = Ym.length) - (Om = cm.length) < 0 && (Om = gm, am = cm, cm = Ym, Ym = am), Qm = 0; Om;) Qm = (Ym[--Om] = Ym[Om] + cm[Om] + Qm) / WO | 0, Ym[Om] %= WO;
-       for (Qm && (Ym.unshift(Qm), ++Xm), gm = Ym.length; 0 == Ym[--gm];) Ym.pop();
-       return xm.d = Ym, xm.e = Xm, IO ? nn(xm, ym) : xm
+       setTimeout((() => {
+         (UU.endsWith("_1in100") ? Math.random() < .01 : bU.e || !UU.endsWith("_1in10")) && (0, KU.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: "login_at_start",
+           durationMs: (0, VU.d)(pU, AU.Bb),
+           elementValue: UU,
+           ...(0, MU.d)()
+         })
+       }), 0)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5653` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L64-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L64-L67) · [Before (L5653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5653)

```diff
-       if (mm !== ~~mm || mm < xm || mm > Qm) throw Error(BO + mm)
+       setTimeout((() => {
+         const EU = (0, nU.e)(UU);
+         CU(null !== EU ? `start_gone_${EU}` : aU() ? "start_gone_came_back" : "start_gone_no_sign_out", pU)
+       }), 5e3)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5657-L5807` → after: `L72-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R72) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L72-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L72-L95) · [Before (L5657-L5807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5657-L5807)

```diff
-       var xm, Qm, am, Xm = mm.length - 1,
-         Om = "",
-         nm = mm[0];
-       if (Xm > 0) {
-         for (Om += nm, xm = 1; xm < Xm; xm++)(Qm = 7 - (am = mm[xm] + "").length) && (Om += an(Qm)), Om += am;
-         (Qm = 7 - (am = (nm = mm[xm]) + "").length) && (Om += an(Qm))
-       } else if (0 === nm) return "0";
-       for (; nm % 10 === 0;) nm /= 10;
-       return Om + nm
-     }
-     zO.absoluteValue = zO.abs = function() {
-       var mm = new this.constructor(this);
-       return mm.s && (mm.s = 1), mm
-     }, zO.comparedTo = zO.cmp = function(mm) {
-       var xm, Qm, am, Xm, Om = this;
-       if (mm = new Om.constructor(mm), Om.s !== mm.s) return Om.s || -mm.s;
- ... (135 more removed lines; see GitHub link above)
+       const pU = UU,
+         {
+           reloadAndSetCurrentUserOrClear: aU,
+           directlySetCurrentUser: EU,
+           _onStorageEvent: cU
+         } = pU;
+       if ([aU, EU, cU].some((UU => "function" !== typeof UU))) return void CU("start_names_missing_1in100", 0);
+       const XU = Date.now(),
+         dU = performance.now();
+       let HU = null,
+         sU = !1,
+         hU = !1,
+         DU = null;
+       (0, TU.s)(vU.Y);
+       const AU = () => (DU ??= (0, TU.f)(vU.Y), DU);
+       async function nU(aU) {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5809-L5840` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L97-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L97-L98) · [Before (L5809-L5840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5809-L5840)

```diff
-       } else if (Om < 0) throw Error(EO + "NaN");
-       return Om = Om < 0 && 1 & mm.d[Math.max(xm, Qm)] ? -1 : 1, gm.s = 1, IO = !1, Xm = mm.times(Xn(gm, am + 12)), IO = !0, (Xm = mn(Xm)).s = Om, Xm
-     }, zO.toPrecision = function(mm, xm) {
-       var Qm, am, Xm = this,
-         Om = Xm.constructor;
-       return void 0 === mm ? am = Yn(Xm, (Qm = xn(Xm)) <= Om.toExpNeg || Qm >= Om.toExpPos) : (CO(mm, 1, wO), void 0 === xm ? xm = Om.rounding : CO(xm, 0, 8), am = Yn(Xm = nn(new Om(Xm), mm, xm), mm <= (Qm = xn(Xm)) || Qm <= Om.toExpNeg, mm)), am
-     }, zO.toSignificantDigits = zO.tosd = function(mm, xm) {
-       var Qm = this.constructor;
-       return void 0 === mm ? (mm = Qm.precision, xm = Qm.rounding) : (CO(mm, 1, wO), void 0 === xm ? xm = Qm.rounding : CO(xm, 0, 8)), nn(new Qm(this), mm, xm)
-     }, zO.toString = zO.valueOf = zO.val = zO.toJSON = zO[Symbol.for("nodejs.util.inspect.custom")] = function() {
-       var mm = this,
-         xm = xn(mm),
-         Qm = mm.constructor;
-       return Yn(mm, xm <= Qm.toExpNeg || xm >= Qm.toExpPos)
-     };
-     var HO = function() {
- ... (16 more removed lines; see GitHub link above)
+         if (WU(DU) !== HU) return null !== DU ? CU(null === aU ? "start_kept_login" : DU.uid === aU.uid ? "start_renewed_1in10" : "start_other_player", hU) : null !== aU ? rU(XU, hU, (() => null !== UU.currentUser)) : CU("start_refused_1in10", hU), void await MU(DU, DU);
+         null !== HU && CU(null === aU ? "start_refused_1in10" : "start_unchanged_1in100", hU), await MU(aU, DU)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5842-L5866` → after: `L100-L109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R100) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L100-L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L100-L109) · [Before (L5842-L5866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5842-L5866)

```diff
- 
-       function Qm(mm, xm, Qm) {
-         for (var am = 0; Qm--;) mm[Qm] -= am, am = mm[Qm] < xm[Qm] ? 1 : 0, mm[Qm] = am * WO + mm[Qm] - xm[Qm];
-         for (; !mm[0] && mm.length > 1;) mm.shift()
-       }
-       return function(am, Xm, Om, nm) {
-         var gm, Ym, cm, Km, ym, em, Fm, bm, Vm, Dm, um, Pm, tm, Jm, Am, Zm, km, om, Sm = am.constructor,
-           Tm = am.s == Xm.s ? 1 : -1,
-           rm = am.d,
-           dm = Xm.d;
-         if (!am.s) return new Sm(am);
-         if (!Xm.s) throw Error(EO + "Division by zero");
-         for (Ym = am.e - Xm.e, km = dm.length, Am = rm.length, bm = (Fm = new Sm(Tm)).d = [], cm = 0; dm[cm] == (rm[cm] || 0);) ++cm;
-         if (dm[cm] > (rm[cm] || 0) && --Ym, (Pm = null == Om ? Om = Sm.precision : nm ? Om + (xn(am) - xn(Xm)) + 1 : Om) < 0) return new Sm(0);
-         if (Pm = Pm / 7 + 2 | 0, cm = 0, 1 == km)
-           for (Km = 0, dm = dm[0], Pm++;
- ... (9 more removed lines; see GitHub link above)
+       async function MU(aU, cU) {
+         const XU = pU.persistenceManager;
+         if (WU(aU) === WU(cU)) {
+           XU.setCurrentUser = async () => {}, XU.removeCurrentUser = async () => {};
+           try {
+             await EU.call(UU, aU)
+           } finally {
+             delete XU.setCurrentUser, delete XU.removeCurrentUser
+           }
+         } else await EU.call(UU, aU)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5868-L5883` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L111-L116)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L111-L116) · [Before (L5868-L5883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5868-L5883)

```diff
-     }();
- 
-     function mn(mm, xm) {
-       var Qm, am, Xm, Om, nm, gm = 0,
-         Ym = 0,
-         cm = mm.constructor,
-         Km = cm.precision;
-       if (xn(mm) > 16) throw Error(pO + xn(mm));
-       if (!mm.s) return new cm(NO);
-       for (null == xm ? (IO = !1, nm = Km) : nm = xm, Om = new cm(.03125); mm.abs().gte(.1);) mm = mm.times(Om), Ym += 5;
-       for (nm += Math.log(MO(2, Ym)) / Math.LN10 * 2 + 5 | 0, Qm = am = Xm = new cm(NO), cm.precision = nm;;) {
-         if (am = nn(am.times(mm), nm), Qm = Qm.times(++gm), RO((Om = Xm.plus(HO(am, Qm, nm))).d).slice(0, nm) === RO(Xm.d).slice(0, nm)) {
-           for (; Ym--;) Xm = nn(Xm.times(Xm), nm);
-           return cm.precision = Km, null == xm ? (IO = !0, nn(Xm, Km)) : Xm
-         }
-         Xm = Om
+       pU.reloadAndSetCurrentUserOrClear = async pU => {
+         HU = WU(pU), await aU.call(UU, pU)
+       }, pU._onStorageEvent = async () => {
+         hU || AU() ? await cU.call(UU) : sU = !0
+       }, pU.directlySetCurrentUser = async aU => {
+         pU.directlySetCurrentUser = EU, hU = !0, await (AU() ? EU.call(UU, aU) : nU(aU))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5888-L5889` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L121) · [Before (L5888-L5889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5888-L5889)

```diff
-       for (var xm = 7 * mm.e, Qm = mm.d[0]; Qm >= 10; Qm /= 10) xm++;
-       return xm
+       return null === UU ? null : JSON.stringify(UU.toJSON())
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5893-L5931` → after: `L127-L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R127) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L127-L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L127-L134) · [Before (L5893-L5931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5893-L5931)

```diff
-       if (xm > mm.LN10.sd()) throw IO = !0, Qm && (mm.precision = Qm), Error(EO + "LN10 precision limit exceeded");
-       return nn(new mm(mm.LN10), xm)
-     }
- 
-     function an(mm) {
-       for (var xm = ""; mm--;) xm += "0";
-       return xm
-     }
- 
-     function Xn(mm, xm) {
-       var Qm, am, Xm, Om, nm, gm, Ym, cm, Km, ym = 1,
-         em = mm,
-         Fm = em.d,
-         bm = em.constructor,
-         Vm = bm.precision;
-       if (em.s < 1) throw Error(EO + (em.s ? "NaN" : "-Infinity"));
- ... (23 more removed lines; see GitHub link above)
+       const EU = "helper_loaded" === UU && pU <= 1e3;
+       EU && !bU.e || (0, KU.reportClientAnalyticsEvent)({
+         type: "milestone",
+         milestone: "sign_in_helper_wait",
+         durationMs: (0, VU.d)(pU, AU.Bb),
+         elementValue: `${EU?"helper_loaded_1in10":UU}:${aU}`,
+         ...(0, MU.d)()
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5933-L5948` → after: `L136-L150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L136-L150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L136-L150) · [Before (L5933-L5948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5933-L5948)

```diff
- 
-     function nn(mm, xm, Qm) {
-       var am, Xm, Om, nm, gm, Ym, cm, Km, ym = mm.d;
-       for (nm = 1, Om = ym[0]; Om >= 10; Om /= 10) nm++;
-       if ((am = xm - nm) < 0) am += 7, Xm = xm, cm = ym[Km = 0];
-       else {
-         if ((Km = Math.ceil((am + 1) / 7)) >= (Om = ym.length)) return mm;
-         for (cm = Om = ym[Km], nm = 1; Om >= 10; Om /= 10) nm++;
-         Xm = (am %= 7) - 7 + nm
-       }
-       if (void 0 !== Qm && (gm = cm / (Om = MO(10, nm - Xm - 1)) % 10 | 0, Ym = xm < 0 || void 0 !== ym[Km + 1] || cm % Om, Ym = Qm < 4 ? (gm || Ym) && (0 == Qm || Qm == (mm.s < 0 ? 3 : 2)) : gm > 5 || 5 == gm && (4 == Qm || Ym || 6 == Qm && (am > 0 ? Xm > 0 ? cm / MO(10, nm - Xm … [truncated]
-       if (0 == am ? (ym.length = Km, Om = 1, Km--) : (ym.length = Km + 1, Om = MO(10, 7 - am), ym[Km] = Xm > 0 ? (cm / MO(10, nm - Xm) % MO(10, Xm) | 0) * Om : 0), Ym)
-         for (;;) {
-           if (0 == Km) {
-             (ym[0] += Om) == WO && (ym[0] = 1, ++mm.e);
-             break
+     var FU = aU(1572),
+       PU = aU(1182),
+       IU = aU(2467);
+     class ZU {
+       constructor(UU, pU) {
+         this.resolver = void 0, this.instance = null, this.loaded = !1, this.startedWithout = !1;
+         const aU = UU,
+           EU = this;
+         this.resolver = class extends aU {
+           constructor() {
+             super(), this.isStart = this._shouldInitProactively, EU.instance = this
+           }
+           async _initialize(UU) {
+             const aU = super._initialize(UU).then((UU => (EU.loaded = !0, UU)));
+             return this.isStart ? (this.isStart = !1, void(EU.startedWithout = await xU(aU, UU, pU))) : await aU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5972-L5976` → after: `L154-L161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L154-L161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L154-L161) · [Before (L5972-L5976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5972-L5976)

```diff
-       for (Km && (Qm = Ym, Ym = ym, ym = Qm, xm.s = -xm.s), gm = Ym.length, Xm = ym.length - gm; Xm > 0; --Xm) Ym[gm++] = 0;
-       for (Xm = ym.length; Xm > nm;) {
-         if (Ym[--Xm] < ym[Xm]) {
-           for (Om = Xm; Om && 0 === Ym[--Om];) Ym[Om] = WO - 1;
-           --Ym[Om], Ym[Xm] += WO
+       async ready(UU) {
+         if (this.loaded) return;
+         const pU = this.instance._initialize(UU);
+         if (this.startedWithout && (0, HU.isWebKit)()) throw pU.catch((() => {})), new IU.b(new Error("Not loaded at the tap"));
+         try {
+           await (0, PU.l)(pU, 4500, "Timed out")
+         } catch (aU) {
+           throw new IU.b(aU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5991-L5993` → after: `L165-L183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L165-L183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L165-L183) · [Before (L5991-L5993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5991-L5993)

```diff
- 
-     function vn(mm, xm) {
-       if (mm.length > xm) return mm.length = xm, !0
+     async function xU(UU, pU, aU) {
+       const EU = performance.now(),
+         cU = UU.then((() => "helper_loaded"), (() => "helper_failed")),
+         XU = (0, TU.c)(vU.vb, {
+           timeoutMs: 2500
+         }),
+         dU = await (0, FU.t)(cU, 2500),
+         HU = performance.now() - EU,
+         sU = zU(pU, aU);
+       if (null !== dU) return sU.then((UU => {
+         RU(dU, HU, UU)
+       })), !1;
+       const hU = cU.then((() => !1)),
+         DU = Promise.all([sU, XU]).then((UU => {
+           let [pU, aU] = UU;
+           const EU = "login_none" === pU && !aU;
+ ... (3 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L5995-L6005` → after: `L185-L192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R185) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L185-L192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L185-L192) · [Before (L5995-L6005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L5995-L6005)

```diff
- 
-     function cn(mm) {
-       if (!mm || "object" !== typeof mm) throw Error(EO + "Object expected");
-       var xm, Qm, am, Xm = ["precision", 1, wO, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (xm = 0; xm < Xm.length; xm += 3)
-         if (void 0 !== (am = mm[Qm = Xm[xm]])) {
-           if (!(lO(am) === am && am >= Xm[xm + 1] && am <= Xm[xm + 2])) throw Error(BO + Qm + ": " + am);
-           this[Qm] = am
-         } if (void 0 !== (am = mm[Qm = "LN10"])) {
-         if (am != Math.LN10) throw Error(BO + Qm + ": " + am);
-         this[Qm] = new this(am)
+     async function zU(UU, pU) {
+       let {
+         persistenceManager: aU
+       } = UU;
+       try {
+         return "undefined" === typeof indexedDB || aU.persistence instanceof pU ? null === await aU.getCurrentUser() ? "login_none" : "login_saved" : "login_unread"
+       } catch (EU) {
+         return console.warn("Couldn't read the saved login:", EU), "login_unread"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6009-L6387` → after: `L195-L201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L195-L201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L195-L201) · [Before (L6009-L6387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L6009-L6387)

```diff
-     var Kn = function mm(xm) {
-       var Qm, am, Xm;
- 
-       function Om(mm) {
-         var xm = this;
-         if (!(xm instanceof Om)) return new Om(mm);
-         if (xm.constructor = Om, mm instanceof Om) return xm.s = mm.s, xm.e = mm.e, void(xm.d = (mm = mm.d) ? mm.slice() : mm);
-         if ("number" === typeof mm) {
-           if (0 * mm !== 0) throw Error(BO + mm);
-           if (mm > 0) xm.s = 1;
-           else {
-             if (!(mm < 0)) return xm.s = 0, xm.e = 0, void(xm.d = [0]);
-             mm = -mm, xm.s = -1
-           }
-           return mm === ~~mm && mm < 1e7 ? (xm.e = 0, void(xm.d = [mm])) : On(xm, mm.toString())
-         }
- ... (363 more removed lines; see GitHub link above)
+     class BU {
+       constructor() {}
+       static async setup() {
+         try {
+           return await BU.setupInternal()
+         } catch (UU) {
+           return console.error("Failed to setup Firebase SDK:", UU), null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6390-L6480` → after: `L204-L290`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R204) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L204-L290)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L204-L290) · [Before (L6390-L6480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L6390-L6480)

```diff
- 
-       function Sx(mm) {
-         var xm = -1,
-           Qm = mm ? mm.length : 0;
-         for (this.__data__ = new ox; ++xm < Qm;) this.add(mm[xm])
-       }
- 
-       function Tx(mm) {
-         this.__data__ = new kx(mm)
-       }
- 
-       function rx(mm, xm) {
-         var Qm = xQ(mm) || mQ(mm) ? function(mm, xm) {
-             for (var Qm = -1, am = Array(mm); ++Qm < mm;) am[Qm] = xm(Qm);
-             return am
-           }(mm.length, String) : [],
- ... (75 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const UU = await Promise.all([aU.e(347), aU.e(346)]).then((() => aU(44862))),
+           pU = await Promise.all([aU.e(347), aU.e(348)]).then((() => aU(44892))),
+           vU = await Promise.all([aU.e(347), aU.e(349)]).then((() => aU(44900))),
+           AU = UU.initializeApp({
+             ...DU,
+             measurementId: cU.bloxdGa4MeasurementId
+           });
+         (0, cU.setUpGtag)(), window.gtag("config", cU.bloxdGa4MeasurementId), (0, cU.markBloxdGa4Configured)(), (0, XU.d)();
+         const nU = pU.getAnalytics(AU),
+           MU = {
+             portal: dU.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         pU.setUserProperties(nU, MU);
+         const KU = (0, HU.isMobileApp)() ? null : new ZU(vU.browserPopupRedirectResolver, vU.indexedDBLocalPersistence),
+ ... (71 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6482-L6487` → after: `L292-L298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L292-L298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L292-L298) · [Before (L6482-L6487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L6482-L6487)

```diff
-         return Qm.set(mm, xm), this
-       };
-       var sx = function(mm, xm, Qm) {
-         for (var am = -1, Xm = Object(mm), Om = Qm(mm), nm = Om.length; nm--;) {
-           var gm = Om[++am];
-           if (!1 === xm(Xm[gm], gm, Xm)) break
+         async function IU(UU, pU) {
+           const aU = await sU.appBridge.request(`${UU}.${pU}`, {});
+           if (null === aU) return null;
+           const EU = "google" === UU ? vU.GoogleAuthProvider.credential(aU.idToken) : CU.credential({
+             idToken: aU.idToken
+           });
+           return (await vU.signInWithCredential(VU, EU)).user
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6489-L6553` → after: `L300-L302`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L300-L302)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L300-L302) · [Before (L6489-L6553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L6489-L6553)

```diff
-         return mm
-       };
- 
-       function Gx(mm, xm) {
-         return mm && sx(mm, xm, cQ)
-       }
- 
-       function fx(mm, xm) {
-         for (var Qm = 0, am = (xm = Wx(xm, mm) ? [xm] : Ex(xm)).length; null != mm && Qm < am;) mm = mm[Lx(xm[Qm++])];
-         return Qm && Qm == am ? mm : void 0
-       }
- 
-       function hx(mm, xm) {
-         return null != mm && xm in Object(mm)
-       }
- 
- ... (49 more removed lines; see GitHub link above)
+         class xU extends BU {
+           setUserProperties(UU) {
+             pU.setUserProperties(nU, UU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6555-L6639` → after: `L304-L308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R304) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L304-L308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L304-L308) · [Before (L6555-L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L6555-L6639)

```diff
-           return !!Tm && (Km || (Km = new Tx), function(mm, xm, Qm, am, Xm, Om) {
-             var nm = 2 & Xm,
-               gm = cQ(mm),
-               Ym = gm.length,
-               cm = cQ(xm),
-               Km = cm.length;
-             if (Ym != Km && !nm) return !1;
-             for (var ym = Ym; ym--;) {
-               var em = gm[ym];
-               if (!(nm ? em in xm : Hm.call(xm, em))) return !1
-             }
-             var Fm = Om.get(mm);
-             if (Fm && Om.get(xm)) return Fm == xm;
-             var bm = !0;
-             Om.set(mm, xm), Om.set(xm, mm);
-             for (var Vm = nm; ++ym < Ym;) {
- ... (69 more removed lines; see GitHub link above)
+           onIdTokenChanged(UU) {
+             vU.onIdTokenChanged(VU, UU)
+           }
+           canSignIn(UU) {
+             return null !== (0, hU.d)(UU)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6641-L6646` → after: `L310-L317`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L310-L317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L310-L317) · [Before (L6641-L6646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L6641-L6646)

```diff
-         }(mm) : function(mm) {
-           return Wx(mm) ? (xm = Lx(mm), function(mm) {
-             return null == mm ? void 0 : mm[xm]
-           }) : function(mm) {
-             return function(xm) {
-               return fx(xm, mm)
+           async signInWithPopup(UU) {
+             const pU = (0, hU.d)(UU);
+             if (null === pU) return console.warn(`The app can't sign in with ${UU}; check canSignIn first`), null;
+             try {
+               return await IU(pU, "signIn")
+             } catch (aU) {
+               if (aU instanceof lU.e && "timeout" === aU.code) return null;
+               throw (0, qU.reportClientError)("login_failed", aU, `app_${pU}`), aU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6688-L6693` → after: `L320-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L320-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L320-L328) · [Before (L6688-L6693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L6688-L6693)

```diff
-           if (em) {
-             if (!pm(xm, (function(mm, xm) {
-                 if (!em.has(xm) && (Fm === mm || Qm(Fm, mm, am, Xm, Om))) return em.add(xm)
-               }))) {
-               ym = !1;
-               break
+           async getCurrentUser(UU) {
+             const pU = await WU(UU);
+             if (null !== pU) return pU;
+             const aU = (0, hU.d)(UU);
+             if (null === aU) return null;
+             try {
+               return await IU(aU, "getCurrentUser")
+             } catch (EU) {
+               return console.error(`Failed to get the current ${UU} user from the app:`, EU), null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6695-L6697` → after: `L330-L341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L330-L341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L330-L341) · [Before (L6695-L6697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L6695-L6697)

```diff
-           } else if (Fm !== bm && !Qm(Fm, bm, am, Xm, Om)) {
-             ym = !1;
-             break
+           }
+           rememberCurrentUser() {
+             return FU()
+           }
+           async getCurrentUserEmail(UU) {
+             return await RU(UU)
+           }
+           async signOut(UU) {
+             const pU = (0, hU.d)(UU);
+             null !== pU && sU.appBridge.request(`${pU}.signOut`, {}).catch((pU => {
+               console.error(`Failed to sign out of ${UU} in the app:`, pU)
+             })), null !== await WU(UU) && await vU.signOut(VU)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6700-L6815` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L344) · [Before (L6700-L6815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L6700-L6815)

```diff
-         return Om.delete(mm), Om.delete(xm), ym
-       }
- 
-       function px(mm, xm) {
-         var Qm = mm.__data__;
-         return function(mm) {
-           var xm = typeof mm;
-           return "string" == xm || "number" == xm || "symbol" == xm || "boolean" == xm ? "__proto__" !== mm : null === mm
-         }(xm) ? Qm["string" == typeof xm ? "string" : "hash"] : Qm.map
-       }
- 
-       function lx(mm, xm) {
-         var Qm = function(mm, xm) {
-           return null == mm ? void 0 : mm[xm]
-         }(mm, xm);
-         return Nx(Qm) ? Qm : void 0
- ... (100 more removed lines; see GitHub link above)
+         return (0, HU.isMobileApp)() ? (await sU.appBridge.ready, new xU) : new PU
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L6817-L6867` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R346) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/219.js#L346) · [Before (L6817-L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/219.js#L6817-L6867)

```diff
- 
-       function aQ(mm) {
-         var xm = OQ(mm) ? mx.call(mm) : "";
-         return xm == Km || "[object GeneratorFunction]" == xm
-       }
- 
-       function XQ(mm) {
-         return "number" == typeof mm && mm > -1 && mm % 1 == 0 && mm <= am
-       }
- 
-       function OQ(mm) {
-         var xm = typeof mm;
-         return !!mm && ("object" == xm || "function" == xm)
-       }
- 
-       function nQ(mm) {
- ... (35 more removed lines; see GitHub link above)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/220.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/220.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557)

#### 1. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/220.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/220.js#L4)

```diff
-   11219: (mm, xm, Qm) => {
+   11375: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/220.js#L6) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/220.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => Fm,
-       MsnSdkAdaptor: () => um
+       BloxdDiscordActivitySdk: () => lU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L9-L98` → after: `L8-L49`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L8-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/220.js#L8-L49) · [Before (L9-L98)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/220.js#L9-L98)

```diff
-     var am = Qm(1741),
-       Xm = Qm(1438),
-       Om = Qm(2381),
-       nm = Qm(7129),
-       gm = Qm(447),
-       Ym = Qm(2374),
-       cm = Qm(1796);
-     const Km = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let ym = null;
- 
-     function em() {
-       return ym ??= async function() {
-         await (0, Xm.d)(Km, {}, !1);
-         for (let mm = 0; mm < 50 && !window.$msstart; mm++) await (0, gm.J)(100)
-       }(), ym
-     }
- ... (74 more removed lines; see GitHub link above)
+     var EU = aU(11378),
+       cU = aU(777),
+       XU = aU(455),
+       dU = aU(2485),
+       HU = aU(1846),
+       sU = aU(28),
+       hU = aU(1580),
+       DU = aU(125),
+       vU = aU(1609),
+       AU = aU(1628),
+       nU = aU(3328);
+     const MU = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L101-L110` → after: `L52-L55`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L52-L55)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/220.js#L52-L55) · [Before (L101-L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/220.js#L101-L110)

```diff
-         leaderboard: {
-           1: ["right", "left"],
-           5: ["top", "left"]
-         },
-         square: {
-           1: []
-         },
-         skyscraper: {
-           2: []
-         }
+         goalRush: "Playing",
+         heroesvbrainrots: "Battling",
+         hideseek: "Playing",
+         bingo: "Playing"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L112-L114` → after: `L57-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R57) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L57-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/220.js#L57-L180) · [Before (L112-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/220.js#L112-L114)

```diff
-     class um extends am.e {
-       constructor() {
-         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+     async function VU() {
+       const UU = (0, HU.b)(),
+         {
+           verb: pU,
+           title: aU
+         } = await bU(UU.requestedGameNameWithVariation);
+       if ((0, HU.i)(UU)) return {
+         primary: `${pU} in a Discord World`
+       };
+       const EU = `${pU} in ${aU}`;
+       return (0, XU.I)(UU.lobbyName) ? {
+         primary: EU
+       } : {
+         primary: EU,
+         secondary: `Lobby ${UU.lobbyName}`
+       }
+ ... (108 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L117-L152` → after: `L183-L386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L183-L386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/220.js#L183-L386) · [Before (L117-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/220.js#L117-L152)

```diff
-         return await em(), new um
-       }
-       playVideoAd(mm, xm) {
-         this.playVideoOrRewarded("video", mm, mm)
-       }
-       playRewarded(mm, xm) {
-         this.playVideoOrRewarded("rewarded", mm, xm)
-       }
-       canShowBloxdAd(mm) {
-         for (const xm in Dm)
-           if (mm.adId in Dm[xm]) return !1;
-         return !0
-       }
-       async renderBanner(mm) {
-         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,nm.e)(mm)}: msn placement is already showing so not requesting`);
-         const xm = Dm[mm.adType][mm.adId];
- ... (20 more removed lines; see GitHub link above)
+         console.log("Setting up Discord SDK with client id", hU.d.discordClientID);
+         const UU = new EU.d(hU.d.discordClientID, {
+           disableConsoleLogOverride: !0
+         });
+         let pU = !1;
+         setTimeout((() => {
+           pU || (console.warn("Discord SDK took too long to initialize"), (0, dU.reloadBloxd)())
+         }), 15e3), await UU.ready(), pU = !0;
+         const aU = new lU(UU);
+         return aU.isMobilePlatform() ? (aU.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
+           aU.applyDiscordSafeAreaNotch()
+         }))) : await aU.encourageHardwareAcceleration(), aU
+       }
+       async encourageHardwareAcceleration() {
+         try {
+           const {
+ ... (188 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L154-L162` → after: `L388-L393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L388-L393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/220.js#L388-L393) · [Before (L154-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/220.js#L154-L162)

```diff
-           this.currentlyShowingBannerPlacement = {
-             placementId: (0, nm.e)(mm),
-             request: am,
-             renderPromise: window.$msstart.showDisplayAdsAsync(xm).then((() => {
-               if (console.log(`AD ${(0,nm.e)(mm)}: Successfully request msn banner ad`), !am.isBeingCleared)
-                 for (const xm of Qm)(0, Om.b)(mm, "shown", xm)
-             })).catch((xm => {
-               console.log(`AD ${(0,nm.e)(mm)}: Error while requesting msn banner ad`, xm)
-             }))
+         sU.e.set({
+           notchSize: {
+             top: pU("top", window.innerHeight),
+             right: Math.max(pU("right", window.innerWidth), 7),
+             bottom: 0,
+             left: pU("left", window.innerWidth)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L164-L224` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L395-L396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/220.js#L395-L396) · [Before (L164-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/220.js#L164-L224)

```diff
-         } else console.warn(`AD ${(0,nm.e)(mm)}: couldn't find an msn unit that fit screen size`)
-       }
-       async clearBanner(mm) {
-         null !== this.currentlyShowingBannerPlacement && (0, nm.e)(mm) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,nm.e)(mm)}: Attempting to clear msn banner ads for banner`, mm), await this.clearAllBannerAds())
-       }
-       async clearAllBannerAds() {
-         try {
-           if (this.isCurrentlyClearingAllBanners) return;
-           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && (this.currentlyShowingBannerPlacement.request.isBeingCleared = !0, await this.currentlyShowingBannerPlacement.renderPromise), await window.$msstart.hideDisplayAdsAsync(), console.l … [truncated]
-         } catch (mm) {
-           console.log("AD: Error while clearing all msn banner ads", mm)
-         } finally {
-           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
-         }
-       }
-       playVideoOrRewarded(mm, xm, Qm) {
- ... (45 more removed lines; see GitHub link above)
+         })
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/221.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/221.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/221.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/221.js#L4)

```diff
-   11226: (mm, xm, Qm) => {
+   11378: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L6-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/221.js#L6-L9) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/221.js#L6-L7)

```diff
-       EmptyBannerSdkAdaptor: () => Om,
-       UnusedBannerSdkAdaptor: () => nm
+       d: () => tX,
+       h: () => UE,
+       i: () => Pd,
+       m: () => ma
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L9-L11` → after: `L11-L512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R11) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L11-L512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/221.js#L11-L512) · [Before (L9-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/221.js#L9-L11)

```diff
-     var am = Qm(2389),
-       Xm = Qm(1741);
-     class Om extends Xm.e {
+     var EU = {};
+     aU.r(EU), aU.d(EU, {
+       b: () => SE,
+       f: () => eE,
+       e: () => jE,
+       h: () => IE,
+       l: () => PE,
+       n: () => vc,
+       s: () => BE,
+       p: () => uE,
+       v: () => Mc,
+       x: () => Xc,
+       B: () => nc,
+       E: () => ZE,
+       G: () => xE,
+       I: () => Hc,
+ ... (486 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L13-L44` → after: `L514-L4072`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L514-L4072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/221.js#L514-L4072) · [Before (L13-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/221.js#L13-L44)

```diff
-         super(), this.wrapperDepth = mm, this.name = "emptybanners", this.slots = new WeakMap
-       }
-       renderBanner(mm) {
-         var xm;
-         const Qm = document.getElementById(mm.divId);
-         if (null === Qm) return void console.warn(`AD ${mm.divId}: no slot for the empty box`);
-         this.slots.set(mm, Qm);
-         ! function(mm, xm, Qm) {
-           let {
-             width: am,
-             height: Xm
-           } = xm, Om = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-           const nm = document.createElement("iframe");
-           nm.style.cssText = `display:block;width:${am}px;height:${Xm}px;border:0`, Qm(nm);
-           let gm = document.createElement("div");
-           gm.append(nm);
- ... (16 more removed lines; see GitHub link above)
+         this.spa = this.safeParseAsync, this._def = UU, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine  … [truncated]
+       }
+       get description() {
+         return this._def.description
+       }
+       _getType(UU) {
+         return nU(UU.data)
+       }
+       _getOrReturnCtx(UU, pU) {
+         return pU || {
+           common: UU.parent.common,
+           data: UU.data,
+           parsedType: nU(UU.data),
+           schemaErrorMap: this._def.errorMap,
+           path: UU.path,
+           parent: UU.parent
+ ... (3543 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/222.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/222.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/222.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/222.js#L4)

```diff
-   11233: (mm, xm, Qm) => {
+   11386: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/222.js#L6-L7) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/222.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => Om
+       BloxdMsnAccountSdk: () => nU,
+       MsnSdkAdaptor: () => bU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L8-L9` → after: `L9-L111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L9-L111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/222.js#L9-L111) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/222.js#L8-L9)

```diff
-     var am = Qm(1741),
-       Xm = Qm(1438);
+     var EU = aU(1840),
+       cU = aU(1531),
+       XU = aU(2448),
+       dU = aU(7283),
+       HU = aU(455),
+       sU = aU(2441),
+       hU = aU(1888);
+     let DU = null;
+ 
+     function vU() {
+       return DU ??= AU(), DU
+     }
+     async function AU() {
+       await (0, cU.d)("https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js", {}, !1);
+       for (let UU = 0; UU < 50 && !window.$msstart; UU++) await (0, HU.N)(100)
+     }
+ ... (87 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L11-L12` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L113-L114)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/222.js#L113-L114) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/222.js#L11-L12)

```diff
-       constructor(mm) {
-         super(), this.setOnEndCb = mm, this.name = "gamedistribution"
+       constructor() {
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L15-L46` → after: `L117-L191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L117-L191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/222.js#L117-L191) · [Before (L15-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/222.js#L15-L46)

```diff
-         let mm;
-         let xm;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: Qm => {
-             const am = () => {
-               xm && (window.adCompleteSoResume(), xm = !1), mm && (mm(), mm = null)
-             };
-             switch (Qm.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), xm = !1, mm ? (mm(), mm = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
-                 }), xm = !0;
- ... (16 more removed lines; see GitHub link above)
+         return await vU(), new bU
+       }
+       playVideoAd(UU, pU) {
+         this.playVideoOrRewarded("video", UU, UU)
+       }
+       playRewarded(UU, pU) {
+         this.playVideoOrRewarded("rewarded", UU, pU)
+       }
+       canShowBloxdAd(UU) {
+         for (const pU in VU)
+           if (UU.adId in VU[pU]) return !1;
+         return !0
+       }
+       async renderBanner(UU) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,dU.c)(UU)}: msn placement is already showing so not requesting`);
+         const pU = VU[UU.adType][UU.adId];
+ ... (59 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L48-L65` → after: `L193-L224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L193-L224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/222.js#L193-L224) · [Before (L48-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/222.js#L48-L65)

```diff
-           }
-         }, await (0, Xm.d)("https://html5.api.gamedistribution.com/main.min.js", {
-           id: "gamedistribution-jssdk"
-         }), new Om((xm => {
-           mm = xm
-         }))
-       }
-       playVideoAd(mm, xm) {
-         this.setOnEndCb(mm), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
-       }
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
-       }
-       renderBanner(mm) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(mm.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, mm.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: mm.divId
- ... (2 more removed lines; see GitHub link above)
+           };
+           window.adStartSoPause(null, {
+             preventMovement: !0
+           }), aU()
+         } else EU(`AD: Can't play MSN ${UU} ad because sdk is not loaded`)
+       }
+     }
+ 
+     function CU(UU) {
+       let pU, aU;
+       switch (UU.placement) {
+         case "top":
+           pU = (window.innerWidth - UU.width) / 2, aU = MU;
+           break;
+         case "right":
+           pU = window.innerWidth - UU.width - MU, aU = window.innerHeight / 2 - UU.height / 2 - 10;
+ ... (16 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/223.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/223.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L4-L6` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L4-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/223.js#L4-L22) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/223.js#L4-L6)

```diff
-   11240: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       CoolMathGamesSdkAdaptor: () => Om
+   11391: (UU, pU, aU) => {
+     function EU(UU, pU, aU) {
+       let {
+         width: EU,
+         height: cU
+       } = pU, XU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const dU = document.createElement("iframe");
+       dU.style.cssText = `display:block;width:${EU}px;height:${cU}px;border:0`, aU(dU);
+       let HU = document.createElement("div");
+       HU.append(dU);
+       for (let sU = 0; sU < XU; sU++) {
+         const UU = document.createElement("div");
+         UU.append(HU), HU = UU
+       }
+       UU.replaceChildren(HU)
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L8-L9` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/223.js#L24-L25) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/223.js#L8-L9)

```diff
-     var am = Qm(1741),
-       Xm = Qm(1438);
+     var cU = aU(2452),
+       XU = aU(1840);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L11-L16` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/223.js#L27-L28) · [Before (L11-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/223.js#L11-L16)

```diff
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       constructor(UU) {
+         super(), this.wrapperDepth = UU, this.name = "emptybanners", this.slots = new WeakMap
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L18-L21` → after: `L30-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/223.js#L30-L37) · [Before (L18-L21)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/223.js#L18-L21)

```diff
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const mm = document.getElementsByClassName("ads-popup");
-         for (const xm of mm) xm instanceof HTMLElement && (xm.style.position = "fixed")
+       renderBanner(UU) {
+         var pU;
+         const aU = document.getElementById(UU.divId);
+         if (null === aU) return void console.warn(`AD ${UU.divId}: no slot for the empty box`);
+         this.slots.set(UU, aU);
+         EU(aU, null !== (pU = "responsive" === UU.dims ? (0, cU.m)(UU.width, UU.height) : null) && void 0 !== pU ? pU : UU, (UU => {
+           UU.title = "Empty ad place", UU.tabIndex = -1, UU.style.pointerEvents = "none", UU.style.background = "rgba(128, 128, 128, 0.35)"
+         }), this.wrapperDepth)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L23-L24` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L39-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/223.js#L39-L41) · [Before (L23-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/223.js#L23-L24)

```diff
-       doAdBreakComplete() {
-         this.adBreakCompleteCallback()
+       clearBanner(UU) {
+         var pU;
+         null === (pU = this.slots.get(UU)) || void 0 === pU || pU.replaceChildren()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L26-L27` → after: `L43-L46`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR43) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L43-L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/223.js#L43-L46) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/223.js#L26-L27)

```diff
-       static async setup() {
-         return await (0, Xm.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, Xm.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new Om
+     }
+     class HU extends XU.e {
+       canShowBloxdAd() {
+         return !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/224.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/224.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/224.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/224.js#L4)

```diff
-   11247: (mm, xm, Qm) => {
+   11399: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/224.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/224.js#L6)

```diff
-       AdMobSdkAdaptor: () => Um
+       GameDistributionSdkAdaptor: () => XU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L8-L174` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/224.js#L8-L9) · [Before (L8-L174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/224.js#L8-L174)

```diff
-     var am = Qm(1741),
-       Xm = Qm(16),
-       Om = Qm(7852),
-       nm = Qm(2345),
-       gm = Qm(2358),
-       Ym = Qm(896),
-       cm = Qm(11249),
-       Km = Qm(1977),
-       ym = Qm(1989),
-       em = Qm(1985);
- 
-     function Fm(mm, xm, Qm) {
-       try {
-         (0, ym.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: mm,
- ... (151 more removed lines; see GitHub link above)
+     var EU = aU(1840),
+       cU = aU(1531);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L177-L195` → after: `L12-L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L12-L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/224.js#L12-L52) · [Before (L177-L195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/224.js#L177-L195)

```diff
-         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
-           const xm = this.unsettledInterstitials[0];
-           var Qm;
-           "ads.showInterstitial" !== mm || void 0 === xm || xm.opened || (xm.opened = !0, null === (Qm = xm.onCovers) || void 0 === Qm || Qm.call(xm))
-         })), nm.appBridge.on("ads.bannerStatus", (mm => {
-           let {
-             placementId: xm,
-             shown: Qm,
-             error: am
-           } = mm;
-           const Xm = this.loadsAwaitingAnswer.delete(xm),
-             Om = this.isPlacementUp(xm);
-           if (this.answers.answered(xm, {
-               answersLoad: Xm,
-               up: Om,
-               RK: this.isPlacementKept(xm)
- ... (3 more removed lines; see GitHub link above)
+         super(), this.setOnEndCb = UU, this.name = "gamedistribution"
+       }
+       static async setup() {
+         let UU;
+         let pU;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: aU => {
+             const EU = () => {
+               pU && (window.adCompleteSoResume(), pU = !1), UU && (UU(), UU = null)
+             };
+             switch (aU.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), pU = !1, UU ? (UU(), UU = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L198-L200` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR55) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L55-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/224.js#L55-L56) · [Before (L198-L200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/224.js#L198-L200)

```diff
-       static async setup() {
-         const mm = "mobileIos" === Jm.siteUsed ? "mobileIos" : "mobileAndroid";
-         return console.log(`AD: AdMobSDK initialised for ${mm}`), new Um(mm)
+       playVideoAd(UU, pU) {
+         this.setOnEndCb(UU), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L202-L273` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L58-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/224.js#L58-L59) · [Before (L202-L273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/224.js#L202-L273)

```diff
-       muteGameDuring(mm) {
-         return this.fullScreenAdsInFlight++, Xm.e.set({
-           soundOnFromAd: !1
-         }), mm.finally((() => {
-           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (Xm.e.set({
-             soundOnFromAd: !0
-           }), Om.e.recoverAudio())
-         }))
-       }
-       playRewarded(mm, xm) {
-         const Qm = this.adUnitIds.rewarded,
-           am = nm.appBridge.request("ads.showRewarded", {
-             placementId: Qm
-           });
-         Pm("rewarded", "ads.showRewarded", am, this.muteGameDuring(am).then((Qm => {
-           let {
- ... (56 more removed lines; see GitHub link above)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L276-L326` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR62) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L62-L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/224.js#L62-L64) · [Before (L276-L326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/224.js#L276-L326)

```diff
-         var xm;
-         const Qm = (0, Am.e)(mm),
-           am = this.adUnitIds.banners[Qm];
-         if (void 0 === am) return;
-         const Xm = document.getElementById(mm.divId);
-         if (!Xm) return console.warn(`AD ${Qm}: AdMob renderBanner called but div ${mm.divId} is not in DOM`), void this.clearKeptBanner(mm);
-         const Om = Xm.getBoundingClientRect(),
-           gm = window.innerWidth,
-           Ym = window.innerHeight;
-         if (0 === gm || 0 === Ym) return console.warn(`AD ${Qm}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(mm);
-         const cm = (0, dm.f)(mm.alias, Om.width, Om.height);
-         if (0 === cm.length) {
-           console.log(`AD ${Qm}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${Om.width}x${Om.height} slot`);
-           const mm = this.bannerPlacementByBloxdId.get(Qm);
-           return void(void 0 !== mm && this.dropBanner(Qm, mm))
-         }
- ... (35 more removed lines; see GitHub link above)
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(UU.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, UU.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: UU.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((UU => console.info(UU)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/225.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/225.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/225.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/225.js#L4)

```diff
-   11257: (mm, xm, Qm) => {
+   11404: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/225.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/225.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => Om
+       CoolMathGamesSdkAdaptor: () => XU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/225.js#L8-L9) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/225.js#L8-L9)

```diff
-     var am = Qm(1741),
-       Xm = Qm(1438);
+     var EU = aU(1840),
+       cU = aU(1531);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L12` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR12) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L12-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/225.js#L12-L24) · [Before (L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/225.js#L12)

```diff
-         super(), this.name = "adsense"
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+         const UU = document.getElementsByClassName("ads-popup");
+         for (const pU of UU) pU instanceof HTMLElement && (pU.style.position = "fixed")
+       }
+       doAdBreakComplete() {
+         this.adBreakCompleteCallback()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L15-L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/225.js#L27) · [Before (L15-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/225.js#L15-L27)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(mm) {
-           window.adsbygoogle.push(mm)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
-           }
-         }), await (0, Xm.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new Om
+         return await (0, cU.d)("https://ajax.googleapis.com/ajax/libs/jquery/3.6.3/jquery.min.js"), await (0, cU.d)("https://www.coolmathgames.com/sites/default/files/cmg-ads.js"), new XU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L30-L49` → after: `L30-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L30-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/225.js#L30-L36) · [Before (L30-L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/225.js#L30-L49)

```diff
-         console.log("playPreroll requested");
-         let Qm = !1;
-         const am = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), Qm = !0, mm()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === xm ? "start" : "next",
-           name: xm,
-           beforeAd: () => {
-             console.log("beforeAd called"), clearTimeout(am), window.adStartSoPause(null, {
-               preventMovement: !0
-             })
-           },
-           afterAd: () => {
-             console.log("afterAd called"), window.adCompleteSoResume()
-           },
- ... (4 more removed lines; see GitHub link above)
+         this.adBreakStartCallback = () => {
+           console.log("CoolMathGames adBreak Started"), window.adStartSoPause(null, {
+             preventMovement: !0
+           })
+         }, this.adBreakCompleteCallback = () => {
+           console.log("CoolMathGames adBreak Complete"), window.adCompleteSoResume(), UU()
+         }, window.hasOwnProperty("cmgAdBreak") && window.cmgAdBreak()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/226.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/226.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843)

#### 1. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/226.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/226.js#L4)

```diff
-   11262: (mm, xm, Qm) => {
+   11411: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/226.js#L6) · [Before (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/226.js#L6)

```diff
-       AditudeSdkAdaptor: () => nm
+       AdMobSdkAdaptor: () => GU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L8-L9` → after: `L8-L172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L8-L172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/226.js#L8-L172) · [Before (L8-L9)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/226.js#L8-L9)

```diff
-     var am = Qm(1741),
-       Xm = Qm(1438);
+     var EU = aU(1840),
+       cU = aU(28),
+       XU = aU(8e3),
+       dU = aU(2395),
+       HU = aU(2426),
+       sU = aU(945),
+       hU = aU(11416),
+       DU = aU(2042),
+       vU = aU(2052),
+       AU = aU(2044);
+ 
+     function nU(UU, pU, aU) {
+       try {
+         (0, vU.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: UU,
+ ... (149 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L11-L12` → after: `L174-L197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L174-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/226.js#L174-L197) · [Before (L11-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/226.js#L11-L12)

```diff
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
+       mobileAndroid: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/7081016880",
+           leaderboard_4: "ca-app-pub-5991928098122027/6301601920",
+           leaderboard_5: "ca-app-pub-5991928098122027/7592152779",
+           skyscraper_1: "ca-app-pub-5991928098122027/1026744422",
+           skyscraper_2: "ca-app-pub-5991928098122027/3483866894",
+           square_1: "ca-app-pub-5991928098122027/6381115670"
+         },
+         rewarded: "ca-app-pub-5991928098122027/5726886857",
+         interstitial: "ca-app-pub-5991928098122027/1979213537"
+       },
+       mobileIos: {
+         banners: {
+           leaderboard_1: "ca-app-pub-5991928098122027/4652945503",
+           leaderboard_4: "ca-app-pub-5991928098122027/2921518285",
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L15-L16` → after: `L200-L220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R200) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L200-L220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/226.js#L200-L220) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/226.js#L15-L16)

```diff
-       constructor() {
-         super(), this.name = "aditude"
+       constructor(UU) {
+         super(), this.name = "admob", this.bannerAutoRefresh = "alwaysOn", this.adUnitIds = void 0, this.bannerPlacementByBloxdId = new Map, this.renderedDivByBloxdId = new Map, this.loadedUnitByBloxdId = new Map, this.filledPlacements = new Set, this.keptBloxdIds = new Set, this … [truncated]
+           const pU = this.unsettledInterstitials[0];
+           var aU;
+           "ads.showInterstitial" !== UU || void 0 === pU || pU.opened || (pU.opened = !0, null === (aU = pU.onCovers) || void 0 === aU || aU.call(pU))
+         })), dU.appBridge.on("ads.bannerStatus", (UU => {
+           let {
+             placementId: pU,
+             shown: aU,
+             error: EU
+           } = UU;
+           const cU = this.loadsAwaitingAnswer.delete(pU),
+             XU = this.isPlacementUp(pU);
+           if (this.answers.answered(pU, {
+               answersLoad: cU,
+               up: XU,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L19-L24` → after: `L223-L233`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L223-L233)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/226.js#L223-L233) · [Before (L19-L24)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/226.js#L19-L24)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, Xm.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new nm
-       }
-       playVideoAd(mm, xm) {
-         this.playVideoOrRewarded("video", mm, mm)
+         const UU = "mobileIos" === WU.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${UU}`), new GU(UU)
+       }
+       muteGameDuring(UU) {
+         return this.fullScreenAdsInFlight++, cU.e.set({
+           soundOnFromAd: !1
+         }), UU.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (cU.e.set({
+             soundOnFromAd: !0
+           }), XU.b.recoverAudio())
+         }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L27` → after: `L236-L297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L236-L297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/226.js#L236-L297) · [Before (L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/226.js#L27)

```diff
-         this.playVideoOrRewarded("rewarded", mm, xm)
+         const aU = this.adUnitIds.rewarded,
+           EU = dU.appBridge.request("ads.showRewarded", {
+             placementId: aU
+           });
+         rU("rewarded", "ads.showRewarded", EU, this.muteGameDuring(EU).then((aU => {
+           let {
+             rewarded: EU
+           } = aU;
+           EU ? UU() : pU()
+         }), (UU => {
+           console.warn(`AD ${aU}: AdMob rewarded failed:`, UU), pU()
+         })), (UU => {
+           let {
+             rewarded: pU
+           } = UU;
+           return pU ? "rewarded" : "not_rewarded"
+ ... (46 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L43-L48` → after: `L301-L328`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L301-L328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/226.js#L301-L328) · [Before (L43-L48)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/226.js#L43-L48)

```diff
-         let Xm = !1;
-         const nm = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", Xm = !0
-           },
-           gm = (mm, xm) => {
-             console.error(`AD: Error while playing Aditude video ad: ${mm}:`, xm), nm(), Qm()
+         const aU = (0, qU.c)(UU),
+           EU = this.adUnitIds.banners[aU];
+         if (void 0 === EU) return;
+         const cU = document.getElementById(UU.divId);
+         if (!cU) return console.warn(`AD ${aU}: AdMob renderBanner called but div ${UU.divId} is not in DOM`), void this.clearKeptBanner(UU);
+         const XU = cU.getBoundingClientRect(),
+           HU = window.innerWidth,
+           sU = window.innerHeight;
+         if (0 === HU || 0 === sU) return console.warn(`AD ${aU}: AdMob renderBanner skipped \u2014 viewport has zero dimension`), void this.clearKeptBanner(UU);
+         const hU = (0, zU.f)(UU.alias, XU.width, XU.height);
+         if (0 === hU.length) {
+           console.log(`AD ${aU}: AdMob renderBanner skipped \u2014 no AdMob size fits its ${XU.width}x${XU.height} slot`);
+           const UU = this.bannerPlacementByBloxdId.get(aU);
+           return void(void 0 !== UU && this.dropBanner(aU, UU))
+         }
+         const DU = this.bannerPlacementByBloxdId.get(aU) === EU,
+ ... (12 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L50-L79` → after: `L330-L394`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L330-L394)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/226.js#L330-L394) · [Before (L50-L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/226.js#L50-L79)

```diff
-         if (console.log(`AD: Requesting Aditude ${mm} ad`), void 0 === (null === (am = window.tude) || void 0 === am ? void 0 : am.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${mm} ad playing`), void gm("Aditude ad lib not loaded", null);
-         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
-           console.log("AD: Inside Aditude window.tude.cmd.push");
-           try {
-             window.tude.requestInstreamPlayer({
-               code: Om[mm],
-               divId: "GenericVideoInner",
-               mode: "adOnly"
-             }).then((Qm => {
-               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Qm.on("playerClose", ((Qm, am) => {
-                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${mm} ad`), nm(), xm()
-               })).on("adPrefetchError", ((mm, xm) => {
-                 console.log("AD: Inside Aditude player.on adPrefetchError"), gm("Prefetch error", xm)
-               })).on("adError", ((mm, xm) => {
-                 console.log("AD: Inside Aditude player.on adError"), gm("Generic error", xm)
-               }));
- ... (14 more removed lines; see GitHub link above)
+         this.keptBloxdIds.delete(aU), this.bannerPlacementByBloxdId.set(aU, EU), this.renderedDivByBloxdId.set(aU, UU.divId), this.loadedUnitByBloxdId.set(aU, nU), console.log(`AD ${aU}: AdMob renderBanner placementId=${EU}${vU?" (kept ad)":""} unit=${nU.width}x${nU.height} box=` … [truncated]
+           placementId: EU,
+           ...KU,
+           sizes: hU
+         })
+       }
+       clearBanner(UU) {
+         const pU = (0, qU.c)(UU),
+           aU = this.bannerPlacementByBloxdId.get(pU);
+         if (void 0 === aU) return;
+         const EU = this.renderedDivByBloxdId.get(pU);
+         EU === UU.divId ? (console.log(`AD ${pU}: AdMob clearBanner placementId=${aU}`), this.dropBanner(pU, aU)) : console.log(`AD ${pU}: AdMob clearBanner for ${UU.divId} ignored: the slot's banner is ${EU}'s`)
+       }
+       dropBanner(UU, pU) {
+         this.answers.closed(pU, this.loadsAwaitingAnswer.has(pU)), this.bannerPlacementByBloxdId.delete(UU), this.renderedDivByBloxdId.delete(UU), this.loadedUnitByBloxdId.delete(UU), this.keptBloxdIds.delete(UU), this.bannerFirstResponseSeen.delete(pU), this.filledPlacements.del … [truncated]
+           placementId: pU
+ ... (49 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/227.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/227.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L5-L3063` → after: `L4-L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L4-L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/227.js#L4-L51) · [Before (L5-L3063)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/227.js#L5-L3063)

```diff
-   11283: (mm, xm, Qm) => {
-     var am = Qm(11292);
-     xm.c = {
-       prefix: am.prefix,
-       iconName: am.iconName,
-       icon: [am.width, am.height, am.aliases, am.unicode, am.svgPathData]
-     }, xm.e = xm.c, am.prefix, am.iconName, am.width, am.height, am.aliases, am.unicode, am.svgPathData, am.aliases
-   },
-   11298: (mm, xm) => {
-     var Qm = "alarm-clock",
-       am = [9200],
-       Xm = "f34e",
-       Om = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     xm.b = {
-       prefix: "fas",
-       iconName: Qm,
- ... (3043 more removed lines; see GitHub link above)
+   11426: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       AdsenseForGamesSdkAdaptor: () => XU
+     });
+     var EU = aU(1840),
+       cU = aU(1531);
+     class XU extends EU.e {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(UU) {
+           window.adsbygoogle.push(UU)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+ ... (32 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/228.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/228.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/228.js#L4-L6) · [Before (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/228.js#L4-L28)

```diff
-   12903: (mm, xm) => {
-     var Qm = "youtube",
-       am = [61802],
-       Xm = "f167",
-       Om = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     xm.e = {
-       prefix: "fab",
-       iconName: Qm,
-       icon: [576, 512, am, Xm, Om]
-     }, xm.f = xm.e
-   },
-   42015: (mm, xm) => {
-     var Qm = "anchor",
-       am = [9875],
-       Xm = "f13d",
-       Om = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   11430: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       AditudeSdkAdaptor: () => dU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L30-L281` → after: `L8-L80`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L8-L80)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/228.js#L8-L80) · [Before (L30-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/228.js#L30-L281)

```diff
-     var Qm = "bolt",
-       am = [9889, "zap"],
-       Xm = "f0e7",
-       Om = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     xm.definition = {
-       prefix: "fas",
-       iconName: Qm,
-       icon: [448, 512, am, Xm, Om]
-     }, xm.faBolt = xm.definition, xm.prefix = "fas", xm.iconName = Qm, xm.width = 448, xm.height = 512, xm.ligatures = am, xm.unicode = Xm, xm.svgPathData = Om, xm.aliases = am
-   },
-   11504: (mm, xm) => {
-     var Qm = "circle",
-       am = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       Xm = "f111",
-       Om = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     xm.c = {
- ... (236 more removed lines; see GitHub link above)
+     var EU = aU(1840),
+       cU = aU(1531);
+     const XU = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class dU extends EU.e {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, cU.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new dU
+       }
+       playVideoAd(UU, pU) {
+ ... (57 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/229.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/229.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L4-L11` → after: `L5-L56`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR5) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L5-L56)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L5-L56) · [Before (L4-L11)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L4-L11)

```diff
-   13578: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => um,
-       f: () => Vm,
-       g: () => Dm,
-       k: () => bm,
-       o: () => Fm,
-       s: () => em
+   11456: (UU, pU, aU) => {
+     var EU = aU(11465);
+     pU.c = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+     }, pU.e = pU.c, EU.prefix, EU.iconName, EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData, EU.aliases
+   },
+   11474: (UU, pU) => {
+     var aU = "alarm-clock",
+       EU = [9200],
+       cU = "f34e",
+       XU = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     pU.c = {
+       prefix: "fas",
+       iconName: aU,
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L13-L138` → after: `L58-L136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR58) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L58-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L58-L136) · [Before (L13-L138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L13-L138)

```diff
-     Qm(54);
-     var am = Qm(1349),
-       Xm = Qm.n(am),
-       Om = Qm(729),
-       nm = Qm(3771),
-       gm = Qm(1469),
-       Ym = Qm(5862),
-       cm = Qm(13581),
-       Km = Qm(1375);
- 
-     function ym(mm) {
-       return (0, cm.y)(mm, Om.j, cm.h, cm.k, cm.n)
-     }
- 
-     function em(mm) {
-       const xm = [];
- ... (110 more removed lines; see GitHub link above)
+     var aU = "angles-up",
+       EU = ["angle-double-up"],
+       cU = "f102",
+       XU = "M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 109.3 329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160zm160 352l-160-160c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [384, 512, EU, cU, XU]
+     }, pU.faAnglesUp = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 384, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11497: (UU, pU) => {
+     var aU = "archway",
+       EU = [],
+       cU = "f557",
+       XU = "M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z";
+     pU.c = {
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L140-L330` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L138-L166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L138-L166) · [Before (L140-L330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L140-L330)

```diff
-     var am = Qm(54),
-       Xm = Qm(7656),
-       Om = Qm(1394),
-       nm = Qm(1920),
-       gm = Qm(23),
-       Ym = Qm(7078),
-       cm = Qm(3771),
-       Km = Qm(729),
-       ym = Qm(2695),
-       em = Qm(2762),
-       Fm = Qm(1469),
-       bm = Qm(16),
-       Vm = Qm(2162),
-       Dm = Qm(13578),
-       um = Qm(13583),
-       Pm = Qm(13581),
- ... (175 more removed lines; see GitHub link above)
+     var aU = "arrow-up-right-from-square",
+       EU = ["external-link"],
+       cU = "f08e",
+       XU = "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35. … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faArrowUpRightFromSquare = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11545: (UU, pU, aU) => {
+     var EU = aU(11549);
+     pU.c = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L332-L335` → after: `L168-L176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L168-L176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L168-L176) · [Before (L332-L335)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L332-L335)

```diff
-     var am = Qm(2670);
-     const Xm = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       Om = mm => "string" === typeof mm.icon && "" !== mm.icon && "string" === typeof mm.keycode && Xm.test(mm.keycode),
-       nm = mm => "Space" === mm ? "_" : am.l[mm]
+     var aU = "arrows-left-right",
+       EU = ["arrows-h"],
+       cU = "f07e",
+       XU = "M470.6 374.6l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l41.4 41.4-357.5 0 41.4-41.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-96 96c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45. … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [576, 512, EU, cU, XU]
+     }, pU.faArrowsLeftRight = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 576, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L337-L339` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L178-L180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L178-L180) · [Before (L337-L339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L337-L339)

```diff
-   13583: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Xm
+   11565: (UU, pU) => {
+     Object.defineProperty(pU, "__esModule", {
+       value: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L341-L345` → after: `L182-L190`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR182) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L182-L190)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L182-L190) · [Before (L341-L345)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L341-L345)

```diff
-     var am = Qm(16);
- 
-     function Xm() {
-       return !am.e.get("isTouchScreen") && null !== document.pointerLockElement
-     }
+     var aU = "arrows-rotate",
+       EU = [128472, "refresh", "sync"],
+       cU = "f021",
+       XU = "M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6  … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faArrowsRotate = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L347-L355` → after: `L192-L194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L192-L194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L192-L194) · [Before (L347-L355)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L347-L355)

```diff
-   13607: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => ym,
-       e: () => Vm,
-       g: () => bm,
-       k: () => tm,
-       n: () => Dm,
-       o: () => Pm,
-       p: () => um
+   11549: (UU, pU) => {
+     Object.defineProperty(pU, "__esModule", {
+       value: !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L357-L528` → after: `L196-L240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L196-L240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L196-L240) · [Before (L357-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L357-L528)

```diff
-     var am = Qm(54),
-       Xm = Qm(5072),
-       Om = Qm(23),
-       nm = Qm(16),
-       gm = Qm(13611),
-       Ym = Qm(13601),
-       cm = Qm(922),
-       Km = Qm(5820);
-     const ym = 2e3,
-       em = 2,
-       Fm = 8;
- 
-     function bm(mm, xm) {
-       let {
-         lowPriority: Qm = !1
-       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
- ... (156 more removed lines; see GitHub link above)
+     var aU = "arrows-up-down-left-right",
+       EU = ["arrows"],
+       cU = "f047",
+       XU = "M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4 0 114.7-114.7 0 9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 114.7  … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faArrowsUpDownLeftRight = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11568: (UU, pU) => {
+     var aU = "award",
+       EU = [],
+       cU = "f559",
+       XU = "M245.9-25.9c-13.4-8.2-30.3-8.2-43.7 0-24.4 14.9-39.5 18.9-68.1 18.3-15.7-.4-30.3 8.1-37.9 21.9-13.7 25.1-24.8 36.2-49.9 49.9-13.8 7.5-22.2 22.2-21.9 37.9 .7 28.6-3.4 43.7-18.3 68.1-8.2 13.4-8.2 30.3 0 43.7 14.9 24.4 18.9 39.5 18.3 68.1-.4 15.7 8.1 30.3 21.9 37.9 22.1  … [truncated]
+     pU.d = {
+ ... (29 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L530-L557` → after: `L242-L318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR242) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L242-L318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L242-L318) · [Before (L530-L557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L530-L557)

```diff
-     const am = 14,
-       Xm = 6,
-       Om = (am + Xm) / 2,
-       nm = 200,
-       gm = nm / 2,
-       Ym = nm / 2 - 1,
-       cm = Xm / am * (nm / 2),
-       Km = (mm, xm) => -Math.PI / 2 + 2 * mm * Math.PI / xm,
-       ym = (mm, xm, Qm) => {
-         const am = 2 * Math.PI / Qm;
-         return (Math.round((Math.atan2(xm, mm) + Math.PI / 2) / am) % Qm + Qm) % Qm
-       },
-       em = .5,
-       Fm = (mm, xm, Qm) => Math.hypot(mm.x, mm.y) < em ? Qm : ym(mm.x, mm.y, xm),
-       bm = (mm, xm, Qm, am, Xm) => {
-         const Om = Math.PI / xm,
- ... (12 more removed lines; see GitHub link above)
+     var aU = "bars",
+       EU = ["navicon"],
+       cU = "f0c9",
+       XU = "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-3 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [448, 512, EU, cU, XU]
+     }, pU.faBars = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 448, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11584: (UU, pU) => {
+     var aU = [128716],
+       EU = "f236",
+       cU = "M32 32c17.7 0 32 14.3 32 32l0 224 224 0 0-128c0-17.7 14.3-32 32-32l160 0c53 0 96 43 96 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-448 0 0 64c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 46.3 14.3 32 32 32zm80 160a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z";
+     pU.e = {
+       prefix: "fas",
+ ... (61 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L559-L655` → after: `L320-L375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L320-L375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L320-L375) · [Before (L559-L655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L559-L655)

```diff
-     var am = Qm(54),
-       Xm = Qm(16),
-       Om = Qm(13601),
-       nm = Qm(13607),
-       gm = Qm(5820),
-       Ym = Qm(13578),
-       cm = Qm(13611),
-       Km = Qm(2338);
-     const ym = 150,
-       em = 1e3;
- 
-     function Fm() {
-       const mm = (0, Km.k)("wheelClosedDraw");
-       return "zero" === mm || "off" === mm ? mm : "nearZero"
-     }
- 
- ... (81 more removed lines; see GitHub link above)
+     var aU = "bolt",
+       EU = [9889, "zap"],
+       cU = "f0e7",
+       XU = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [448, 512, EU, cU, XU]
+     }, pU.faBolt = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 448, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11629: (UU, pU) => {
+     var aU = "bookmark",
+       EU = [128278, 61591],
+       cU = "f02e",
+       XU = "M64 0C28.7 0 0 28.7 0 64L0 480c0 11.5 6.2 22.2 16.2 27.8s22.3 5.5 32.2-.4L192 421.3 335.5 507.4c9.9 5.9 22.2 6.1 32.2 .4S384 491.5 384 480l0-416c0-35.3-28.7-64-64-64L64 0z";
+     pU.d = {
+ ... (40 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L657-L674` → after: `L377-L452`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L377-L452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L377-L452) · [Before (L657-L674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L657-L674)

```diff
-     var am = Qm(54),
-       Xm = Qm(13546),
-       Om = Qm(5067);
- 
-     function nm() {
-       const mm = (0, Om.j)("shopInfo"),
-         [, xm] = (0, am.useState)((() => (0, Xm.c)(mm)));
-       return (0, Om.h)("shopInfo", (mm => {
-         xm((0, Xm.c)(mm))
-       })), !(0, Xm.c)(mm)
-     }
-   },
-   13514: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Om,
-       i: () => nm,
- ... (2 more removed lines; see GitHub link above)
+     var aU = "camera",
+       EU = [62258, "camera-alt"],
+       cU = "f030",
+       XU = "M149.1 64.8L138.7 96 64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-74.7 0-10.4-31.2C356.4 45.2 338.1 32 317.4 32L194.6 32c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faCamera = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11652: (UU, pU, aU) => {
+     var EU = aU(11658);
+     pU.c = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+ ... (60 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L676-L718` → after: `L454-L532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR454) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L454-L532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L454-L532) · [Before (L676-L718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L676-L718)

```diff
-     var am = Qm(13519);
-     const Xm = mm => {
-         const xm = [];
-         mm.holdingGun && xm.push({
-           kind: "reload"
-         }), mm.touchscreenActionButton && xm.push({
-           kind: "touchButton",
-           label: mm.touchscreenActionButton
-         });
-         for (const Om of null !== (Qm = null === (Xm = mm.customButtons) || void 0 === Xm ? void 0 : Xm.filter(am.f)) && void 0 !== Qm ? Qm : []) {
-           var Qm, Xm;
-           xm.push({
-             kind: "customButton",
-             id: Om.id,
-             icon: Om.icon,
-             description: Om.description
- ... (27 more removed lines; see GitHub link above)
+     var aU = "cart-shopping",
+       EU = [128722, "shopping-cart"],
+       cU = "f07a",
+       XU = "M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4  … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [640, 512, EU, cU, XU]
+     }, pU.faCartShopping = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 640, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11690: (UU, pU) => {
+     var aU = "check",
+       EU = [10003, 10004],
+       cU = "f00c",
+       XU = "M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z";
+     pU.b = {
+ ... (63 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L720-L741` → after: `L534-L542`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L534-L542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L534-L542) · [Before (L720-L741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L720-L741)

```diff
-     var am = Qm(54),
-       Xm = Qm(23),
-       Om = Qm(1920),
-       nm = Qm(13514),
-       gm = Qm(13523);
-     let Ym = null;
-     const cm = () => Ym,
-       Km = mm => {
-         (0, nm.k)(Ym, mm) || (Ym = mm, Xm.k.LK(gm.g, Ym))
-       },
-       ym = () => {
-         const [mm, xm] = (0, am.useState)(cm);
-         return (0, Om.d)(gm.g, xm), mm
-       };
-     let em = !1;
-     const Fm = mm => {
- ... (6 more removed lines; see GitHub link above)
+     var aU = "circle-info",
+       EU = ["info-circle"],
+       cU = "f05a",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faCircleInfo = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L743-L751` → after: `L544-L546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L544-L546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L544-L546) · [Before (L743-L751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L743-L751)

```diff
-   13523: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Om,
-       g: () => am,
-       h: () => Xm,
-       k: () => gm,
-       m: () => Ym,
-       p: () => cm,
-       s: () => nm
+   11723: (UU, pU) => {
+     Object.defineProperty(pU, "__esModule", {
+       value: !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L753-L766` → after: `L548-L571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L548-L571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L548-L571) · [Before (L753-L766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L753-L766)

```diff
-     const am = "controllerActionHintChanged",
-       Xm = "controllerActionWheelHintChanged",
-       Om = "controllerOpenChat",
-       nm = "controllerSneakToggledChanged",
-       gm = "controllerAttackLatchedChanged",
-       Ym = "controllerDropStackHoldChanged",
-       cm = "controllerPickBlockHintChanged"
-   },
-   13448: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => nm,
-       g: () => Om,
-       k: () => Ym,
-       o: () => gm
+     var aU = "circle-plus",
+       EU = ["plus-circle"],
+       cU = "f055",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM232 344l0-64-64 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l64 0 0-64c0-13.3 10.7-24 24-24s24 10.7 24 24l0 64 64 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-64 0 0 64c0 13.3-10.7 24-24 24s-24-10.7-24-24z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faCirclePlus = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11725: (UU, pU) => {
+     var aU = "circle-xmark",
+       EU = [61532, "times-circle", "xmark-circle"],
+       cU = "f057",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c9.4-9.4 24.6-9.4 33.9 0l55 55 55-55c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-55 55 55 55c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-55-55-55 55c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l55-55-55-55c-9.4-9.4-9.4- … [truncated]
+     pU.c = {
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L768-L792` → after: `L573-L581`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L573-L581)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L573-L581) · [Before (L768-L792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L768-L792)

```diff
-     var am = Qm(1920),
-       Xm = Qm(1872);
-     const Om = "controllerInventoryCursorChanged",
-       nm = {
-         showing: !1,
-         kind: null,
-         holding: !1,
-         slotHasItem: !1,
-         pressHints: null,
-         hasCategories: !1,
-         hasList: !1,
-         openButtonCloses: !1,
-         steppingSlots: !1,
-         quickMoveToHotbar: !1,
-         dropStackHold: null,
-         hotbarPicking: !1
- ... (9 more removed lines; see GitHub link above)
+     var aU = "clock-rotate-left",
+       EU = ["history"],
+       cU = "f1da",
+       XU = "M288 64c106 0 192 86 192 192S394 448 288 448c-65.2 0-122.9-32.5-157.6-82.3-10.1-14.5-30.1-18-44.6-7.9s-18 30.1-7.9 44.6C124.1 468.6 201 512 288 512 429.4 512 544 397.4 544 256S429.4 0 288 0C202.3 0 126.5 42.1 80 106.7L80 80c0-17.7-14.3-32-32-32S16 62.3 16 80l0 112c0 1 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [576, 512, EU, cU, XU]
+     }, pU.faClockRotateLeft = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 576, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L794-L802` → after: `L583-L670`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L583-L670)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L583-L670) · [Before (L794-L802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L794-L802)

```diff
-   13442: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => em,
-       e: () => gm,
-       f: () => Ym,
-       g: () => nm,
-       h: () => Om,
-       i: () => Km,
-       j: () => ym
+   11744: (UU, pU) => {
+     var aU = "cloud-bolt",
+       EU = [127785, "thunderstorm"],
+       cU = "f76c",
+       XU = "M0 224c0 53 43 96 96 96l38.6 0 124.1-111c12.2-10.9 28-17 44.4-17 44.6 0 76.5 43 63.7 85.7L354.1 320 416 320c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1- … [truncated]
+     pU.d = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.g = pU.d
+   },
+   11753: (UU, pU) => {
+     var aU = "cloud-fog",
+       EU = [127787, "fog"],
+       cU = "f74e",
+       XU = "M32 224c0 53 43 96 96 96l320 0c53 0 96-43 96-96s-43-96-96-96c-.5 0-1.1 0-1.6 0 1.1-5.2 1.6-10.5 1.6-16 0-44.2-35.8-80-80-80-24.3 0-46.1 10.9-60.8 28-18.7-35.7-56.1-60-99.2-60-61.9 0-112 50.1-112 112 0 7.1 .7 14.1 1.9 20.8-38.3 12.6-65.9 48.7-65.9 91.2zM512 392c0-13.3- … [truncated]
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L804-L828` → after: `L672-L680`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L672-L680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L672-L680) · [Before (L804-L828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L804-L828)

```diff
-     let am = null;
-     const Xm = new Set,
-       Om = mm => (am = mm, () => {
-         if (am === mm) {
-           am = null;
-           for (const mm of Xm) mm()
-         }
-       }),
-       nm = mm => (Xm.add(mm), () => {
-         Xm.delete(mm)
-       }),
-       gm = () => am,
-       Ym = () => null !== am;
-     let cm = null;
-     const Km = mm => {
-         cm = mm
- ... (9 more removed lines; see GitHub link above)
+     var aU = "comment-dots",
+       EU = [128172, 62075, "commenting"],
+       cU = "f4ad",
+       XU = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM128 208a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faCommentDots = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L830-L833` → after: `L682-L714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L682-L714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L682-L714) · [Before (L830-L833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L830-L833)

```diff
-   13452: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Om,
-       g: () => nm
+   11793: (UU, pU) => {
+     var aU = "comment-smile",
+       EU = [],
+       cU = "f4b4",
+       XU = "M256 480c141.4 0 256-107.5 256-240S397.4 0 256 0 0 107.5 0 240c0 54.3 19.2 104.3 51.6 144.5L2.8 476.8c-4.8 9-3.3 20 3.6 27.5s17.8 9.8 27.1 5.8l118.4-50.7C183.7 472.6 218.9 480 256 480zM192 160a32 32 0 1 1 0 64 32 32 0 1 1 0-64zm128 0a32 32 0 1 1 0 64 32 32 0 1 1 0-64z … [truncated]
+     pU.c = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.e = pU.c
+   },
+   11801: (UU, pU, aU) => {
+     var EU = aU(11786);
+     pU.c = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+ ... (17 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L835-L859` → after: `L716-L884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L716-L884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L716-L884) · [Before (L835-L859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L835-L859)

```diff
-     var am = Qm(54);
-     const Xm = new WeakMap,
-       Om = mm => {
-         var xm, Qm;
-         return null !== (xm = null === (Qm = Xm.get(mm)) || void 0 === Qm ? void 0 : Qm.current) && void 0 !== xm ? xm : null
-       },
-       nm = (mm, xm) => {
-         const Qm = (0, am.useRef)(xm);
-         Qm.current = xm;
-         const Om = (0, am.useRef)(null);
-         (0, am.useEffect)((() => {
-           const xm = mm.current,
-             am = Om.current;
-           xm !== am && (am && Xm.get(am) === Qm && Xm.delete(am), Om.current = xm, xm && Xm.set(xm, Qm))
-         })), (0, am.useEffect)((() => () => {
-           const mm = Om.current;
- ... (9 more removed lines; see GitHub link above)
+     var aU = "computer-mouse",
+       EU = [128433, "mouse"],
+       cU = "f8cc",
+       XU = "M0 192l168 0 0-192-8 0C71.6 0 0 71.6 0 160l0 32zm0 48L0 352c0 88.4 71.6 160 160 160l64 0c88.4 0 160-71.6 160-160l0-112-384 0zm384-48l0-32C384 71.6 312.4 0 224 0l-8 0 0 192 168 0z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [384, 512, EU, cU, XU]
+     }, pU.faComputerMouse = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 384, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11824: (UU, pU) => {
+     var aU = "cookie",
+       EU = [127850],
+       cU = "f563",
+       XU = "M247.2 17c-22.1-3.1-44.6 .9-64.4 11.4l-74 39.5C89.1 78.4 73.2 94.9 63.4 115L26.7 190.6c-9.8 20.1-13 42.9-9.1 64.9l14.5 82.8c3.9 22.1 14.6 42.3 30.7 57.9l60.3 58.4c16.1 15.6 36.6 25.6 58.7 28.7l83 11.7c22.1 3.1 44.6-.9 64.4-11.4l74-39.5c19.7-10.5 35.6-27 45.4-47.2l36.7 … [truncated]
+     pU.c = {
+ ... (153 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L861-L871` → after: `L886-L894`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L886-L894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L886-L894) · [Before (L861-L871)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L861-L871)

```diff
-     Qm(23);
-     var am = Qm(2686),
-       Xm = Qm(1872),
-       Om = Qm(1851);
-     const nm = mm => {
-         var xm, Qm;
-         return (0, Om.k)() && null !== (xm = null === (Qm = (0, Xm.d)()) || void 0 === Qm ? void 0 : Qm.getGlyphForNoaAction(mm)) && void 0 !== xm ? xm : null
-       },
-       gm = "controllerGlyph:",
-       Ym = mm => mm.startsWith(gm);
-     Om.d, am.f, am.d
+     var aU = "ellipsis",
+       EU = ["ellipsis-h"],
+       cU = "f141",
+       XU = "M0 256a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm168 0a56 56 0 1 1 112 0 56 56 0 1 1 -112 0zm224-56a56 56 0 1 1 0 112 56 56 0 1 1 0-112z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [448, 512, EU, cU, XU]
+     }, pU.faEllipsis = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 448, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L873-L877` → after: `L896-L986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L896-L986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L896-L986) · [Before (L873-L877)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L873-L877)

```diff
-   12922: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => nm,
-       g: () => Ym,
-       j: () => Om
+   11934: (UU, pU, aU) => {
+     var EU = aU(11927);
+     pU.e = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+     }, pU.g = pU.e, EU.prefix, EU.iconName, EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData, EU.aliases
+   },
+   11936: (UU, pU) => {
+     var aU = "exclamation",
+       EU = [10069, 10071, 61738],
+       cU = "M64 432c22.1 0 40 17.9 40 40s-17.9 40-40 40-40-17.9-40-40c0-22.1 17.9-40 40-40zM64 0c26.5 0 48 21.5 48 48 0 .6 0 1.1 0 1.7l-16 304c-.9 17-15 30.3-32 30.3S33 370.7 32 353.7L16 49.7c0-.6 0-1.1 0-1.7 0-26.5 21.5-48 48-48z";
+     pU.c = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [128, 512, EU, "21", cU]
+ ... (75 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L879-L939` → after: `L988-L1011`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L988-L1011)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L988-L1011) · [Before (L879-L939)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L879-L939)

```diff
-     const am = (mm, xm) => {
-         var Qm, am;
-         return null !== (Qm = mm && (null === (am = Object.getOwnPropertyDescriptor(mm, xm)) || void 0 === am ? void 0 : am.get)) && void 0 !== Qm ? Qm : null
-       },
-       Xm = mm => {
-         const xm = mm.vendorName;
-         return "string" === typeof xm ? xm : void 0
-       },
-       Om = mm => {
-         const xm = mm;
-         return {
-           index: xm.index,
-           id: xm.id,
-           connected: xm.connected,
-           mapping: xm.mapping,
-           buttons: Array.from(xm.buttons, (mm => ({
- ... (45 more removed lines; see GitHub link above)
+     var aU = "face-dizzy",
+       EU = ["dizzy"],
+       cU = "f567",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM134.1 153.9l25.9 25.9 25.9-25.9c7.8-7.8 20.5-7.8 28.3 0s7.8 20.5 0 28.3l-25.9 25.9 25.9 25.9c7.8 7.8 7.8 20.5 0 28.3s-20.5 7.8-28.3 0l-25.9-25.9-25.9 25.9c-7.8 7.8-20.5 7.8-28.3 0s-7.8-20.5 0-28.3l25.9-25.9-25.9-25.9c- … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faFaceDizzy = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11990: (UU, pU) => {
+     var aU = "face-raised-eyebrow",
+       EU = [],
+       cU = "e388",
+       XU = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm208 0a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm128 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM160 360c0 13.3 10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0c-13.3 0-24 10.7-24 24zM343.1 170.8c5.6-2.8 12.3-2.8 17.9  … [truncated]
+     pU.c = {
+ ... (8 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L941-L979` → after: `L1013-L1044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1013) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1013-L1044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L1013-L1044) · [Before (L941-L979)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L941-L979)

```diff
-     const am = {
-         min: .1,
-         max: .3
-       },
-       Xm = 1e3,
-       Om = 100;
-     class nm {
-       constructor() {
-         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
-       }
-       observe(mm, xm) {
-         const Qm = null === this.lastMs ? 0 : Math.min(Math.max(0, xm - this.lastMs), Om);
-         this.lastMs = xm;
-         const nm = Math.hypot(mm.x, mm.y);
-         if (nm >= am.max) return this.anchor = null, void(this.returning = !0);
-         nm >= am.min || (this.returning = !1);
- ... (23 more removed lines; see GitHub link above)
+     var aU = "face-smile",
+       EU = [128578, "smile"],
+       cU = "f118",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM165.4 321.9c20.4 28 53.4 46.1 90.6 46.1s70.2-18.1 90.6-46.1c7.8-10.7 22.8-13.1 33.5-5.3s13.1 22.8 5.3 33.5C356.3 390 309.2 416 256 416s-100.3-26-129.4-65.9c-7.8-10.7-5.4-25.7 5.3-33.5s25.7-5.4 33.5 5.3zM144 208a32 32 0 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faFaceSmile = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   12001: (UU, pU) => {
+     var aU = "face-worried",
+       EU = [],
+       cU = "e3a3",
+       XU = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zm-73.6-97.5c-12.4 5.2-26.5-4.1-21.1-16.4 16-36.6 52.4-62.1 94.8-62.1s78.8 25.6 94.8 62.1c5.4 12.3-8.7 21.6-21.1 16.4-22.4-9.5-47.4-14.8-73.7-14.8s-51.3 5.3-73.7 14.8zM144 272a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm192-32a3 … [truncated]
+     pU.c = {
+ ... (16 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L981-L1020` → after: `L1046-L1074`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1046-L1074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L1046-L1074) · [Before (L981-L1020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L981-L1020)

```diff
-     const am = mm => ({
-         pressed: mm,
-         value: mm ? 1 : 0
-       }),
-       Xm = mm => {
-         const xm = xm => {
-             var Qm;
-             return null !== (Qm = mm.buttons[xm]) && void 0 !== Qm ? Qm : am(!1)
-           },
-           Qm = xm => {
-             var Qm;
-             return null !== (Qm = mm.axes[xm]) && void 0 !== Qm ? Qm : 0
-           },
-           Xm = mm.axes.length > 9,
-           Om = Xm ? (mm => {
-             const xm = 0 !== mm;
- ... (24 more removed lines; see GitHub link above)
+     var aU = "feather-pointed",
+       EU = ["feather-alt"],
+       cU = "f56b",
+       XU = "M475.3 .1c9.9-.8 19.6 3 26.6 10s10.8 16.7 10 26.6c-4 49.3-17.4 126.2-46.3 199.7-1.8 4.5-5.5 7.9-10.2 9.3L374.5 270c-3.9 1.2-6.5 4.7-6.5 8.8 0 5.1 4.1 9.2 9.2 9.2l38.6 0c12 0 19.7 12.8 13.5 23.1-4 6.7-8.3 13.2-12.7 19.6-2 2.9-5 5-8.4 6.1L310.5 366c-3.9 1.2-6.5 4.7-6.5  … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faFeatherPointed = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   12021: (UU, pU, aU) => {
+     var EU = aU(12023);
+     pU.b = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L1022-L1035` → after: `L1076-L1084`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1076) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1076-L1084)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L1076-L1084) · [Before (L1022-L1035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L1022-L1035)

```diff
-     let am = null;
-     const Xm = function(mm) {
-         const xm = {
-           cycle: mm,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return am = xm, () => {
-           am === xm && (am = null)
-         }
-       },
-       Om = () => {
-         var mm;
-         return null !== (mm = am) && void 0 !== mm && mm.canCycle() ? am.cycle : null
-       }
+     var aU = "file-lines",
+       EU = [128441, 128462, 61686, "file-alt", "file-text"],
+       cU = "f15c",
+       XU = "M0 64C0 28.7 28.7 0 64 0L213.5 0c17 0 33.3 6.7 45.3 18.7L365.3 125.3c12 12 18.7 28.3 18.7 45.3L384 448c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 64zm208-5.5l0 93.5c0 13.3 10.7 24 24 24L325.5 176 208 58.5zM120 256c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13. … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [384, 512, EU, cU, XU]
+     }, pU.faFileLines = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 384, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L1037-L1045` → after: `L1086-L1192`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1086-L1192)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L1086-L1192) · [Before (L1037-L1045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L1037-L1045)

```diff
-   13593: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Xm,
-       h: () => nm,
-       k: () => Om,
-       m: () => am,
-       q: () => gm,
-       t: () => cm,
-       w: () => Km
+   12040: (UU, pU, aU) => {
+     var EU = aU(12023);
+     pU.e = {
+       prefix: EU.prefix,
+       iconName: EU.iconName,
+       icon: [EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData]
+     }, pU.g = pU.e, EU.prefix, EU.iconName, EU.width, EU.height, EU.aliases, EU.unicode, EU.svgPathData, EU.aliases
+   },
+   12049: (UU, pU) => {
+     var aU = "film",
+       EU = [127902, 62368, "film-alt", "film-simple"],
+       cU = "f008",
+       XU = "M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 1 … [truncated]
+     pU.c = {
+       prefix: "fas",
+       iconName: aU,
+ ... (91 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L1047-L1061` → after: `L1194-L1217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1194-L1217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L1194-L1217) · [Before (L1047-L1061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L1047-L1061)

```diff
-     const am = "controllerActionWheelOpen",
-       Xm = "controllerActionWheelAim",
-       Om = "controllerActionWheelCommit",
-       nm = "controllerActionWheelClose",
-       gm = "controllerActionWheelPick";
-     let Ym = !1;
-     const cm = () => Ym,
-       Km = mm => {
-         Ym = mm
-       }
-   },
-   13587: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Om,
-       h: () => Xm
+     var aU = "gauge-high",
+       EU = [62461, "tachometer-alt", "tachometer-alt-fast"],
+       cU = "f625",
+       XU = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zM256 416c35.3 0 64-28.7 64-64 0-16.2-6-31.1-16-42.3l69.5-138.9c5.9-11.9 1.1-26.3-10.7-32.2s-26.3-1.1-32.2 10.7L261.1 288.2c-1.7-.1-3.4-.2-5.1-.2-35.3 0-64 28.7-64 64s28.7 64 64  … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faGaugeHigh = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   12116: (UU, pU) => {
+     var aU = "gavel",
+       EU = ["legal"],
+       cU = "f0e3",
+       XU = "M169.6 153.4l-18.7-18.7c-12.5-12.5-12.5-32.8 0-45.3L265.6-25.4c12.5-12.5 32.8-12.5 45.3 0L329.6-6.6c12.5 12.5 12.5 32.8 0 45.3L214.9 153.4c-12.5 12.5-32.8 12.5-45.3 0zM276 211.7l-31.4-31.4 112-112 119.4 119.4-112 112-31.4-31.4-232 232c-15.6 15.6-40.9 15.6-56.6 0s-15.6 … [truncated]
+     pU.e = {
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L1063-L1067` → after: `L1219-L1227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1219-L1227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L1219-L1227) · [Before (L1063-L1067)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L1063-L1067)

```diff
-     let am = 0;
-     const Xm = () => {
-         am++
-       },
-       Om = () => am
+     var aU = "gear",
+       EU = [9881, "cog"],
+       cU = "f013",
+       XU = "M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 3 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [512, 512, EU, cU, XU]
+     }, pU.faGear = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 512, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L1069-L1076` → after: `L1229-L1318`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1229-L1318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L1229-L1318) · [Before (L1069-L1076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L1069-L1076)

```diff
-   13477: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Ym,
-       f: () => Xm,
-       g: () => nm,
-       h: () => Om,
-       l: () => am,
-       m: () => cm
+   12121: (UU, pU) => {
+     var aU = [128142],
+       EU = "f3a5",
+       cU = "M116.7 33.8c4.5-6.1 11.7-9.8 19.3-9.8l240 0c7.6 0 14.8 3.6 19.3 9.8l112 152c6.8 9.2 6.1 21.9-1.5 30.4l-232 256c-4.5 5-11 7.9-17.8 7.9s-13.2-2.9-17.8-7.9l-232-256c-7.7-8.5-8.3-21.2-1.5-30.4l112-152zm38.5 39.8c-3.3 2.5-4.2 7-2.1 10.5L210.5 179.8 63.3 192c-4.1 .3-7.3 3.8 … [truncated]
+     pU.c = {
+       prefix: "fas",
+       iconName: "gem",
+       icon: [512, 512, aU, EU, cU]
+     }, pU.e = pU.c
+   },
+   12126: (UU, pU) => {
+     var aU = "gift",
+       EU = [127873],
+       cU = "f06b",
+       XU = "M321.5 68.8C329.1 55.9 342.9 48 357.8 48l2.2 0c22.1 0 40 17.9 40 40s-17.9 40-40 40l-73.3 0 34.8-59.2zm-131 0l34.8 59.2-73.3 0c-22.1 0-40-17.9-40-40s17.9-40 40-40l2.2 0c14.9 0 28.8 7.9 36.3 20.8zm89.6-24.3l-24.1 41-24.1-41C215.7 16.9 186.1 0 154.2 0L152 0c-48.6 0-88 39 … [truncated]
+     pU.e = {
+ ... (74 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L1078-L1090` → after: `L1320-L1480`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1320) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1320-L1480)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L1320-L1480) · [Before (L1078-L1090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L1078-L1090)

```diff
-     const am = "controllerQuickChatWheelOpen",
-       Xm = "controllerQuickChatWheelAim",
-       Om = "controllerQuickChatWheelCommit",
-       nm = "controllerQuickChatWheelClose";
-     let gm = !1;
-     const Ym = () => gm,
-       cm = mm => {
-         gm = mm
-       }
-   },
-   13601: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Dm
+     var aU = "hand-fist",
+       EU = [9994, "fist-raised"],
+       cU = "f6de",
+       XU = "M160 0c17.7 0 32 14.3 32 32l0 112-64 0 0-112c0-17.7 14.3-32 32-32zM32 64c0-17.7 14.3-32 32-32S96 46.3 96 64l0 80-64 0 0-80zm192 0c0-17.7 14.3-32 32-32s32 14.3 32 32l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96zm96 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 64c0 17.7-14. … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [384, 512, EU, cU, XU]
+     }, pU.faHandFist = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 384, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   12364: (UU, pU) => {
+     var aU = "hand-holding-box",
+       EU = [],
+       cU = "f47b",
+       XU = "M224 121.7L224 0 176 0c-26.5 0-48 21.5-48 48l0 160c0 26.5 21.5 48 48 48l224 0c26.5 0 48-21.5 48-48l0-160c0-26.5-21.5-48-48-48l-48 0 0 121.7c0 3.5-2.8 6.3-6.3 6.3-1.1 0-2.2-.3-3.1-.8l-46.6-26.6c-4.9-2.8-11-2.8-15.9 0l-46.6 26.6c-1 .5-2 .8-3.1 .8-3.5 0-6.3-2.8-6.3-6.3zM … [truncated]
+     pU.b = {
+ ... (145 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L1092-L1174` → after: `L1482-L3052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1482-L3052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L1482-L3052) · [Before (L1092-L1174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L1092-L1174)

```diff
-     var am = Qm(1582),
-       Xm = Qm(1557),
-       Om = Qm(12922),
-       nm = Qm(1878),
-       gm = Qm(12920),
-       Ym = Qm(1885),
-       cm = Qm(12928),
-       Km = Qm(1203);
-     const ym = 2e3,
-       em = 300,
-       Fm = .25,
-       bm = ["keydown", "keyup", "pointerdown", "pointerup", "pointercancel", "touchstart", "wheel"],
-       Vm = ["pointermove", "touchmove"];
- 
-     function Dm() {
-       let mm = performance.now();
- ... (67 more removed lines; see GitHub link above)
+     var aU = "hourglass",
+       EU = [9203, 62032, "hourglass-empty"],
+       cU = "f254",
+       XU = "M0 32C0 14.3 14.3 0 32 0L352 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 11c0 42.4-16.9 83.1-46.9 113.1l-67.9 67.9 67.9 67.9c30 30 46.9 70.7 46.9 113.1l0 11c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32s14.3-32 32-32l0-11c0-42.4 16.9-83.1 46.9-113.1l67. … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [384, 512, EU, cU, XU]
+     }, pU.faHourglass = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 384, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   12247: (UU, pU) => {
+     var aU = "hourglass-clock",
+       EU = [],
+       cU = "e41b",
+       XU = "M32 32C32 14.3 46.3 0 64 0L384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 11c0 42.4-16.9 83.1-46.9 113.1l-67.9 67.9 17.9 17.9c-14.4 16.5-26 35.6-34.1 56.4l-29-29-67.9 67.9c-18 18-28.1 42.4-28.1 67.9l0 11 118 0c6 23.3 16.3 45 30 64L64 512c-17.7 0-32-14.3-32-32s14.3-32 32- … [truncated]
+     pU.c = {
+ ... (1555 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L1176` → after: `L3054-L3055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR3054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L3054-L3055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L3054-L3055) · [Before (L1176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L1176)

```diff
-       c: () => nm
+       d: () => cU,
+       g: () => XU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L1178-L1195` → after: `L3057-L3064`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR3057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L3057-L3064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/229.js#L3057-L3064) · [Before (L1178-L1195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/229.js#L1178-L1195)

```diff
-     var am = Qm(13551),
-       Xm = Qm(447),
-       Om = Qm(822);
- 
-     function nm(mm) {
-       var xm, Qm;
-       if ((0, Xm.F)(mm)) return !0;
-       const nm = null !== (xm = null === (Qm = Om.siteUsedData[Om.siteUsed]) || void 0 === Qm ? void 0 : Qm.adConfig.showRewardedAds) && void 0 !== xm && xm;
-       for (const Xm in mm) {
-         const xm = mm[Xm];
-         if (null !== xm && void 0 !== xm && xm.items)
-           for (const mm in xm.items)
-             if ((0, am.n)(xm.items[mm], nm)) return !1
-       }
-       return !0
-     }
- ... (2 more removed lines; see GitHub link above)
+     var EU = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       cU = EU,
+       XU = EU
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/230.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/230.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341)

#### 1. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L4-L12` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L4-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/230.js#L4-L28) · [Before (L4-L12)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/230.js#L4-L12)

```diff
-   42764: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Dm,
-       c: () => Pm,
-       f: () => Fm,
-       h: () => Jm,
-       i: () => em,
-       l: () => tm,
-       o: () => um
+   13188: (UU, pU) => {
+     var aU = "youtube",
+       EU = [61802],
+       cU = "f167",
+       XU = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     pU.b = {
+       prefix: "fab",
+       iconName: aU,
+       icon: [576, 512, EU, cU, XU]
+     }, pU.d = pU.b
+   },
+   42620: (UU, pU) => {
+     var aU = "anchor",
+       EU = [9875],
+       cU = "f13d",
+       XU = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L14-L97` → after: `L30-L141`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L30-L141)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/230.js#L30-L141) · [Before (L14-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/230.js#L14-L97)

```diff
-     var am = Qm(39728),
-       Xm = Qm(5094),
-       Om = Qm(5102),
-       nm = Qm(13482),
-       gm = Qm(1920),
-       Ym = Qm(7331),
-       cm = Qm(54),
-       Km = Qm(63),
-       ym = Qm(1375);
- 
-     function em() {
-       var mm;
-       return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
-         children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
-       })
-     }
- ... (68 more removed lines; see GitHub link above)
+     var aU = "bolt",
+       EU = [9889, "zap"],
+       cU = "f0e7",
+       XU = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [448, 512, EU, cU, XU]
+     }, pU.faBolt = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 448, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   11708: (UU, pU) => {
+     var aU = "circle",
+       EU = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       cU = "f111",
+       XU = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     pU.b = {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L99-L118` → after: `L143-L252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L143-L252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/230.js#L143-L252) · [Before (L99-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/230.js#L99-L118)

```diff
-     var am = Qm(7666),
-       Xm = Qm(7656);
- 
-     function Om(mm) {
-       let {
-         children: xm,
-         showing: Qm,
-         globallyUniqueKey: Om,
-         alwaysMountChildren: nm = !1,
-         doGameplayStartStopOnShow: gm = !0,
-         keepsMovement: Ym = !1
-       } = mm;
-       return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
-     }
-   },
-   42781: (mm, xm, Qm) => {
- ... (4 more removed lines; see GitHub link above)
+     var aU = "plus",
+       EU = [10133, 61543, "add"],
+       cU = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [448, 512, EU, "2b", cU]
+     }, pU.faPlus = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 448, pU.height = 512, pU.ligatures = EU, pU.unicode = "2b", pU.svgPathData = cU, pU.aliases = EU
+   },
+   12744: (UU, pU) => {
+     var aU = "snowflake",
+       EU = [10052, 10054],
+       cU = "f2dc",
+       XU = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     pU.d = {
+       prefix: "fas",
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L120-L604` → after: `L254-L281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L254-L281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/230.js#L254-L281) · [Before (L120-L604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/230.js#L120-L604)

```diff
-     var am = Qm(54);
- 
-     function Xm(mm) {
-       return gm(mm, Ym)
-     }
- 
-     function Om(mm) {
-       return gm(mm, cm)
-     }
- 
-     function nm(mm) {
-       return `${Math.floor(mm/60)}:${String(mm%60).padStart(2,"0")}`
-     }
- 
-     function gm(mm, xm) {
-       const [, Qm] = (0, am.useState)(null);
- ... (469 more removed lines; see GitHub link above)
+     var aU = "wifi",
+       EU = ["wifi-3", "wifi-strong"],
+       cU = "f1eb",
+       XU = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     pU.definition = {
+       prefix: "fas",
+       iconName: aU,
+       icon: [576, 512, EU, cU, XU]
+     }, pU.faWifi = pU.definition, pU.prefix = "fas", pU.iconName = aU, pU.width = 576, pU.height = 512, pU.ligatures = EU, pU.unicode = cU, pU.svgPathData = XU, pU.aliases = EU
+   },
+   13036: (UU, pU) => {
+     var aU = "wrench",
+       EU = [128295],
+       cU = "f0ad",
+       XU = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     pU.b = {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/231.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/231.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L4-L6` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L4-L5) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L4-L6)

```diff
-   42764: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Dm,
+   43370: (UU, pU, aU) => {
+     aU.d(pU, {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L8-L22` → after: `L7-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L7-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L7-L22) · [Before (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L8-L22)

```diff
-       f: () => Fm,
-       h: () => Jm,
-       i: () => em,
-       l: () => tm,
-       o: () => um
-     });
-     var am = Qm(39728),
-       Xm = Qm(5094),
-       Om = Qm(5102),
-       nm = Qm(13482),
-       gm = Qm(1920),
-       Ym = Qm(7331),
-       cm = Qm(54),
-       Km = Qm(63),
-       ym = Qm(1375);
+       d: () => CU,
+       e: () => nU,
+       g: () => TU,
+       j: () => AU,
+       k: () => rU,
+       l: () => bU
+     });
+     var EU = aU(40325),
+       cU = aU(5128),
+       XU = aU(5131),
+       dU = aU(13782),
+       HU = aU(2010),
+       sU = aU(3955),
+       hU = aU(76),
+       DU = aU(89),
+       vU = aU(1455);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L26-L27) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L26-L27)

```diff
-       return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
-         children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
+       return (0, HU.e)(cU.h, (0, cU.B)()), (0, vU.jsx)(vU.Fragment, {
+         children: null === (UU = (0, cU.B)()) || void 0 === UU ? void 0 : UU.content
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L36-L37)

```diff
-       (0, gm.h)(Xm.f, (0, Xm.D)());
-       const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
+       (0, HU.e)(cU.h, (0, cU.B)());
+       const sU = null === (pU = (0, cU.B)()) || void 0 === pU ? void 0 : pU.menu;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L40-L41) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L40-L41)

```diff
-         Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
-       }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
+         aU || (null === sU || void 0 === sU || null === (UU = sU.onClose) || void 0 === UU || UU.call(sU), (0, XU.o)())
+       }), [aU, sU]), (0, hU.useEffect)((() => aU ? (0, dU.f)(XU.u, XU.h) : void 0), [aU]), (0, vU.jsx)(EU.c, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L61)

```diff
-         id: `clientGameHud-${xm}`,
+         id: `clientGameHud-${pU}`,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L87)

```diff
-           "--top-hud-floor": `${mm}px`
+           "--top-hud-floor": `${UU}px`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L95-L100) · [Before (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L95-L100)

```diff
-   39728: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Om
-     });
-     var am = Qm(7666),
-       Xm = Qm(7656);
+   40325: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => XU
+     });
+     var EU = aU(7820),
+       cU = aU(7807);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L111-L117` → after: `L111-L162`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L111-L162)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L111-L162) · [Before (L111-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L111-L117)

```diff
-       return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
-     }
-   },
-   13482: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Om,
-       i: () => Xm
+       return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
+     }
+   },
+   43388: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU,
+       d: () => cU,
+       g: () => XU
+     });
+     var EU = aU(76);
+ 
+     function cU(UU) {
+       return HU(UU, sU)
+     }
+ 
+     function XU(UU) {
+ ... (36 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L134` → after: `L179-L459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L179-L459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L179-L459) · [Before (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L134)

```diff
-   65784: (mm, xm, Qm) => {
+   66706: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => cU
+     });
+     const EU = 1e3;
+ 
+     function cU(UU, pU) {
+       const aU = performance.now() + UU;
+       return 0 !== pU && Math.abs(aU - pU) < EU ? pU : aU
+     }
+   },
+   66714: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => dU
+     });
+     var EU = aU(2820),
+ ... (265 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L295-L332` → after: `L465-L558`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L465-L558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L465-L558) · [Before (L295-L332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L295-L332)

```diff
-       p: () => nm,
-       s: () => Om,
-       u: () => Fm,
-       x: () => Zm
-     });
-     var am = Qm(10532);
- 
-     function Xm(mm) {
-       return Math.floor(mm).toLocaleString("en-US")
-     }
-     const Om = 2e3,
-       nm = .005,
-       gm = .001,
-       Ym = 2,
-       cm = "Fluid Tank",
-       Km = "Coolant Mixer",
- ... (22 more removed lines; see GitHub link above)
+       q: () => MU,
+       u: () => vU
+     });
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(2820),
+       HU = aU(3787),
+       sU = aU(1651),
+       hU = aU(1639),
+       DU = aU(1455);
+ 
+     function vU() {
+       const UU = (0, dU.l)("hiddenPlayerNames");
+       return (0, EU.useCallback)((pU => "" === pU ? "" : (0, hU.d)(pU, UU)), [UU])
+     }
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L334-L350` → after: `L560-L603`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L560-L603)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L560-L603) · [Before (L334-L350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L334-L350)

```diff
-         return am < 0 ? 0 : 1 << am
-       }(xm[0], xm[1], xm[2]) : 0;
-       return "maker" === mm ? {
-         kind: mm,
-         faces: Qm
-       } : "user" === mm ? {
-         kind: mm,
-         faces: bm & ~Qm
-       } : {
-         kind: mm,
-         faces: bm
-       }
-     }
- 
-     function Dm(mm) {
-       return "pipe" === mm || "tank" === mm || "maker" === mm
- ... (1 more removed lines; see GitHub link above)
+         AU.observe(UU);
+         let nU = [];
+         const MU = () => {
+             const UU = [cU.i, ...void 0 === DU ? [] : [DU]].map((UU => document.querySelector(UU))).filter((UU => null !== UU));
+             nU = (0, cU.y)(AU, nU, UU)
+           },
+           KU = () => {
+             var pU;
+             MU();
+             const aU = UU.getBoundingClientRect(),
+               XU = sU(aU);
+             if (null === (pU = hU.current) || void 0 === pU || pU.call(hU, XU ? {
+                 part: XU,
+                 rect: aU
+               } : null), !XU) return void vU(null);
+             const HU = EU * (0, dU.getRemInPx)(),
+ ... (28 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L353-L490` → after: `L606-L607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R606) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L606-L607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/231.js#L606-L607) · [Before (L353-L490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/231.js#L353-L490)

```diff
-       return 0 !== (mm.faces & 1 << Qm) && 0 !== (xm.faces & 1 << (1 ^ Qm)) && (Dm(mm.kind) || Dm(xm.kind))
-     }
-     const Pm = (mm, xm, Qm, am) => ({
-         input: mm,
-         inputAmount: am,
-         output: xm,
-         outputAmount: Qm
-       }),
-       tm = {
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [],
-           recipes: [],
- ... (122 more removed lines; see GitHub link above)
+       (0, cU.d)(UU, pU, XU, aU && (UU => {
+         aU(null !== UU && (0, EU.I)(UU.part, UU.rect))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/232.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/232.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L4-L6` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L4-L5)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L4-L5) · [Before (L4-L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L4-L6)

```diff
-   42764: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Dm,
+   43370: (UU, pU, aU) => {
+     aU.d(pU, {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L8-L22` → after: `L7-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR7) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L7-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L7-L22) · [Before (L8-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L8-L22)

```diff
-       f: () => Fm,
-       h: () => Jm,
-       i: () => em,
-       l: () => tm,
-       o: () => um
-     });
-     var am = Qm(39728),
-       Xm = Qm(5094),
-       Om = Qm(5102),
-       nm = Qm(13482),
-       gm = Qm(1920),
-       Ym = Qm(7331),
-       cm = Qm(54),
-       Km = Qm(63),
-       ym = Qm(1375);
+       d: () => CU,
+       e: () => nU,
+       g: () => TU,
+       j: () => AU,
+       k: () => rU,
+       l: () => bU
+     });
+     var EU = aU(40325),
+       cU = aU(5128),
+       XU = aU(5131),
+       dU = aU(13782),
+       HU = aU(2010),
+       sU = aU(3955),
+       hU = aU(76),
+       DU = aU(89),
+       vU = aU(1455);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR26) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L26-L27) · [Before (L26-L27)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L26-L27)

```diff
-       return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
-         children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
+       return (0, HU.e)(cU.h, (0, cU.B)()), (0, vU.jsx)(vU.Fragment, {
+         children: null === (UU = (0, cU.B)()) || void 0 === UU ? void 0 : UU.content
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR36) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L36-L37) · [Before (L36-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L36-L37)

```diff
-       (0, gm.h)(Xm.f, (0, Xm.D)());
-       const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
+       (0, HU.e)(cU.h, (0, cU.B)());
+       const sU = null === (pU = (0, cU.B)()) || void 0 === pU ? void 0 : pU.menu;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L40-L41` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR40) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L40-L41) · [Before (L40-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L40-L41)

```diff
-         Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
-       }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
+         aU || (null === sU || void 0 === sU || null === (UU = sU.onClose) || void 0 === UU || UU.call(sU), (0, XU.o)())
+       }), [aU, sU]), (0, hU.useEffect)((() => aU ? (0, dU.f)(XU.u, XU.h) : void 0), [aU]), (0, vU.jsx)(EU.c, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L61) · [Before (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L61)

```diff
-         id: `clientGameHud-${xm}`,
+         id: `clientGameHud-${pU}`,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR87) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L87) · [Before (L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L87)

```diff
-           "--top-hud-floor": `${mm}px`
+           "--top-hud-floor": `${UU}px`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L95-L100` → after: `L95-L100`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L95-L100) · [Before (L95-L100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L95-L100)

```diff
-   39728: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Om
-     });
-     var am = Qm(7666),
-       Xm = Qm(7656);
+   40325: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => XU
+     });
+     var EU = aU(7820),
+       cU = aU(7807);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L111-L117` → after: `L111-L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR111) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L111-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L111-L117) · [Before (L111-L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L111-L117)

```diff
-       return (0, Xm.e)(!0, Qm, Om, Ym), (0, am.e)(gm, Qm), Qm || nm ? xm : null
-     }
-   },
-   13482: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Om,
-       i: () => Xm
+       return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
+     }
+   },
+   13782: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => XU,
+       f: () => cU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L134-L163` → after: `L134-L182`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L134-L182)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L134-L182) · [Before (L134-L163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L134-L163)

```diff
-   68525: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       Smp2OnboardingUi: () => Dm
-     });
-     var am = Qm(54),
-       Xm = Qm(1349),
-       Om = Qm.n(Xm),
-       nm = Qm(66022),
-       gm = Qm(23),
-       Ym = Qm(42764),
-       cm = Qm(4877),
-       Km = Qm(2873),
-       ym = Qm(1523),
-       em = Qm(6199),
-       Fm = Qm(1351),
-       bm = Qm(66015),
- ... (14 more removed lines; see GitHub link above)
+   66608: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => sU,
+       e: () => dU,
+       f: () => HU,
+       g: () => hU,
+       i: () => vU,
+       j: () => AU,
+       l: () => DU
+     });
+     const EU = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       cU = [0, 1, 2, 0, 2, 3],
+       XU = [4, 5];
+ 
+     function dU(UU, pU, aU, EU, cU) {
+       for (let dU = 0; dU < 6; dU++) XU.includes(dU) === cU && nU(UU, pU, aU, EU, dU)
+ ... (33 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L165-L197` → after: `L184-L528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR184) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L184-L528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L184-L528) · [Before (L165-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L165-L197)

```diff
-           }), [mm]), xm
-         }(xm),
-         Xm = (0, em.b)(),
-         Om = (0, Fm.m)().length > 0,
-         nm = !Xm && !Om;
-       (0, am.useEffect)((() => {
-         xm.setShowing(nm)
-       }), [xm, nm]);
-       const Dm = Boolean(Qm.path);
-       return (0, am.useEffect)((() => {
-         if (Dm) return (0, cm.e)()
-       }), [Dm]), nm ? (0, Vm.jsxs)(Vm.Fragment, {
-         children: [Qm.path && (0, Vm.jsx)(Ym.c, {
-           placement: "topRight",
-           children: (0, Vm.jsx)(um, {
-             path: Qm.path
- ... (17 more removed lines; see GitHub link above)
+           for (const UU of cU) pU.push(AU + UU)
+         }
+     }
+ 
+     function DU(UU, pU, aU) {
+       const EU = [pU[0] - UU[0], pU[1] - UU[1], pU[2] - UU[2]],
+         cU = [(UU[0] + pU[0]) / 2, (UU[1] + pU[1]) / 2, (UU[2] + pU[2]) / 2],
+         XU = [];
+       for (let dU = 0; dU < 3; dU++) {
+         const HU = (dU + 1) % 3,
+           sU = (dU + 2) % 3;
+         for (const hU of [UU[HU], pU[HU]])
+           for (const DU of [UU[sU], pU[sU]]) {
+             const UU = [0, 0, 0],
+               pU = [aU, aU, aU];
+             UU[dU] = cU[dU], pU[dU] = EU[dU] + aU, UU[HU] = hU, UU[sU] = DU, XU.push([UU, pU])
+ ... (329 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L199-L251` → after: `L530-L579`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L530-L579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/232.js#L530-L579) · [Before (L199-L251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/232.js#L199-L251)

```diff
-           }), (0, Vm.jsxs)("div", {
-             className: "Smp2RewardText",
-             children: [(0, Vm.jsx)("strong", {
-               children: Qm.reward.title
-             }), (0, Vm.jsx)("span", {
-               children: Qm.reward.text
-             })]
-           })]
-         }, Qm.reward.id)]
-       }) : null
-     }
- 
-     function um(mm) {
-       let {
-         path: xm
-       } = mm;
- ... (37 more removed lines; see GitHub link above)
+       }
+       return qU.get(UU)
+     }
+ 
+     function RU(UU) {
+       var pU;
+       return !0 === (null === (pU = lU(UU)) || void 0 === pU ? void 0 : pU.full)
+     }
+     const FU = new Map(Array.from({
+       length: XU.l + 1
+     }, ((UU, pU) => [(0, XU.p)(pU), pU])));
+ 
+     function PU(UU) {
+       var pU;
+       return null !== (pU = FU.get(UU)) && void 0 !== pU ? pU : null
+     }
+ ... (34 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/233.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/233.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925)

#### 1. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L4` → after: `L4-L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L4-L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/233.js#L4-L95) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/233.js#L4)

```diff
-   13546: (mm, xm, Qm) => {
+   43370: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => VU,
+       d: () => CU,
+       e: () => nU,
+       g: () => TU,
+       j: () => AU,
+       k: () => rU,
+       l: () => bU
+     });
+     var EU = aU(40325),
+       cU = aU(5128),
+       XU = aU(5131),
+       dU = aU(13782),
+       HU = aU(2010),
+       sU = aU(3955),
+ ... (76 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L8-L20` → after: `L99-L131`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R99) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L99-L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/233.js#L99-L131) · [Before (L8-L20)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/233.js#L8-L20)

```diff
-     var am = Qm(13551),
-       Xm = Qm(447),
-       Om = Qm(822);
- 
-     function nm(mm) {
-       var xm, Qm;
-       if ((0, Xm.F)(mm)) return !0;
-       const nm = null !== (xm = null === (Qm = Om.siteUsedData[Om.siteUsed]) || void 0 === Qm ? void 0 : Qm.adConfig.showRewardedAds) && void 0 !== xm && xm;
-       for (const Xm in mm) {
-         const xm = mm[Xm];
-         if (null !== xm && void 0 !== xm && xm.items)
-           for (const mm in xm.items)
-             if ((0, am.n)(xm.items[mm], nm)) return !1
+     var EU = aU(7820),
+       cU = aU(7807);
+ 
+     function XU(UU) {
+       let {
+         children: pU,
+         showing: aU,
+         globallyUniqueKey: XU,
+         alwaysMountChildren: dU = !1,
+         doGameplayStartStopOnShow: HU = !0,
+         keepsMovement: sU = !1
+       } = UU;
+       return (0, cU.e)(!0, aU, XU, sU), (0, EU.b)(HU, aU), aU || dU ? pU : null
+     }
+   },
+   13782: (UU, pU, aU) => {
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L25` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R134) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/233.js#L134) · [Before (L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/233.js#L25)

```diff
-   65698: (mm, xm, Qm) => {
+   69395: (UU, pU, aU) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L27-L65` → after: `L136-L254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L136-L254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/233.js#L136-L254) · [Before (L27-L65)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/233.js#L27-L65)

```diff
-       getClientGameLeaderboardKey: () => am.u,
-       getClientGameMapKey: () => am.x,
-       openInviteFromKey: () => Om.h,
-       shopIsEmpty: () => Xm.c
-     });
-     var am = Qm(5094),
-       Xm = Qm(13546),
-       Om = Qm(5111)
-   },
-   13551: (mm, xm, Qm) => {
-     function am(mm, xm) {
-       return !mm.hidden && (xm || !mm.isRewardedAd)
-     }
- 
-     function Xm(mm) {
-       return "object" === typeof mm ? mm.option : mm
- ... (23 more removed lines; see GitHub link above)
+       Smp2OnboardingUi: () => bU
+     });
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(66864),
+       HU = aU(31),
+       sU = aU(43370),
+       hU = aU(4916),
+       DU = aU(2926),
+       vU = aU(1651),
+       AU = aU(6291),
+       nU = aU(1428),
+       MU = aU(66858),
+       KU = aU(1455);
+ 
+ ... (103 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/234.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/234.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89)

#### 1. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L4)

```diff
-   39960: (mm, xm, Qm) => {
+   13855: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L6)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L6) · [Before (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L6-L8)

```diff
-       e: () => Zm,
-       g: () => om,
-       h: () => km
+       b: () => dU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L10-L93` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R8) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L8-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L8-L10) · [Before (L10-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L10-L93)

```diff
-     var am = Qm(54),
-       Xm = Qm(454),
-       Om = Qm(5067),
-       nm = Qm(1523),
-       gm = Qm(1934),
-       Ym = Qm(1835),
-       cm = Qm(1469),
-       Km = Qm(16),
-       ym = Qm(1361),
-       em = Qm(39962),
-       Fm = Qm(10855),
-       bm = Qm(39965);
-     const Vm = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function Dm(mm, xm) {
-       const Qm = 0 === mm.kills ? null : xm(1 === mm.kills && mm.finalKill ? "postMatch:potgFinalKill" : Vm[Math.min(mm.kills, Vm.length - 1)]);
- ... (68 more removed lines; see GitHub link above)
+     var EU = aU(13863),
+       cU = aU(455),
+       XU = aU(871);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L96-L136` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R13) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L13-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L13-L22) · [Before (L96-L136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L96-L136)

```diff
-       let {
-         offer: xm,
-         close: Qm
-       } = mm;
-       const {
-         t: am
-       } = (0, cm.A)();
-       return (0, Pm.jsxs)(nm.e, {
-         level: 2,
-         surface: "hud",
-         className: "MatchReplayCard",
-         children: [null !== xm.play && (0, Pm.jsxs)("div", {
-           className: "MatchReplayCardText",
-           children: [(0, Pm.jsx)("div", {
-             className: "MatchReplayCardTitle SmallTextBold",
-             children: am("postMatch:playOfTheGame", {
- ... (25 more removed lines; see GitHub link above)
+       var pU, aU;
+       if ((0, cU.I)(UU)) return !0;
+       const dU = null !== (pU = null === (aU = XU.siteUsedData[XU.siteUsed]) || void 0 === aU ? void 0 : aU.adConfig.showRewardedAds) && void 0 !== pU && pU;
+       for (const cU in UU) {
+         const pU = UU[cU];
+         if (null !== pU && void 0 !== pU && pU.items)
+           for (const UU in pU.items)
+             if ((0, EU.k)(pU.items[UU], dU)) return !1
+       }
+       return !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L139` → after: `L25-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R25) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L25-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L25-L36) · [Before (L139)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L139)

```diff
-   39970: (mm, xm, Qm) => {
+   66517: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       getClientGameLeaderboardKey: () => EU.w,
+       getClientGameMapKey: () => EU.x,
+       openInviteFromKey: () => XU.g,
+       shopIsEmpty: () => cU.b
+     });
+     var EU = aU(5128),
+       cU = aU(13855),
+       XU = aU(5138)
+   },
+   13863: (UU, pU, aU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L143` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L39) · [Before (L143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L143)

```diff
-       g: () => Ym,
+       h: () => XU,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L148-L197` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L44) · [Before (L148-L197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L148-L197)

```diff
-     var am = Qm(54),
-       Xm = Qm(1586),
-       Om = Qm(16);
-     let nm = !1;
-     const gm = new Xm.e;
- 
-     function Ym() {
-       const [mm, xm] = (0, am.useState)(nm);
-       return (0, am.useEffect)((() => (xm(nm), gm.add(xm))), []), mm
-     }
-     const cm = 800;
- 
-     function Km(mm) {
-       return tm(mm + cm)
-     }
-     const ym = 600;
- ... (34 more removed lines; see GitHub link above)
+     var EU = aU(13869);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L200-L265` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R47) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L47)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L47) · [Before (L200-L265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L200-L265)

```diff
-       Fm = mm, bm = xm, Om.e.set({
-         isUiHiddenByPostMatch: mm > 0
-       });
-       const Qm = mm + xm > 0;
-       Qm !== nm && (nm = Qm, gm.forEach((mm => {
-         mm(Qm)
-       })))
-     }
- 
-     function tm(mm) {
-       const [xm, Qm] = (0, am.useState)(null);
-       return (0, am.useEffect)((() => {
-         const xm = mm - performance.now();
-         if (xm <= 0) return void Qm(mm);
-         const am = window.setTimeout((() => {
-           Qm(mm)
- ... (50 more removed lines; see GitHub link above)
+       return !UU.hidden && (pU || !UU.isRewardedAd)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L277-L364` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R51) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L51)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L51) · [Before (L277-L364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L277-L364)

```diff
-       (0, Om.c)("shotDamageToShow", mm);
-       const xm = (0, am.useRef)(mm);
-       (0, am.useLayoutEffect)((() => {
-         xm.current = mm
-       })), (0, am.useEffect)((() => (0, Xm.m)((() => {
-         xm.current()
-       }))), [])
-     }
-   },
-   42772: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => Ym
-     });
-     var am = Qm(104),
-       Xm = Qm(16),
-       Om = Qm(2762),
- ... (72 more removed lines; see GitHub link above)
+       return "object" === typeof UU ? UU.option : UU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L429-L673` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R56) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L56-L59)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L56-L59) · [Before (L429-L673)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L429-L673)

```diff
-       let {
-         store: Qm,
-         titleKey: am
-       } = mm;
-       const {
-         t: Xm
-       } = (0, Pm.A)(), nm = (0, km.f)(Qm, "leaderboard"), gm = (0, km.f)(Qm, "spectators"), Km = (0, Jm.q)(), [, ym = "", bm = "", Dm = "", , Am = []] = null !== (xm = (0, km.f)(Qm, "hud").wire) && void 0 !== xm ? xm : [], Zm = Am.filter((mm => mm[3] > 0)), rm = (0, om.B)(Zm, Dm) … [truncated]
-       return (0, Sm.jsx)(tm.h, {
-         titleId: "bedwarsBoardTitle",
-         title: Xm(`${Tm}${am}`),
-         className: Ym()("BedwarsBoard", {
-           BedwarsBoardCols3: wm(Am.length)
-         }),
-         leading: (0, Sm.jsxs)(um.T, {
-           className: "BedwarsBoardLeave",
-           onClick: () => {
- ... (229 more removed lines; see GitHub link above)
+       if ("dropdown" === (null === (aU = UU.userInput) || void 0 === aU ? void 0 : aU.type) && "object" === typeof UU.userInput.dropdownOptions[0]) {
+         for (const aU of UU.userInput.dropdownOptions)
+           if (XU(aU) === pU) return "object" === typeof aU ? aU.cost : UU.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", UU, "input:", pU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L675-L810` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R61) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L61)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L61) · [Before (L675-L810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L675-L810)

```diff
-       receiveEvent(mm) {
-         switch (mm[0]) {
-           case "finalKill":
-             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(mm)]);
-             break;
-           case "bedDestroyed":
-             this.set("bedDestroyed", this.entry(mm));
-             break;
-           case "teamEliminated": {
-             const xm = this.entry(mm);
-             this.set("teamEliminated", xm), this.set("eliminations", [...this.get("eliminations"), xm]);
-             break
-           }
-           case "upgrade":
-             this.set("upgrade", this.entry(mm));
-             break;
- ... (120 more removed lines; see GitHub link above)
+       return UU.cost
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L813-L838` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R64) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L64)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L64) · [Before (L813-L838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L813-L838)

```diff
-     function cx(mm) {
-       let {
-         myTeam: xm
-       } = mm;
-       const {
-         t: Qm
-       } = (0, Pm.A)();
-       return (0, Sm.jsxs)("div", {
-         className: "BedwarsBedLostBanner",
-         children: [(0, Sm.jsxs)("div", {
-           className: "BedwarsBedLostTitle FullyFancyText",
-           children: [(0, Sm.jsx)("span", {
-             className: "BedwarsBedLostItem",
-             children: (0, Sm.jsx)(Am.d, {
-               itemName: (0, om.d)(xm),
-               amount: 0
- ... (10 more removed lines; see GitHub link above)
+     function HU(UU, pU, aU) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L840-L1252` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R66) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L66-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L66-L67) · [Before (L840-L1252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L840-L1252)

```diff
-       let {
-         hud: Qm,
-         wire: Xm,
-         moments: Om,
-         matchEvents: nm,
-         onToastsUnder: gm
-       } = mm;
-       const [cm, Km] = (0, am.useState)(null), [ym, em] = (0, am.useState)(null), {
-         top: Fm
-       } = (0, xx.N)(ym, cm), {
-         isTouchScreen: bm
-       } = (0, Rm.s)(["isTouchScreen"]), Vm = (0, ax.k)(Qx.u) && bm, [, , , Dm, , um, Pm, tm, Jm] = Xm, Am = (0, ax.k)(Qx.w) && bm && 2 === um.length;
-       (0, Xx.d)(ym, Am ? null : Fm),
-       function(mm, xm) {
-         const Qm = null !== mm;
-         (0, am.useLayoutEffect)((() => Qm ? (0, Cm.A)() : void 0), [Qm]), (0, am.useLayoutEffect)((() => {
- ... (397 more removed lines; see GitHub link above)
+       const cU = null !== (EU = aU.excludedPlayers) && void 0 !== EU ? EU : [pU];
+       return UU.filter((UU => !cU.includes(UU)))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L1254-L1259` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R69) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L69-L70)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L69-L70) · [Before (L1254-L1259)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L1254-L1259)

```diff
-     var Sx = Qm(42815),
-       Tx = Qm(65916);
-     const rx = {
-       shown: null,
-       waiting: []
-     };
+     const sU = /^[+-]?(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
+       hU = 32;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L1262-L1264` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R73) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L73)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L73) · [Before (L1262-L1264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L1262-L1264)

```diff
-       if (mm.length <= 4) return mm;
-       const xm = mm.reduce(((mm, xm) => xm.at < mm.at ? xm : mm));
-       return mm.filter((mm => mm !== xm))
+       return UU.length <= hU && sU.test(UU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L1269-L1981` → after: `L77-L78`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R77) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L77-L78)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L77-L78) · [Before (L1269-L1981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L1269-L1981)

```diff
-       var Qm, Xm;
-       const {
-         t: Om
-       } = (0, Pm.A)(), nm = (0, Jm.q)(), gm = (0, Jm.i)(), [Ym, cm] = (0, am.useState)(rx), Km = (0, am.useRef)(0), ym = (0, am.useRef)(0);
-       (0, am.useEffect)((() => {
-         if (xm) return () => {
-           ym.current = performance.now()
-         }
-       }), [xm]);
-       const [, em] = (0, am.useReducer)((mm => mm + 1), 0), [Fm, Vm] = (0, am.useState)(new Map), [Dm, um] = (0, am.useState)(null), [tm, Am] = (0, am.useState)(null), Zm = (0, am.useRef)(null);
-       Zm.current ??= fx(mm.get("hud"));
-       const km = mm => {
-         const xm = performance.now();
-         cm((Qm => function(mm, xm) {
-           return {
-             ...mm,
- ... (697 more removed lines; see GitHub link above)
+       var aU, cU, XU, dU;
+       return "number" === (null === (aU = UU.userInput) || void 0 === aU ? void 0 : aU.type) && "string" === typeof pU && (!("" !== pU && pU !== UU.userInput.initialValue && !DU(pU)) || "creator" === (null === (cU = UU.smp) || void 0 === cU ? void 0 : cU.kind) && null !== (XU = n … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L1984` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R81) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L81)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L81) · [Before (L1984)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L1984)

```diff
-   39799: (mm, xm, Qm) => {
+   13869: (UU, pU, aU) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L1986-L1992` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R83) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L83-L84)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L83-L84) · [Before (L1986-L1992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L1986-L1992)

```diff
-       B: () => Km,
-       C: () => Pm,
-       b: () => Om,
-       c: () => Xm,
-       d: () => gm,
-       f: () => ym,
-       g: () => cm,
+       e: () => XU,
+       h: () => EU,
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L1994-L1999` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R86) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L86-L87)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L86-L87) · [Before (L1994-L1999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L1994-L1999)

```diff
-       k: () => Vm,
-       m: () => Dm,
-       o: () => tm,
-       q: () => Fm,
-       t: () => em,
-       x: () => Ym
+       j: () => dU,
+       n: () => cU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L2001-L2014` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R89) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L89) · [Before (L2001-L2014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L2001-L2014)

```diff
-     var am = Qm(135);
-     const Xm = "bedwarsHud:",
-       Om = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
- 
-     function nm(mm) {
-       if ("" !== mm) return {
-         "--team": (0, am.C)(mm),
-         "--teamText": (0, am.D)(mm)
-       }
-     }
- 
-     function gm(mm) {
-       return `${(0,am.y)(mm)} Bed`
-     }
+     const EU = "|";
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L2017-L2032` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L92-L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L92-L93) · [Before (L2017-L2032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L2017-L2032)

```diff
-       const xm = /^_?(\w+) Bed$/.exec(mm);
-       return xm ? (0, am.v)(xm[1]) : null
-     }
- 
-     function cm(mm, xm) {
-       return mm(`${Xm}team_${xm}`)
-     }
- 
-     function Km(mm, xm) {
-       return [...mm.filter((mm => {
-         let [Qm] = mm;
-         return Qm === xm
-       })), ...mm.filter((mm => {
-         let [Qm] = mm;
-         return Qm !== xm
-       }))]
+       const pU = UU.indexOf(EU);
+       return -1 === pU ? null : [UU.slice(0, pU), UU.slice(pU + 1)]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L2036-L2075` → after: `L98-L118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R98) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L98-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L98-L118) · [Before (L2036-L2075)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L2036-L2075)

```diff
-       return mm(`${Xm}phase_${xm}`)
-     }
- 
-     function em(mm) {
-       switch (mm) {
-         case "moonstone2":
-         case "moonstone3":
-           return "Moonstone";
-         case "diamond2":
-         case "diamond3":
-           return "Diamond";
-         case "centreGensRare":
-           return "Rare Lucky Block";
-         case "outerGensSuper":
-           return "Super Lucky Block";
-         case "bedsGone":
- ... (24 more removed lines; see GitHub link above)
+       const aU = Math.max(0, pU - UU.taxFreeAllowance);
+       return Math.ceil(Math.round(aU * UU.rate * 1e6) / 1e6)
+     }
+     const HU = [{
+       threshold: 1e12,
+       suffix: "T"
+     }, {
+       threshold: 1e9,
+       suffix: "B"
+     }, {
+       threshold: 1e6,
+       suffix: "M"
+     }, {
+       threshold: 1e3,
+       suffix: "K"
+     }];
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L2077-L2101` → after: `L120-L124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L120-L124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/234.js#L120-L124) · [Before (L2077-L2101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/234.js#L2077-L2101)

```diff
-         return Qm
-       })).join(",")
-     }
- 
-     function um(mm) {
-       return mm.split(",").map(Number)
-     }
- 
-     function Pm(mm, xm) {
-       const Qm = null === xm ? void 0 : um(xm);
-       return Object.fromEntries(Om.map(((xm, am) => {
-         var Xm;
-         const Om = mm[xm],
-           nm = null !== (Xm = null === Om || void 0 === Om ? void 0 : Om.amount) && void 0 !== Xm ? Xm : 0,
-           gm = null === Om || void 0 === Om ? void 0 : Om.inventoryAmount;
-         return [xm, Qm && void 0 !== gm ? Math.max(0, nm + Qm[am] - gm) : nm]
- ... (9 more removed lines; see GitHub link above)
+         of HU)
+         if (UU >= pU) {
+           const EU = UU / pU;
+           return EU >= 100 ? `${Math.floor(EU)}${aU}` : EU >= 10 ? `${EU.toFixed(1).replace(/\.0$/,"")}${aU}` : `${EU.toFixed(2).replace(/\.?0+$/,"")}${aU}`
+         } return String(UU)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/235.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/235.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248)

#### 1. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L4)

```diff
-   13733: (mm, xm, Qm) => {
+   40550: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R6) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L6-L8)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L6-L8) · [Before (L6-L7)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L6-L7)

```diff
-       e: () => Om,
-       f: () => gm
+       c: () => RU,
+       d: () => PU,
+       e: () => FU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L9-L44` → after: `L10-L36`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R10) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L10-L36)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L10-L36) · [Before (L9-L44)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L9-L44)

```diff
-     var am = Qm(896),
-       Xm = Qm(2255);
-     class Om {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(mm) || this.marks.set(mm, xm)
-       }
-       markAnswer(mm, xm) {
-         this.mark("ahead" === mm ? "phase_ahead_answered" : "phase_own_answered", xm.at);
-         const Qm = "ahead" === mm ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === xm.askedAt || this.asks.has(Qm) || this.asks.set(Qm, {
-           sentAtMs: xm.askedAt,
-           readAtMs: xm.at
- ... (20 more removed lines; see GitHub link above)
+     var EU = aU(76),
+       cU = aU(467),
+       XU = aU(5093),
+       dU = aU(1651),
+       HU = aU(2018),
+       sU = aU(1932),
+       hU = aU(1609),
+       DU = aU(28),
+       vU = aU(1436),
+       AU = aU(40552),
+       nU = aU(11017),
+       MU = aU(40554);
+     const KU = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+ 
+     function VU(UU, pU) {
+       const aU = 0 === UU.kills ? null : pU(1 === UU.kills && UU.finalKill ? "postMatch:potgFinalKill" : KU[Math.min(UU.kills, KU.length - 1)]);
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L46` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R38) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L38-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L38-L41) · [Before (L46)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L46)

```diff
-     const nm = new Om;
+     var bU = aU(40561),
+       CU = aU(1455);
+     let rU = null;
+     const TU = new Set;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L49` → after: `L44-L142`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R44) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L44-L142)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L44-L142) · [Before (L49)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L49)

```diff
-       nm.mark(mm)
+       rU = UU;
+       for (const pU of TU) pU()
+     }
+ 
+     function WU() {
+       const [UU, pU] = (0, EU.useState)(rU);
+       return (0, EU.useEffect)((() => {
+         const UU = () => {
+           pU(rU)
+         };
+         return TU.add(UU), UU(), () => {
+           TU.delete(UU)
+         }
+       }), []), UU
+     }
+ 
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L52-L57` → after: `L145-L152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L145-L152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L145-L152) · [Before (L52-L57)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L52-L57)

```diff
-   13729: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       importClientLoad: () => Fm,
-       loadWasmPlay: () => tm,
-       loadWasmPlayAhead: () => Jm,
-       loadWasmPreviews: () => Am
+   40561: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => VU,
+       c: () => bU,
+       e: () => sU,
+       i: () => DU,
+       k: () => AU,
+       n: () => KU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L59-L68` → after: `L154-L158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L154-L158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L154-L158) · [Before (L59-L68)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L59-L68)

```diff
-     var am = Qm(6803),
-       Xm = Qm(3720),
-       Om = Qm(3132),
-       nm = Qm(7852),
-       gm = Qm(6055),
-       Ym = Qm(7876),
-       cm = Qm(13733),
-       Km = Qm(6610),
-       ym = Qm(23);
-     let em = null;
+     var EU = aU(76),
+       cU = aU(1709),
+       XU = aU(28);
+     let dU = !1;
+     const HU = new cU.b;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L71` → after: `L161-L202`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L161-L202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L161-L202) · [Before (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L71)

```diff
-       return Promise.all([Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(173), Qm.e(124), Qm.e(318), Qm.e(307), Qm.e(206), Qm.e(317), Qm.e(84)]).then((() => Qm(44473)))
+       const [UU, pU] = (0, EU.useState)(dU);
+       return (0, EU.useEffect)((() => (pU(dU), HU.add(pU))), []), UU
+     }
+     const hU = 800;
+ 
+     function DU(UU) {
+       return rU(UU + hU)
+     }
+     const vU = 600;
+ 
+     function AU(UU) {
+       return rU(UU + vU)
+     }
+     let nU = 0,
+       MU = 0;
+ 
+ ... (26 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L75` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L262-L264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L262-L264) · [Before (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L75)

```diff
-       return Promise.all([Qm.e(104), Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(167), Qm.e(153), Qm.e(173), Qm.e(124), Qm.e(318), Qm.e(314), Qm.e(307), Qm.e(292), Qm.e(206), Qm.e(351), Qm.e(337), Qm.e(313), Qm.e(324), Qm.e(317), Qm.e(127), Qm.e(91)]).then((() => Qm(44515)))
+       const UU = (0, XU.n)(),
+         pU = (0, EU.j)("replay", (UU => null !== UU));
+       return UU || pU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L79` → after: `L268-L271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L268-L271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L268-L271) · [Before (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L79)

```diff
-       Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(123), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(337), Qm.e(125), Qm.e(309), Qm.e(127), Qm.e(65)]).then((() => Qm(44744))).catch((() => {}))
+       const UU = dU(),
+         pU = (0, cU.d)(XU.h),
+         aU = (0, EU.j)("connectedGame", (UU => UU.replay));
+       return UU || pU || aU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L81-L82` → after: `L273-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R273) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L273-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L273-L300) · [Before (L81-L82)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L81-L82)

```diff
-     let Dm = null,
-       um = !1;
+   },
+   43424: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => dU
+     });
+     var EU = aU(76),
+       cU = aU(13798),
+       XU = aU(2820);
+ 
+     function dU(UU) {
+       (0, XU.b)("shotDamageToShow", UU);
+       const pU = (0, EU.useRef)(UU);
+       (0, EU.useLayoutEffect)((() => {
+         pU.current = UU
+       })), (0, EU.useEffect)((() => (0, cU.j)((() => {
+         pU.current()
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L85-L89` → after: `L303-L732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L303-L732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L303-L732) · [Before (L85-L89)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L85-L89)

```diff
-       Qm.e(353).then((() => Qm(44795))).then((mm => {
-         mm.loadIconPack()
-       }), (mm => {
-         console.warn("[bloxd-wasm-client] the packed icon files did not load", mm)
-       }))
+       const UU = (0, HU.useNavigatePreserveSearch)(),
+         {
+           gameNameWithVariation: pU,
+           review: aU
+         } = (0, XU.l)("connectedGame");
+       return () => {
+         aU ? (0, HU.navigateToHomePage)() : (0, dU.hb)((() => {
+           (0, cU.m)("inGameReplay"), UU((0, EU.e)(pU))
+         }), "video_start")
+       }
+     }
+   },
+   13963: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => HU
+     });
+ ... (414 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L93-L97` → after: `L1138-L1308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R1138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L1138-L1308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L1138-L1308) · [Before (L93-L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L93-L97)

```diff
-       return nm.e.cancelDownloadForJoin(), (0, gm.b)(), (0, Xm.e)(), (0, Ym.f)(), (0, Om.h)(), Dm = null, (0, Km.l)() && (0, Om.v)(Pm), (0, Km.h)() && (um || (um = !0, ym.k.subscribe("gameJoined", (() => {
-         Dm = null
-       })), ym.k.subscribe("gamePlayable", (() => {
-         Dm = performance.now()
-       }))), Qm.e(54).then((() => Qm(44797))).then((mm => {
+       const UU = (0, Tp.h)("currencyAmounts");
+       return UU ? (0, RU.jsx)(fp.d, {
+         placement: "statBars",
+         children: (0, RU.jsx)(Fp, {
+           currencies: UU
+         })
+       }) : null
+     }
+ 
+     function Fp(UU) {
+       let {
+         currencies: pU
+       } = UU;
+       const [aU, cU] = (0, EU.useState)(null), [XU, dU] = (0, EU.useState)(null), HU = Zp(aU, XU), hU = Pp(pU), DU = Ip((0, EU.useMemo)((() => (0, lU.E)(pU, null)), [pU]));
+       return (0, RU.jsxs)(RU.Fragment, {
+         children: [(0, RU.jsx)("span", {
+ ... (155 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L99` → after: `L1310`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R1310) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L1310)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L1310) · [Before (L99)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L99)

```diff
-           startJsHeapCutReport: xm
+           at: EU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L101-L104` → after: `L1312-L1505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R1312) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L1312-L1505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L1312-L1505) · [Before (L101-L104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L101-L104)

```diff
-         xm(Dm)
-       })).catch((mm => {
-         console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", mm)
-       }))), Vm(), Fm().then((mm => {
+         return pU - Math.max(EU, aU) < 15e3
+       }));
+       if (0 === dU.length) return null === EU && 0 === cU.length ? UU : Bp;
+       const [HU, ...sU] = dU;
+       return {
+         shown: {
+           toast: HU,
+           until: pU + (sU.length > 0 ? 2e3 : 3e3)
+         },
+         waiting: sU
+       }
+     }
+     let Sp = 1;
+ 
+     function ip(UU, pU) {
+       var aU, cU;
+ ... (178 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L106` → after: `L1507-L1508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R1507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L1507-L1508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L1507-L1508) · [Before (L106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L106)

```diff
-           startJoinLoad: xm
+           at: EU,
+           wire: cU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L108-L113` → after: `L1510-L1515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R1510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L1510-L1515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L1510-L1515) · [Before (L108-L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L108-L113)

```diff
-         xm()
-       }), (() => {})), em ??= bm().then((mm => ((0, cm.f)("phase_chunk"), mm.startWasmPlay(), (0, cm.f)("phase_start"), mm.followPageUiPack((mm => {
-         am.b.showGamePack(mm)
-       })), mm)), (mm => {
-         throw em = null, mm
-       })), em
+         return cU[4] === pU.victim.id && (!XU || cU[1] === pU.killer.id) && Math.abs(EU - aU) < 1e3
+       })) ? {
+         tag: EU(`${lU.d}finalTag`),
+         className: null,
+         victimName: null
+       } : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L116-L118` → after: `L1518-L2124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R1518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L1518-L2124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L1518-L2124) · [Before (L116-L118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L116-L118)

```diff
-     function Jm() {
-       return Vm(), Qm.e(162).then((() => Qm(44803))).catch((() => {})), bm().then((() => {
-         (0, cm.f)("phase_chunk")
+     function Qp(UU) {
+       let {
+         store: pU,
+         mode: aU
+       } = UU;
+       const cU = (0, qU.h)(pU, "hud"),
+         XU = (0, TU.q)(),
+         [dU, HU] = (0, EU.useState)(!1),
+         sU = ip(pU, dU),
+         {
+           t: hU
+         } = (0, CU.J)();
+       tp(pU, hU);
+       const DU = cU.wire;
+       if (!DU || "match" !== DU[0] || XU) return null;
+       const vU = DU[4];
+ ... (591 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L123-L125` → after: `L2138-L2157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R2138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L2138-L2157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/235.js#L2138-L2157) · [Before (L123-L125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/235.js#L123-L125)

```diff
-       return bm().then((mm => {
-         mm.startWasmPreviews(), mm.prefetchWasmPreviews()
-       }))
+       let UU;
+       return {
+         onCreate(pU) {
+           UU = pU
+         },
+         altVetoBlocks: dU,
+         onPlayerAttemptAltAction(pU, aU, EU, dU, HU, sU) {
+           var hU;
+           if ((0, cU.b)(UU.getMetaInfo(HU).rootName) && !UU.isEntityInteractable(sU) && (0, XU.e)(null === (hU = UU.rY(pU)) || void 0 === hU ? void 0 : hU.typeObj.type)) return "preventAction"
+         }
+       }
+     }
+   },
+   43643: (UU, pU, aU) => {
+     function EU(UU) {
+       return UU.includes("Leaf Bed")
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/236.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/236.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L2)

```diff
- export const ids = [235, 236];
+ export const ids = [236];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L4)

```diff
-   13733: (mm, xm, Qm) => {
+   14041: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L9-L10) · [Before (L9-L10)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L9-L10)

```diff
-     var am = Qm(896),
-       Xm = Qm(2255);
+     var EU = aU(945),
+       cU = aU(2336);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR28) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L28) · [Before (L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L28)

```diff
-         return am.pb.flatMap((mm => {
+         return EU.mb.flatMap((UU => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L30) · [Before (L30)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L30)

```diff
-             Qm = void 0 === xm ? void 0 : (0, Xm.f)(xm.sentAtMs, xm.readAtMs);
+             aU = void 0 === pU ? void 0 : (0, cU.d)(pU.sentAtMs, pU.readAtMs);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR37) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L37) · [Before (L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L37)

```diff
-         return am.pb.flatMap((mm => {
+         return EU.mb.flatMap((UU => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR39) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L39) · [Before (L39)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L39)

```diff
-           const Qm = null !== (xm = this.marks.get(mm)) && void 0 !== xm ? xm : nm.marks.get(mm);
+           const aU = null !== (pU = this.marks.get(UU)) && void 0 !== pU ? pU : dU.marks.get(UU);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L52-L90` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR52) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L52)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L52) · [Before (L52-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L52-L90)

```diff
-   13740: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => cm,
-       g: () => Om,
-       j: () => gm,
-       n: () => nm,
-       q: () => Ym
-     });
-     let am = null,
-       Xm = 0;
- 
-     function Om(mm, xm) {
-       return `${xm}\n${null!==mm&&void 0!==mm?mm:""}`
-     }
- 
-     function nm(mm) {
- ... (23 more removed lines; see GitHub link above)
+   14034: (UU, pU, aU) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L97-L105` → after: `L59-L67`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR59) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L59-L67)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L59-L67) · [Before (L97-L105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L97-L105)

```diff
-     var am = Qm(6803),
-       Xm = Qm(3720),
-       Om = Qm(3132),
-       nm = Qm(7852),
-       gm = Qm(6055),
-       Ym = Qm(7876),
-       cm = Qm(13733),
-       Km = Qm(6610),
-       ym = Qm(23);
+     var EU = aU(6952),
+       cU = aU(3756),
+       XU = aU(3241),
+       dU = aU(8e3),
+       HU = aU(6115),
+       sU = aU(8034),
+       hU = aU(14041),
+       DU = aU(6728),
+       vU = aU(31);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L109` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR71) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L71)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L71) · [Before (L109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L109)

```diff
-       return Promise.all([Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(153), Qm.e(173), Qm.e(124), Qm.e(318), Qm.e(307), Qm.e(206), Qm.e(317), Qm.e(84)]).then((() => Qm(44473)))
+       return Promise.all([aU.e(107), aU.e(123), aU.e(311), aU.e(153), aU.e(173), aU.e(124), aU.e(319), aU.e(308), aU.e(207), aU.e(318), aU.e(84)]).then((() => aU(45012)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L113` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR75) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L75)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L75) · [Before (L113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L113)

```diff
-       return Promise.all([Qm.e(104), Qm.e(107), Qm.e(123), Qm.e(310), Qm.e(167), Qm.e(153), Qm.e(173), Qm.e(124), Qm.e(318), Qm.e(314), Qm.e(307), Qm.e(292), Qm.e(206), Qm.e(351), Qm.e(337), Qm.e(313), Qm.e(324), Qm.e(317), Qm.e(127), Qm.e(91)]).then((() => Qm(44515)))
+       return Promise.all([aU.e(104), aU.e(107), aU.e(123), aU.e(311), aU.e(166), aU.e(153), aU.e(173), aU.e(124), aU.e(319), aU.e(315), aU.e(308), aU.e(293), aU.e(207), aU.e(353), aU.e(339), aU.e(314), aU.e(325), aU.e(318), aU.e(127), aU.e(91)]).then((() => aU(45073)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L117` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR79) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L79)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L79) · [Before (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L117)

```diff
-       Promise.all([Qm.e(103), Qm.e(102), Qm.e(105), Qm.e(104), Qm.e(106), Qm.e(101), Qm.e(123), Qm.e(314), Qm.e(349), Qm.e(350), Qm.e(112), Qm.e(337), Qm.e(125), Qm.e(309), Qm.e(127), Qm.e(65)]).then((() => Qm(44744))).catch((() => {}))
+       Promise.all([aU.e(103), aU.e(102), aU.e(105), aU.e(104), aU.e(106), aU.e(101), aU.e(123), aU.e(315), aU.e(351), aU.e(352), aU.e(113), aU.e(339), aU.e(125), aU.e(310), aU.e(127), aU.e(65)]).then((() => aU(45317))).catch((() => {}))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L123` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR85) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L85)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L85) · [Before (L123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L123)

```diff
-       Qm.e(353).then((() => Qm(44795))).then((mm => {
+       aU.e(355).then((() => aU(45379))).then((UU => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L131` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR93) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L93)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L93) · [Before (L131)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L131)

```diff
-       return nm.e.cancelDownloadForJoin(), (0, gm.b)(), (0, Xm.e)(), (0, Ym.f)(), (0, Om.h)(), Dm = null, (0, Km.l)() && (0, Om.v)(Pm), (0, Km.h)() && (um || (um = !0, ym.k.subscribe("gameJoined", (() => {
+       return dU.b.cancelDownloadForJoin(), (0, HU.c)(), (0, cU.g)(), (0, sU.h)(), (0, XU.l)(), VU = null, (0, DU.k)() && (0, XU.z)(CU), (0, DU.h)() && (bU || (bU = !0, vU.n.subscribe("gameJoined", (() => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L133` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR95) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L95)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L95) · [Before (L133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L133)

```diff
-       })), ym.k.subscribe("gamePlayable", (() => {
+       })), vU.n.subscribe("gamePlayable", (() => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L135` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR97) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L97)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L97) · [Before (L135)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L135)

```diff
-       }))), Qm.e(54).then((() => Qm(44797))).then((mm => {
+       }))), aU.e(54).then((() => aU(45386))).then((UU => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L148` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR110) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L110)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L110) · [Before (L148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L148)

```diff
-         am.b.showGamePack(mm)
+         EU.d.showGamePack(UU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L155` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR117) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/236.js#L117) · [Before (L155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/236.js#L155)

```diff
-       return Vm(), Qm.e(162).then((() => Qm(44803))).catch((() => {})), bm().then((() => {
+       return KU(), aU.e(162).then((() => aU(45390))).catch((() => {})), MU().then((() => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/237.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/237.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR2) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/237.js#L2) · [Before (L2)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/237.js#L2)

```diff
- export const ids = [237];
+ export const ids = [236, 237];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L4-L90)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/237.js#L4-L90) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/237.js#L4)

```diff
-   13761: (mm, xm, Qm) => {
+   14041: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => XU,
+       f: () => HU
+     });
+     var EU = aU(945),
+       cU = aU(2336);
+     class XU {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(UU) {
+         let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(UU) || this.marks.set(UU, pU)
+       }
+       markAnswer(UU, pU) {
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L6-L41` → after: `L92-L300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR92) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L92-L300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/237.js#L92-L300) · [Before (L6-L41)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/237.js#L6-L41)

```diff
-       pageBody: () => am
-     });
-     const am = {
-       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
-       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
-       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
-       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
-       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
-       faq: [{
-         question: "What is Bedwars?",
-         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
-       }, {
-         question: "How do you win Bedwars?",
-         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
-       }, {
-         question: "What happens after your bed is destroyed?",
- ... (20 more removed lines; see GitHub link above)
+       importClientLoad: () => nU,
+       loadWasmPlay: () => rU,
+       loadWasmPlayAhead: () => TU,
+       loadWasmPreviews: () => fU
+     });
+     var EU = aU(6952),
+       cU = aU(3756),
+       XU = aU(3241),
+       dU = aU(8e3),
+       HU = aU(6115),
+       sU = aU(8034),
+       hU = aU(14041),
+       DU = aU(6728),
+       vU = aU(31);
+     let AU = null;
+ 
+ ... (193 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/238.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/238.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/238.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/238.js#L4)

```diff
-   13763: (mm, xm, Qm) => {
+   14064: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/238.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/238.js#L9-L13)

```diff
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
+       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
+       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
+       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
+       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
+       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/238.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/238.js#L15-L16)

```diff
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/238.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/238.js#L18-L19)

```diff
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/238.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/238.js#L21-L22)

```diff
-         question: "How is Lucky Bedwars different from normal Bedwars?",
-         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/238.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/238.js#L24-L25)

```diff
-         question: "What are Clovers in Lucky Bedwars?",
-         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
+         question: "What do the Bedwars generators do?",
+         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/238.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/238.js#L27-L28)

```diff
-         question: "What's inside Evil Lucky Blocks?",
-         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
+         question: "What modes can I play in Bloxd Bedwars?",
+         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L30-L31` → after: `L30-L40`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L30-L40)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/238.js#L30-L40) · [Before (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/238.js#L30-L31)

```diff
-         question: "What are the Lucky Bedwars events?",
-         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
+         question: "What are match modifiers?",
+         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
+       }, {
+         question: "Can I attack my teammates?",
+         answer: "No, you can't attack players on your own team."
+       }, {
+         question: "How many Bedwars maps are there?",
+         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
+       }, {
+         question: "What's the difference between Bedwars and Lucky Bedwars?",
+         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/239.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/239.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034)

#### 1. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/239.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/239.js#L4)

```diff
-   13772: (mm, xm, Qm) => {
+   14071: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/239.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/239.js#L9-L13)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
+       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
+       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
+       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
+       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skywars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/239.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/239.js#L15-L16)

```diff
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
+         question: "What is Bloxd Lucky Bedwars?",
+         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/239.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/239.js#L18-L19)

```diff
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
+         question: "How do you play Lucky Bedwars?",
+         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R21) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/239.js#L21-L22) · [Before (L21-L22)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/239.js#L21-L22)

```diff
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
+         question: "How is Lucky Bedwars different from normal Bedwars?",
+         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R24) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/239.js#L24-L25) · [Before (L24-L25)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/239.js#L24-L25)

```diff
-         question: "What are the best Skywars kits?",
-         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
+         question: "What are Clovers in Lucky Bedwars?",
+         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R27) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/239.js#L27-L28) · [Before (L27-L28)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/239.js#L27-L28)

```diff
-         question: "What do perks do in Bloxd Skywars?",
-         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
+         question: "What's inside Evil Lucky Blocks?",
+         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L30-L37` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R30) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L30-L31)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/239.js#L30-L31) · [Before (L30-L37)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/239.js#L30-L37)

```diff
-         question: "How do I get Gold in Skywars?",
-         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
-       }, {
-         question: "How many players fit in one Skywars match?",
-         answer: "Up to 12 players fight it out in each free-for-all match."
-       }, {
-         question: "What does the compass do in Skywars?",
-         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
+         question: "What are the Lucky Bedwars events?",
+         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/240.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/240.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R4) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/240.js#L4) · [Before (L4)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/240.js#L4)

```diff
-   13776: (mm, xm, Qm) => {
+   14075: (UU, pU, aU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R9) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/240.js#L9-L13) · [Before (L9-L13)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/240.js#L9-L13)

```diff
-       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
-       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
-       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
-       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
-       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
+       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
+       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
+       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
+       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R15) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/240.js#L15-L16) · [Before (L15-L16)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/240.js#L15-L16)

```diff
-         question: "What is Lucky Towers?",
-         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
+         question: "What is Bloxd Skywars?",
+         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R18) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/240.js#L18-L19) · [Before (L18-L19)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/240.js#L18-L19)

```diff
-         question: "How do you win in Bloxd Lucky Towers?",
-         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
+         question: "How do you win in Skywars?",
+         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
```
