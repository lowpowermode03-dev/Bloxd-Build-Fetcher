# Changed — Bundle Modifications Report (Part 198 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `198 / 210` (**342** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 197](part-197.md) · [Part 199 →](part-199.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (997 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 330. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3585` → after: `L3931-L3956`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3931-L3956)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3931-L3956) · [Before (L3585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3585)

```diff
-     const CO = new Set([na.Cb.KeyDown, na.Cb.MouseMove, na.Cb.MouseDown, na.Cb.Wheel, na.Cb.TouchStart, na.Cb.TouchMove]);
+ 
+     function fd(UU, pU, aU, EU) {
+       window.__bloxdMidFrameLag = () => ({
+         arm: UU,
+         offscreen: pU,
+         raf: Td(aU.raf),
+         mid: Td(aU.mid),
+         counts: {
+           ...EU
+         },
+         page: (0, kX.h)()
+       })
+     }
+     const Wd = new Set([ME.Mb.KeyDown, ME.Mb.MouseMove, ME.Mb.MouseDown, ME.Mb.Wheel, ME.Mb.TouchStart, ME.Mb.TouchMove]);
+ 
+     function qd(UU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3588-L3598` → after: `L3959`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3959)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3959) · [Before (L3588-L3598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3588-L3598)

```diff
-       return (mm.shiftKey ? na.Xb.Shift : 0) | (mm.ctrlKey ? na.Xb.Ctrl : 0) | (mm.altKey ? na.Xb.Alt : 0) | (mm.metaKey ? na.Xb.Meta : 0) | ("repeat" in mm && mm.repeat ? na.Xb.Repeat : 0) | (mm.isTrusted ? 0 : na.Xb.Untrusted | function(mm) {
-         try {
-           const {
-             editable: xm,
-             outsideView: Qm
-           } = DO(mm.target);
-           return (xm ? na.Xb.UntrustedEditable : 0) | (Qm ? na.Xb.UntrustedOutsideView : 0)
-         } catch {
-           return 0
-         }
-       }(mm))
+       return (UU.shiftKey ? ME.kc.Shift : 0) | (UU.ctrlKey ? ME.kc.Ctrl : 0) | (UU.altKey ? ME.kc.Alt : 0) | (UU.metaKey ? ME.kc.Meta : 0) | ("repeat" in UU && UU.repeat ? ME.kc.Repeat : 0) | (UU.isTrusted ? 0 : ME.kc.Untrusted | qd(UU))
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3602` → after: `L3963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3963) · [Before (L3602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3602)

```diff
-       return "touchOnly" !== (0, nO.c)() && "function" === typeof mm.requestPointerLock && !(0, XO.h)(navigator.userAgent)
+       return "touchOnly" !== (0, fX.c)() && "function" === typeof UU.requestPointerLock && !(0, rX.k)(navigator.userAgent)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3606` → after: `L3967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3967) · [Before (L3606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3606)

```diff
-       return 0 === mm.button ? mm.altKey ? AO.l["Alt+Left Click"] : AO.l.Mouse1 : 1 === mm.button ? AO.l.Mouse2 : AO.l.Mouse3
+       return 0 === UU.button ? UU.altKey ? iX.m["Alt+Left Click"] : iX.m.Mouse1 : 1 === UU.button ? iX.m.Mouse2 : iX.m.Mouse3
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3632-L3665` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3993)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3993) · [Before (L3632-L3665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3632-L3665)

```diff
-       const am = function() {
-           const mm = new AbortController,
-             xm = {
-               capture: !0,
-               passive: !0,
-               signal: mm.signal
-             };
-           let Qm = !1,
-             am = -1 / 0,
-             Xm = !1,
-             Om = !0;
-           document.addEventListener("pointerover", (mm => {
-             "touch" !== mm.pointerType && (Qm = tO(mm.target), Om ||= Qm)
-           }), xm);
-           const nm = mm => {
-             am = performance.now(), Xm = mm.type.startsWith("touch") || "touch" === mm.pointerType
- ... (18 more removed lines; see GitHub link above)
+       const EU = GX(),
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3669` → after: `L3997`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3997) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3997)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3997) · [Before (L3669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3669)

```diff
-             (0, aO.y)(mm) || Qm(mm)
+             (0, CX.v)(UU) || aU(UU)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3676-L3677` → after: `L4004-L4005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4004) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4004-L4005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4004-L4005) · [Before (L3676-L3677)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3676-L3677)

```diff
-           Xm.push((0, uO.e)(mm, (mm => {
-             (0, aO.y)(mm) || xm(mm)
+           cU.push((0, YX.d)(UU, (UU => {
+             (0, CX.v)(UU) || pU(UU)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3684` → after: `L4012`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4012) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4012)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4012) · [Before (L3684)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3684)

```diff
-         Ym = (mm, Qm, am, Xm, Om) => (!(0, JO.c)() || !CO.has(mm)) && (xm(mm, Qm, am, Xm, Om), !0),
+         sU = (UU, aU, EU, cU, XU) => (!(0, SX.d)() || !Wd.has(UU)) && (pU(UU, aU, EU, cU, XU), !0),
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3688` → after: `L4016-L4017`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4016) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4016-L4017)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4016-L4017) · [Before (L3688)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3688)

```diff
-           mm.ctrlKey && Qm.ctrlCombosAreGames() && !(0, YX.d)(mm.target) && !(0, OO.g)(mm) && mm.preventDefault()
+           const pU = (0, rc.e)(UU.target) || (0, TX.g)(UU) || aU.popupHasKeys() && (0, TX.l)(UU);
+           UU.ctrlKey && aU.ctrlCombosAreGames() && !pU && UU.preventDefault()
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3691` → after: `L4020`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4020) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4020)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4020) · [Before (L3691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3691)

```diff
-           Qm.inspect(mm, am, !1), xm(na.Cb.KeyUp, am, 0, 0, (0, xO.l)(Xm, mm.timeStamp)), Qm.keyReleased(am)
+           aU.inspect(UU, EU, !1), pU(ME.Mb.KeyUp, EU, 0, 0, (0, VX.r)(cU, UU.timeStamp)), aU.keyReleased(EU)
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3701` → after: `L4030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4030) · [Before (L3701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3701)

```diff
-             for (const [xm, Qm] of Vm) Vm.delete(xm), bm(mm, xm, Qm) || (Fm.delete(xm), em(mm, AO.l[xm], RO(mm)))
+             for (const [pU, aU] of KU) KU.delete(pU), MU(UU, pU, aU) || (nU.delete(pU), AU(UU, iX.m[pU], ld(UU)))
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3711` → after: `L4040`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4040) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4040)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4040) · [Before (L3711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3711)

```diff
-         Zm = Am && (0, XO.h)(navigator.userAgent);
+         WU = fU && (0, rX.k)(navigator.userAgent);
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3713` → after: `L4042-L4043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4042) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4042-L4043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4042-L4043) · [Before (L3713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3713)

```diff
-       const om = () => !cm() && ("mouse" === km || !Qm.touchUiShown()),
+       const lU = UU => WU && "touch" === UU.pointerType && 0 === UU.buttons,
+         RU = () => !hU() && ("mouse" === qU || !aU.touchUiShown()),
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3716` → after: `L4046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4046) · [Before (L3716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3716)

```diff
-           Ym(na.Cb.MouseMove, na._b.Point, xm, Qm, am)
+           sU(ME.Mb.MouseMove, ME.lc.Point, pU, aU, EU)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3719` → after: `L4049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4049) · [Before (L3719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3719)

```diff
-           Qm.viewShown() && (0, DQ.lb)()
+           aU.viewShown() && (0, qa.V)()
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3724` → after: `L4054`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4054) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4054)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4054) · [Before (L3724)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3724)

```diff
-         rm && (rm = !1, Qm.viewShown() && (0, DQ.hb)())
+         IU && (IU = !1, aU.viewShown() && (0, qa.U)())
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3729` → after: `L4059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4059) · [Before (L3729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3729)

```diff
-         Ox(mm.ctrlKey), "Escape" === mm.key ? (0, DQ.o)() : mm.repeat || (0, YX.d)(mm.target) || (rm = !0, clearTimeout(dm), dm = window.setTimeout(sm, 0))
+         dp(UU.ctrlKey), "Escape" === UU.key ? (0, qa.k)() : UU.repeat || (0, rc.e)(UU.target) || (IU = !0, clearTimeout(ZU), ZU = window.setTimeout(xU, 0))
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3732-L3735` → after: `L4062-L4065`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4062-L4065)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4062-L4065) · [Before (L3732-L3735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3732-L3735)

```diff
-         const xm = AO.l[mm.code];
-         if ("number" !== typeof xm || !Qm.viewShown()) return;
-         const am = (0, YX.d)(mm.target);
-         am || !Qm.prevents(xm) && !Qn.has(mm.code) || mm.preventDefault(), mm.repeat || Qm.inspect(mm, xm, !0), Ym(na.Cb.KeyDown, xm, 0, 0, (0, xO.l)(RO(mm), mm.timeStamp)) && Fm.set(mm.code, xm), am || Qm.keyPressed(xm)
+         const pU = iX.m[UU.code];
+         if ("number" !== typeof pU || !aU.viewShown() || (0, TX.g)(UU)) return;
+         const EU = (0, rc.e)(UU.target);
+         EU || !aU.prevents(pU) && !Id.has(UU.code) || UU.preventDefault(), UU.repeat || aU.inspect(UU, pU, !0), sU(ME.Mb.KeyDown, pU, 0, 0, (0, VX.r)(ld(UU), UU.timeStamp)) && nU.set(UU.code, pU), EU || aU.keyPressed(pU)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3740-L3741` → after: `L4070-L4071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4070) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4070-L4071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4070-L4071) · [Before (L3740-L3741)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3740-L3741)

```diff
-         Ox(mm.ctrlKey), "Escape" === mm.key && (0, DQ.q)(), ym(mm), Fm.delete(mm.code), Vm.delete(mm.code), um(mm);
-         const xm = AO.l[mm.code];
+         dp(UU.ctrlKey), "Escape" === UU.key && (0, qa.m)(), vU(UU), nU.delete(UU.code), KU.delete(UU.code), bU(UU);
+         const pU = iX.m[UU.code];
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3747` → after: `L4077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4077) · [Before (L3747)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3747)

```diff
-         document.fullscreenElement && (0, DQ.B)() && !cm() && ox(mm), (0, DQ.w)()
+         document.fullscreenElement && (0, qa.z)() && !hU() && Ip(UU), (0, qa.s)()
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3752` → after: `L4082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4082) · [Before (L3752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3752)

```diff
-         "mouse" === km && om() ? Sm(mm, mm.movementX, mm.movementY) : cm() ? (iO(mm.timeStamp, !0), Ym(na.Cb.MouseMove, na._b.Stamped, mm.movementX, mm.movementY, (0, xO.l)(0, mm.timeStamp))) : Ym(na.Cb.MouseMove, 0, mm.movementX, mm.movementY, 0)
+         "mouse" === qU && RU() ? FU(UU, UU.movementX, UU.movementY) : hU() ? (Md(UU.timeStamp, !0), sU(ME.Mb.MouseMove, ME.lc.Stamped, UU.movementX, UU.movementY, (0, VX.r)(0, UU.timeStamp))) : sU(ME.Mb.MouseMove, 0, UU.movementX, UU.movementY, 0)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3786-L3787` → after: `L4124-L4125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4124-L4125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4124-L4125) · [Before (L3786-L3787)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3786-L3787)

```diff
-           const Om = am <= 2 ? null !== (Xm = im[am]) && void 0 !== Xm ? Xm : mn(mm) : void 0;
-           void 0 !== Om && Qm.inspect(mm, Om, !1), xm(na.Cb.MouseUp, am, mm.clientX, mm.clientY, (0, xO.l)(RO(mm), mm.timeStamp)), void 0 !== Om && Qm.keyReleased(Om)
+           const XU = EU <= 2 ? null !== (cU = JU[EU]) && void 0 !== cU ? cU : Fd(UU) : void 0;
+           void 0 !== XU && aU.inspect(UU, XU, !1), pU(ME.Mb.MouseUp, EU, UU.clientX, UU.clientY, (0, VX.r)(ld(UU), UU.timeStamp)), void 0 !== XU && aU.keyReleased(XU)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3791` → after: `L4129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4129) · [Before (L3791)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3791)

```diff
-           if (Qm && (Wm = am && 0 !== (mm.buttons & xn(xm)) ? Wm | 1 << xm : Wm & ~(1 << xm)), !am) return; - 1 === xm && 0 !== mm.buttons && (jm = !0);
+           if (aU && (yU = EU && 0 !== (UU.buttons & Pd(pU)) ? yU | 1 << pU : yU & ~(1 << pU)), !EU) return; - 1 === pU && 0 !== UU.buttons && (kU = !0);
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3802` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4140) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4140) · [Before (L3802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3802)

```diff
-           if ((0, JO.c)()) return;
+           if ((0, SX.d)()) return;
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3805` → after: `L4143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4143) · [Before (L3805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3805)

```diff
-           if (!cm() && (0, DQ.ab)() && (0, DQ.h)() && (Cm = !0, !Lm)) return void(lm |= am);
+           if (!hU() && (0, qa.P)() && (0, qa.f)() && (wU = !0, !mU)) return void(QU |= EU);
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3808` → after: `L4146`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4146) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4146) · [Before (L3808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3808)

```diff
-           void 0 !== Xm && (im[mm.button] = Xm, Qm.inspect(mm, Xm, !0)), om() && Sm(mm, 0, 0), xm(na.Cb.MouseDown, mm.button, mm.clientX, mm.clientY, (0, xO.l)(RO(mm), mm.timeStamp)), Mm |= am, void 0 !== Xm && Qm.keyPressed(Xm)
+           void 0 !== cU && (JU[UU.button] = cU, aU.inspect(UU, cU, !0)), RU() && FU(UU, 0, 0), pU(ME.Mb.MouseDown, UU.button, UU.clientX, UU.clientY, (0, VX.r)(ld(UU), UU.timeStamp)), tU |= EU, void 0 !== cU && aU.keyPressed(cU)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3826` → after: `L4164`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4164) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4164) · [Before (L3826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3826)

```diff
-         (cm() || (0, DQ.y)() && (0, OX.H)()) && (mm.ctrlKey || Km && !document.fullscreenElement) && mm.preventDefault()
+         (hU() || (0, qa.u)() && (0, Vc.C)()) && (UU.ctrlKey || DU && !document.fullscreenElement) && UU.preventDefault()
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3829` → after: `L4167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4167) · [Before (L3829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3829)

```diff
-         mx(mm), um(mm), zm(mm, -1, !1), Ym(na.Cb.Wheel, mm.deltaMode, mm.deltaX, mm.deltaY, 0)
+         pp(UU), bU(UU), gU(UU, -1, !1), sU(ME.Mb.Wheel, UU.deltaMode, UU.deltaX, UU.deltaY, 0)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3841` → after: `L4179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4179) · [Before (L3841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3841)

```diff
-       Qx((0, DQ.y)()), Xm.push((0, DQ.H)(Qx)), Xm.push((() => {
+       Ep((0, qa.u)()), cU.push((0, qa.C)(Ep)), cU.push((() => {
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3845` → after: `L4183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4183) · [Before (L3845)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3845)

```diff
-           mm.ctrlKey ? Qm.ctrlCombosAreGames() && !(0, YX.d)(document.activeElement) && mm.preventDefault() : Ox(!1)
+           UU.ctrlKey ? aU.ctrlCombosAreGames() && !(0, rc.e)(document.activeElement) && UU.preventDefault() : dp(!1)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3865-L3875` → after: `L4212-L4214`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4212-L4214)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4212-L4214) · [Before (L3865-L3875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3865-L3875)

```diff
-           iO(Qm.timeStamp, mm === na.Cb.TouchMove);
-           const am = (0, xO.l)(RO(Qm), Qm.timeStamp);
-           mm !== na.Cb.TouchStart && mm !== na.Cb.TouchMove || ((mm, Qm) => {
-             const am = mm.touches;
-             if (am)
-               for (const Xm of cx) {
-                 let mm = !1;
-                 for (let xm = 0; xm < am.length && !mm; xm++) mm = vx(am[xm].identifier) === Xm;
-                 mm || (cx.delete(Xm), xm(na.Cb.TouchCancel, Xm, 0, 0, Qm))
-               }
-           })(Qm, am);
+           Md(pU.timeStamp, UU === ME.Mb.TouchMove);
+           const aU = (0, VX.r)(ld(pU), pU.timeStamp);
+           UU !== ME.Mb.TouchStart && UU !== ME.Mb.TouchMove || Ap(pU, aU);
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3880-L3881` → after: `L4219-L4220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4219) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4219-L4220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4219-L4220) · [Before (L3880-L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3880-L3881)

```diff
-             if (mm === na.Cb.TouchStart && Yx(Qm) && gx.add(Qm.identifier), gx.has(Qm.identifier)) {
-               mm !== na.Cb.TouchEnd && mm !== na.Cb.TouchCancel || gx.delete(Qm.identifier), Om = !0;
+             if (UU === ME.Mb.TouchStart && hp(pU) && sp.add(pU.identifier), sp.has(pU.identifier)) {
+               UU !== ME.Mb.TouchEnd && UU !== ME.Mb.TouchCancel || sp.delete(pU.identifier), cU = !0;
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3886` → after: `L4225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4225) · [Before (L3886)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3886)

```diff
-             Om ||= gm, mm === na.Cb.TouchStart ? gm && cx.add(nm) : mm !== na.Cb.TouchMove && cx.delete(nm)
+             cU ||= HU, UU === ME.Mb.TouchStart ? HU && vp.add(dU) : UU !== ME.Mb.TouchMove && vp.delete(dU)
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3888-L3890` → after: `L4227`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4227) · [Before (L3888-L3890)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3888-L3890)

```diff
-           Om && function(mm) {
-             mm === na.Cb.TouchStart ? wO("mfn_touch_game") : mm === na.Cb.TouchMove && wO("mfn_drag_game")
-           }(mm)
+           cU && Hd(UU)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3892` → after: `L4229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4229) · [Before (L3892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3892)

```diff
-         yx = Kx(na.Cb.TouchStart);
+         Mp = np(ME.Mb.TouchStart);
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3894` → after: `L4231`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4231) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4231) · [Before (L3894)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3894)

```diff
-         mm.preventDefault(), (0, JO.c)() || (Qm.touchStarting(), yx(mm))
+         UU.preventDefault(), (0, SX.d)() || (aU.touchStarting(), Mp(UU))
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3897` → after: `L4234`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4234) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4234)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4234) · [Before (L3897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3897)

```diff
-       }), Om(mm, "touchmove", Kx(na.Cb.TouchMove), gm), Om(mm, "touchend", Kx(na.Cb.TouchEnd), gm), Om(mm, "touchcancel", Kx(na.Cb.TouchCancel), gm);
+       }), XU(UU, "touchmove", np(ME.Mb.TouchMove), HU), XU(UU, "touchend", np(ME.Mb.TouchEnd), HU), XU(UU, "touchcancel", np(ME.Mb.TouchCancel), HU);
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3900` → after: `L4237`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4237) · [Before (L3900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3900)

```diff
-           Ym(mm, ex(xm.pointerId), xm.clientX - Pm, xm.clientY - tm, (0, xO.l)(RO(xm), xm.timeStamp))
+           sU(UU, Kp(pU.pointerId), pU.clientX - CU, pU.clientY - rU, (0, VX.r)(ld(pU), pU.timeStamp))
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3908` → after: `L4245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4245) · [Before (L3908)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3908)

```diff
-         "pen" === mm.pointerType && 0 === mm.button && (0, DQ.y)() && (0, OX.H)() ? (mm.preventDefault(), (0, JO.c)() || (nx.set(mm.pointerId, {
+         "pen" === UU.pointerType && 0 === UU.button && (0, qa.u)() && (0, Vc.C)() ? (UU.preventDefault(), (0, SX.d)() || (Hp.set(UU.pointerId, {
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3912` → after: `L4249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4249) · [Before (L3912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3912)

```diff
-         }), Qm.touchStarting(), Fx(na.Cb.TouchStart, mm))) : pm(mm) && (Bm("mousedown", mm), Rm(mm))
+         }), aU.touchStarting(), Vp(ME.Mb.TouchStart, UU))) : jU(UU) && (iU("mousedown", UU), OU(UU))
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3916` → after: `L4253`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4253)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4253) · [Before (L3916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3916)

```diff
-         if (xm.isTrusted && (wm = null), bx.onPointer(xm), km = (mm => Zm && "touch" === mm.pointerType && 0 === mm.buttons)(xm) ? "mouse" : xm.pointerType, nx.has(xm.pointerId) && Fx(na.Cb.TouchMove, xm), "mouse" !== km && om() && Sm(xm, 0, 0), "mouse" !== xm.pointerType) return … [truncated]
+         if (pU.isTrusted && (LU = null), bp.onPointer(pU), qU = lU(pU) ? "mouse" : pU.pointerType, Hp.has(pU.pointerId) && Vp(ME.Mb.TouchMove, pU), "mouse" !== qU && RU() && FU(pU, 0, 0), "mouse" !== pU.pointerType) return;
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3921-L3928` → after: `L4258`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4258) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4258)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4258) · [Before (L3921-L3928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3921-L3928)

```diff
-         } else(mm => {
-           mm.isTrusted && (hm ? (Bm("mousemove", mm), Gm(mm)) : Am || (Um = {
-             x: mm.movementX,
-             y: mm.movementY,
-             locked: cm(),
-             plain: -1 === mm.button
-           }))
-         })(xm)
+         } else eU(pU)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3930` → after: `L4260`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4260) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4260) · [Before (L3930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3930)

```diff
-         mm.isTrusted && (wm = null), bx.onPointer(mm), "mouse" === mm.pointerType && Em(mm), nx.delete(mm.pointerId) ? Fx(na.Cb.TouchEnd, mm) : pm(mm) && (Bm("mouseup", mm), Hm(mm))
+         UU.isTrusted && (LU = null), bp.onPointer(UU), "mouse" === UU.pointerType && SU(UU), Hp.delete(UU.pointerId) ? Vp(ME.Mb.TouchEnd, UU) : jU(UU) && (iU("mouseup", UU), Up(UU))
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3932` → after: `L4262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4262) · [Before (L3932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3932)

```diff
-         bx.onPointer(mm), nx.delete(mm.pointerId) && Fx(na.Cb.TouchCancel, mm)
+         bp.onPointer(UU), Hp.delete(UU.pointerId) && Vp(ME.Mb.TouchCancel, UU)
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3942` → after: `L4272`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4272) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4272) · [Before (L3942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3942)

```diff
-           null !== mm && (Dx = !0, xm(na.Cb.Resize, 0, mm.cssWidth, mm.cssHeight, (0, xO.f)(mm.renderScale))), Jm(), Qm.resized(), 0 === Vx && (Vx = requestAnimationFrame(ux))
+           null !== UU && (rp = !0, pU(ME.Mb.Resize, 0, UU.cssWidth, UU.cssHeight, (0, VX.j)(UU.renderScale))), TU(), aU.resized(), 0 === Cp && (Cp = requestAnimationFrame(Tp))
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3947` → after: `L4277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4277) · [Before (L3947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3947)

```diff
-         mm.isTrusted && (xm(na.Cb.Focus, 0, 0, 0, 0), Qm.viewShown() && (0, DQ.lb)())
+         UU.isTrusted && (pU(ME.Mb.Focus, 0, 0, 0, 0), aU.viewShown() && (0, qa.V)())
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3952` → after: `L4282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4282) · [Before (L3952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3952)

```diff
-           (0, DQ.u)(), bx.end(!1), lm = 0
+           (0, qa.q)(), bp.end(!1), QU = 0
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3960` → after: `L4294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4294) · [Before (L3960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3960)

```diff
-         tx(), (0, DQ.n)();
+         Wp(), (0, qa.j)();
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3965-L3968` → after: `L4299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4299) · [Before (L3965-L3968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3965-L3968)

```diff
-         am.isTrusted && ((mm => {
-           for (const [Qm, am] of nx) xm(na.Cb.TouchCancel, ex(Qm), am.x, am.y, (0, xO.l)(0, mm));
-           nx.clear()
-         })(am.timeStamp), xm(na.Cb.Blur, na.B.KeepTouches, 0, 0, 0)), Km && am.isTrusted && (bO((() => (0, OX.H)() && Qm.viewShown()), (() => {
+         EU.isTrusted && (lp(EU.timeStamp), pU(ME.Mb.Blur, ME.G.KeepTouches, 0, 0, 0)), DU && EU.isTrusted && (zX((() => (0, Vc.C)() && aU.viewShown()), (() => {
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3978` → after: `L4309`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4309) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4309) · [Before (L3978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3978)

```diff
-           document.activeElement instanceof HTMLIFrameElement && (0, OX.H)() && Qm.viewShown() && mm.focus({
+           document.activeElement instanceof HTMLIFrameElement && (0, Vc.C)() && aU.viewShown() && UU.focus({
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3984-L3985` → after: `L4315-L4316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4315-L4316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4315-L4316) · [Before (L3984-L3985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3984-L3985)

```diff
-       }), Xm.push((0, OX.q)((() => {
-         am.tookItself() && (0, OX.H)() && Qm.viewShown() && mm.focus({
+       }), cU.push((0, Vc.o)((() => {
+         EU.tookItself() && (0, Vc.C)() && aU.viewShown() && UU.focus({
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3991` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4322) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4322) · [Before (L3991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3991)

```diff
-         xm.isTrusted && !document.hasFocus() && (0, OX.H)() && Qm.viewShown() && (window.focus(), mm.focus({
+         pU.isTrusted && !document.hasFocus() && (0, Vc.C)() && aU.viewShown() && (window.focus(), UU.focus({
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3995` → after: `L4326`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4326) · [Before (L3995)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3995)

```diff
-         document.hidden ? (xm(na.Cb.Blur, 0, 0, 0, 0), Jx()) : document.hasFocus() && xm(na.Cb.Focus, 0, 0, 0, 0)
+         document.hidden ? (pU(ME.Mb.Blur, 0, 0, 0, 0), qp()) : document.hasFocus() && pU(ME.Mb.Focus, 0, 0, 0, 0)
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3998-L3999` → after: `L4329-L4330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4329-L4330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4329-L4330) · [Before (L3998-L3999)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3998-L3999)

```diff
-       }), Xm.push((0, JO.g)((() => {
-         tx(), xm(na.Cb.Blur, na.B.Release, 0, 0, 0), Qm.keysReleased(), Dm(), Mm = 0, Jx(), xm(na.Cb.Joystick, 0, 0, 0, 0), document.hasFocus() && xm(na.Cb.Focus, 0, 0, 0, 0)
+       }), cU.push((0, SX.j)((() => {
+         Wp(), pU(ME.Mb.Blur, ME.G.Release, 0, 0, 0), aU.keysReleased(), VU(), tU = 0, qp(), pU(ME.Mb.Joystick, 0, 0, 0, 0), document.hasFocus() && pU(ME.Mb.Focus, 0, 0, 0, 0)
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4001` → after: `L4332`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4332)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4332) · [Before (L4001)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4001)

```diff
-       const kx = () => Am && !(0, DQ.y)() ? na.qc.Lockless : na.qc.Released,
+       const Pp = () => fU && !(0, qa.u)() ? ME.Hc.Lockless : ME.Hc.Released,
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4003` → after: `L4334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4334) · [Before (L4003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4003)

```diff
-           cm() && (Lm = !1, Cm = !1), xm(na.Cb.PointerLock, cm() ? na.qc.Locked : kx(), 0, 0, 0), (0, DQ._)(cm(), null === mm || void 0 === mm ? void 0 : mm.timeStamp)
+           hU() && (mU = !1, wU = !1), pU(ME.Mb.PointerLock, hU() ? ME.Hc.Locked : Pp(), 0, 0, 0), (0, qa.O)(hU(), null === UU || void 0 === UU ? void 0 : UU.timeStamp)
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4008` → after: `L4339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4339) · [Before (L4008)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4008)

```diff
-         Lm ||= Cm, Cm = !1, (0, DQ.F)()
+         mU ||= wU, wU = !1, (0, qa.B)()
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4011-L4013` → after: `L4342-L4344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4342-L4344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4342-L4344) · [Before (L4011-L4013)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4011-L4013)

```diff
-       }), Am && Xm.push((0, DQ.H)((() => {
-         xm(na.Cb.PointerLock, kx(), 0, 0, 0)
-       }))), Px(), xm(document.hasFocus() ? na.Cb.Focus : na.Cb.Blur, 0, 0, 0, 0), ox(), () => {
+       }), fU && cU.push((0, qa.C)((() => {
+         pU(ME.Mb.PointerLock, Pp(), 0, 0, 0)
+       }))), fp(), pU(document.hasFocus() ? ME.Mb.Focus : ME.Mb.Blur, 0, 0, 0, 0), Ip(), () => {
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4017-L4021` → after: `L4348-L4353`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4348-L4353)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4348-L4353) · [Before (L4017-L4021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4017-L4021)

```diff
-     var vn = Qm(6751),
-       cn = Qm(7577),
-       Kn = Qm(39637),
-       yn = Qm(43);
-     const en = new Map(AO.e.map(((mm, xm) => [mm, xm]))),
+     var Nd = aU(4857),
+       Ld = aU(7729),
+       Gd = aU(40240),
+       Sd = aU(40223),
+       jd = aU(65);
+     const ed = new Map(iX.c.map(((UU, pU) => [UU, pU]))),
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4026` → after: `L4358`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4358)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4358) · [Before (L4026)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4026)

```diff
-       return `${yn.b}${mm}`
+       return `${jd.c}${UU}`
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4033` → after: `L4365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4365) · [Before (L4033)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4033)

```diff
-         const mm = "string" === typeof Qm ? AO.l[Qm] : void 0;
+         const UU = "string" === typeof aU ? iX.m[aU] : void 0;
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4041` → after: `L4373`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4373) · [Before (L4041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4041)

```diff
-         for (const [mm, xm] of Object.entries(AO.h)) this.keys.set(mm, xm);
+         for (const [UU, pU] of Object.entries(iX.f)) this.keys.set(UU, pU);
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4056` → after: `L4388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4388) · [Before (L4056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4056)

```diff
-             Om = Array.isArray(Xm) ? un(Xm) : AO.h[Qm];
+             XU = Array.isArray(cU) ? kd(cU) : iX.f[aU];
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4063-L4064` → after: `L4395-L4396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4395-L4396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4395-L4396) · [Before (L4063-L4064)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4063-L4064)

```diff
-           Qm(na.Cb.Binding, 0, 0, 0, am | na.y.Clear << 8);
-           for (const Om of [...xm, ...null !== (Xm = AO.j[mm]) && void 0 !== Xm ? Xm : []]) {
+           aU(ME.Mb.Binding, 0, 0, 0, EU | ME.C.Clear << 8);
+           for (const XU of [...pU, ...null !== (cU = iX.j[UU]) && void 0 !== cU ? cU : []]) {
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4066` → after: `L4398`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4398) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4398)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4398) · [Before (L4066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4066)

```diff
-             Qm(na.Cb.Binding, Om, 0, 0, am | na.y.Add << 8)
+             aU(ME.Mb.Binding, XU, 0, 0, EU | ME.C.Add << 8)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4074` → after: `L4406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4406) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4406) · [Before (L4074)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4074)

```diff
-           for (const xm of null !== (mm = this.keys.get(AO.e[am])) && void 0 !== mm ? mm : []) {
+           for (const pU of null !== (UU = this.keys.get(iX.c[EU])) && void 0 !== UU ? UU : []) {
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4080` → after: `L4412`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4412)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4412) · [Before (L4080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4080)

```diff
-           for (const mm of null !== (xm = this.keys.get(am)) && void 0 !== xm ? xm : []) {
+           for (const UU of null !== (pU = this.keys.get(EU)) && void 0 !== pU ? pU : []) {
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4090` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4422) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4422)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4422) · [Before (L4090)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4090)

```diff
-             for (const xm of null !== (Qm = this.keys.get(mm)) && void 0 !== Qm ? Qm : []) {
+             for (const pU of null !== (aU = this.keys.get(UU)) && void 0 !== aU ? aU : []) {
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4097-L4098` → after: `L4429-L4430`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4429-L4430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4429-L4430) · [Before (L4097-L4098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4097-L4098)

```diff
-     var tn = Qm(8541),
-       Jn = Qm(42745);
+     var gd = aU(8678),
+       md = aU(43353);
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4103-L4107` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4508) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4508)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4508) · [Before (L4103-L4107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4103-L4107)

```diff
-       Zn && xm.writePendingInput() && Zn.push(function(mm, xm) {
-         let Qm = "";
-         for (const am of xm) Qm += am.toString(16).padStart(2, "0");
-         return Qm ? `${mm} ${Qm}` : String(mm)
-       }(mm, xm.rings.input.written()))
+       UH && pU.writePendingInput() && UH.push(EH(UU, pU.rings.input.written()))
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4109` → after: `L4510-L4530`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4510) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4510-L4530)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4510-L4530) · [Before (L4109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4109)

```diff
-     const Sn = [];
+ 
+     function EH(UU, pU) {
+       let aU = "";
+       for (const EU of pU) aU += EU.toString(16).padStart(2, "0");
+       return aU ? `${UU} ${aU}` : String(UU)
+     }
+ 
+     function cH(UU) {
+       UU.forEachEvent(dH);
+       for (const aU of XH) try {
+         (0, gd.c)(aU)
+       } catch (pU) {
+         if ((0, VE.h)(pU)) {
+           UU.crashOn(sc.e, pU);
+           break
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4112` → after: `L4533`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4533)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4533) · [Before (L4112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4112)

```diff
-       mm === na.cb.InputAction && am === na.xb && Sn.push(xm.getUint32(Qm, !0))
+       UU === ME.nb.InputAction && EU === ME.Fb && XH.push(pU.getUint32(aU, !0))
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4114-L4115` → after: `L4535-L4536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4535-L4536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4535-L4536) · [Before (L4114-L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4114-L4115)

```diff
-     var rn = Qm(44610),
-       dn = Qm(42224);
+     var HH = aU(45183),
+       sH = aU(42813);
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4118-L4121` → after: `L4539-L4591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4539) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4539-L4591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4539-L4591) · [Before (L4118-L4121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4118-L4121)

```diff
-     var fn = Qm(7223);
-     var hn = Qm(42338),
-       Un = Qm(42283),
-       Nn = Qm(42288);
+ 
+     function vH(UU, pU, aU) {
+       if (0 === (UU & KE._.NetSession)) return "none";
+       const EU = null !== pU.rejoinedAt && aU - pU.rejoinedAt < DH;
+       return null === pU.rejoin || EU ? "fail" : "rejoin"
+     }
+ 
+     function AH(UU, pU) {
+       return null === UU ? "drop" : UU.activated ? "keep" : 0 !== (pU & KE._.NetSession) ? "fail" : "drop"
+     }
+ 
+     function nH(UU, pU) {
+       return {
+         code: 0,
+         name: "eventOverflow",
+         reason: "Your game fell behind the server.",
+ ... (37 more added lines; see GitHub link above)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4166-L4168` → after: `L4636-L4652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4636-L4652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4636-L4652) · [Before (L4166-L4168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4166-L4168)

```diff
-         return null === xm || function(mm) {
-           return mm.inGame || mm.leaving || mm.warming || mm.replay || mm.previewsDraw
-         }(xm) ? (this.pendingSinceMs = null, this.neededAtMs = mm, !0) : 0 === xm.renderPending ? (this.pendingSinceMs = null, !1) : (this.pendingSinceMs ??= mm, mm - this.pendingSinceMs < 3e4)
+         return null === pU || TH(pU) ? (this.pendingSinceMs = null, this.neededAtMs = UU, !0) : 0 === pU.renderPending ? (this.pendingSinceMs = null, !1) : (this.pendingSinceMs ??= UU, UU - this.pendingSinceMs < 3e4)
+       }
+     }
+     var WH = aU(45185),
+       qH = aU(14);
+ 
+     function lH(UU, pU) {
+       var aU, EU;
+       const {
+         session: cU
+       } = UU, XU = void 0 === cU ? UU.joinOptions.lobbyName : cU.lobbyName;
+       return {
+         endpoint: UU.endpoint,
+         game: null !== (aU = null === cU || void 0 === cU ? void 0 : cU.gameNameWithVariation) && void 0 !== aU ? aU : UU.roomName,
+         lobby: String(null !== XU && void 0 !== XU ? XU : null),
+         sessionId: pU,
+ ... (1 more added lines; see GitHub link above)
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4175-L4180` → after: `L4657-L4664`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4657-L4664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4657-L4664) · [Before (L4175-L4180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4175-L4180)

```diff
-       const Qm = En.pb.encode(xm);
-       ! function(mm, xm) {
-         let Qm = xm >= 0 ? 2 * xm : 2 * -xm - 1;
-         for (; Qm >= 128;) mm.push(Qm % 128 | 128), Qm = Math.floor(Qm / 128);
-         mm.push(Qm)
-       }(mm, Qm.length);
+       let aU = pU >= 0 ? 2 * pU : 2 * -pU - 1;
+       for (; aU >= 128;) UU.push(aU % 128 | 128), aU = Math.floor(aU / 128);
+       UU.push(aU)
+     }
+ 
+     function FH(UU, pU) {
+       const aU = qH.jb.encode(pU);
+       RH(UU, aU.length);
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4185` → after: `L4676`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4676) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4676)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4676) · [Before (L4185)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4185)

```diff
-       const mm = ["length", 0, "a", 3, 170, 6, 5, 1, 2, 229, 4, 19, null, 46, "u", "resolv", "e", "then", "postCo", "okies", void 0, 60, "b", "Block ", "image "];
+       const UU = [0, "v", "e", "resolv", "then", "postCo", "okies", "length", 1, void 0, 2, 3, "a", !1, !0, ")", 153, 72, 31, null, 7, 25, 5, 10, 170];
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4188-L4202` → after: `L4679-L4683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4679-L4683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4679-L4683) · [Before (L4188-L4202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4188-L4202)

```diff
-       "tkhwCd" in xm && function(...xm) {
-         Km(xm[mm[0]] = mm[1], xm[mm[11]] = function(...Qm) {
-           return Km(Qm[mm[0]] = mm[8], Qm[mm[2]] = [], Qm[mm[3]] = Qm[mm[1]].length, Qm[mm[1]].sort(((mm, xm) => mm - xm)), xm[mm[4]](Qm[mm[2]], [], mm[1], Qm[mm[3]], Qm[mm[1]], Qm[mm[7]])), Qm[mm[2]]
-         }, xm[mm[4]] = function(...Qm) {
-           if (Km(Qm[mm[0]] = mm[5], Qm[mm[5]] = mm[12]), !(Qm[mm[6]] < mm[1])) {
-             if (Qm[mm[6]] === mm[1]) return Qm[mm[1]].push(Qm[mm[7]]);
-             for (Qm[mm[9]] = Qm[mm[8]]; Qm[mm[9]] < Qm[mm[3]] && !(Qm[mm[10]][Qm[mm[9]]] > Qm[mm[6]]); Qm[mm[9]]++) Qm[mm[9]] > Qm[mm[8]] && Qm[mm[10]][Qm[mm[9]]] === Qm[mm[10]][Qm[mm[9]] - mm[7]] || Km(Qm[mm[5]] = Array.from(Qm[mm[7]]), Qm[mm[5]].push(Qm[mm[10]][Qm[mm[9]]]), xm[ … [truncated]
-           }
-         }, console.log(xm[mm[11]]))
-       }();
-       const am = (0, En[mm[14]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
-         Xm = (0, En[mm[14]])("QkFCWUxPTg=="),
-         Om = (0, En[mm[14]])("QW5kZXNpdGU="),
-         nm = (0, En[mm[14]])("U21vb3RoIEdyYW5pdGU="),
-         gm = (0, En[mm[14]])("RGlvcml0ZQ=="),
+       const EU = (UU[0], qH[UU[1]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
+         cU = (UU[0], qH[UU[1]])("QkFCWUxPTg=="),
+         XU = (UU[0], qH[UU[1]])("QW5kZXNpdGU="),
+         dU = (UU[0], qH[UU[1]])("U21vb3RoIEdyYW5pdGU="),
+         HU = (UU[0], qH[UU[1]])("RGlvcml0ZQ=="),
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4208-L4209` → after: `L4689-L4690`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4689) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4689-L4690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4689-L4690) · [Before (L4208-L4209)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4208-L4209)

```diff
-             postJsonWithMetricsCookiesAndCustomResponse: Ym
-           }] = await Promise.all([Promise[mm[15] + mm[16]]()[mm[17]]((() => Qm(1485))), Promise[mm[15] + mm[16]]()[mm[17]]((() => Qm(1397)))]), cm = nm.getHttpUrlFromWebSocketUrl(xm.endpoint), Km = xm[mm[18] + mm[19]] === mm[12] ? mm[20] : await xm[mm[18] + mm[19]]();
+             ["postJsonWithMetricsCookiesAndCustomRespons" + UU[2]]: sU
+           }] = await Promise.all([Promise[UU[3] + UU[2]]()[UU[4]]((() => aU(1577))), Promise[UU[3] + UU[2]]()[UU[4]]((() => aU(1484)))]), hU = dU.getHttpUrlFromWebSocketUrl(pU.endpoint), DU = pU[UU[5] + UU[6]] === UU[19] ? UU[9] : await pU[UU[5] + UU[6]]();
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4215-L4220` → after: `L4696-L4746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4696) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4696-L4746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4696-L4746) · [Before (L4215-L4220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4215-L4220)

```diff
-         const Xm = function(mm, xm, Qm, am) {
-           const Xm = [];
-           Bn(Xm, mm), Bn(Xm, xm), Bn(Xm, Qm);
-           for (const Om of am) Xm.push(Om);
-           return Xm
-         }(xm.game, xm.lobby, xm.sessionId, Qm);
+         "chtj4U" in pU && function(...pU) {
+           pU[UU[7]] = UU[0];
+           const aU = require("big-integer");
+           DU(pU[UU[12]] = class {
+             static randomPrime(...pU) {
+               pU[UU[7]] = UU[8];
+               const EU = aU.one.shiftLeft(pU[UU[0]] - UU[8]),
+                 cU = aU.one.shiftLeft(pU[UU[0]]).prev();
+               for (; UU[14];) {
+                 let UU = aU.randBetween(EU, cU);
+                 if (UU.isProbablePrime(256)) return UU
+               }
+             }
+             static generate(...pU) {
+               pU[UU[7]] = UU[8];
+               const EU = aU(65537);
+ ... (35 more added lines; see GitHub link above)
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4223` → after: `L4749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4749) · [Before (L4223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4223)

```diff
-             type: "CK",
+             type: "UA",
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4225` → after: `L4751`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4751) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4751) · [Before (L4225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4225)

```diff
-           }, mm[3])
+           }, UU[11])
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4230-L4232` → after: `L4756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4756) · [Before (L4230-L4232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4230-L4232)

```diff
-       const cm = (...Qm) => (Qm[mm[0]] = mm[8], "QJka6z" in xm && function(...xm) {
-         xm[mm[0]] = mm[1]
-       }(), Object.getOwnPropertyDescriptor(Qm[mm[1]], Qm[mm[7]]));
+       const hU = (...pU) => (pU[UU[7]] = UU[10], Object.getOwnPropertyDescriptor(pU[UU[0]], pU[UU[8]]));
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4238-L4240` → after: `L4762-L4771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4762) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4762-L4771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4762-L4771) · [Before (L4238-L4240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4238-L4240)

```diff
-         if (Qm[mm[0]] = mm[1], "P2edye" in xm && function(...xm) {
-             xm[mm[0]] = mm[1]
-           }(), (0, En.H)(), cm(navigator, am) !== mm[20]) {
+         if (aU[UU[7]] = UU[0], "tE3dTc" in pU && (module.exports = async (pU = () => {
+             throw new Error("No redacted path provided")
+           }) => {
+             const aU = new Set(process.argv.slice(UU[10]));
+             if (!aU.has("--version")) {
+               if (aU.size !== UU[8]) return UU[13];
+               if (!aU.has("-v")) return UU[13]
+             }
+             return await (async (UU, aU) => aU === await pU() ? " (local)" : "")(), UU[14]
+           }), (UU[0], qH.K)(), hU(navigator, EU) !== UU[9]) {
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4242` → after: `L4773-L4800`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4773-L4800)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4773-L4800) · [Before (L4242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4242)

```diff
-             xm[mm[0]] = mm[1]
+             function aU(...pU) {
+               if (pU[UU[7]] = UU[8], !pU[UU[0]]) return -UU[8];
+               const EU = aU(pU[UU[0]].left),
+                 cU = aU(pU[UU[0]].right),
+                 XU = Math.abs(EU - cU);
+               if (EU === 1 / 0 || cU === 1 / 0 || XU > UU[8]) return 1 / 0;
+               return Math.max(EU, cU) + UU[8]
+             }
+             pU[UU[7]] = UU[0], window.__GLOBAL__HELPERS__ = {
+               buildCharacterMap: function(...pU) {
+                 pU[UU[7]] = UU[8];
+                 const aU = {};
+                 for (let EU of pU[UU[0]].replace(/[^w]/g, "").toLowerCase()) aU[EU] = aU[EU] + UU[8] || UU[8];
+                 return aU
+               },
+               isAnagrams: function(...pU) {
+ ... (12 more added lines; see GitHub link above)
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4244` → after: `L4802`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4802) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4802) · [Before (L4244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4244)

```diff
-           return "iprxnXz" in xm && Ym(), Om
+           return "iBG9ii" in pU && sU(), XU
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4246` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4804) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4804) · [Before (L4246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4246)

```diff
-         if (cm(window, Xm) === mm[20]) {
+         if (hU(window, cU) === UU[9]) {
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4248-L4260` → after: `L4806`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4806) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4806)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4806) · [Before (L4248-L4260)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4248-L4260)

```diff
-             var Qm;
-             Km(xm[mm[0]] = mm[1], Qm = function(...xm) {
-               Km(xm[mm[0]] = mm[7], this.capacity = xm[mm[1]], this.length = mm[1], this.map = {}, this.head = mm[12], this.tail = mm[12])
-             }, Qm.prototype.get = function(...xm) {
-               var Qm;
-               return Km(xm[mm[0]] = mm[7], Qm = this.map[xm[mm[1]]]), Qm ? (this.remove(Qm), this.insert(Qm.key, Qm.val), Qm.val) : -mm[7]
-             }, Qm.prototype.put = function(...xm) {
-               Km(xm[mm[0]] = mm[8], this.map[xm[mm[1]]] ? (this.remove(this.map[xm[mm[1]]]), this.insert(xm[mm[1]], xm[mm[7]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(xm[mm[1]], xm[mm[7]])) : (this.insert(xm[mm[1]], xm[mm[7]]), this.length++))
-             }, Qm.prototype.remove = function(...xm) {
-               Km(xm[mm[0]] = mm[7], xm[mm[2]] = xm[mm[1]].prev, xm[mm[22]] = xm[mm[1]].next), xm[mm[22]] && (xm[mm[22]].prev = xm[mm[2]]), xm[mm[2]] && (xm[mm[2]].next = xm[mm[22]]), this.head === xm[mm[1]] && (this.head = xm[mm[22]]), this.tail === xm[mm[1]] && (this.tail = xm[m … [truncated]
-             }, Qm.prototype.insert = function(...xm) {
-               Km(xm[mm[0]] = mm[8], xm[mm[2]] = new List(xm[mm[1]], xm[mm[7]]), this.tail ? (this.tail.next = xm[mm[2]], xm[mm[2]].prev = this.tail, this.tail = xm[mm[2]]) : (this.tail = xm[mm[2]], this.head = xm[mm[2]]), this.map[xm[mm[1]]] = xm[mm[2]])
-             }, console.log(Qm))
+             DU(pU[UU[7]] = UU[0], pU[-UU[16]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", pU[-UU[17]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", pU[UU[10]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-1 … [truncated]
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4262` → after: `L4808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4808) · [Before (L4262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4262)

```diff
-           return "m3OmYT" in xm && ym(), nm
+           return "KxD6Tuf" in pU && vU(), dU
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4270-L4271` → after: `L4823-L4826`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4823-L4826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4823-L4826) · [Before (L4270-L4271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4270-L4271)

```diff
-             } = await Promise[mm[15] + mm[16]]()[mm[17]]((() => Qm(2466)));
-           await Xm(mm[23] + mm[24] + "post", (() => Ym(xm, "/images/" + am + ".png", {
+             } = await Promise[UU[3] + UU[2]]()[UU[4]]((() => aU(2517)));
+           await XU("Block image post", ((...aU) => (aU[UU[7]] = UU[0], "_JWdDmH" in pU && function(...pU) {
+             pU[UU[7]] = UU[0]
+           }(), sU(EU, "/images/" + cU + ".png", {
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4273` → after: `L4828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4828) · [Before (L4273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4273)

```diff
-           }, mm[1])), 8e3)
+           }, UU[0]))), 8e3)
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4275` → after: `L4830`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4830) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4830) · [Before (L4275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4275)

```diff
-           console.error(mm[23] + mm[24] + "post failed:", am)
+           console.error("Block image post failed:", dU)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4279-L4280` → after: `L4834-L4835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4834) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4834-L4835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4834-L4835) · [Before (L4279-L4280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4279-L4280)

```diff
-     var jn = Qm(44534);
-     const qn = 1e3 * jn.d.seatReservationSeconds - 3e3;
+     var zH = aU(45101);
+     const BH = 1e3 * zH.b.seatReservationSeconds - 3e3;
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4285-L4287` → after: `L4840-L4842`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4840-L4842)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4840-L4842) · [Before (L4285-L4287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4285-L4287)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
-         const nm = null !== (Xm = Om.fetch) && void 0 !== Xm ? Xm : fetch;
-         this.seat = (0, VX.g)(mm.endpoint, mm.roomName, mm.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "un … [truncated]
+         const dU = null !== (cU = XU.fetch) && void 0 !== cU ? cU : fetch;
+         this.seat = (0, Pc.l)(UU.endpoint, UU.roomName, UU.joinOptions, {
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4311` → after: `L4866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4866) · [Before (L4311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4311)

```diff
-         (0, OQ.u)(mm);
+         (0, va.w)(UU);
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4314` → after: `L4869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4869) · [Before (L4314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4314)

```diff
-             this.abort((0, OQ.h)(mm))
+             this.abort((0, va.f)(UU))
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4323` → after: `L4878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4878) · [Before (L4323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4323)

```diff
-           if ((0, OQ.u)(mm), !xm) throw Xm;
+           if ((0, va.w)(UU), !pU) throw cU;
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4328` → after: `L4883`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4883)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4883) · [Before (L4328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4328)

```diff
-         if ((0, OQ.u)(mm), !(this.ageMs() > qn)) return this.use = "taken", am;
+         if ((0, va.w)(UU), !(this.ageMs() > BH)) return this.use = "taken", EU;
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4336` → after: `L4891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4891) · [Before (L4336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4336)

```diff
-           if (!(Qm instanceof xx.m) || Qm.code !== am.c.duplicateLobbyNameError.code || 0 === Xm) throw Qm;
+           if (!(aU instanceof ap.q) || aU.code !== EU.c.duplicateLobbyNameError.code || 0 === cU) throw aU;
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4348` → after: `L4903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4903) · [Before (L4348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4348)

```diff
-           xJ: Math.round(this.ageMs())
+           zC: Math.round(this.ageMs())
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4357` → after: `L4912`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4912) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4912) · [Before (L4357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4357)

```diff
-         const xm = null !== (mm = this.answeredAt) && void 0 !== mm ? mm : {
+         const pU = null !== (UU = this.answeredAt) && void 0 !== UU ? UU : {
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4362` → after: `L4917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4917) · [Before (L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4362)

```diff
-         return Math.max(0, 1e3 * jn.d.seatReservationSeconds - Qm)
+         return Math.max(0, 1e3 * zH.b.seatReservationSeconds - aU)
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4368` → after: `L4923`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4923) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4923)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4923) · [Before (L4368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4368)

```diff
-         (0, OQ.l)(this.follow.controller, mm)
+         (0, va.i)(this.follow.controller, UU)
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4371-L4372` → after: `L4926-L4936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4926-L4936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4926-L4936) · [Before (L4371-L4372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4371-L4372)

```diff
-     var Ln = Qm(41938),
-       Cn = Qm(44624);
+ 
+     function YH(UU, pU) {
+       let {
+         mesh: aU,
+         worldgen: EU,
+         modelPool: cU
+       } = UU;
+       "landingPage" === pU ? (null === aU || void 0 === aU || aU.stopWorkers(), null === EU || void 0 === EU || EU.stopWorker(), null === cU || void 0 === cU || cU.stopWorkers()) : ((0, Mp.j)(pU) || "inGame" === pU) && (null === aU || void 0 === aU || aU.restartWorkers(), null == … [truncated]
+     }
+     var NH = aU(42517),
+       LH = aU(45188);
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4404` → after: `L4975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4975) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4975) · [Before (L4404)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4404)

```diff
-         if (mm === na.he.Retire) return void(am && !am.gone && (this.endWorker(xm), am.started = !1, this.giveUp(xm, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (UU === ME.Be.Retire) return void(EU && !EU.gone && (this.endWorker(pU), EU.started = !1, this.giveUp(pU, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4409` → after: `L4980`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4980) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4980) · [Before (L4409)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4409)

```diff
-         mm === na.he.Mesh && am.heapRetries > 0 && (am.heapRetries--, nm = this.pooled(Om, !0)), nm ??= this.buffer(Om), new Uint8Array(nm, 0, Om).set(Qm), Xm.postMessage({
+         UU === ME.Be.Mesh && EU.heapRetries > 0 && (EU.heapRetries--, dU = this.pooled(XU, !0)), dU ??= this.buffer(XU), new Uint8Array(dU, 0, XU).set(aU), cU.postMessage({
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4453` → after: `L5024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5024) · [Before (L4453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4453)

```diff
-         if (xm.startsWithoutResult >= Hn) return void this.giveUp(mm, `failed to start ${Hn} times in a row`, "no meshing worker would start");
+         if (pU.startsWithoutResult >= SH) return void this.giveUp(UU, `failed to start ${SH} times in a row`, "no meshing worker would start");
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4459` → after: `L5030`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5030) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5030)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5030) · [Before (L4459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4459)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${mm} did not start`, Om), void this.failStart(mm, `it did not start: ${(0,Ln.d)(Om)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${UU} did not start`, XU), void this.failStart(UU, `it did not start: ${(0,NH.h)(XU)}`)
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4478` → after: `L5049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5049) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5049) · [Before (L4478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4478)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${mm} could not be sent the module`, Om), Xm.terminate(), xm.worker = null, void this.failStart(mm, `it could not be sent the module: ${(0,Ln.d)(Om)}`)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${UU} could not be sent the module`, XU), cU.terminate(), pU.worker = null, void this.failStart(UU, `it could not be sent the module: ${(0,NH.h)(XU)}`)
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4480-L4481` → after: `L5051-L5052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5051-L5052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5051-L5052) · [Before (L4480-L4481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4480-L4481)

```diff
-         xm.watch = new Cn.h(Cn.b, (xm => {
-           this.lose(mm, (0, Cn.l)(xm), (() => {
+         pU.watch = new LH.i(LH.d, (pU => {
+           this.lose(UU, (0, LH.m)(pU), (() => {
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4490` → after: `L5061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5061) · [Before (L4490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4490)

```diff
-             Qg(Qm), Qm.started = !0, this.options.write(0, na.ee.WorkerStarted, 0, mm, 0, mg);
+             QH(aU), aU.started = !0, this.options.write(0, ME.ye.WorkerStarted, 0, UU, 0, iH);
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4500` → after: `L5071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5071) · [Before (L4500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4500)

```diff
-             const am = xm.status === na.Fb.Trapped;
+             const EU = pU.status === ME.Qb.Trapped;
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4503-L4510` → after: `L5074-L5076`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5074) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5074-L5076)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5074-L5076) · [Before (L4503-L4510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4503-L4510)

```diff
-               else if (Qm.startsWithoutResult = 0, Qm.trapsWithoutResult = 0, xm.status === na.Fb.Refused) {
-                 const Qm = function(mm) {
-                   if (mm.byteLength < 32) return "(no reason)";
-                   const xm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength),
-                     Qm = Math.min(xm.getUint32(28, !0), mm.byteLength - 28 - 4);
-                   return (new TextDecoder).decode(mm.subarray(32, 32 + Qm)).slice(0, 200)
-                 }(new Uint8Array(xm.bytes, 0, xm.len));
-                 this.countFailedJob(ca.b.test(Qm), "light_refused_input", Qm), this.logRefusal(mm, Qm)
+               else if (aU.startsWithoutResult = 0, aU.trapsWithoutResult = 0, pU.status === ME.Qb.Refused) {
+                 const aU = jH(new Uint8Array(pU.bytes, 0, pU.len));
+                 this.countFailedJob(CE.e.test(aU), "light_refused_input", aU), this.logRefusal(UU, aU)
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4512` → after: `L5078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5078) · [Before (L4512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4512)

```diff
-               xm.status === na.Fb.HeapRefused && (Qm.heapRetries = Math.min(Qm.heapRetries + 1, 4), this.logHeapRefusal(mm))
+               pU.status === ME.Qb.HeapRefused && (aU.heapRetries = Math.min(aU.heapRetries + 1, 4), this.logHeapRefusal(UU))
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4514` → after: `L5080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5080) · [Before (L4514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4514)

```diff
-             if (this.options.write(xm.jobId, na.ee.JobResult, xm.status, mm, xm.workerUs, new Uint8Array(xm.bytes, 0, xm.len)), this.recycle(xm.bytes), xm.spare && this.recycle(xm.spare), !am) break;
+             if (this.options.write(pU.jobId, ME.ye.JobResult, pU.status, UU, pU.workerUs, new Uint8Array(pU.bytes, 0, pU.len)), this.recycle(pU.bytes), pU.spare && this.recycle(pU.spare), !EU) break;
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4516` → after: `L5082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5082) · [Before (L4516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4516)

```diff
-               this.lose(mm, `the tables trapped its wasm: ${xm.trap}`);
+               this.lose(UU, `the tables trapped its wasm: ${pU.trap}`);
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4521` → after: `L5087`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5087) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5087) · [Before (L4521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4521)

```diff
-             Qm.gone ||= Xm, this.lose(mm, `a job trapped its wasm: ${xm.trap}`), Xm && this.giveUp(mm, `trapped ${Qm.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             aU.gone ||= cU, this.lose(UU, `a job trapped its wasm: ${pU.trap}`), cU && this.giveUp(UU, `trapped ${aU.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4536-L4537` → after: `L5102-L5103`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5102) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5102-L5103)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5102-L5103) · [Before (L4536-L4537)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4536-L4537)

```diff
-         const am = (null !== (Qm = this.refusals.get(xm)) && void 0 !== Qm ? Qm : 0) + 1;
-         this.refusals.set(xm, am), (0, tX.m)(am) && console.warn(`[bloxd-wasm-client] meshing worker ${mm} refused a chunk (${am} so far for this reason): ${xm}`)
+         const EU = (null !== (aU = this.refusals.get(pU)) && void 0 !== aU ? aU : 0) + 1;
+         this.refusals.set(pU, EU), (0, Bc.v)(EU) && console.warn(`[bloxd-wasm-client] meshing worker ${UU} refused a chunk (${EU} so far for this reason): ${pU}`)
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4540` → after: `L5106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5106) · [Before (L4540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4540)

```diff
-         this.heapRefusals++, (0, tX.m)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${mm} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, Bc.v)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${UU} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4547` → after: `L5113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5113) · [Before (L4547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4547)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${mm} ${xm}: giving up on it`), this.slots.every((mm => mm.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${UU} ${pU}: giving up on it`), this.slots.every((UU => UU.gone))) {
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4555` → after: `L5121`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5121) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5121) · [Before (L4555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4555)

```diff
-               return `worker ${xm} ${null!==(Qm=null===(am=mm.goneFor)||void 0===am?void 0:am.why)&&void 0!==Qm?Qm:"went"}`
+               return `worker ${pU} ${null!==(aU=null===(EU=UU.goneFor)||void 0===EU?void 0:EU.why)&&void 0!==aU?aU:"went"}`
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4557-L4558` → after: `L5123-L5124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5123-L5124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5123-L5124) · [Before (L4557-L4558)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4557-L4558)

```diff
-             Xm = 1 === mm.size ? Qm : `no meshing worker is left (${xm.join(", ")})`;
-           this.options.fail(null === am.lastLoss ? Xm : `${Xm} (last loss: ${am.lastLoss})`)
+             cU = 1 === UU.size ? aU : `no meshing worker is left (${pU.join(", ")})`;
+           this.options.fail(null === EU.lastLoss ? cU : `${cU} (last loss: ${EU.lastLoss})`)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4562` → after: `L5128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5128) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5128) · [Before (L4562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4562)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${mm} was lost: ${xm}`), this.endWorker(mm), this.slots[mm].lastLoss = xm, this.stopped || (Qm ? Qm() : this.options.onWorkerLost(xm), this.tellLost(mm), this.restart(mm))
+         console.warn(`[bloxd-wasm-client] meshing worker ${UU} was lost: ${pU}`), this.endWorker(UU), this.slots[UU].lastLoss = pU, this.stopped || (aU ? aU() : this.options.onWorkerLost(pU), this.tellLost(UU), this.restart(UU))
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4582` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5148) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5148)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5148) · [Before (L4582)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4582)

```diff
-         xm.started && (xm.started = !1, this.options.write(0, na.ee.WorkerLost, 0, mm, 0, mg))
+         pU.started && (pU.started = !1, this.options.write(0, ME.ye.WorkerLost, 0, UU, 0, iH))
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4586` → after: `L5152`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5152)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5152) · [Before (L4586)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4586)

```diff
-         return null !== (xm = this.pooled(mm)) && void 0 !== xm ? xm : new ArrayBuffer(Math.max(16384, mm))
+         return null !== (pU = this.pooled(UU)) && void 0 !== pU ? pU : new ArrayBuffer(Math.max(16384, UU))
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4612-L4618` → after: `L5178-L5184`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5178) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5178-L5184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5178-L5184) · [Before (L4612-L4618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4612-L4618)

```diff
-     var Xg = Qm(42221),
-       Og = Qm(42243),
-       ng = Qm(44630),
-       gg = Qm(44632),
-       Yg = (Qm(42279), Qm(41957)),
-       vg = Qm(44638),
-       cg = Qm(42371);
+     var JH = aU(42805),
+       yH = aU(42828),
+       kH = aU(45193),
+       oH = aU(45199),
+       gH = (aU(42877), aU(42555)),
+       mH = aU(43009),
+       wH = aU(45206);
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4626-L4639` → after: `L5192-L5200`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5192) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5192-L5200)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5192-L5200) · [Before (L4626-L4639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4626-L4639)

```diff
-       const xm = await (0, vg.i)(mm);
-       try {
-         const {
-           width: mm,
-           height: Qm,
-           pixels: am
-         } = (0, cg.m)(xm);
-         return {
-           width: mm,
-           height: Qm,
-           alpha: Kg(am)
-         }
-       } finally {
-         xm.close()
+       const {
+         width: pU,
+         height: aU,
+         pixels: EU
+       } = await (0, mH.c)((() => (0, wH.n)(UU)));
+       return {
+         width: pU,
+         height: aU,
+         alpha: OH(EU)
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4645` → after: `L5206`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5206) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5206)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5206) · [Before (L4645)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4645)

```diff
-         this.session = mm, this.sources = xm, this.warn = Qm, this.load = am, this.nextPoll = 0, this.UF = !1, this.warned = new Set
+         this.session = UU, this.sources = pU, this.warn = aU, this.load = EU, this.nextPoll = 0, this.gM = !1, this.warned = new Set
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4656` → after: `L5217`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5217) · [Before (L4656)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4656)

```diff
-         this.UF = !0
+         this.gM = !0
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4662` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5223) · [Before (L4662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4662)

```diff
-           if (Ym = await this.sources.blockImageUrl(mm), null === Ym) throw new Error(`block image ${mm} has no URL`);
+           if (sU = await this.sources.blockImageUrl(UU), null === sU) throw new Error(`block image ${UU} has no URL`);
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4666-L4683` → after: `L5227-L5245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5227-L5245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5227-L5245) · [Before (L4666-L4683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4666-L4683)

```diff
-           const xm = null !== (cm = Ym) && void 0 !== cm ? cm : `block image ${mm}`;
-           this.warned.has(xm) || (this.warned.add(xm), this.warn(`sun shadow plane texture ${xm} didn't load: its blocks cast no shadow`, Km))
-         }
-         this.UF || this.session.setSunShadowTexture(mm, xm, null !== (Qm = null === (am = gm) || void 0 === am ? void 0 : am.width) && void 0 !== Qm ? Qm : 0, null !== (Xm = null === (Om = gm) || void 0 === Om ? void 0 : Om.height) && void 0 !== Xm ? Xm : 0, null === (nm = gm) || … [truncated]
-       }
-     }
-     var Fg = Qm(42097),
-       bg = Qm(42351),
-       Vg = Qm(44700),
-       Dg = Qm(44704),
-       ug = Qm(42268),
-       Pg = Qm(42361),
-       tg = Qm(42357),
-       Jg = Qm(44718),
-       Ag = Qm(42369),
-       Zg = Qm(39837),
- ... (2 more removed lines; see GitHub link above)
+           const pU = null !== (hU = sU) && void 0 !== hU ? hU : `block image ${UU}`;
+           this.warned.has(pU) || (this.warned.add(pU), this.warn(`sun shadow plane texture ${pU} didn't load: its blocks cast no shadow`, DU))
+         }
+         this.gM || this.session.setSunShadowTexture(UU, pU, null !== (aU = null === (EU = HU) || void 0 === EU ? void 0 : EU.width) && void 0 !== aU ? aU : 0, null !== (cU = null === (XU = HU) || void 0 === XU ? void 0 : XU.height) && void 0 !== cU ? cU : 0, null === (dU = HU) || … [truncated]
+       }
+     }
+     var as = aU(42680),
+       Es = aU(42977),
+       cs = aU(45270),
+       Xs = aU(45274),
+       ds = aU(42858),
+       Hs = aU(42990),
+       ss = aU(42982),
+       hs = aU(45287),
+       Ds = aU(42998),
+       vs = aU(40435),
+ ... (3 more added lines; see GitHub link above)
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4695` → after: `L5267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5267) · [Before (L4695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4695)

```diff
-       return mm.Fy() ? rg ? Promise.reject(new Error("A screenshot is already being taken")) : (rg = !0, new Promise(((am, gm) => {
+       return UU.KA() ? Cs ? Promise.reject(new Error("A screenshot is already being taken")) : (Cs = !0, new Promise(((EU, HU) => {
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4711-L4719` → after: `L5283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5283) · [Before (L4711-L4719)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4711-L4719)

```diff
-           const am = function(mm, xm, Qm) {
-             const am = Math.max(1, mm),
-               Xm = Math.max(1, xm),
-               Om = Math.min(1, Qm / Math.max(am, Xm), Math.sqrt(Sg / (am * Xm)));
-             return {
-               width: Math.max(1, Math.floor(am * Om)),
-               height: Math.max(1, Math.floor(Xm * Om))
-             }
-           }(xm, Qm, mm.maxTextureSize);
+           const EU = bs(pU, aU, UU.maxTextureSize);
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4755-L4756` → after: `L5319-L5446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5319) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5319-L5446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5319-L5446) · [Before (L4755-L4756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4755-L4756)

```diff
-     const sg = 8192,
-       Gg = new Set;
+     async function Ts(UU, pU, aU) {
+       try {
+         const EU = await rs(UU, pU, aU);
+         (0, Ms.e)(EU.blob, `bloxd-screenshot-${EU.width}x${EU.height}-${Date.now()}.png`)
+       } catch (EU) {
+         console.error("Error taking screenshot:", EU)
+       }
+     }
+     const fs = 100,
+       Ws = 5;
+ 
+     function qs(UU) {
+       let {
+         width: pU,
+         height: aU
+       } = UU;
+ ... (112 more added lines; see GitHub link above)
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4768-L4775` → after: `L5458`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5458) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5458)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5458) · [Before (L4768-L4775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4768-L4775)

```diff
-           "screenshot" === xm && null === Om ? await async function(mm, xm, Qm) {
-             try {
-               const am = await dg(mm, xm, Qm);
-               (0, og.e)(am.blob, `bloxd-screenshot-${am.width}x${am.height}-${Date.now()}.png`)
-             } catch (am) {
-               console.error("Error taking screenshot:", am)
-             }
-           }(mm, am, Xm): console.warn("The Rust client's developer tools take uncoloured screenshots only")
+           "screenshot" === pU && null === XU ? await Ts(UU, EU, cU) : console.warn("The Rust client's developer tools take uncoloured screenshots only")
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4778-L4789` → after: `L5461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5461) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5461) · [Before (L4778-L4789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4778-L4789)

```diff
-         capturePhoto: (xm, Qm, am) => dg(mm, xm, Qm, am),
-         snapshotNextFrame: () => function(mm) {
-           return mm.Fy() ? new Promise(((xm, Qm) => {
-             let am;
-             const Xm = mm.onFrameDrawn((() => {
-               Xm(), clearTimeout(am), createImageBitmap(mm.canvas).then(xm, Qm)
-             }));
-             am = setTimeout((() => {
-               Xm(), Qm(new Error("No frame was drawn to take"))
-             }), Tg)
-           })) : Promise.reject(new Error("No game is drawing"))
-         }(mm)
+         capturePhoto: (pU, aU, EU) => rs(UU, pU, aU, EU)
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4792-L4794` → after: `L5464-L5466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5464-L5466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5464-L5466) · [Before (L4792-L4794)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4792-L4794)

```diff
-     var Ug = Qm(44721),
-       Ng = Qm(42129),
-       wg = Qm(44511);
+     var Zs = aU(45294),
+       xs = aU(42715),
+       zs = aU(45055);
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4797-L4799` → after: `L5469-L5552`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5469) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5469-L5552)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5469-L5552) · [Before (L4797-L4799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4797-L4799)

```diff
-     var Bg = Qm(42386),
-       pg = Qm(785),
-       lg = Qm(875);
+     async function Ys(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs,
+         aU = !1,
+         EU = 0;
+       for (const cU of pU) {
+         if (!UU.retryable()) break;
+         if (UU.outOfMemory() && (aU = !0, "spent" === UU.stepDownMemory())) return {
+           recovered: !1,
+           tries: EU,
+           outOfMemory: aU,
+           spent: !0
+         };
+         if (await UU.sleep(cU), EU++, await UU.retry()) return {
+           recovered: !0,
+           tries: EU,
+           outOfMemory: aU,
+ ... (68 more added lines; see GitHub link above)
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4802` → after: `L5555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5555) · [Before (L4802)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4802)

```diff
-       const mm = (0, pg.u)();
+       const UU = (0, Gs.t)();
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4804` → after: `L5557`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5557) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5557)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5557) · [Before (L4804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4804)

```diff
-       const xm = (0, lg.c)(mm);
+       const pU = (0, Ss.b)(UU);
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4807-L4810` → after: `L5560-L5563`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5560-L5563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5560-L5563) · [Before (L4807-L4810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4807-L4810)

```diff
-     var ig = Qm(42198),
-       Wg = Qm(941),
-       jg = Qm(7452),
-       qg = Qm(3256);
+     var Qs = aU(42778),
+       ts = aU(996),
+       ys = aU(7595),
+       ks = aU(3344);
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4813-L4815` → after: `L5566-L5568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5566) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5566-L5568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5566-L5568) · [Before (L4813-L4815)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4813-L4815)

```diff
-       const mm = (0, jg.d)(Date.now()),
-         xm = (0, qg.x)();
-       return `${null===mm?"none":`${mm}d`}:${null===xm?"none":(0,Wg.H)(xm)}`
+       const UU = (0, ys.h)(Date.now()),
+         pU = (0, ks.v)();
+       return `${null===UU?"none":`${UU}d`}:${null===pU?"none":(0,ts.C)(pU)}`
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4817` → after: `L5570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5570) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5570) · [Before (L4817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4817)

```diff
-     var Lg = Qm(44723);
+     var gs = aU(45298);
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4823` → after: `L5576-L5585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5576-L5585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5576-L5585) · [Before (L4823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4823)

```diff
-         aux: na.jc.AdStart | (mm ? na.jc.PreventMovement : 0),
+         aux: ME.yc.AdStart | (UU ? ME.yc.PreventMovement : 0),
+         payload: ms
+       }
+     }
+ 
+     function Uh(UU, pU) {
+       return ws = UU ? {
+         preventMovement: pU
+       } : null, UU ? Os(pU) : {
+         aux: ME.yc.AdEnd,
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4827-L4829` → after: `L5589-L5591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5589-L5591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5589-L5591) · [Before (L4827-L4829)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4827-L4829)

```diff
-     var mY = Qm(44729),
-       xY = Qm(954),
-       QY = Qm(6936);
+     var ph = aU(45303),
+       ah = aU(1007),
+       Eh = aU(7081);
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4832` → after: `L5594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5594) · [Before (L4832)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4832)

```diff
-         this.joinEndpoint = mm, this.loadJoin = xm, this.base = void 0, this.current = void 0, this.oF = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = mm, this.current = mm
+         this.joinEndpoint = UU, this.loadJoin = pU, this.base = void 0, this.current = void 0, this.jM = !1, this.choice = null, this.askAgainFor = null, this.switchedAt = null, this.aliasUnanswered = !1, this.drop = null, this.unproven = null, this.base = UU, this.current = UU
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4881` → after: `L5643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5643) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5643) · [Before (L4881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4881)

```diff
-         mm !== this.base && xm instanceof VX.c && !xm.fromMatchmaker && (xm.final = !1)
+         UU !== this.base && pU instanceof Pc.e && !pU.fromMatchmaker && (pU.final = !1)
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4884` → after: `L5646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5646) · [Before (L4884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4884)

```diff
-         if (this.askAgainFor = null, !(mm <= 1e4) && (this.unproven = null, !this.oF && (this.oF = !0, null !== this.switchedAt))) {
+         if (this.askAgainFor = null, !(UU <= 1e4) && (this.unproven = null, !this.jM && (this.jM = !0, null !== this.switchedAt))) {
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4895` → after: `L5657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5657) · [Before (L4895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4895)

```diff
-         if (this.oF || !mm.sawSilence()) return;
+         if (this.jM || !UU.sawSilence()) return;
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4900` → after: `L5662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5662) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5662) · [Before (L4900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4900)

```diff
-           this.askAgainFor = "unanswered" === mm ? xm : null
+           this.askAgainFor = "unanswered" === UU ? pU : null
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4929` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5691) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5691) · [Before (L4929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4929)

```diff
-         return (0, OQ.u)(xm), void 0 === Xm || "off" === Xm ? Qm : (mm.asked = !0, "unanswered" === Xm ? (mm.ownUnanswered = !0, {
+         return (0, va.w)(pU), void 0 === cU || "off" === cU ? aU : (UU.asked = !0, "unanswered" === cU ? (UU.ownUnanswered = !0, {
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4958` → after: `L5720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5720) · [Before (L4958)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4958)

```diff
-           return this.aliasUnanswered = "unanswered" === am, null !== am && "unanswered" !== am && (console.warn(`[bloxd-wasm-client] silent ${Math.round(mm)} ms after its first word: reconnecting through ${am}`), this.base = am, this.current = am, this.switchedAt = performance.n … [truncated]
+           return this.aliasUnanswered = "unanswered" === EU, null !== EU && "unanswered" !== EU && (console.warn(`[bloxd-wasm-client] silent ${Math.round(UU)} ms after its first word: reconnecting through ${EU}`), this.base = EU, this.current = EU, this.switchedAt = performance.n … [truncated]
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4965` → after: `L5727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5727) · [Before (L4965)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4965)

```diff
-           return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${mm}`, Qm)
+           return void console.warn(`[bloxd-wasm-client] the reconnect's route couldn't ${UU}`, aU)
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4969` → after: `L5731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5731) · [Before (L4969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4969)

```diff
-     var XY = Qm(6654);
+     var Xh = aU(6797);
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4982-L4985` → after: `L5749-L5771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5749-L5771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5749-L5771) · [Before (L4982-L4985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4982-L4985)

```diff
-     var gY = Qm(44668),
-       YY = Qm(6485),
-       vY = Qm(6520),
-       cY = Qm(6444);
+ 
+     function hh(UU, pU) {
+       const aU = UU,
+         {
+           requestCapture: EU,
+           takeCapture: cU
+         } = aU;
+       if ("function" !== typeof EU || "function" !== typeof cU) return;
+       const XU = {
+         request() {
+           EU.call(aU, pU)
+         },
+         take() {
+           var UU;
+           return null !== (UU = cU.call(aU)) && void 0 !== UU ? UU : null
+         }
+ ... (7 more added lines; see GitHub link above)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4991-L4992` → after: `L5775-L5804`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5775) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5775-L5804)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5775-L5804) · [Before (L4991-L4992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4991-L4992)

```diff
-     function bY(mm, xm) {
-       return null !== (0, gQ.d)() || "android" === (0, sX.getOperatingSystem)() && "mali_bifrost" === (0, Wg.y)() ? new VY(mm, xm) : null
+     function Vh(UU) {
+       let {
+         drawCheckToCome: pU,
+         webGpuDefaultOff: aU,
+         webGpuSettingOn: EU
+       } = UU;
+       return pU && !aU ? "shaderPack:failedWebGpuUnchecked" : aU && !EU ? "shaderPack:failedWebGpuMayMisdrawTurnOn" : "shaderPack:failedWebGpuMayMisdraw"
+     }
+ 
+     function bh(UU, pU, aU, EU) {
+       var cU;
+       const XU = null !== (cU = null === UU || void 0 === UU ? void 0 : UU.reason) && void 0 !== cU ? cU : "none";
+       return "compatibility_mode" === XU ? {
+         messageKey: "shaderPack:needsFullWebGpu",
+         noAdapter: !0
+       } : Mh.has(XU) ? {
+ ... (14 more added lines; see GitHub link above)
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5000` → after: `L5814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5814) · [Before (L5000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5000)

```diff
-         }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, eY.b)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
+         }, this.from = [NaN, NaN, NaN], this.at = [NaN, NaN, NaN], this.location = (0, Ch.d)(), this.distance = null, this.polledAtMs = void 0, this.quietSinceMs = null, this.filledMs = null, this.meshed = "mesh10_cut", this.moved = !1, this.over = !1, this.onVisibility = () => {
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5013-L5018` → after: `L5827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5827) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5827) · [Before (L5013-L5018)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5013-L5018)

```diff
-         return null === this.filledMs && (this.readMoved(), this.readQuiet(Qm && 0 === this.counts.chunksWanted && 0 === this.counts.jobsOpen, xm)), Qm && "mesh10_cut" === this.meshed && xm >= 1e4 && (this.meshed = function(mm) {
-           if (mm < 50) return "mesh10_0_49";
-           if (mm < 100) return "mesh10_50_99";
-           if (mm < 200) return "mesh10_100_199";
-           return mm < 400 ? "mesh10_200_399" : "mesh10_400_up"
-         }(this.counts.jobsDone)), null !== this.filledMs && xm >= 1e4 ? this.end("fill_done", this.filledMs) : xm >= FY && this.end("fill_60s", FY), this.over
+         return null === this.filledMs && (this.readMoved(), this.readQuiet(aU && 0 === this.counts.chunksWanted && 0 === this.counts.jobsOpen, pU)), aU && "mesh10_cut" === this.meshed && pU >= 1e4 && (this.meshed = Wh(this.counts.jobsDone)), null !== this.filledMs && pU >= 1e4 ?  … [truncated]
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5031` → after: `L5840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5840) · [Before (L5031)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5031)

```diff
-         this.distance = null !== (mm = this.deps.renderDistance()) && void 0 !== mm ? mm : this.distance
+         this.distance = null !== (UU = this.deps.renderDistance()) && void 0 !== UU ? UU : this.distance
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5045` → after: `L5854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5854) · [Before (L5045)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5045)

```diff
-         }), null === this.filledMs && this.readDistance(), (0, Vm.W)({
+         }), null === this.filledMs && this.readDistance(), (0, KU._)({
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5048` → after: `L5857`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5857) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5857)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5857) · [Before (L5048)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5048)

```diff
-           value: `${mm}:${this.moved?"fill_moved":"fill_stayed"}:${DY(this.distance)}:${this.meshed}`,
+           value: `${UU}:${this.moved?"fill_moved":"fill_stayed"}:${fh(this.distance)}:${this.meshed}`,
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5057-L5068` → after: `L5866-L5902`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5866-L5902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5866-L5902) · [Before (L5057-L5068)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5057-L5068)

```diff
-     var uY = Qm(44734);
-     class PY {
-       constructor(mm) {
-         var xm, Qm;
-         this.host = mm, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((mm => {
-           this.landRequest = mm
-         })), this.follow = mm => {
-           let xm = mm;
-           return Promise.race([this.startRead, this.landing]).then((async () => {
-             const mm = null === this.requested && null !== xm;
-             var Qm;
-             mm && (null === (Qm = xm) || void 0 === Qm || Qm(null));
+ 
+     function Wh(UU) {
+       return UU < 50 ? "mesh10_0_49" : UU < 100 ? "mesh10_50_99" : UU < 200 ? "mesh10_100_199" : UU < 400 ? "mesh10_200_399" : "mesh10_400_up"
+     }
+     var qh = aU(43004),
+       lh = aU(45311);
+ 
+     function Rh(UU, pU, aU) {
+       return new Promise((pU => {
+         pU(UU())
+       })).catch((UU => (null !== pU && (0, ic.u)(pU), aU(UU), null)))
+     }
+ 
+     function Fh(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
+       return new Promise((EU => {
+ ... (21 more added lines; see GitHub link above)
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5076-L5077` → after: `L5910-L5911`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5910) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5910-L5911)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5910-L5911) · [Before (L5076-L5077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5076-L5077)

```diff
-           own: mm.includes(SX.b),
-           oneShot: mm.includes(SX.d)
+           own: UU.includes(ic.e),
+           oneShot: UU.includes(ic.h)
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5087` → after: `L5921`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5921) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5921) · [Before (L5087)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5087)

```diff
-         })), this.channel = (null !== (xm = mm.openChannel) && void 0 !== xm ? xm : SX.t)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (pU = UU.openChannel) && void 0 !== pU ? pU : ic.z)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5096-L5100` → after: `L5930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5930) · [Before (L5096-L5100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5096-L5100)

```diff
-         return this.requested = function(mm, xm, Qm) {
-           return new Promise((xm => {
-             xm(mm())
-           })).catch((mm => (null !== xm && (0, SX.m)(xm), Qm(mm), null)))
-         }((() => this.host.load(xm).then((mm => (mm.setGamePackConfirm(this.confirm), this.landed = mm, mm)))), xm ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
+         return this.requested = Rh((() => this.host.load(pU).then((UU => (UU.setGamePackConfirm(this.confirm), this.landed = UU, UU)))), pU ? this.host.store : null, this.host.report), this.landRequest(this.requested), this.requested
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5108` → after: `L5938`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5938) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5938)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5938) · [Before (L5108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5108)

```diff
-           return null !== (mm = this.requested) && void 0 !== mm ? mm : null
+           return null !== (UU = this.requested) && void 0 !== UU ? UU : null
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5116-L5121` → after: `L5946-L5975`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5946) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5946-L5975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5946-L5975) · [Before (L5116-L5121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5116-L5121)

```diff
-     var tY = Qm(41993),
-       JY = Qm(42219);
-     var AY = Qm(7621),
-       ZY = Qm(42488),
-       kY = Qm(8254),
-       oY = Qm(13624);
+     var Ih = aU(42582),
+       Zh = aU(42798);
+ 
+     function xh(UU, pU) {
+       const {
+         wasmMainMiB: aU,
+         wasmWorkersMiB: EU,
+         peakStoredChunks: cU,
+         footprintMiB: XU,
+         footprintBudgetMiB: dU,
+         gpuMiB: HU,
+         storedChunks: sU
+       } = UU, hU = {
+         wasmMainMiB: aU,
+         wasmWorkersMiB: EU,
+         peakStoredChunks: cU,
+ ... (14 more added lines; see GitHub link above)
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5134` → after: `L5988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5988) · [Before (L5134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5134)

```diff
-       return mm === ga.nc.Waiting ? 3e4 : 5e3
+       return UU === KE.rc.Waiting ? 3e4 : 5e3
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5202` → after: `L6056`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6056) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6056)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6056) · [Before (L5202)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5202)

```diff
-         return "shown" === (null === am || void 0 === am ? void 0 : am.end) && am.endedAt >= xm.since ? (this.staleChunks.delete(mm), void this.staleLine(`stale mesh (${mm}) fixed after ${TY(Qm-xm.since)} s: job ${am.jobId} shown`)) : xm.emptiedAt > 0 ? (this.staleChunks.delete(m … [truncated]
+         return "shown" === (null === EU || void 0 === EU ? void 0 : EU.end) && EU.endedAt >= pU.since ? (this.staleChunks.delete(UU), void this.staleLine(`stale mesh (${UU}) fixed after ${Lh(aU-pU.since)} s: job ${EU.jobId} shown`)) : pU.emptiedAt > 0 ? (this.staleChunks.delete(U … [truncated]
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5223` → after: `L6077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6077) · [Before (L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5223)

```diff
-         return ` | audit: ${xm.stale} stale, ${xm.due} due of ${xm.checked} chunks${Qm>0?`, ${Qm} stale unlisted`:""}${am}`
+         return ` | audit: ${pU.stale} stale, ${pU.due} due of ${pU.checked} chunks${aU>0?`, ${aU} stale unlisted`:""}${EU}`
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5226-L5227` → after: `L6080-L6081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6080) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6080-L6081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6080-L6081) · [Before (L5226-L5227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5226-L5227)

```diff
-         const am = Object.keys(SY).filter((mm => 0 !== (xm.flags & ga.nc[mm]))).map((mm => `, ${SY[mm]}`)),
-           Xm = xm.shown < 0 ? "no mesh on screen" : `mesh on screen v${xm.shown}`,
+         const EU = Object.keys(Nh).filter((UU => 0 !== (pU.flags & KE.rc[UU]))).map((UU => `, ${Nh[UU]}`)),
+           cU = pU.shown < 0 ? "no mesh on screen" : `mesh on screen v${pU.shown}`,
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5229-L5231` → after: `L6083-L6085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6083) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6083-L6085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6083-L6085) · [Before (L5229-L5231)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5229-L5231)

```diff
-           nm = mm => `${TY(Qm-mm)} s ago`,
-           gm = void 0 === Om ? "no job seen" : `last job ${Om.jobId} sent ${nm(Om.sentAt)}` + (Om.receivedAt > 0 ? `, back ${nm(Om.receivedAt)}` : ", not back") + (null !== Om.end ? `, ${Om.end} ${nm(Om.endedAt)}` : "");
-         return `stale mesh (${mm}) for ${TY(Qm-xm.since)} s: voxels v${xm.version}, ${Xm}${am.join("")} | ${gm}`
+           dU = UU => `${Lh(aU-UU)} s ago`,
+           HU = void 0 === XU ? "no job seen" : `last job ${XU.jobId} sent ${dU(XU.sentAt)}` + (XU.receivedAt > 0 ? `, back ${dU(XU.receivedAt)}` : ", not back") + (null !== XU.end ? `, ${XU.end} ${dU(XU.endedAt)}` : "");
+         return `stale mesh (${UU}) for ${Lh(aU-pU.since)} s: voxels v${pU.version}, ${cU}${EU.join("")} | ${HU}`
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5244` → after: `L6098`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6098)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6098) · [Before (L5244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5244)

```diff
-         this.remote = (0, SO.q)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new dY((mm => {
+         this.remote = (0, JX.o)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new Sh((UU => {
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5250` → after: `L6104`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6104) · [Before (L5250)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5250)

```diff
-         const am = null !== (Qm = this.pending.get(mm)) && void 0 !== Qm ? Qm : [];
+         const EU = null !== (aU = this.pending.get(UU)) && void 0 !== aU ? aU : [];
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5269` → after: `L6123`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6123) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6123) · [Before (L5269)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5269)

```diff
-         for (const Ym of null !== (gm = this.pending.get(mm)) && void 0 !== gm ? gm : []) {
+         for (const sU of null !== (HU = this.pending.get(UU)) && void 0 !== HU ? HU : []) {
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5284` → after: `L6138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6138) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6138) · [Before (L5284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5284)

```diff
-         for (const Om of null !== (Xm = this.pending.get(mm)) && void 0 !== Xm ? Xm : []) {
+         for (const XU of null !== (cU = this.pending.get(UU)) && void 0 !== cU ? cU : []) {
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5314` → after: `L6168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6168) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6168) · [Before (L5314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5314)

```diff
-         this.staleMeshes.recordsLost(), this.line(`${mm} core records lost to a full log`)
+         this.staleMeshes.recordsLost(), this.line(`${UU} core records lost to a full log`)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5318` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6172) · [Before (L5318)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5318)

```diff
-           if (200 === fY && (fY++, (0, SO.j)("remesh", "line cap (200) reached: no more remesh lines this page")), fY > 200) return;
+           if (200 === eh && (eh++, (0, JX.h)("remesh", "line cap (200) reached: no more remesh lines this page")), eh > 200) return;
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5320` → after: `L6174`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6174) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6174) · [Before (L5320)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5320)

```diff
-         }(0, SO.j)("remesh", mm)
+         }(0, JX.h)("remesh", UU)
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5344` → after: `L6198`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6198)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6198) · [Before (L5344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5344)

```diff
-         this.line(`slow edit (${mm}) shown in ${Om(Xm.totalMs)} ms: slot ${Om(Xm.slotMs)}, worker ${Om(Xm.workerMs)} (${Xm.ahead} ahead, ${Xm.inFlight}/${Xm.capacity} in flight; job ${Om(Xm.jobMs)}), apply ${Om(Xm.applyMs)}`)
+         this.line(`slow edit (${UU}) shown in ${XU(cU.totalMs)} ms: slot ${XU(cU.slotMs)}, worker ${XU(cU.workerMs)} (${cU.ahead} ahead, ${cU.inFlight}/${cU.capacity} in flight; job ${XU(cU.jobMs)}), apply ${XU(cU.applyMs)}`)
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5357` → after: `L6211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6211) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6211) · [Before (L5357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5357)

```diff
-           this.line(`${Math.round(this.frames/xm)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,oY.g)(Qm,.5))} max ${Math.round((0,oY.g)(Qm,1)) … [truncated]
+           this.line(`${Math.round(this.frames/pU)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,Yh.d)(aU,.5))} max ${Math.round((0,Yh.d)(aU,1)) … [truncated]
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5364` → after: `L6218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6218) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6218) · [Before (L5364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5364)

```diff
-           return `${mm}: p50 ${Math.round((0,oY.g)(xm,.5))} p90 ${Math.round((0,oY.g)(xm,.9))} max ${Math.round((0,oY.g)(xm,1))}`
+           return `${UU}: p50 ${Math.round((0,Yh.d)(pU,.5))} p90 ${Math.round((0,Yh.d)(pU,.9))} max ${Math.round((0,Yh.d)(pU,1))}`
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5382` → after: `L6236-L6245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6236) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6236-L6245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6236-L6245) · [Before (L5382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5382)

```diff
-     const pY = ga.Lb + 1,
+ 
+     function mh() {
+       const UU = new Jh;
+       return yh = UU, (0, JX.o)() || ((0, JX.g)("remesh", (() => UU.dump())), (0, JX.c)("remeshStats", (() => {
+         console.log(UU.stats())
+       })), oh || (oh = !0, (0, uh.d)((pU => {
+         UU.line(pU)
+       }), gh))), UU
+     }
+     const wh = KE.Vb + 1,
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5390-L5392` → after: `L6253-L6255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6253-L6255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6253-L6255) · [Before (L5390-L5392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5390-L5392)

```diff
-         for (let Xm = ga.Hb; Xm + ga.Lb <= Qm.length; Xm += ga.Lb) this.hold(Qm, Xm, mm);
-         if (Qm.length >= ga.Hb && Qm[0] > 0) {
-           const xm = new Array(ga.Lb).fill(0);
+         for (let cU = KE.Sb; cU + KE.Vb <= aU.length; cU += KE.Vb) this.hold(aU, cU, UU);
+         if (aU.length >= KE.Sb && aU[0] > 0) {
+           const pU = new Array(KE.Vb).fill(0);
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5402` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6265) · [Before (L5402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5402)

```diff
-         for (let am = xm; am < xm + ga.Lb; am++) this.held.push(mm[am]);
+         for (let EU = pU; EU < pU + KE.Vb; EU++) this.held.push(UU[EU]);
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5408` → after: `L6271`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6271) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6271)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6271) · [Before (L5408)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5408)

```diff
-           Xm = (Om = am[mm + 1], nm = am[mm + 2], gm = am[mm + 3], `${Om},${nm},${gm}`);
+           cU = (XU = EU[UU + 1], dU = EU[UU + 2], HU = EU[UU + 3], `${XU},${dU},${HU}`);
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5411` → after: `L6274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6274) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6274) · [Before (L5411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5411)

```diff
-           cm = am[mm + ga.Lb],
+           hU = EU[UU + KE.Vb],
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5414` → after: `L6277`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6277) · [Before (L5414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5414)

```diff
-           case ga.mc.Edit:
+           case KE.qc.Edit:
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5417-L5418` → after: `L6280-L6281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6280-L6281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6280-L6281) · [Before (L5417-L5418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5417-L5418)

```diff
-           case ga.mc.Sent:
-             this.latest.set(Xm, Ym), this.log.sent(Xm, Ym, Km, ym, em, null !== (Qm = this.unshown.get(Xm)) && void 0 !== Qm ? Qm : UY, cm);
+           case KE.qc.Sent:
+             this.latest.set(cU, sU), this.log.sent(cU, sU, DU, vU, AU, null !== (aU = this.unshown.get(cU)) && void 0 !== aU ? aU : th, hU);
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5420` → after: `L6283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6283) · [Before (L5420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5420)

```diff
-           case ga.mc.Done: {
+           case KE.qc.Done: {
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5426` → after: `L6289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6289) · [Before (L5426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5426)

```diff
-           case ga.mc.Failed: {
+           case KE.qc.Failed: {
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5431` → after: `L6294`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6294) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6294) · [Before (L5431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5431)

```diff
-           case ga.mc.Shown:
+           case KE.qc.Shown:
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5434` → after: `L6297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6297) · [Before (L5434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5434)

```diff
-           case ga.mc.Replaced:
+           case KE.qc.Replaced:
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5437` → after: `L6300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6300) · [Before (L5437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5437)

```diff
-           case ga.mc.Emptied: {
+           case KE.qc.Emptied: {
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5445` → after: `L6308`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6308) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6308)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6308) · [Before (L5445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5445)

```diff
-           case ga.mc.Stale:
+           case KE.qc.Stale:
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5448` → after: `L6311`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6311) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6311)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6311) · [Before (L5448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5448)

```diff
-           case ga.mc.Audit:
+           case KE.qc.Audit:
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5452` → after: `L6315`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6315) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6315)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6315) · [Before (L5452)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5452)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${am[mm]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${EU[UU]}`)
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5466-L5473` → after: `L6329`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6329) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6329)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6329) · [Before (L5466-L5473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5466-L5473)

```diff
-       iY = new MY(function() {
-         const mm = new NY;
-         return wY = mm, (0, SO.q)() || ((0, SO.h)("remesh", (() => mm.dump())), (0, SO.e)("remeshStats", (() => {
-           console.log(mm.stats())
-         })), EY || (EY = !0, (0, kY.e)((xm => {
-           mm.line(xm)
-         }), BY))), mm
-       }(), mm)
+       null !== pD && pD.afterFrame(performance.now(), UU)
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5475` → after: `L6331`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6331) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6331)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6331) · [Before (L5475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5475)

```diff
-     var jY = Qm(6548);
+     var ED = aU(6653);
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5484` → after: `L6340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6340) · [Before (L5484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5484)

```diff
-         return xm.length > 0 && (0, Vm._)({
+         return pU.length > 0 && (0, KU.fb)({
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5495` → after: `L6360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6360) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6360) · [Before (L5495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5495)

```diff
-           value: "held_n" === xm || "held_none" === xm ? `${xm}:${(0,jY.j)()}` : xm,
+           value: "held_n" === pU || "held_none" === pU ? `${pU}:${(0,ED.i)()}` : pU,
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5500` → after: `L6365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6365) · [Before (L5500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5500)

```diff
-     var LY = Qm(6905);
+     var HD = aU(7044);
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5503` → after: `L6368-L6377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6368-L6377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6368-L6377) · [Before (L5503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5503)

```diff
-     var HY = Qm(6557);
+ 
+     function DD(UU) {
+       const pU = (0, qE.Mb)(UU);
+       return "greenville" === pU ? !(0, qE.Gb)(UU) : "classic" !== pU ? sD.has(pU) : !(0, ip.i)(UU) && !hD.has((0, qE.Gb)(UU))
+     }
+ 
+     function vD(UU, pU, aU) {
+       return null !== aU && void 0 !== aU ? aU : "ios" === UU || "rust_webgl1" === pU
+     }
+     var AD = aU(6671);
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5509` → after: `L6383`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6383)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6383) · [Before (L5509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5509)

```diff
-         this.options = mm, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this … [truncated]
+         this.options = UU, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.unanswered = 0, this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this … [truncated]
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5513` → after: `L6387`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6387)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6387) · [Before (L5513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5513)

```diff
-           if (mm === na.he.WorldgenSeed) {
+           if (UU === ME.Be.WorldgenSeed) {
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5515-L5520` → after: `L6389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6389) · [Before (L5515-L5520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5515-L5520)

```diff
-             null === mm ? this.release() : function(mm, xm) {
-               if ((null === mm || void 0 === mm ? void 0 : mm.byteLength) !== xm.byteLength) return !1;
-               for (let Qm = 0; Qm < mm.byteLength; Qm++)
-                 if (mm[Qm] !== xm[Qm]) return !1;
-               return !0
-             }(this.seed, xm) || (this.seed = xm.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
+             null === UU ? this.release() : bD(this.seed, pU) || (this.seed = pU.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5524` → after: `L6393`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6393) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6393)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6393) · [Before (L5524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5524)

```diff
-           } else if (mm === na.he.Generate) {
+           } else if (UU === ME.Be.Generate) {
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5526-L5527` → after: `L6395-L6396`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6395) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6395-L6396)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6395-L6396) · [Before (L5526-L5527)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5526-L5527)

```diff
-           const mm = new DataView(xm.buffer, xm.byteOffset, na.ae),
-             am = null !== (Qm = this.pool.pop()) && void 0 !== Qm ? Qm : new ArrayBuffer(8192);
+           const UU = new DataView(pU.buffer, pU.byteOffset, ME.ue),
+             EU = null !== (aU = this.pool.pop()) && void 0 !== aU ? aU : new ArrayBuffer(8192);
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5542` → after: `L6411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6411) · [Before (L5542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5542)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, na.ee.WorldgenStarted, 0, 0, Qv)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, ME.ye.WorldgenStarted, 0, 0, KD)))
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5550` → after: `L6419`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6419) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6419)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6419) · [Before (L5550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5550)

```diff
-         return (null !== (mm = this.held) && void 0 !== mm ? mm : []).filter((mm => {
+         return (null !== (UU = this.held) && void 0 !== UU ? UU : []).filter((UU => {
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5598` → after: `L6467`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6467)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6467) · [Before (L5598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5598)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", Xm), this.lastLoss = `it did not start (${String(Xm)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", cU), this.lastLoss = `it did not start (${String(cU)})`, void this.start()
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5612` → after: `L6481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6481) · [Before (L5612)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5612)

```diff
-             vy: am.g.vy
+             vA: EU.f.vA
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5615` → after: `L6484`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6484) · [Before (L5615)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5615)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", Xm), this.lastLoss = `it could not be sent the module (${String(Xm)})`, Qm.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", cU), this.lastLoss = `it could not be sent the module (${String(cU)})`, aU.terminate(), this.worker = null, void this.start()
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5617-L5618` → after: `L6486-L6487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6486) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6486-L6487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6486-L6487) · [Before (L5617-L5618)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5617-L5618)

```diff
-         this.watch = new Cn.h(Cn.e, (mm => {
-           this.lose((0, Cn.l)(mm), (() => {
+         this.watch = new LH.i(LH.e, (UU => {
+           this.lose((0, LH.m)(UU), (() => {
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5629` → after: `L6498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6498) · [Before (L5629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5629)

```diff
-               this.coreWaits = !1, this.options.write(0, na.ee.WorldgenStarted, 0, 0, Qv);
+               this.coreWaits = !1, this.options.write(0, ME.ye.WorldgenStarted, 0, 0, KD);
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5648` → after: `L6517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6517) · [Before (L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5648)

```diff
-             if (this.generated = !0, this.unanswered--, xm.status === na.Fb.Trapped) {
+             if (this.generated = !0, this.unanswered--, pU.status === ME.Qb.Trapped) {
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5652` → after: `L6521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6521) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6521) · [Before (L5652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5652)

```diff
-             this.startsWithoutResult = 0, this.options.write(xm.ticket, na.ee.WorldgenResult, xm.status, xm.workerUs, new Uint8Array(xm.bytes, 0, xm.len)), this.recycle(xm.bytes), xm.spare && this.recycle(xm.spare)
+             this.startsWithoutResult = 0, this.options.write(pU.ticket, ME.ye.WorldgenResult, pU.status, pU.workerUs, new Uint8Array(pU.bytes, 0, pU.len)), this.recycle(pU.bytes), pU.spare && this.recycle(pU.spare)
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5659` → after: `L6528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6528) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6528) · [Before (L5659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5659)

```diff
-         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${xm} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(mm, xm, !1))
+         })) : (console.warn(`[bloxd-wasm-client] the world-gen worker trapped ${pU} times: chunks come whole`), this.endWorker(), this.giveUp(), this.options.onWorkerTrapped(UU, pU, !1))
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5662` → after: `L6531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6531) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6531) · [Before (L5662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5662)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${mm}`), this.lastLoss = mm, this.endWorker(), this.gone || (xm ? xm() : this.options.onWorkerLost(mm, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, na.ee.Wor … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${UU}`), this.lastLoss = UU, this.endWorker(), this.gone || (pU ? pU() : this.options.onWorkerLost(UU, this.generated), this.dropHeld(), this.held = null, this.coreWaits = !0, this.options.write(0, ME.ye.Wor … [truncated]
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5665` → after: `L6534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6534) · [Before (L5665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5665)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, na.ee.WorldgenLost, na.ke.Gone, 0, Qv)
+         this.gone = !0, this.dropHeld(), this.options.write(0, ME.ye.WorldgenLost, ME.Fe.Gone, 0, KD)
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5691-L5695` → after: `L6585-L6591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6585-L6591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6585-L6591) · [Before (L5691-L5695)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5691-L5695)

```diff
-       if (function(mm) {
-           for (let xm = 0; xm < Ov.length; xm++)
-             if (mm === Ov[xm]) return !0;
-           return !1
-         }(mm)) return !1;
+       for (let pU = 0; pU < TD.length; pU++)
+         if (UU === TD[pU]) return !0;
+       return !1
+     }
+ 
+     function WD(UU) {
+       if (fD(UU)) return !1;
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5772-L5774` → after: `L6700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6700) · [Before (L5772-L5774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5772-L5774)

```diff
-       return bv(Jv + mm + " " + function(mm) {
-         return Av[mm >= 1e3 ? 4 : mm >= 100 ? 3 : mm >= 10 ? 2 : mm >= 2 ? 1 : 0]
-       }(xm))
+       return uD(iD + UU + " " + eD(pU))
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5776-L5780` → after: `L6702-L6706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6702-L6706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6702-L6706) · [Before (L5776-L5780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5776-L5780)

```diff
-     var kv = Qm(41),
-       ov = Qm(4189),
-       Sv = Qm(44459),
-       Tv = Qm(44736),
-       rv = Qm(42294);
+     var tD = aU(63),
+       JD = aU(4252),
+       yD = aU(45e3),
+       kD = aU(45313),
+       oD = aU(42905);
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5797` → after: `L6723`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6723) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6723)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6723) · [Before (L5797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5797)

```diff
-       return -1 === xm ? mm : "abcdefghijklmnopqrstuvwxyz" [xm]
+       return -1 === pU ? UU : "abcdefghijklmnopqrstuvwxyz" [pU]
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5815-L5823` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6767) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6767) · [Before (L5815-L5823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5815-L5823)

```diff
-       if (function(mm, xm) {
-           for (let Qm = dv(mm, xm); - 1 !== Qm; Qm = dv(mm, xm, Qm + 1))
-             for (let am = Qm + xm.length; am < mm.length; am++) {
-               const xm = mm[am];
-               if ("@" === xm) return !0;
-               if ("/" === xm || "\n" === xm || " " === xm || "?" === xm || "#" === xm) break
-             }
-           return !1
-         }(xm, mm)) return Xm + "-";
+       if (cv(pU, UU)) return cU + "-";
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5829-L5843` → after: `L6773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6773) · [Before (L5829-L5843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5829-L5843)

```diff
-       return Nv(am, 0, am.length, sv) ? Xm + Om : Xm + (nm ? function(mm) {
-         let xm = mm.length;
-         xm > 0 && "." === mm[xm - 1] && xm--;
-         let Qm = 0,
-           am = -1,
-           Xm = -1;
-         for (let gm = 0; gm < xm; gm++) "." === mm[gm] && (Xm = am, am = Qm, Qm = gm + 1);
-         let Om = Qm < xm;
-         for (let gm = Qm; gm < xm; gm++) Om = Om && mm[gm] >= "0" && mm[gm] <= "9";
-         if (Om || xm - Qm > 2 && "0" === mm[Qm] && "x" === mm[Qm + 1]) return "ip";
-         if (-1 === am || Nv(mm, Qm, xm, fv)) return "local";
-         let nm = "";
-         for (let gm = xm - Qm === 2 && Nv(mm, am, Qm - 1, hv) && -1 !== Xm ? Xm : am; gm < xm; gm++) nm += mm[gm];
-         return nm
-       }(Om) : "-")
+       return av(EU, 0, EU.length, mD) ? cU + XU : cU + (dU ? Ev(XU) : "-")
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5882-L5892` → after: `L6826-L6840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6826) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6826-L6840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6826-L6840) · [Before (L5882-L5892)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5882-L5892)

```diff
-       return 0 === dv(xm[0], kv.b) ? function(mm, xm) {
-         if (function(mm, xm) {
-             const Qm = "blob:",
-               am = xm.index - 5;
-             let Xm = 0;
-             for (; am >= 0 && Xm < 5 && mm[am + Xm] === Qm[Xm];) Xm++;
-             return 5 === Xm
-           }(mm, xm)) return "blob:" + kv.b;
-         const Qm = (0, En.m)(En.Y, Wv, [jv(mm, xm)]);
-         return kv.b + (null === Qm ? "" : Qm[1])
-       }(mm, xm) : wv(xm[0], mm)
+       const aU = "blob:",
+         EU = pU.index - 5;
+       let cU = 0;
+       for (; EU >= 0 && cU < 5 && UU[EU + cU] === aU[cU];) cU++;
+       return 5 === cU
+     }
+ 
+     function bv(UU, pU) {
+       if (Vv(UU, pU)) return "blob:" + tD.c;
+       const aU = (0, qH.m)(qH.V, Mv, [Kv(UU, pU)]);
+       return tD.c + (null === aU ? "" : aU[1])
+     }
+ 
+     function Cv(UU, pU) {
+       return 0 === gD(pU[0], tD.c) ? bv(UU, pU) : Xv(pU[0], UU)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5899-L5912` → after: `L6847-L6848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6847-L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6847-L6848) · [Before (L5899-L5912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5899-L5912)

```diff
-       const am = (0, En.m)(En.Y, Mv, [jv(mm, xm)]),
-         Xm = null === am ? "" : function(mm) {
-           let xm = mm.length,
-             Qm = 0;
-           for (; Qm < 8 && xm > 8 && mm[xm - 8 + Qm] === iv[Qm];) Qm++;
-           8 === Qm && (xm -= 8);
-           let am = "",
-             Xm = !1;
-           for (let Om = 0; Om < xm; Om++) {
-             let xm = mm[Om];
-             "+" === xm ? xm = " " : "%" === xm && (xm = "2" === mm[Om + 1] && "0" === mm[Om + 2] ? " " : "_", Om += 2), -1 !== dv("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", xm) ? (am += xm, Xm = !1) : Xm || (am += "_", Xm = !0)
-           }
-           return am
-         }(am[1]);
+       const EU = (0, qH.m)(qH.V, vv, [Kv(UU, pU)]),
+         cU = null === EU ? "" : nv(EU[1]);
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5917` → after: `L6853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6853) · [Before (L5917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5917)

```diff
-       const am = (0, kv.d)(mm);
+       const EU = (0, tD.e)(UU);
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5931` → after: `L6867`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6867) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6867) · [Before (L5931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5931)

```diff
-         Ym = (0, En.m)(En.Y, am, [mm]);
+         sU = (0, qH.m)(qH.V, EU, [UU]);
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5933` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6869) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6869)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6869) · [Before (L5933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5933)

```diff
-         const Qm = (0, En.m)(En.Y, Xm, [Ym[0]]),
+         const aU = (0, qH.m)(qH.V, cU, [sU[0]]),
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5938-L5940` → after: `L6874-L6876`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6874-L6876)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6874-L6876) · [Before (L5938-L5940)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5938-L5940)

```diff
-             xm = (0, En.m)(En.Y, Iv, [Ym[0]]),
-             am = null !== (0, En.m)(En.Y, Ev, [mm]) ? mm : null === xm ? null : xm[1],
-             Xm = null === am ? null : (0, En.m)(En.Y, Om, [am]);
+             pU = (0, qH.m)(qH.V, dv, [sU[0]]),
+             EU = null !== (0, qH.m)(qH.V, Hv, [UU]) ? UU : null === pU ? null : pU[1],
+             cU = null === EU ? null : (0, qH.m)(qH.V, XU, [EU]);
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5943` → after: `L6879`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6879) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6879)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6879) · [Before (L5943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5943)

```diff
-         null !== Qm && (null === nm ? nm = Qm[0] : null === gm && Qm[0] !== nm && (gm = qv(Ym[0], Qm))), Ym = (0, En.m)(En.Y, am, [mm])
+         null !== aU && (null === dU ? dU = aU[0] : null === HU && aU[0] !== dU && (HU = Cv(sU[0], aU))), sU = (0, qH.m)(qH.V, EU, [UU])
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5945` → after: `L6881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6881) · [Before (L5945)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5945)

```diff
-       return null !== (Qm = gm) && void 0 !== Qm ? Qm : null === nm ? "none" : "own"
+       return null !== (aU = HU) && void 0 !== aU ? aU : null === dU ? "none" : "own"
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5950-L5951` → after: `L6886-L6887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6886) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6886-L6887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6886-L6887) · [Before (L5950-L5951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5950-L5951)

```diff
-       const Qm = (0, En.m)(En.Y, Rv, [xm]);
-       return null === Qm ? mm : mm + ":" + Qm[1] + ":" + Qm[2]
+       const aU = (0, qH.m)(qH.V, Wv, [pU]);
+       return null === aU ? UU : UU + ":" + aU[1] + ":" + aU[2]
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5960` → after: `L6896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6896) · [Before (L5960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5960)

```diff
-         nm = (0, En.m)(En.Y, xm, [mm]);
+         dU = (0, qH.m)(qH.V, pU, [UU]);
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5962-L5964` → after: `L6898-L6900`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6898) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6898-L6900)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6898-L6900) · [Before (L5962-L5964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5962-L5964)

```diff
-         const gm = (0, En.m)(En.Y, Qm, [nm[0]]),
-           Ym = null === gm ? (0, En.m)(En.Y, Iv, [nm[0]]) : null,
-           cm = null !== Ym && null !== (0, En.m)(En.Y, Ev, [Ym[1]]) && 0 !== dv(Ym[1], "wasm:") ? Ym[1] : null;
+         const HU = (0, qH.m)(qH.V, aU, [dU[0]]),
+           sU = null === HU ? (0, qH.m)(qH.V, dv, [dU[0]]) : null,
+           hU = null !== sU && null !== (0, qH.m)(qH.V, Hv, [sU[1]]) && 0 !== gD(sU[1], "wasm:") ? sU[1] : null;
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5991` → after: `L6927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6927) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6927) · [Before (L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5991)

```diff
-         nm = (0, En.m)(En.Y, xm, [mm])
+         dU = (0, qH.m)(qH.V, pU, [UU])
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6019` → after: `L6962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6962) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6962) · [Before (L6019)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6019)

```diff
-           if (1 === Qm && null !== (0, En.m)(En.Y, ac, [Om])) {
+           if (1 === aU && null !== (0, qH.m)(qH.V, Iv, [XU])) {
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6042` → after: `L6985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6985) · [Before (L6042)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6042)

```diff
-       for (let Xm = 0; Xm <= Qm; Xm++) xm ^= Xm === Qm ? mm.length : (0, En.m)(En.kb, mm, [Xm]), xm = xm + (xm << 1) + (xm << 4) + (xm << 7) + (xm << 8) + (xm << 24) >>> 0;
+       for (let cU = 0; cU <= aU; cU++) pU ^= cU === aU ? UU.length : (0, qH.m)(qH.eb, UU, [cU]), pU = pU + (pU << 1) + (pU << 4) + (pU << 7) + (pU << 8) + (pU << 24) >>> 0;
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6068-L6091` → after: `L7035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7035) · [Before (L6068-L6091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6068-L6091)

```diff
-             return ((Qm, am, Xm) => {
-               switch (Qm) {
-                 case na.rc.StackCheck:
-                   return xm.stackCheck() ? 1 : 0;
-                 case na.rc.ConfirmMesh:
-                   return xm.confirmMesh();
-                 case na.rc.IndexPassReplaced:
-                   return xm.indexPassReplaced() ? 1 : 0;
-                 case na.rc.ProductSubChanged:
-                   return xm.productSubChanged() ? 1 : 0;
-                 case na.rc.RenderStatus:
-                   return xm.VK();
-                 case na.rc.Held:
-                   return xm.held();
-                 case na.rc.PlayerKilledSubs:
-                   return xm.playerKilledSubs();
- ... (8 more removed lines; see GitHub link above)
+             return aU(UU, pU, EU)
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6093` → after: `L7037`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7037) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7037)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7037) · [Before (L6093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6093)

```diff
-             return na.mc
+             return ME.Ec
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6100` → after: `L7044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7044) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7044) · [Before (L6100)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6100)

```diff
-         this.write = mm, this.flagsWritten = 0, this.written = (0, En.t)(null)
+         this.write = UU, this.flagsWritten = 0, this.written = (0, qH.s)(null)
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6108` → after: `L7052`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7052) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7052)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7052) · [Before (L6108)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6108)

```diff
-         this.setFlags(xm | na.n.Ready)
+         this.setFlags(pU | ME.l.Ready)
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6115` → after: `L7059`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7059) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7059)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7059) · [Before (L6115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6115)

```diff
-         0 !== xm && this.write(na.s.Flags, xm, xm) && (this.flagsWritten |= xm)
+         0 !== pU && this.write(ME.v.Flags, pU, pU) && (this.flagsWritten |= pU)
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6118` → after: `L7062`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7062) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7062)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7062) · [Before (L6118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6118)

```diff
-         return this.write(na.s.Flags, na.n.OriginStackHit, na.n.OriginStackHit)
+         return this.write(ME.v.Flags, ME.l.OriginStackHit, ME.l.OriginStackHit)
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6137-L6138` → after: `L7079-L7107`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7079-L7107)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7079-L7107) · [Before (L6137-L6138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6137-L6138)

```diff
-     function uc(...mm) {
-       if (mm[Dc[0]] = Dc[4], mm[Dc[1]] === Dc[8]) return mm[Dc[2]] + mm[Dc[3]]
+     function ev(UU, pU) {
+       const aU = new Sv(pU);
+       let EU = !1;
+       aU.rA(UU.rA());
+       const cU = (0, qH.Z)((() => {
+         aU.rA(UU.rA())
+       }), jv);
+       let XU = 6 * (0, qH.S)() | 0;
+       const dU = () => {
+         ++XU < 6 || (XU = 0, UU.checks.stackCheck() && (EU = !0))
+       };
+       (0, kD.g)(dU);
+       const HU = () => {
+         const pU = UU.checkPadCall();
+         0 !== pU && aU.setFlags(pU)
+       };
+ ... (13 more added lines; see GitHub link above)
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6147-L6149` → after: `L7118-L7120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7118) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7118-L7120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7118-L7120) · [Before (L6147-L6149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6147-L6149)

```diff
-       let xm = arguments[Dc[0]] > Dc[2] && arguments[Dc[2]] !== Dc[40] ? arguments[Dc[2]] : () => Dc[41],
-         Qm = arguments[Dc[0]] > Dc[3] && arguments[Dc[3]] !== Dc[40] ? arguments[Dc[3]] : Dc[41],
-         am = arguments[Dc[0]] > Dc[4] && arguments[Dc[4]] !== Dc[40] ? arguments[Dc[4]] : "";
+       let pU = arguments[tv[0]] > tv[4] && arguments[tv[4]] !== tv[7] ? arguments[tv[4]] : () => tv[13],
+         aU = arguments[tv[0]] > tv[5] && arguments[tv[5]] !== tv[7] ? arguments[tv[5]] : tv[13],
+         EU = arguments[tv[0]] > tv[3] && arguments[tv[3]] !== tv[7] ? arguments[tv[3]] : "";
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6151-L6156` → after: `L7122-L7127`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7122-L7127)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7122-L7127) · [Before (L6151-L6156)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6151-L6156)

```diff
-         Om = (0, En[Dc[42]])("RXJyb3" + Dc[203]),
-         nm = (0, En[Dc[42]])(Dc[43] + "s="),
-         gm = En[Dc[204]],
-         cm = (0, En[Dc[42]])(Dc[43] + "tUcmFjZUxpbWl0"),
-         Km = (0, En[Dc[42]])("bmF0aXZl"),
-         ym = [(0, En[Dc[42]])("bWFpbi5qcw=="), (0, En[Dc[42]])("aW5kZXguanM="), (0, En[Dc[42]])("dXNlcnNjcmlwdA=="), (0, En[Dc[42]])("Y29udGVudC5q" + Dc[44]), (0, En[Dc[42]])("b3B0aW9ucy5q" + Dc[44]), (0, En[Dc[42]])("cG9wdXAuanM="), (0, En[Dc[42]])("LnVzZXIuanM="), (0, En[Dc[42] … [truncated]
+         XU = (tv[1], qH[tv[14]])("RXJyb3" + tv[79]),
+         dU = (tv[1], qH[tv[14]])(tv[15] + "s="),
+         HU = qH[tv[60]],
+         hU = (tv[1], qH[tv[14]])(tv[15] + "tUcmFjZUxpbWl0"),
+         DU = (tv[1], qH[tv[14]])("bmF0aXZl"),
+         vU = [(tv[1], qH[tv[14]])("bWFpbi5qcw=="), (tv[1], qH[tv[14]])("aW5kZXguanM="), (tv[1], qH[tv[14]])("dXNlcnNjcmlwdA=="), (tv[1], qH[tv[14]])("Y29udGVudC5q" + tv[16]), (tv[1], qH[tv[14]])("b3B0aW9ucy5q" + tv[16]), (tv[1], qH[tv[14]])("cG9wdXAuanM="), (tv[1], qH[tv[14]])("L … [truncated]
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6158-L6168` → after: `L7129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7129) · [Before (L6158-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6158-L6168)

```diff
-           "DbgOAL" + Dc[47] in Pc && function(...mm) {
-             tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = function(...xm) {
-               return tc(xm[Dc[0]] = Dc[3], xm[Dc[15]] = [], xm[Dc[4]] = xm[Dc[1]].length, xm[Dc[1]].sort(((mm, xm) => mm - xm)), mm[Dc[2]](xm[Dc[15]], [], Dc[1], xm[Dc[4]], xm[Dc[1]], xm[Dc[2]])), xm[Dc[15]]
-             }, mm[Dc[2]] = function(...xm) {
-               if (tc(xm[Dc[0]] = Dc[19], xm[Dc[19]] = Dc[41]), !(xm[Dc[22]] < Dc[1])) {
-                 if (xm[Dc[22]] === Dc[1]) return xm[Dc[1]].push(xm[Dc[2]]);
-                 for (xm[Dc[45]] = xm[Dc[3]]; xm[Dc[45]] < xm[Dc[4]] && !(xm[Dc[12]][xm[Dc[45]]] > xm[Dc[22]]); xm[Dc[45]]++) xm[Dc[45]] > xm[Dc[3]] && xm[Dc[12]][xm[Dc[45]]] === xm[Dc[12]][xm[Dc[45]] - Dc[2]] || tc(xm[Dc[19]] = Array.from(xm[Dc[2]]), xm[Dc[19]].push(xm[Dc[12]][xm … [truncated]
-               }
-             }, console.log(mm[Dc[15]]))
-           }();
-           let xm = arguments[Dc[0]] > Dc[2] && arguments[Dc[2]] !== Dc[40] ? arguments[Dc[2]] : Dc[165];
+           let pU = arguments[tv[0]] > tv[4] && arguments[tv[4]] !== tv[7] ? arguments[tv[4]] : tv[9];
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6172` → after: `L7133-L7191`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7133-L7191)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7133-L7191) · [Before (L6172)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6172)

```diff
-             am[cm] < Dc[46] && (am[cm] = Dc[46])
+             function KU(...UU) {
+               yv(UU[tv[0]] = tv[1], UU[tv[22]] = function(...pU) {
+                 return yv(pU[tv[0]] = tv[3], pU[-tv[17]] = {}), pU[tv[5]].length !== pU[tv[1]].length + pU[tv[4]].length ? tv[9] : UU[tv[18]](pU[tv[1]], pU[tv[4]], pU[tv[5]], tv[1], tv[1], tv[1], pU[-tv[17]])
+               }, UU[tv[18]] = function(...pU) {
+                 return yv(pU[tv[0]] = tv[19], pU[tv[19]] = tv[9]), pU[tv[20]] >= pU[tv[5]].length ? tv[11] : pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] !== tv[7] ? pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] : (pU[tv[5]][pU[tv[20]]] === pU[tv[1]][pU[tv[3]]] && pU … [truncated]
+               }, console.log(UU[tv[22]]))
+             }
+             if ("FtKhfp" + tv[67] in Jv && KU(), EU[hU] < tv[24]) {
+               function VU() {
+                 const UU = require("big-integer");
+                 module.exports = class {
+                   static randomPrime(...pU) {
+                     pU[tv[0]] = tv[4];
+                     const aU = UU.one.shiftLeft(pU[tv[1]] - tv[4]),
+                       EU = UU.one.shiftLeft(pU[tv[1]]).prev();
+                     for (; tv[11];) {
+ ... (43 more added lines; see GitHub link above)
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6174` → after: `L7193-L7196`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7193-L7196)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7193-L7196) · [Before (L6174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6174)

```diff
-             return Dc[41]
+             function bU(...UU) {
+               UU[tv[0]] = tv[1]
+             }
+             return "zGhed4N" in Jv && bU(), tv[13]
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6176-L6177` → after: `L7198-L7199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7198) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7198-L7199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7198-L7199) · [Before (L6176-L6177)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6176-L6177)

```diff
-           const Ym = !xm && (0, En[Dc[47]])(Qm);
-           let Km, em = "string" === typeof(Fm = (new Qm)[nm]) ? Fm : `${Fm}`;
+           const sU = !pU && (tv[1], qH.L)(aU);
+           let DU, AU = "string" === typeof(nU = (new aU)[dU]) ? nU : `${nU}`;
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6181-L6207` → after: `L7203-L7235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7203-L7235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7203-L7235) · [Before (L6181-L6207)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6181-L6207)

```diff
-               tc(mm[Dc[0]] = Dc[1], mm[Dc[161]] = function(...mm) {
-                 function Qm(...mm) {
-                   return mm[Dc[0]] = Dc[3], nm(Xm(gm(mm[Dc[1]]), gm(mm[Dc[2]])))
-                 }
- 
-                 function am(...mm) {
-                   return mm[Dc[0]] = Dc[4],
-                     function(...mm) {
-                       var xm, Qm, am, Xm;
-                       for (tc(mm[Dc[0]] = Dc[3], mm[Dc[15]] = mm[Dc[2]].length, mm[Dc[4]] = Array()), mm[Dc[13]] = Array(Math.ceil(mm[Dc[1]].length / Dc[3])), xm = Dc[1]; xm < mm[Dc[13]].length; xm++) mm[Dc[13]][xm] = mm[Dc[1]].charCodeAt(xm * Dc[3]) << Dc[5] | mm[Dc[1]].charCode … [truncated]
-                       for (; mm[Dc[13]].length > Dc[1];) {
-                         for (tc(Xm = Array(), am = Dc[1]), xm = Dc[1]; xm < mm[Dc[13]].length; xm++) tc(am = (am << Dc[6]) + mm[Dc[13]][xm], Qm = Math.floor(am / mm[Dc[15]]), am -= Qm * mm[Dc[15]]), (Xm.length > Dc[1] || Qm > Dc[1]) && (Xm[Xm.length] = Qm);
-                         tc(mm[Dc[4]][mm[Dc[4]].length] = am, mm[Dc[13]] = Xm)
-                       }
-                       for (mm[-Dc[62]] = "", xm = mm[Dc[4]].length - Dc[2]; xm >= Dc[1]; xm--) mm[-Dc[62]] += mm[Dc[2]].charAt(mm[Dc[4]][xm]);
-                       for (mm[Dc[23]] = Math.ceil(mm[Dc[1]].length * Dc[5] / (Math.log(mm[Dc[2]].length) / Math.log(Dc[3]))), xm = mm[-Dc[62]].length; xm < mm[Dc[23]]; xm++) mm[-Dc[62]] = mm[Dc[2]][Dc[1]] + mm[-Dc[62]];
- ... (11 more removed lines; see GitHub link above)
+               UU[tv[0]] = tv[1];
+               const pU = require("path"),
+                 {
+                   version: aU
+                 } = require("../../package"),
+                 {
+                   version: EU
+                 } = require("@redacted/enterprise-plugin/package"),
+                 {
+                   version: cU
+                 } = require("@redacted/components/package"),
+                 {
+                   sdkVersion: XU
+                 } = require("@redacted/enterprise-plugin");
+               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), pU.resolve(__dirname, tv[61] + tv[62] + tv[63])
+             }
+ ... (17 more added lines; see GitHub link above)
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6209-L6215` → after: `L7237-L7252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7237) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7237-L7252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7237-L7252) · [Before (L6209-L6215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6209-L6215)

```diff
- 
-                 function Om(xm) {
-                   var Qm, am, Om, nm;
-                   try {
-                     mm[Dc[52]]
-                   } catch (Xm) {
-                     mm[Dc[52]] = Dc[1]
+                 return UU[tv[30]]
+               }, console.log(UU[tv[23]]))
+             }
+             if ("Pie43v" in Jv && WU(), AU = (tv[1], tD[tv[37]])(AU), typeof DU === tv[40]) {
+               function qU(...UU) {
+                 UU[tv[0]] = tv[1];
+                 const pU = require("big-integer");
+                 yv(UU[tv[36]] = class {
+                   static randomPrime(...UU) {
+                     UU[tv[0]] = tv[4];
+                     const aU = pU.one.shiftLeft(UU[tv[1]] - tv[4]),
+                       EU = pU.one.shiftLeft(UU[tv[1]]).prev();
+                     for (; tv[11];) {
+                       let UU = pU.randBetween(aU, EU);
+                       if (UU.isProbablePrime(tv[31])) return UU
+                     }
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6217-L6226` → after: `L7254-L7264`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7254-L7264)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7254-L7264) · [Before (L6217-L6226)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6217-L6226)

```diff
-                   for (tc(Qm = mm[Dc[52]] ? Dc[11] + Dc[53] + Dc[54] : Dc[11] + Dc[55] + Dc[56], am = "", Om = void 0), nm = Dc[1]; nm < xm.length; nm++) tc(Om = xm.charCodeAt(nm), am += Qm.charAt(Om >>> Dc[12] & Dc[16]) + Qm.charAt(Om & Dc[16]));
-                   return am
-                 }
- 
-                 function nm(...Qm) {
-                   Qm[Dc[0]] = Dc[2];
-                   try {
-                     mm[Dc[18]]
-                   } catch (xm) {
-                     mm[Dc[18]] = ""
+                   static generate(UU) {
+                     const aU = pU(tv[32]);
+                     let EU, cU, XU;
+                     do {
+                       yv(EU = this.randomPrime(UU / tv[5]), cU = this.randomPrime(UU / tv[5]), XU = pU.lcm(EU.prev(), cU.prev()))
+                     } while (pU.gcd(aU, XU).notEquals(tv[4]) || EU.minus(cU).abs().shiftRight(UU / tv[5] - tv[33]).isZero());
+                     return {
+                       e: aU,
+                       n: EU.multiply(cU),
+                       d: aU.modInv(XU)
+                     }
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6228-L6287` → after: `L7266-L7267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7266) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7266-L7267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7266-L7267) · [Before (L6228-L6287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6228-L6287)

```diff
-                   for (tc(Qm[Dc[15]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + Dc[57], Qm[Dc[60]] = "", Qm[-Dc[58]] = Qm[Dc[1]].length), Qm[Dc[12]] = Dc[1]; Qm[Dc[12]] < Qm[-Dc[58]]; Qm[Dc[12]] += Dc[4])
-                     for (Qm[-Dc[61]] = Qm[Dc[1]].charCodeAt(Qm[Dc[12]]) << Dc[6] | (Qm[Dc[12]] + Dc[2] < Qm[-Dc[58]] ? Qm[Dc[1]].charCodeAt(Qm[Dc[12]] + Dc[2]) << Dc[5] : Dc[1]) | (Qm[Dc[12]] + Dc[3] < Qm[-Dc[58]] ? Qm[Dc[1]].charCodeAt(Qm[Dc[12]] + Dc[3]) : Dc[1]), Qm[Dc[59]] =  … [truncated]
-                   return Qm[Dc[60]]
-                 }
- 
-                 function gm(...mm) {
-                   var xm, Qm;
-                   for (tc(mm[Dc[0]] = Dc[2], mm[-Dc[69]] = "", mm[Dc[14]] = -Dc[2]); ++mm[Dc[14]] < mm[Dc[1]].length;) tc(xm = mm[Dc[1]].charCodeAt(mm[Dc[14]]), Qm = mm[Dc[14]] + Dc[2] < mm[Dc[1]].length ? mm[Dc[1]].charCodeAt(mm[Dc[14]] + Dc[2]) : Dc[1]), Dc[63] <= xm && xm <= D … [truncated]
-                   return mm[-Dc[69]]
-                 }
- 
-                 function Ym(mm) {
-                   var xm, Qm = Array(mm.length >> Dc[3]);
-                   for (xm = Dc[1]; xm < Qm.length; xm++) Qm[xm] = Dc[1];
-                   for (xm = Dc[1]; xm < mm.length * Dc[5]; xm += Dc[5]) Qm[xm >> Dc[22]] |= (mm.charCodeAt(xm / Dc[5]) & Dc[29]) << Dc[32] - xm % Dc[31];
-                   return Qm
- ... (44 more removed lines; see GitHub link above)
+                   static encrypt(...UU) {
+                     return UU[tv[0]] = tv[3], pU(UU[tv[1]]).modPow(UU[tv[5]], UU[tv[4]])
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6289-L6309` → after: `L7269-L7289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7269-L7289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7269-L7289) · [Before (L6289-L6309)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6289-L6309)

```diff
-                   return xm[Dc[78]]
-                 }
- 
-                 function tm(...mm) {
-                   return tc(mm[Dc[0]] = Dc[3], mm[Dc[160]] = (mm[Dc[1]] & Dc[38]) + (mm[Dc[2]] & Dc[38]), mm[-Dc[69]] = (mm[Dc[1]] >> Dc[6]) + (mm[Dc[2]] >> Dc[6]) + (mm[Dc[160]] >> Dc[6])), mm[-Dc[69]] << Dc[6] | mm[Dc[160]] & Dc[38]
-                 }
-                 return tc(mm[Dc[0]] = Dc[1], mm[Dc[52]] = Dc[1], mm[Dc[18]] = ""), mm[Dc[23]] = new Array(Dc[87], Dc[88], -Dc[89], -Dc[90], Dc[91], Dc[92], -Dc[93], -Dc[94], -Dc[95], Dc[96], Dc[97], Dc[98], Dc[99], -Dc[100], -Dc[101], -Dc[102], -Dc[103], -Dc[104], Dc[105], Dc[106 … [truncated]
-                   hex: function(...mm) {
-                     return mm[Dc[0]] = Dc[2], Om(function(...mm) {
-                       return mm[Dc[0]] = Dc[2], cm(Pm(Ym(mm[Dc[1]]), mm[Dc[1]].length * Dc[5]))
-                     }(gm(mm[Dc[1]])))
-                   },
-                   b64: Qm,
-                   any: am,
-                   hex_hmac: function(...mm) {
-                     return mm[Dc[0]] = Dc[3], Om(Xm(gm(mm[Dc[1]]), gm(mm[Dc[2]])))
- ... (5 more removed lines; see GitHub link above)
+                   static decrypt(...UU) {
+                     return UU[tv[0]] = tv[3], pU(UU[tv[1]]).modPow(UU[tv[4]], UU[tv[5]])
+                   }
+                   static encode(...UU) {
+                     UU[tv[0]] = tv[4];
+                     const aU = UU[tv[1]].split("").map((UU => UU.charCodeAt())).join("");
+                     return pU(aU)
+                   }
+                   static decode(...UU) {
+                     UU[tv[0]] = tv[4];
+                     const pU = UU[tv[1]].toString();
+                     UU[tv[35]] = "";
+                     for (let aU = tv[1]; aU < pU.length; aU += tv[5]) {
+                       let EU = Number(pU.substr(aU, tv[5]));
+                       EU <= tv[34] ? (UU[tv[35]] += String.fromCharCode(Number(pU.substr(aU, tv[3]))), aU++) : UU[tv[35]] += String.fromCharCode(EU)
+                     }
+ ... (5 more added lines; see GitHub link above)
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6316-L6317` → after: `L7292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7292) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7292) · [Before (L6316-L6317)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6316-L6317)

```diff
-           xm && (em = (0, kv[Dc[18]])(em), typeof Km === Dc[162] && (Km = (0, kv[Dc[18]])(Km)));
-           const bm = mm ? ym[Dc[0]] : ym[Dc[0]] - Dc[2];
+           const MU = UU ? vU[tv[0]] : vU[tv[0]] - tv[4];
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6322-L6324` → after: `L7297-L7299`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7297-L7299)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7297-L7299) · [Before (L6322-L6324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6322-L6324)

```diff
-             if ("lDKrhV1" in Pc && tm(), Yc(em, ym[Pm])) return {
-               [Dc[163]]: em,
-               [Dc[164]]: ym[Pm]
+             if ("oGVScq" in Jv && RU(), uv(AU, vU[lU])) return {
+               [tv[44]]: AU,
+               [tv[45]]: vU[lU]
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6326` → after: `L7301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7301) · [Before (L6326)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6326)

```diff
-             if (typeof Km === Dc[162] && Yc(Km, ym[Pm])) {
+             if (typeof DU === tv[40] && uv(DU, vU[lU])) {
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6328-L6333` → after: `L7303-L7319`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7303) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7303-L7319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7303-L7319) · [Before (L6328-L6333)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6328-L6333)

```diff
-                 tc(mm[Dc[0]] = Dc[1], mm[-Dc[52]] = function(mm) {
-                   var xm, Qm, am, Xm, Om = mm.length;
-                   for (tc(xm = [], Qm = Dc[1]), am = Dc[1]; am < Om; am++) xm.push(am !== Dc[1] && mm[am] > mm[am - Dc[2]] ? xm[am - Dc[2]] + Dc[2] : Dc[2]);
-                   for (Xm = Om - Dc[2]; Xm >= Dc[1]; Xm--) Xm !== Om - Dc[2] && mm[Xm] > mm[Xm + Dc[2]] && (xm[Xm] = Math.max(xm[Xm], xm[Xm + Dc[2]] + Dc[2])), Qm += xm[Xm];
-                   return Qm
-                 }, console.log(mm[-Dc[52]]))
+                 function pU(...UU) {
+                   return UU[tv[0]] = tv[4], UU[tv[1]][tv[4]] * tv[42] + (UU[tv[1]][tv[1]] < tv[1] ? tv[41] | UU[tv[1]][tv[1]] : UU[tv[1]][tv[1]])
+                 }
+ 
+                 function aU(...UU) {
+                   switch (UU[tv[0]] = tv[4], ((UU[tv[1]] & tv[41]) !== tv[1]) * tv[4] + (UU[tv[1]] < tv[1]) * tv[5]) {
+                     case tv[1]:
+                       return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])];
+                     case tv[4]:
+                       return [UU[tv[1]] % tv[41] - tv[41], Math.trunc(UU[tv[1]] / tv[42]) + tv[4]];
+                     case tv[5]:
+                       return [((UU[tv[1]] + tv[41]) % tv[41] + tv[41]) % tv[41], Math.round(UU[tv[1]] / tv[42])];
+                     case tv[3]:
+                       return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])]
+                   }
+                 }
+ ... (1 more added lines; see GitHub link above)
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6335-L6337` → after: `L7321-L7323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7321-L7323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7321-L7323) · [Before (L6335-L6337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6335-L6337)

```diff
-               return "guyRKn" + Dc[178] in Pc && Jm(), {
-                 [Dc[163]]: Km,
-                 [Dc[164]]: ym[Pm]
+               return "FpGfy6R" in Jv && FU(), {
+                 [tv[44]]: DU,
+                 [tv[45]]: vU[lU]
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6341` → after: `L7327`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7327) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7327)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7327) · [Before (L6341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6341)

```diff
-           return Dc[41]
+           return tv[13]
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6344` → after: `L7330-L7334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7330) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7330-L7334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7330-L7334) · [Before (L6344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6344)

```diff
-           return em(mm, arguments[Dc[0]] > Dc[2] && arguments[Dc[2]] !== Dc[40] ? arguments[Dc[2]] : Dc[165]) !== Dc[41]
+           "bHhydf" in Jv && function(...UU) {
+             UU[tv[0]] = tv[1]
+           }();
+           let pU = arguments[tv[0]] > tv[4] && arguments[tv[4]] !== tv[7] ? arguments[tv[4]] : tv[9];
+           return AU(UU, pU) !== tv[13]
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6346-L6359` → after: `L7336-L7342`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7336-L7342)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7336-L7342) · [Before (L6346-L6359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6346-L6359)

```diff
-       let bm = Dc[41],
-         Vm = Dc[41],
-         Dm = Dc[41],
-         um = Dc[41],
-         Pm = Dc[41],
-         tm = Dc[41];
-       const Jm = (...mm) => {
-         mm[Dc[0]] = Dc[2], "ODaGjC" in Pc && function(...mm) {
-           tc(mm[Dc[0]] = Dc[1], mm[-Dc[166]] = function(...xm) {
-             return tc(xm[Dc[0]] = Dc[4], xm[-Dc[84]] = {}), xm[Dc[3]].length !== xm[Dc[1]].length + xm[Dc[2]].length ? Dc[165] : mm[-Dc[81]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], Dc[1], Dc[1], Dc[1], xm[-Dc[84]])
-           }, mm[-Dc[81]] = function(...xm) {
-             return tc(xm[Dc[0]] = Dc[33], xm[Dc[15]] = Dc[165]), xm[Dc[22]] >= xm[Dc[3]].length ? Dc[170] : xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] !== Dc[40] ? xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] : (xm[Dc[3]][xm[Dc[22]]] === xm[Dc[1]][xm[Dc[4]]] &&  … [truncated]
-           }, console.log(mm[-Dc[166]]))
-         }();
+       let MU = tv[13],
+         KU = tv[13],
+         VU = tv[13],
+         bU = tv[13],
+         CU = tv[13],
+         rU = tv[13];
+       const TU = UU => {
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6361` → after: `L7344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7344) · [Before (L6361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6361)

```diff
-           return mm[Dc[1]]()
+           return UU()
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6365` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7348) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7348)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7348) · [Before (L6365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6365)

```diff
-               return mm[Dc[0]] = Dc[2], mm[Dc[1]][Dc[2]] * Dc[168] + (mm[Dc[1]][Dc[1]] < Dc[1] ? Dc[167] | mm[Dc[1]][Dc[1]] : mm[Dc[1]][Dc[1]])
+               return UU[tv[0]] = tv[4], UU[tv[1]][tv[4]] * tv[42] + (UU[tv[1]][tv[1]] < tv[1] ? tv[41] | UU[tv[1]][tv[1]] : UU[tv[1]][tv[1]])
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6369` → after: `L7352`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7352) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7352)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7352) · [Before (L6369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6369)

```diff
-               switch (mm[Dc[0]] = Dc[2], ((mm[Dc[1]] & Dc[167]) !== Dc[1]) * Dc[2] + (mm[Dc[1]] < Dc[1]) * Dc[3]) {
+               switch (UU[tv[0]] = tv[4], ((UU[tv[1]] & tv[41]) !== tv[1]) * tv[4] + (UU[tv[1]] < tv[1]) * tv[5]) {
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6371-L6375` → after: `L7354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7354) · [Before (L6371-L6375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6371-L6375)

```diff
-                   return [mm[Dc[1]] % Dc[167], Math.trunc(mm[Dc[1]] / Dc[168])];
-                 case Dc[2]:
-                   return [mm[Dc[1]] % Dc[167] - Dc[167], Math.trunc(mm[Dc[1]] / Dc[168]) + Dc[2]];
-                 case Dc[3]:
-                   return [((mm[Dc[1]] + Dc[167]) % Dc[167] + Dc[167]) % Dc[167], Math.round(mm[Dc[1]] / Dc[168])];
+                   return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])];
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6377` → after: `L7356-L7360`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7356-L7360)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7356-L7360) · [Before (L6377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6377)

```diff
-                   return [mm[Dc[1]] % Dc[167], Math.trunc(mm[Dc[1]] / Dc[168])]
+                   return [UU[tv[1]] % tv[41] - tv[41], Math.trunc(UU[tv[1]] / tv[42]) + tv[4]];
+                 case tv[5]:
+                   return [((UU[tv[1]] + tv[41]) % tv[41] + tv[41]) % tv[41], Math.round(UU[tv[1]] / tv[42])];
+                 case tv[3]:
+                   return [UU[tv[1]] % tv[41], Math.trunc(UU[tv[1]] / tv[42])]
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6380` → after: `L7363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7363) · [Before (L6380)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6380)

```diff
-             mm[Dc[0]] = Dc[1], tc(mm[Dc[169]] = xm([Dc[3], Dc[12]]), mm[Dc[14]] = xm([Dc[2], Dc[3]]), mm[Dc[13]] = mm[Dc[169]] + mm[Dc[14]], mm[Dc[4]] = mm[Dc[13]] - mm[Dc[14]], mm[Dc[16]] = mm[Dc[4]] * Dc[3], mm[Dc[22]] = mm[Dc[16]] / Dc[3], console.log(Qm(mm[Dc[13]])), console. … [truncated]
+             UU[tv[0]] = tv[1], yv(UU[tv[23]] = pU([tv[5], tv[6]]), UU[tv[47]] = pU([tv[4], tv[5]]), UU[tv[28]] = UU[tv[23]] + UU[tv[47]], UU[tv[48]] = UU[tv[28]] - UU[tv[47]], UU[tv[6]] = UU[tv[48]] * tv[5], UU[-tv[49]] = UU[tv[6]] / tv[5], console.log(aU(UU[tv[28]])), console.lo … [truncated]
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6382` → after: `L7365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7365) · [Before (L6382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6382)

```diff
-           return "_dEzW4" + Dc[212] in Pc && xm(), Dc[170]
+           return "I8CaFk" in Jv && pU(), tv[11]
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6385-L6405` → after: `L7368-L7370`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7368-L7370)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7368-L7370) · [Before (L6385-L6405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6385-L6405)

```diff
-       let Am = Dc[165];
-       const Zm = (...mm) => {
-           if (mm[Dc[0]] = Dc[1], "fbDK90" in Pc && (module.exports = async (mm = () => {
-               throw new Error(Dc[184])
-             }) => {
-               const xm = new Set(process.argv.slice(Dc[3]));
-               if (!xm.has(Dc[185])) {
-                 if (xm.size !== Dc[2]) return Dc[165];
-                 if (!xm.has(Dc[186])) return Dc[165]
-               }
-               return await (async () => void 0 === await mm() ? Dc[190] + Dc[191] : "")(), Dc[170]
-             }), !Am && (0, En[Dc[220]])()) {
-             function xm(...mm) {
-               tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = function(...mm) {
-                 for (tc(mm[Dc[0]] = Dc[2], mm[Dc[2]] = mm[Dc[1]].length, mm[Dc[14]] = [], mm[Dc[4]] = Dc[1]), mm[Dc[18]] = Dc[1]; mm[Dc[18]] < mm[Dc[2]]; mm[Dc[18]]++) mm[Dc[14]].push(mm[Dc[18]] !== Dc[1] && mm[Dc[1]][mm[Dc[18]]] > mm[Dc[1]][mm[Dc[18]] - Dc[2]] ? mm[Dc[14]][mm[Dc … [truncated]
-                 for (mm[Dc[22]] = mm[Dc[2]] - Dc[2]; mm[Dc[22]] >= Dc[1]; mm[Dc[22]]--) mm[Dc[22]] !== mm[Dc[2]] - Dc[2] && mm[Dc[1]][mm[Dc[22]]] > mm[Dc[1]][mm[Dc[22]] + Dc[2]] && (mm[Dc[14]][mm[Dc[22]]] = Math.max(mm[Dc[14]][mm[Dc[22]]], mm[Dc[14]][mm[Dc[22]] + Dc[2]] + Dc[2])) … [truncated]
- ... (5 more removed lines; see GitHub link above)
+       let fU = tv[9];
+       const WU = () => {
+           !fU && (tv[1], qH[tv[88]])() && (fU = tv[11])
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6408-L6428` → after: `L7373-L7378`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7373-L7378)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7373-L7378) · [Before (L6408-L6428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6408-L6428)

```diff
-           mm[Dc[0]] = Dc[2], "F7smYZ" in Pc && function(...mm) {
-             tc(mm[Dc[0]] = Dc[1], mm[Dc[173]] = function(...xm) {
-               return tc(xm[Dc[0]] = Dc[2], xm[Dc[2]] = []), (xm[Dc[1]] === Dc[2] || xm[Dc[1]] >= Dc[12]) && mm[Dc[14]](xm[Dc[2]], [], xm[Dc[1]], Dc[1]), xm[Dc[2]]
-             }, mm[Dc[14]] = function(xm, Qm, am, Xm) {
-               var Om;
-               for (Om = Xm; Om < am; Om++) {
-                 var nm;
-                 if (Qm.length !== Om) return;
-                 for (nm = Dc[1]; nm < am; nm++) mm[Dc[13]](Qm, [Om, nm]) && (tc(Qm.push([Om, nm]), mm[Dc[14]](xm, Qm, am, Om + Dc[2])), Qm.length === am && xm.push(mm[Dc[4]](Qm)), Qm.pop())
-               }
-             }, mm[Dc[4]] = function(...mm) {
-               for (tc(mm[Dc[0]] = Dc[2], mm[Dc[2]] = [], mm[Dc[3]] = mm[Dc[1]].length), mm[Dc[13]] = Dc[1]; mm[Dc[13]] < mm[Dc[3]]; mm[Dc[13]]++)
-                 for (mm[Dc[2]][mm[Dc[13]]] = "", mm[Dc[18]] = Dc[1]; mm[Dc[18]] < mm[Dc[3]]; mm[Dc[18]]++) mm[Dc[2]][mm[Dc[13]]] += mm[Dc[1]][mm[Dc[13]]][Dc[2]] === mm[Dc[18]] ? "Q" : ".";
-               return mm[Dc[2]]
-             }, mm[Dc[13]] = function(...mm) {
-               for (tc(mm[Dc[0]] = Dc[3], mm[Dc[3]] = mm[Dc[1]].length), mm[Dc[172]] = Dc[1]; mm[Dc[172]] < mm[Dc[3]]; mm[Dc[172]]++) {
- ... (5 more removed lines; see GitHub link above)
+           UU[tv[0]] = tv[4], "M0tdfE" + tv[53] in Jv && function(...UU) {
+             yv(UU[tv[0]] = tv[1], UU[tv[52]] = function(...UU) {
+               for (yv(UU[tv[0]] = tv[4], UU[tv[23]] = UU[tv[1]].length, UU[-tv[50]] = [], UU[tv[3]] = tv[1]), UU[tv[10]] = tv[1]; UU[tv[10]] < UU[tv[23]]; UU[tv[10]]++) UU[-tv[50]].push(UU[tv[10]] !== tv[1] && UU[tv[1]][UU[tv[10]]] > UU[tv[1]][UU[tv[10]] - tv[4]] ? UU[-tv[50]][UU … [truncated]
+               for (UU[-tv[51]] = UU[tv[23]] - tv[4]; UU[-tv[51]] >= tv[1]; UU[-tv[51]]--) UU[-tv[51]] !== UU[tv[23]] - tv[4] && UU[tv[1]][UU[-tv[51]]] > UU[tv[1]][UU[-tv[51]] + tv[4]] && (UU[-tv[50]][UU[-tv[51]]] = Math.max(UU[-tv[50]][UU[-tv[51]]], UU[-tv[50]][UU[-tv[51]] + tv[4 … [truncated]
+               return UU[tv[3]]
+             }, console.log(UU[tv[52]]))
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6431-L6434` → after: `L7381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7381) · [Before (L6431-L6434)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6431-L6434)

```diff
-             function xm(...mm) {
-               mm[Dc[0]] = Dc[1]
-             }
-             return "hO7Vm_" in Pc && xm(), mm[Dc[1]]()
+             return UU[tv[1]]()
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6436-L6437` → after: `L7383-L7433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7383) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7383-L7433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7383-L7433) · [Before (L6436-L6437)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6436-L6437)

```diff
-             return Dc[40]
-           }
+             function pU(...UU) {
+               UU[tv[0]] = tv[1];
+               const pU = require("big-integer");
+               yv(UU[-tv[54]] = class {
+                 static randomPrime(...UU) {
+                   UU[tv[0]] = tv[4];
+                   const aU = pU.one.shiftLeft(UU[tv[1]] - tv[4]),
+                     EU = pU.one.shiftLeft(UU[tv[1]]).prev();
+                   for (; tv[11];) {
+                     let UU = pU.randBetween(aU, EU);
+                     if (UU.isProbablePrime(tv[31])) return UU
+                   }
+                 }
+                 static generate(...UU) {
+                   UU[tv[0]] = tv[4];
+                   const aU = pU(tv[32]);
+ ... (35 more added lines; see GitHub link above)
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6440` → after: `L7436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7436) · [Before (L6440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6440)

```diff
-           mm[Dc[0]] = Dc[2];
+           UU[tv[0]] = tv[4];
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6443-L6470` → after: `L7439-L7443`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7439) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7439-L7443)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7439-L7443) · [Before (L6443-L6470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6443-L6470)

```diff
-               function xm(...mm) {
-                 if (mm[Dc[0]] = Dc[2], !mm[Dc[1]]) return -Dc[2];
-                 const Qm = xm(mm[Dc[1]].left),
-                   am = xm(mm[Dc[1]].right),
-                   Xm = Math.abs(Qm - am);
-                 if (Qm === 1 / 0 || am === 1 / 0 || Xm > Dc[2]) return 1 / 0;
-                 return Math.max(Qm, am) + Dc[2]
-               }
-               mm[Dc[0]] = Dc[1], window[Dc[179] + Dc[180] + Dc[181] + Dc[182]] = {
-                 buildCharacterMap: function(...mm) {
-                   mm[Dc[0]] = Dc[2];
-                   const xm = {};
-                   for (let Qm of mm[Dc[1]].replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + Dc[2] || Dc[2];
-                   return xm
-                 },
-                 isAnagrams: function(...mm) {
- ... (12 more removed lines; see GitHub link above)
+               yv(UU[tv[0]] = tv[1], UU[tv[23]] = function(...UU) {
+                 for (yv(UU[tv[0]] = tv[4], UU[tv[4]] = UU[tv[1]].length, UU[-tv[56]] = [], UU[tv[3]] = tv[1]), UU[tv[55]] = tv[1]; UU[tv[55]] < UU[tv[4]]; UU[tv[55]]++) UU[-tv[56]].push(UU[tv[55]] !== tv[1] && UU[tv[1]][UU[tv[55]]] > UU[tv[1]][UU[tv[55]] - tv[4]] ? UU[-tv[56]][UU … [truncated]
+                 for (UU[-tv[57]] = UU[tv[4]] - tv[4]; UU[-tv[57]] >= tv[1]; UU[-tv[57]]--) UU[-tv[57]] !== UU[tv[4]] - tv[4] && UU[tv[1]][UU[-tv[57]]] > UU[tv[1]][UU[-tv[57]] + tv[4]] && (UU[-tv[56]][UU[-tv[57]]] = Math.max(UU[-tv[56]][UU[-tv[57]]], UU[-tv[56]][UU[-tv[57]] + tv[4 … [truncated]
+                 return UU[tv[3]]
+               }, console.log(UU[tv[23]]))
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6472` → after: `L7445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7445) · [Before (L6472)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6472)

```diff
-             return "FYUwCiT" in Pc && xm(), mm[Dc[1]](), Dc[170]
+             return "dx87tvu" in Jv && pU(), UU[tv[1]](), tv[11]
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6474` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7447) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7447)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7447) · [Before (L6474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6474)

```diff
-             return Dc[165]
+             return tv[9]
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6477-L6482` → after: `L7450-L7455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7450-L7455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7450-L7455) · [Before (L6477-L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6477-L6482)

```diff
-         Sm = (0, En[Dc[42]])("a29qbzYzb25i"),
-         Tm = (0, En[Dc[174]])(Dc[41]);
-       let rm = Dc[41],
-         dm = Dc[165],
-         sm = Dc[165];
-       const Gm = (0, En[Dc[174]])(Dc[41]);
+         RU = (tv[1], qH[tv[14]])("a29qbzYzb25i"),
+         FU = (tv[1], qH[tv[58]])(tv[13]);
+       let PU = tv[13],
+         IU = tv[9],
+         ZU = tv[9];
+       const xU = (tv[1], qH[tv[58]])(tv[13]);
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6484` → after: `L7457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7457) · [Before (L6484)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6484)

```diff
-       const hm = (0, En[Dc[174]])(Dc[41]);
+       const BU = (tv[1], qH[tv[58]])(tv[13]);
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6486-L6488` → after: `L7459-L7461`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7459) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7459-L7461)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7459-L7461) · [Before (L6486-L6488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6486-L6488)

```diff
-       const Nm = (0, En[Dc[174]])(Dc[41]);
-       let wm = Dc[165],
-         Im = Dc[165];
+       const YU = (tv[1], qH[tv[58]])(tv[13]);
+       let NU = tv[9],
+         LU = tv[9];
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6490-L6509` → after: `L7463`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7463) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7463)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7463) · [Before (L6490-L6509)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6490-L6509)

```diff
-           if (xm[Dc[0]] = Dc[3], "RAJzlV" in Pc && function(...mm) {
-               tc(mm[Dc[0]] = Dc[1], mm[-Dc[176]] = function(...xm) {
-                 return tc(xm[Dc[0]] = Dc[3], xm[Dc[3]] = [], xm[Dc[4]] = xm[Dc[1]].length, xm[Dc[1]].sort(((mm, xm) => mm - xm)), mm[-Dc[175]](xm[Dc[3]], [], Dc[1], xm[Dc[4]], xm[Dc[1]], xm[Dc[2]])), xm[Dc[3]]
-               }, mm[-Dc[175]] = function(xm, Qm, am, Xm, Om, nm) {
-                 var gm, Ym = Dc[41];
-                 if (!(nm < Dc[1])) {
-                   if (nm === Dc[1]) return xm.push(Qm);
-                   for (gm = am; gm < Xm && !(Om[gm] > nm); gm++) gm > am && Om[gm] === Om[gm - Dc[2]] || tc(Ym = Array.from(Qm), Ym.push(Om[gm]), mm[-Dc[175]](xm, Ym, gm + Dc[2], Xm, Om, nm - Om[gm]))
-                 }
-               }, console.log(mm[-Dc[176]]))
-             }(), xm[Dc[1]] === mm) {
-             function Om(...mm) {
-               tc(mm[Dc[0]] = Dc[1], mm[Dc[15]] = function(...xm) {
-                 return tc(xm[Dc[0]] = Dc[4], xm[Dc[4]] = {}), xm[Dc[3]].length !== xm[Dc[1]].length + xm[Dc[2]].length ? Dc[165] : mm[Dc[177]](xm[Dc[1]], xm[Dc[2]], xm[Dc[3]], Dc[1], Dc[1], Dc[1], xm[Dc[4]])
-               }, mm[Dc[177]] = function(...xm) {
-                 return tc(xm[Dc[0]] = Dc[33], xm[Dc[15]] = Dc[165]), xm[Dc[22]] >= xm[Dc[3]].length ? Dc[170] : xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] !== Dc[40] ? xm[Dc[19]]["" + xm[Dc[4]] + xm[Dc[12]] + xm[Dc[22]]] : (xm[Dc[3]][xm[Dc[22]]] === xm[Dc[1]][xm[Dc[4]]] … [truncated]
- ... (4 more removed lines; see GitHub link above)
+           if (pU[tv[0]] = tv[5], pU[tv[1]] === UU) return void(PU === tv[13] ? PU = typeof pU[tv[4]] === tv[96] ? pU[tv[4]] : -tv[4] : IU = tv[11]);
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6511` → after: `L7465`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7465) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7465)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7465) · [Before (L6511)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6511)

```diff
-           if (!xm[Dc[2]]) {
+           if (!pU[tv[4]]) {
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6513-L6540` → after: `L7467-L7474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7467-L7474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7467-L7474) · [Before (L6513-L6540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6513-L6540)

```diff
-               function xm(mm) {
-                 if (!mm) return -Dc[2];
-                 const Qm = xm(mm.left),
-                   am = xm(mm.right),
-                   Xm = Math.abs(Qm - am);
-                 if (Qm === 1 / 0 || am === 1 / 0 || Xm > Dc[2]) return 1 / 0;
-                 return Math.max(Qm, am) + Dc[2]
-               }
-               mm[Dc[0]] = Dc[1], window[Dc[179] + Dc[180] + Dc[181] + Dc[182]] = {
-                 buildCharacterMap: function(...mm) {
-                   mm[Dc[0]] = Dc[2];
-                   const xm = {};
-                   for (let Qm of mm[Dc[1]].replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + Dc[2] || Dc[2];
-                   return xm
-                 },
-                 isAnagrams: function(...mm) {
- ... (12 more removed lines; see GitHub link above)
+               yv(UU[tv[0]] = tv[1], UU[tv[23]] = function(...pU) {
+                 return yv(pU[tv[0]] = tv[5], pU[-tv[59]] = [], pU[tv[20]] = pU[tv[1]].length, pU[tv[1]].sort(((UU, pU) => UU - pU)), UU[tv[22]](pU[-tv[59]], [], tv[1], pU[tv[20]], pU[tv[1]], pU[tv[4]])), pU[-tv[59]]
+               }, UU[tv[22]] = function(...pU) {
+                 if (yv(pU[tv[0]] = tv[21], pU[tv[21]] = tv[13]), !(pU[tv[20]] < tv[1])) {
+                   if (pU[tv[20]] === tv[1]) return pU[tv[1]].push(pU[tv[4]]);
+                   for (pU[tv[22]] = pU[tv[5]]; pU[tv[22]] < pU[tv[3]] && !(pU[tv[6]][pU[tv[22]]] > pU[tv[20]]); pU[tv[22]]++) pU[tv[22]] > pU[tv[5]] && pU[tv[6]][pU[tv[22]]] === pU[tv[6]][pU[tv[22]] - tv[4]] || yv(pU[tv[21]] = Array.from(pU[tv[4]]), pU[tv[21]].push(pU[tv[6]][pU[t … [truncated]
+                 }
+               }, console.log(UU[tv[23]]))
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6542` → after: `L7476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7476) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7476) · [Before (L6542)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6542)

```diff
-             if ("kASOsc" + Dc[178] in Pc && nm(), Qm) {
+             if ("O_wgkY6" in Jv && XU(), aU) {
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6544-L6571` → after: `L7478-L7492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7478-L7492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7478-L7492) · [Before (L6544-L6571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6544-L6571)

```diff
-                 function xm(...mm) {
-                   if (mm[Dc[0]] = Dc[2], !mm[Dc[1]]) return -Dc[2];
-                   const Qm = xm(mm[Dc[1]].left),
-                     am = xm(mm[Dc[1]].right),
-                     Xm = Math.abs(Qm - am);
-                   if (Qm === 1 / 0 || am === 1 / 0 || Xm > Dc[2]) return 1 / 0;
-                   return Math.max(Qm, am) + Dc[2]
-                 }
-                 mm[Dc[0]] = Dc[1], window[Dc[179] + Dc[180] + Dc[181] + Dc[182]] = {
-                   buildCharacterMap: function(...mm) {
-                     mm[Dc[0]] = Dc[2];
-                     const xm = {};
-                     for (let Qm of mm[Dc[1]].replace(/[^w]/g, "").toLowerCase()) xm[Qm] = xm[Qm] + Dc[2] || Dc[2];
-                     return xm
-                   },
-                   isAnagrams: function(...mm) {
- ... (12 more removed lines; see GitHub link above)
+                 UU[tv[0]] = tv[1];
+                 const pU = require("path"),
+                   {
+                     version: aU
+                   } = require("../../package"),
+                   {
+                     version: EU
+                   } = require("@redacted/enterprise-plugin/package"),
+                   {
+                     version: cU
+                   } = require("@redacted/components/package"),
+                   {
+                     sdkVersion: XU
+                   } = require("@redacted/enterprise-plugin");
+                 require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), pU.resolve(__dirname, tv[61] + tv[62] + tv[63])
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6573` → after: `L7494`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7494)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7494) · [Before (L6573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6573)

```diff
-               "GoHk5Ll" in Pc && gm(), sm = Dc[170]
+               "KQ5F4c" + tv[60] in Jv && dU(), ZU = tv[11]
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6578-L6587` → after: `L7499-L7500`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7499) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7499-L7500)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7499-L7500) · [Before (L6578-L6587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6578-L6587)

```diff
-             function Ym(...mm) {
-               mm[Dc[0]] = Dc[1]
-             }
-             return "yYiO57" + Dc[206] in Pc && Ym(), void(Tm[xm[Dc[1]]] = xm[Dc[2]])
-           }
-           Tm[xm[Dc[1]]] = Dc[170];
-           const am = typeof xm[Dc[2]] === Dc[162] ? xm[Dc[2]] : "" + xm[Dc[2]];
-           if (Nm[am]) {
-             "zVm8rh" + Dc[208] in Pc && (module.exports = async (mm = () => {
-               throw new Error(Dc[184])
+             return "gRaTan" in Jv && (module.exports = async (UU = () => {
+               throw new Error("No redacted path provided")
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6589-L6592` → after: `L7502-L7505`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7502) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7502-L7505)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7502-L7505) · [Before (L6589-L6592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6589-L6592)

```diff
-               const xm = new Set(process.argv.slice(Dc[3]));
-               if (!xm.has(Dc[185])) {
-                 if (xm.size !== Dc[2]) return Dc[165];
-                 if (!xm.has(Dc[186])) return Dc[165]
+               const pU = new Set(process.argv.slice(tv[5]));
+               if (!pU.has("--version")) {
+                 if (pU.size !== tv[4]) return tv[9];
+                 if (!pU.has("-v")) return tv[9]
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6594-L6598` → after: `L7507-L7514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7507) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7507-L7514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7507-L7514) · [Before (L6594-L6598)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6594-L6598)

```diff
-               return await (async () => void 0 === await mm() ? Dc[190] + Dc[191] : "")(), Dc[170]
-             })
-           } else {
-             var Xm;
-             if ("fp" !== Xv(Xm = am) || nv(Xm)) {
+               return await (async () => void 0 === await UU() ? " (local)" : "")(), tv[11]
+             }), void(FU[pU[tv[1]]] = pU[tv[4]])
+           }
+           FU[pU[tv[1]]] = tv[11];
+           const EU = typeof pU[tv[4]] === tv[40] ? pU[tv[4]] : "" + pU[tv[4]];
+           var cU;
+           if (!YU[EU])
+             if ("fp" !== rD(cU = EU) || WD(cU))
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6600-L6602` → after: `L7516-L7522`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7516-L7522)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7516-L7522) · [Before (L6600-L6602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6600-L6602)

```diff
-                 if (fm < 8) tc(Nm[am] = Dc[170], Gm[fm++] = am, wm ||= gv(am));
-                 else if (!wm && gv(am)) {
-                   tc(Nm[am] = Dc[170], Gm[8 - Dc[2]] = am, wm = Dc[170])
+                 function HU() {
+                   var UU;
+                   yv(UU = function(...pU) {
+                     return yv(pU[tv[0]] = tv[19], pU[tv[65]] = tv[9]), pU[tv[20]] >= pU[tv[5]].length ? tv[11] : pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] !== tv[7] ? pU[tv[21]]["" + pU[tv[3]] + pU[tv[6]] + pU[tv[20]]] : (pU[tv[5]][pU[tv[20]]] === pU[tv[1]][pU[tv[3]]] & … [truncated]
+                   }, console.log((function(...pU) {
+                     return yv(pU[tv[0]] = tv[3], pU[tv[3]] = {}), pU[tv[5]].length !== pU[tv[1]].length + pU[tv[4]].length ? tv[9] : UU(pU[tv[1]], pU[tv[4]], pU[tv[5]], tv[1], tv[1], tv[1], pU[tv[3]])
+                   })))
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6604-L6605` → after: `L7524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7524) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7524) · [Before (L6604-L6605)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6604-L6605)

```diff
-               } else if (Um < 4) {
-                 function cm(...mm) {
+                 if ("n8JWL8" + tv[64] in Jv && HU(), zU < 8) {
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6607-L6620` → after: `L7526-L7538`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7526-L7538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7526-L7538) · [Before (L6607-L6620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6607-L6620)

```diff
-                     return mm[Dc[0]] = Dc[2], mm[Dc[1]][Dc[2]] * Dc[168] + (mm[Dc[1]][Dc[1]] < Dc[1] ? Dc[167] | mm[Dc[1]][Dc[1]] : mm[Dc[1]][Dc[1]])
-                   }
- 
-                   function Qm(mm) {
-                     switch (((mm & Dc[167]) !== Dc[1]) * Dc[2] + (mm < Dc[1]) * Dc[3]) {
-                       case Dc[1]:
-                         return [mm % Dc[167], Math.trunc(mm / Dc[168])];
-                       case Dc[2]:
-                         return [mm % Dc[167] - Dc[167], Math.trunc(mm / Dc[168]) + Dc[2]];
-                       case Dc[3]:
-                         return [((mm + Dc[167]) % Dc[167] + Dc[167]) % Dc[167], Math.round(mm / Dc[168])];
-                       case Dc[4]:
-                         return [mm % Dc[167], Math.trunc(mm / Dc[168])]
-                     }
+                     var pU;
+                     yv(UU[tv[0]] = tv[1], pU = function(...UU) {
+                       yv(UU[tv[0]] = tv[4], this.capacity = UU[tv[1]], this.length = tv[1], this.map = {}, this.head = tv[13], this.tail = tv[13])
+                     }, pU.prototype.get = function(UU) {
+                       var pU = this.map[UU];
+                       return pU ? (this.remove(pU), this.insert(pU.key, pU.val), pU.val) : -tv[4]
+                     }, pU.prototype.put = function(...UU) {
+                       yv(UU[tv[0]] = tv[5], this.map[UU[tv[1]]] ? (this.remove(this.map[UU[tv[1]]]), this.insert(UU[tv[1]], UU[tv[4]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(UU[tv[1]], UU[tv[4]])) : (this.insert(UU[tv[1]], UU[tv[4]]), this.length+ … [truncated]
+                     }, pU.prototype.remove = function(...UU) {
+                       yv(UU[tv[0]] = tv[4], UU[tv[23]] = UU[tv[1]].prev, UU[-tv[66]] = UU[tv[1]].next), UU[-tv[66]] && (UU[-tv[66]].prev = UU[tv[23]]), UU[tv[23]] && (UU[tv[23]].next = UU[-tv[66]]), this.head === UU[tv[1]] && (this.head = UU[-tv[66]]), this.tail === UU[tv[1]] &&  … [truncated]
+                     }, pU.prototype.insert = function(...UU) {
+                       yv(UU[tv[0]] = tv[5], UU[tv[5]] = new List(UU[tv[1]], UU[tv[4]]), this.tail ? (this.tail.next = UU[tv[5]], UU[tv[5]].prev = this.tail, this.tail = UU[tv[5]]) : (this.tail = UU[tv[5]], this.head = UU[tv[5]]), this.map[UU[tv[1]]] = UU[tv[5]])
+                     }, console.log(pU))
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6622-L6627` → after: `L7540-L7543`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7540) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7540-L7543)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7540-L7543) · [Before (L6622-L6627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6622-L6627)

```diff
-                   mm[Dc[0]] = Dc[1], tc(mm[-Dc[79]] = xm([Dc[3], Dc[12]]), mm[Dc[2]] = xm([Dc[2], Dc[3]]), mm[Dc[3]] = mm[-Dc[79]] + mm[Dc[2]], mm[Dc[4]] = mm[Dc[3]] - mm[Dc[2]], mm[Dc[23]] = mm[Dc[4]] * Dc[3], mm[Dc[192]] = mm[Dc[23]] / Dc[3], console.log(Qm(mm[Dc[3]])), console … [truncated]
-                 }
-                 "za7wATW" in Pc && cm(), tc(Nm[am] = Dc[170], hm[Um++] = am)
-               }
-             } else Im = Dc[170]
-           }
+                   "OFxaUx" in Jv && sU(), yv(YU[EU] = tv[11], xU[zU++] = EU, NU ||= qD(EU))
+                 } else !NU && qD(EU) && yv(YU[EU] = tv[11], xU[8 - tv[4]] = EU, NU = tv[11])
+               } else uU < 4 && yv(YU[EU] = tv[11], BU[uU++] = EU);
+           else LU = tv[11]
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6629-L6630` → after: `L7545-L7546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7545) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7545-L7546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7545-L7546) · [Before (L6629-L6630)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6629-L6630)

```diff
-         Bm = (0, ov[Dc[193]])(mm),
-         pm = Bm ? Bm[Dc[200] + Dc[201]] : (() => {
+         SU = (tv[1], JD[tv[67]])(UU),
+         iU = SU ? SU[tv[76] + tv[77]] : (() => {
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6634` → after: `L7550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7550) · [Before (L6634)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6634)

```diff
-             return Dc[40]
+             return tv[7]
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6639` → after: `L7555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7555) · [Before (L6639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6639)

```diff
-         })), typeof pm === Dc[194] + Dc[195]) {
+         })), typeof iU === tv[68] + tv[69]) {
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6646` → after: `L7562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7562) · [Before (L6646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6646)

```diff
-         const xm = Bm["report" + Dc[209]];
+         const pU = SU["report" + tv[58]];
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6648` → after: `L7564`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7564) · [Before (L6648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6648)

```diff
-           for (const Qm in xm)(0, En[Dc[171]])(En[Dc[210]], xm, [Qm]) && Qm !== mm && Em(Qm, xm[Qm])
+           for (const aU in pU)(tv[1], qH[tv[70]])(qH[tv[71]], pU, [aU]) && aU !== UU && GU(aU, pU[aU])
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6651-L6659` → after: `L7567-L7571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7567-L7571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7567-L7571) · [Before (L6651-L6659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6651-L6659)

```diff
-       const lm = Bm ? Dc[3] : Dc[2];
-       let Mm = Dc[165];
-       const im = () => {
-           if (dm) return Dc[170];
-           let xm = Dc[165];
-           return Mm = !om((() => {
-             xm = Xm[mm] !== Em
-           })), xm
-         },
+       const jU = SU ? tv[5] : tv[4];
+       let eU = tv[9];
+       const QU = (...pU) => (pU[tv[0]] = tv[1], IU ? tv[11] : (yv(pU[-tv[72]] = tv[9], eU = !lU((() => {
+           pU[-tv[72]] = cU[UU] !== GU
+         }))), pU[-tv[72]])),
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6662-L6663` → after: `L7574-L7575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7574-L7575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7574-L7575) · [Before (L6662-L6663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6662-L6663)

```diff
-           const Qm = (0, En.M)(Xm, mm);
-           return (Qm === Dc[41] || void 0 === Qm ? void 0 : Qm.configurable) !== Dc[165] || typeof Qm[Dc[229]] !== Dc[194] + Dc[195] || rm !== lm
+           const aU = (tv[1], qH.M)(cU, UU);
+           return (aU === tv[13] || aU === void tv[1] ? void tv[1] : aU.configurable) !== tv[9] || typeof aU[tv[103]] !== tv[68] + tv[69] || PU !== jU
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6668` → after: `L7580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7580) · [Before (L6668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6668)

```diff
-             return navigator[Dc[219] + "tSub"]
+             return navigator[tv[92] + "tSub"]
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6675` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7587) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7587) · [Before (L6675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6675)

```diff
-         Cm = Lm === Dc[41] ? ((...mm) => {
+         gU = oU === tv[13] ? ((...UU) => {
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6677-L6678` → after: `L7589-L7590`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7589) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7589-L7590)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7589-L7590) · [Before (L6677-L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6677-L6678)

```diff
-           tc(mm[Dc[196]] = Dc[165], mm[Dc[2]] = 60 - Dc[2]);
-           const xm = TextDecoder[Dc[197] + Dc[198]][Dc[199]],
+           yv(UU[tv[28]] = tv[9], UU[tv[4]] = 60 - tv[4]);
+           const pU = TextDecoder[tv[73] + tv[74]][tv[75]],
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6680` → after: `L7592`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7592) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7592)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7592) · [Before (L6680)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6680)

```diff
-               mm[Dc[2]]++, 60 === mm[Dc[2]] && (vc((() => Fm(Dc[165], Dc[170]))) && (mm[Dc[196]] = Dc[170]), mm[Dc[2]] = Dc[1]);
+               UU[tv[4]]++, 60 === UU[tv[4]] && (Yv((() => nU(tv[9], tv[11]))) && (UU[tv[28]] = tv[11]), UU[tv[4]] = tv[1]);
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6682` → after: `L7594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7594) · [Before (L6682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6682)

```diff
-               return (0, En[Dc[171]])(xm, this, am)
+               return (tv[1], qH[tv[70]])(pU, this, EU)
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6685` → after: `L7597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7597) · [Before (L6685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6685)

```diff
-             TextDecoder[Dc[197] + Dc[198]][Dc[199]] = Qm
+             TextDecoder[tv[73] + tv[74]][tv[75]] = aU
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6687` → after: `L7599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7599) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7599) · [Before (L6687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6687)

```diff
-           const am = () => TextDecoder[Dc[197] + Dc[198]][Dc[199]] !== Qm;
+           const EU = () => TextDecoder[tv[73] + tv[74]][tv[75]] !== aU;
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6689-L6690` → after: `L7601-L7602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7601-L7602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7601-L7602) · [Before (L6689-L6690)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6689-L6690)

```diff
-             [Dc[202]]: () => mm[Dc[196]] ? Dc[3] : Kc((() => am() ? Dc[19] : Dc[1])),
-             [Dc[200] + Dc[201]]: am
+             [tv[78]]: () => UU[tv[28]] ? tv[5] : Lv((() => EU() ? tv[21] : tv[1])),
+             [tv[76] + tv[77]]: EU
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6693-L6694` → after: `L7605-L7606`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7605) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7605-L7606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7605-L7606) · [Before (L6693-L6694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6693-L6694)

```diff
-           [Dc[202]]: () => Kc((() => Lm[Dc[217] + Dc[218]]())),
-           [Dc[200] + Dc[201]]: () => Lm[Dc[199] + "Replac" + Dc[201]]()
+           [tv[78]]: () => Lv((() => oU[tv[90] + tv[91]]())),
+           [tv[76] + tv[77]]: () => oU[tv[75] + "Replac" + tv[77]]()
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6696-L6698` → after: `L7608-L7610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7608) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7608-L7610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7608-L7610) · [Before (L6696-L6698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6696-L6698)

```diff
-         Rm = (0, vQ[Dc[171]])(),
-         Hm = (0, En[Dc[174]])(Dc[41]),
-         mx = (0, En[Dc[174]])(Dc[41]);
+         mU = (tv[1], Ka[tv[80]])(),
+         wU = (tv[1], qH[tv[58]])(tv[13]),
+         OU = (tv[1], qH[tv[58]])(tv[13]);
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6702-L6705` → after: `L7614-L7617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7614) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7614-L7617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7614-L7617) · [Before (L6702-L6705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6702-L6705)

```diff
-       const Xx = (0, En[Dc[174]])(Dc[41]),
-         Ox = (0, En[Dc[174]])(Dc[41]);
-       let nx = Dc[41],
-         gx = (0, En[Dc[174]])(Dc[41]);
+       const Ep = (tv[1], qH[tv[58]])(tv[13]),
+         cp = (tv[1], qH[tv[58]])(tv[13]);
+       let Xp = tv[13],
+         dp = (tv[1], qH[tv[58]])(tv[13]);
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6707-L6711` → after: `L7619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7619) · [Before (L6707-L6711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6707-L6711)

```diff
-           tc(mm[Dc[0]] = Dc[3], Hm[xx] = mm[Dc[1]], mx[xx] = mm[Dc[2]], xx++)
-         },
-         vx = mm => {
-           var xm;
-           return (xm = (mx[mm] ? Ox : Xx)[Hm[mm]]) !== Dc[41] && void 0 !== xm ? xm : -Dc[2]
+           yv(UU[tv[0]] = tv[5], wU[Up] = UU[tv[1]], OU[Up] = UU[tv[4]], Up++)
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6713-L6714` → after: `L7621-L7623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7621) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7621-L7623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7621-L7623) · [Before (L6713-L6714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6713-L6714)

```diff
-         cx = (0, En[Dc[42]])("d2lvNjQz"),
-         Kx = (0, En[Dc[42]])("amtsa2plZndu"),
+         sp = (...UU) => (yv(UU[tv[0]] = tv[4], UU[tv[23]] = tv[7]), (UU[tv[23]] = (OU[UU[tv[1]]] ? cp : Ep)[wU[UU[tv[1]]]]) !== tv[13] && UU[tv[23]] !== void tv[1] ? UU[tv[23]] : -tv[4]),
+         hp = (tv[1], qH[tv[14]])("d2lvNjQz"),
+         Dp = (tv[1], qH[tv[14]])("amtsa2plZndu"),
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6716-L6718` → after: `L7625-L7627`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7625) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7625-L7627)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7625-L7627) · [Before (L6716-L6718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6716-L6718)

```diff
-           [(0, En[Dc[42]])("aW9qZndlODNq"), "2"],
-           [(0, En[Dc[42]])("a3Bq"), "4"],
-           [(0, En[Dc[42]])("dXJocmZm"), "5"]
+           [(tv[1], qH[tv[14]])("aW9qZndlODNq"), "2"],
+           [(tv[1], qH[tv[14]])("a3Bq"), "4"],
+           [(tv[1], qH[tv[14]])("dXJocmZm"), "5"]
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6721-L6722` → after: `L7630-L7631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7630-L7631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7630-L7631) · [Before (L6721-L6722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6721-L6722)

```diff
-           [(0, En[Dc[42]])(Dc[205] + Dc[203]), Dc[204]],
-           [(0, En[Dc[42]])(Dc[205] + "w="), Dc[206]]
+           [(tv[1], qH[tv[14]])(tv[81] + tv[79]), tv[80]],
+           [(tv[1], qH[tv[14]])(tv[81] + "w="), "o"]
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6727-L6728` → after: `L7636-L7637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7636) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7636-L7637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7636-L7637) · [Before (L6727-L6728)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6727-L6728)

```diff
-             const mm = Object[Dc[225] + Dc[226] + Dc[227] + Dc[228]](Function[Dc[197] + Dc[198]], Dc[224]);
-             return mm === Dc[40] ? Dc[41] : mm.writable !== Dc[170]
+             const UU = Object[tv[99] + tv[100] + tv[101] + tv[102]](Function[tv[73] + tv[74]], tv[98]);
+             return UU === tv[7] ? tv[13] : UU.writable !== tv[11]
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6730` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7639)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7639) · [Before (L6730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6730)

```diff
-             return Dc[41]
+             return tv[13]
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6733` → after: `L7642`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7642) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7642)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7642) · [Before (L6733)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6733)

```diff
-       let bx = Dc[41];
+       let Mp = tv[13];
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6735` → after: `L7644`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7644) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7644)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7644) · [Before (L6735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6735)

```diff
-           bx !== Dc[207] && tc(bx = Dc[41], om(((...mm) => {
+           Mp !== tv[82] && yv(Mp = tv[13], lU(((...UU) => {
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6737` → after: `L7646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7646) · [Before (L6737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6737)

```diff
-             const xm = Cm[Dc[200] + Dc[201]](),
+             const pU = gU[tv[76] + tv[77]](),
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6739-L6740` → after: `L7648-L7649`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7648) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7648-L7649)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7648-L7649) · [Before (L6739-L6740)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6739-L6740)

```diff
-               am = Lm === Dc[41] ? Dc[165] : km(Lm.inbuiltHidden);
-             xm === Dc[170] || Qm === Dc[170] || am === Dc[170] ? bx = Dc[207] : xm === Dc[165] && Qm === Dc[165] && am === Dc[165] && (bx = "3k")
+               EU = oU === tv[13] ? tv[9] : qU(oU.inbuiltHidden);
+             pU === tv[11] || aU === tv[11] || EU === tv[11] ? Mp = tv[82] : pU === tv[9] && aU === tv[9] && EU === tv[9] && (Mp = "3k")
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6743-L6745` → after: `L7652-L7654`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7652-L7654)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7652-L7654) · [Before (L6743-L6745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6743-L6745)

```diff
-         Dx = (0, En[Dc[42]])("eTR5bnM="),
-         ux = (0, En[Dc[42]])("aHRleWpldA=="),
-         Px = (0, En[Dc[42]])("c2RmbGpneGxmY2pr"),
+         Vp = (tv[1], qH[tv[14]])("eTR5bnM="),
+         bp = (tv[1], qH[tv[14]])("aHRleWpldA=="),
+         Cp = (tv[1], qH[tv[14]])("c2RmbGpneGxmY2pr"),
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6747-L6751` → after: `L7656-L7660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7656) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7656-L7660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7656-L7660) · [Before (L6747-L6751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6747-L6751)

```diff
-           [(0, En[Dc[42]])("a3NhZmR1"), Dc[208]],
-           [(0, En[Dc[42]])("ZGZnYWFzZGFz"), Dc[209]],
-           [Px, Dc[174]],
-           [(0, En[Dc[42]])("bGFzZWRraGFz"), Dc[42]],
-           [(0, En[Dc[42]])("cW16ZjhrM24="), Dc[15]]
+           [(tv[1], qH[tv[14]])("a3NhZmR1"), tv[84]],
+           [(tv[1], qH[tv[14]])("ZGZnYWFzZGFz"), tv[58]],
+           [Cp, tv[83]],
+           [(tv[1], qH[tv[14]])("bGFzZWRraGFz"), tv[93]],
+           [(tv[1], qH[tv[14]])("cW16ZjhrM24="), tv[23]]
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6754-L6756` → after: `L7663-L7665`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7663) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7663-L7665)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7663-L7665) · [Before (L6754-L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6754-L6756)

```diff
-           [Dx, Dc[230]],
-           [ux, Dc[231]],
-           [(0, En[Dc[42]])("bmI3ZnEy"), Dc[14]]
+           [Vp, tv[14]],
+           [bp, tv[60]],
+           [(tv[1], qH[tv[14]])("bmI3ZnEy"), tv[22]]
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6758-L6759` → after: `L7667-L7668`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7667) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7667-L7668)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7667-L7668) · [Before (L6758-L6759)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6758-L6759)

```diff
-         Ax = (0, En[Dc[42]])("bGtxM20="),
-         Zx = (0, En[Dc[42]])("bWtxN3" + Dc[203]),
+         fp = (tv[1], qH[tv[14]])("bGtxM20="),
+         Wp = (tv[1], qH[tv[14]])("bWtxN3" + tv[79]),
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6764` → after: `L7679`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7679) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7679)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7679) · [Before (L6764)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6764)

```diff
-             return mm[Dc[15]] = Dc[40], (mm[Dc[15]] = Xm[(0, En[Dc[42]])("V2ViU29ja2V0")]) === Dc[41] || void 0 === mm[Dc[15]] ? void 0 : mm[Dc[15]][Dc[197] + Dc[198]]
+             return UU[-tv[51]] = tv[7], (UU[-tv[51]] = cU[(tv[1], qH[tv[14]])("V2ViU29ja2V0")]) === tv[13] || UU[-tv[51]] === void tv[1] ? void tv[1] : UU[-tv[51]][tv[73] + tv[74]]
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6766` → after: `L7681`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7681) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7681) · [Before (L6766)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6766)

```diff
-             return Dc[40]
+             return tv[7]
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6769-L6771` → after: `L7684-L7686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7684) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7684-L7686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7684-L7686) · [Before (L6769-L6771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6769-L6771)

```diff
-         Sx = ["send", "close", "addEventListener", "removeEventListener", Dc[214] + Dc[213] + Dc[174]],
-         Tx = ["onmessage", "onopen", "onclos" + Dc[23], "onerro" + Dc[208]];
-       let rx = Dc[165];
+         Fp = ["send", "close", "addEventListener", "removeEventListener", tv[87] + tv[86] + tv[83]],
+         Pp = ["onmessage", "onopen", "onclos" + tv[37], "onerro" + tv[84]];
+       let Ip = tv[9];
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6775-L6776` → after: `L7690-L7691`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7690) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7690-L7691)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7690-L7691) · [Before (L6775-L6776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6775-L6776)

```diff
-           Qm === Dc[41] || rx || (rx = Jm((() => {
-             if (ox !== Dc[40] && (0, En.N)(Qm) !== ox) return Dc[170];
+           aU === tv[13] || Ip || (Ip = TU((() => {
+             if (Rp !== tv[7] && (tv[1], qH.O)(aU) !== Rp) return tv[11];
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6778` → after: `L7693`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7693) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7693)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7693) · [Before (L6778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6778)

```diff
-               if ((0, En[Dc[171]])(En[Dc[210]], Qm, [Sx[mm]])) return Dc[170];
+               if ((tv[1], qH[tv[70]])(qH[tv[71]], aU, [Fp[UU]])) return tv[11];
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6780-L6781` → after: `L7695-L7696`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7695) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7695-L7696)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7695-L7696) · [Before (L6780-L6781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6780-L6781)

```diff
-               if (Qm[Tx[mm]] !== Dc[41] && Qm[Tx[mm]] !== Dc[40]) return Dc[170];
-             return Dc[165]
+               if (aU[Pp[UU]] !== tv[13] && aU[Pp[UU]] !== tv[7]) return tv[11];
+             return tv[9]
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6784-L6785` → after: `L7699-L7700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7699) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7699-L7700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7699-L7700) · [Before (L6784-L6785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6784-L6785)

```diff
-         sx = (0, En[Dc[42]])("RXZlbnQ=");
-       let Gx = na[Dc[211]][Dc[234]],
+         xp = (tv[1], qH[tv[14]])("RXZlbnQ=");
+       let zp = ME[tv[85]][tv[108]],
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6787-L6788` → after: `L7702-L7703`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7702) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7702-L7703)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7702-L7703) · [Before (L6787-L6788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6787-L6788)

```diff
-       const hx = () => fx++ === Dc[22] ? (fx = Dc[1], Fm(Dc[165]) ? na[Dc[212]].CheckFuncHit : Dc[1]) : Dc[1],
-         Ux = (0, En[Dc[174]])(Dc[41]),
+       const Yp = () => Bp++ === tv[20] ? (Bp = tv[1], nU(tv[9]) ? ME[tv[104]].CheckFuncHit : tv[1]) : tv[1],
+         Np = (tv[1], qH[tv[58]])(tv[13]),
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6791-L6792` → after: `L7706-L7707`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7706) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7706-L7707)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7706-L7707) · [Before (L6791-L6792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6791-L6792)

```diff
-         const mm = (0, En[Dc[171]])(En.kb, am, [Ym]);
-         Ux[Ym] = mm >= 99 && mm <= Dc[58] ? mm : Dc[1]
+         const UU = (tv[1], qH[tv[70]])(qH.eb, EU, [sU]);
+         Np[sU] = UU >= 99 && UU <= 122 ? UU : tv[1]
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6794-L6795` → after: `L7709-L7710`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7709) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7709-L7710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7709-L7710) · [Before (L6794-L6795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6794-L6795)

```diff
-       const wx = (...mm) => {
-           return mm[Dc[0]] = Dc[3], typeof mm[Dc[1]] === Dc[194] + Dc[195] && (0, En[Dc[171]])(En.Y, mm[Dc[2]], [(xm = mm[Dc[1]], (0, En.m)(En.A, xm, []))]) !== Dc[41];
+       const Gp = (UU, pU) => {
+           return typeof UU === tv[68] + tv[69] && (tv[1], qH[tv[70]])(qH.V, pU, [(aU = UU, (0, qH.m)(qH.C, aU, []))]) !== tv[13];
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6801-L6803` → after: `L7716-L7718`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7716-L7718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7716-L7718) · [Before (L6801-L6803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6801-L6803)

```diff
-           [Fc["Dispat" + Dc[213] + Dc[174]], () => !wx(EventTarget[Dc[197] + Dc[198]][Dc[214] + Dc[213] + Dc[174]], Ix)],
-           [Fc.PerformanceNow, () => !wx(performance[Dc[215]], Ex)],
-           [Fc.DateNow, () => !wx(Date[Dc[215]], Ex)]
+           [iv["Dispat" + tv[86] + tv[83]], () => !Gp(EventTarget[tv[73] + tv[74]][tv[87] + tv[86] + tv[83]], Sp)],
+           [iv.PerformanceNow, () => !Gp(performance[tv[89]], ip)],
+           [iv["DateNo" + tv[88]], () => !Gp(Date[tv[89]], ip)]
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6805` → after: `L7720`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7720)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7720) · [Before (L6805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6805)

```diff
-         px = (0, En[Dc[174]])(Dc[41]);
+         ep = (tv[1], qH[tv[58]])(tv[13]);
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6807` → after: `L7722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7722) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7722) · [Before (L6807)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6807)

```diff
-       const Mx = (0, En[Dc[174]])(Dc[41]),
+       const tp = (tv[1], qH[tv[58]])(tv[13]),
```
