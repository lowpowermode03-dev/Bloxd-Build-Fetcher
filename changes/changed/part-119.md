# Changed — Bundle Modifications Report (Part 119 / 210)

- **Updated at**: `2027-01-01T01:02 JST`
- **Part**: `119 / 210` (**244** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 118](part-118.md) · [Part 120 →](part-120.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (637 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 272. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2732-L2736` → after: `L2818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2818) · [Before (L2732-L2736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2732-L2736)

```diff
-       return "system" === (null === (xm = mm[0]) || void 0 === xm ? void 0 : xm.role) ? function(mm) {
-         let xm = 2166136261;
-         for (let Qm = 0; Qm < mm.length; Qm++) xm ^= mm.charCodeAt(Qm), xm = Math.imul(xm, 16777619);
-         return (xm >>> 0).toString(16).padStart(8, "0")
-       }(mm[0].content.split("\n\n## ")[0]) : ""
+       return "system" === (null === (pU = UU[0]) || void 0 === pU ? void 0 : pU.role) ? oU(UU[0].content.split("\n\n## ")[0]) : ""
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2751` → after: `L2833`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2833) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2833)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2833) · [Before (L2751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2751)

```diff
-         clientVersion: String(Mm.c),
+         clientVersion: String(gU.b),
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2755` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2837) · [Before (L2755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2755)

```diff
-         safetyScores: null !== (Xm = xm.safetyScores) && void 0 !== Xm ? Xm : []
+         safetyScores: null !== (cU = pU.safetyScores) && void 0 !== cU ? cU : []
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2768` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2854) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2854)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2854) · [Before (L2768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2768)

```diff
-         this.report = mm, this.chatId = (0, im.d)(12), this.open = new Map
+         this.report = UU, this.chatId = (0, mU.c)(12), this.open = new Map
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2799-L2801` → after: `L2885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2885) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2885) · [Before (L2799-L2801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2799-L2801)

```diff
-         (function(mm) {
-           return (new TextEncoder).encode(JSON.stringify(mm)).length <= pm
-         })(mm) && this.report(mm)
+         Up(UU) && this.report(UU)
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2812-L2818` → after: `L2896`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2896) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2896)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2896) · [Before (L2812-L2818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2812-L2818)

```diff
-         "yes" === xm ? await xx([mm]) : null === xm && null !== Qm && function(mm, xm) {
-           Rm || (Rm = !0, Um.subscribe(mx));
-           Lm.push({
-             player: mm,
-             report: xm
-           }), Lm.length > Cm && Lm.shift()
-         }(Qm, mm)
+         "yes" === pU ? await hp([UU]) : null === pU && null !== aU && Hp(aU, UU)
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2830` → after: `L2915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2915) · [Before (L2830)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2830)

```diff
-       const xm = Promise.resolve().then((() => Qm(55384)));
+       const pU = Promise.resolve().then((() => aU(56050)));
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2840-L2843` → after: `L2925-L2928`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2925) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2925-L2928)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2925-L2928) · [Before (L2840-L2843)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2840-L2843)

```diff
-     var Qx = Qm(55395),
-       ax = Qm(433),
-       Xx = Qm(55384),
-       Ox = Qm(55420);
+     var Dp = aU(56061),
+       vp = aU(434),
+       Ap = aU(56050),
+       np = aU(56091);
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2856` → after: `L2941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2941) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2941) · [Before (L2856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2856)

```diff
-       const am = mm => new Gm.e("unavailable", Qm ? `${mm} ${Qm}` : mm);
+       const EU = UU => new NU.e("unavailable", aU ? `${UU} ${aU}` : UU);
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2859` → after: `L2944`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2944) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2944) · [Before (L2859)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2859)

```diff
-           const mm = xm ? (0, Ox.l)(xm) : null;
+           const UU = pU ? (0, np.k)(pU) : null;
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2867` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2952) · [Before (L2867)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2867)

```diff
-           return xm ? am((0, Ox.i)(xm)) : new Gm.e("tooLarge");
+           return pU ? EU((0, np.h)(pU)) : new NU.e("tooLarge");
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2875` → after: `L2960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2960) · [Before (L2875)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2875)

```diff
-       if ((0, Ym.j)(xm)) return {
+       if ((0, sU.n)(pU)) return {
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2881` → after: `L2966`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2966)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L2966) · [Before (L2881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2881)

```diff
-         if (am instanceof ax.d && 413 === am.httpCode) return {
+         if (EU instanceof vp.c && 413 === EU.httpCode) return {
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2899-L2902` → after: `L3086-L3089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3086) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3086-L3089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3086-L3089) · [Before (L2899-L2902)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2899-L2902)

```diff
-     var Kx = Qm(55427),
-       yx = Qm(55435),
-       ex = Qm(8612),
-       Fx = Qm(55310);
+     var Tp = aU(56099),
+       fp = aU(56106),
+       Wp = aU(8745),
+       qp = aU(55970);
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2973` → after: `L3160`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3160) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3160)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3160) · [Before (L2973)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2973)

```diff
-       return mm.length > 4 && mm.endsWith("ies") ? `${mm.slice(0,-3)}y` : mm.length > 3 && mm.endsWith("s") && !mm.endsWith("ss") ? mm.slice(0, -1) : mm
+       return UU.length > 4 && UU.endsWith("ies") ? `${UU.slice(0,-3)}y` : UU.length > 3 && UU.endsWith("s") && !UU.endsWith("ss") ? UU.slice(0, -1) : UU
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2989` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3176) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3176)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3176) · [Before (L2989)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2989)

```diff
-         Xm = Jx(xm ? mm : (0, ex.v)(mm, /require(?=\s*\(\s*["'`](?:\.\.?\/|@plugins\/))/g, ex.n, (() => "projectRequire"))),
+         cU = xp(pU ? UU : (0, Wp.x)(UU, /require(?=\s*\(\s*["'`](?:\.\.?\/|@plugins\/))/g, Wp.n, (() => "projectRequire"))),
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2992` → after: `L3179`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3179) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3179) · [Before (L2992)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L2992)

```diff
-         for (const Xm of (0, ex.e)(mm, /(global|window|document|process|require)\b\s*[.([]/g, ex.n)) am.has(Xm[1]) || Om.has(Xm[1]) || (am.add(Xm[1]), Qm.push(`Line ${xm+1} uses "${Xm[1]}", which World Code doesn't have, so it throws there. Callbacks need no export: function onPl … [truncated]
+         for (const cU of (0, Wp.e)(UU, /(global|window|document|process|require)\b\s*[.([]/g, Wp.n)) EU.has(cU[1]) || XU.has(cU[1]) || (EU.add(cU[1]), aU.push(`Line ${pU+1} uses "${cU[1]}", which World Code doesn't have, so it throws there. Callbacks need no export: function onPl … [truncated]
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3007` → after: `L3194`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3194) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3194) · [Before (L3007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3007)

```diff
-         const Fm = [null !== (Om = xm[am - 2]) && void 0 !== Om ? Om : "", null !== (nm = xm[am - 1]) && void 0 !== nm ? nm : "", mm.slice(0, cm)].join(" ");
+         const nU = [null !== (XU = pU[EU - 2]) && void 0 !== XU ? XU : "", null !== (dU = pU[EU - 1]) && void 0 !== dU ? dU : "", UU.slice(0, hU)].join(" ");
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3009-L3010` → after: `L3196-L3197`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3196) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3196-L3197)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3196-L3197) · [Before (L3009-L3010)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3009-L3010)

```diff
-         const bm = null !== (gm = null === (Ym = /api\.setCurrency\(\s*[^,]+,\s*["']([^"']+)["']/.exec(ym)) || void 0 === Ym ? void 0 : Ym[1]) && void 0 !== gm ? gm : "coins";
-         Qm.push(`Line ${am+1} sets the saved "${bm}" back to ${em} each time it runs, so a player who rejoins loses what they had. Set it only when api.getCurrencyAmount(playerId, "${bm}") is null.`)
+         const MU = null !== (HU = null === (sU = /api\.setCurrency\(\s*[^,]+,\s*["']([^"']+)["']/.exec(vU)) || void 0 === sU ? void 0 : sU[1]) && void 0 !== HU ? HU : "coins";
+         aU.push(`Line ${EU+1} sets the saved "${MU}" back to ${AU} each time it runs, so a player who rejoins loses what they had. Set it only when api.getCurrencyAmount(playerId, "${MU}") is null.`)
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3016` → after: `L3229`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3229) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3229) · [Before (L3016)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3016)

```diff
-       const am = null !== (xm = null === (Qm = mm.split("### Parameters:")[1]) || void 0 === Qm ? void 0 : Qm.split("###")[0]) && void 0 !== xm ? xm : "",
+       const EU = null !== (pU = null === (aU = UU.split("### Parameters:")[1]) || void 0 === aU ? void 0 : aU.split("###")[0]) && void 0 !== pU ? pU : "",
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3064-L3066` → after: `L3277-L3292`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3277) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3277-L3292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3277-L3292) · [Before (L3064-L3066)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3064-L3066)

```diff
-         Xm = `\\((?:[^()]*[\\s,])?${am}(?![\\w$])[^()]*\\)`,
-         Om = new RegExp(`(?:const|let|var)\\s+${am}(?![\\w$])|${am}\\s*(?:\\+?=(?![=>])|=>)|${Xm}\\s*=>|function\\s*[\\w$]*\\s*${Xm}`, "g");
-       return 1 === (0, ex.e)(mm, Om, ex.n).length ? null === (Qm = new RegExp(`\\b(?:const|let|var)\\s+${am}\\s*=\\s*${Sx}\\s*(?:;|//|$)`, "m").exec(mm)) || void 0 === Qm ? void 0 : Qm[1] : void 0
+         cU = `\\((?:[^()]*[\\s,])?${EU}(?![\\w$])[^()]*\\)`,
+         XU = new RegExp(`(?:const|let|var)\\s+${EU}(?![\\w$])|${EU}\\s*(?:\\+?=(?![=>])|=>)|${cU}\\s*=>|function\\s*[\\w$]*\\s*${cU}`, "g");
+       return 1 === (0, Wp.e)(UU, XU, Wp.n).length ? null === (aU = new RegExp(`\\b(?:const|let|var)\\s+${EU}\\s*=\\s*${Sp}\\s*(?:;|//|$)`, "m").exec(UU)) || void 0 === aU ? void 0 : aU[1] : void 0
+     }
+ 
+     function ep(UU) {
+       const pU = UU.split("\n").slice(1).map((UU => UU.trim())).find((UU => "" !== UU && !UU.startsWith("#") && !UU.startsWith("|") && !UU.startsWith("**") && !UU.startsWith("```")));
+       if (!pU) return "";
+       const aU = pU.search(/\.\s/),
+         EU = -1 === aU ? pU : pU.slice(0, aU + 1);
+       return EU.length > 110 ? `${EU.slice(0,107)}...` : EU
+     }
+ 
+     function Qp(UU) {
+       var pU, aU;
+       return null !== (pU = null === (aU = /\*\*Type:\*\*\s*`([^`]+)`/.exec(UU)) || void 0 === aU ? void 0 : aU[1]) && void 0 !== pU ? pU : ""
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3071-L3216` → after: `L3297-L3314`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3297-L3314)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3297-L3314) · [Before (L3071-L3216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3071-L3216)

```diff
-       const Xm = function(mm) {
-         const xm = mm.split("\n").slice(1).map((mm => mm.trim())).find((mm => "" !== mm && !mm.startsWith("#") && !mm.startsWith("|") && !mm.startsWith("**") && !mm.startsWith("```")));
-         if (!xm) return "";
-         const Qm = xm.search(/\.\s/),
-           am = -1 === Qm ? xm : xm.slice(0, Qm + 1);
-         return am.length > 110 ? `${am.slice(0,107)}...` : am
-       }(Qm);
-       return am = "api" === mm ? `api.${xm}(${ox(Qm).join(", ")})${Xm?` \u2014 ${Xm}`:""}` : "callback" === mm ? `${xm}(${ox(Qm).join(", ")})${Xm?` \u2014 ${Xm}`:""}` : "clientOption" === mm ? `${xm}: ${function(mm){var xm,Qm;return null!==(xm=null===(Qm=/\*\*Type:\*\*\s*`([^`]+) … [truncated]
-       Did you mean $ {
-         xm.map((mm => `"${mm}"`)).join(" or ")
-       } ? `:`
-       The closest name is "${xm[0]}", which may be something
-       else.
-       `}function hx(mm){return mm.split("\n").slice(1).map((mm=>mm.replace(/\s*\[[A-Z]+(?:,[A-Z]+)*\]\s*$/,"").trim())).filter((mm=>""!==mm&&!mm.startsWith("#")))}class Ux{constructor(mm){this.sections=void 0,this.mobTypes=void 0,this.byName=new Map,this.itemAndBlockNames=void 0, … [truncated]
-       # # $ {
-         am
- ... (130 more removed lines; see GitHub link above)
+       const cU = ep(aU);
+       return EU = "api" === UU ? `api.${pU}(${Gp(aU).join(", ")})${cU?` \u2014 ${cU}`:""}` : "callback" === UU ? `${pU}(${Gp(aU).join(", ")})${cU?` \u2014 ${cU}`:""}` : "clientOption" === UU ? `${pU}: ${Qp(aU)}${cU?` \u2014 ${cU}`:""}` : pU, {
+         kind: UU,
+         name: pU,
+         text: aU,
+         line: EU,
+         nameWords: Ip(pU),
+         textWords: Ip(aU)
+       }
+     }
+ 
+     function Jp(UU) {
+       return UU.toLowerCase().split(/[^a-z0-9]+/).filter((UU => "" !== UU && "of" !== UU && "the" !== UU)).sort().join(" ")
+     }
+     const yp = new Set(["block", "item"]);
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3218-L3241` → after: `L3316-L3363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3316-L3363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3316-L3363) · [Before (L3218-L3241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3218-L3241)

```diff
-         isSure: 1 === xm.length,
-         isDecided: !0
-       } : am.names.length > 0 || am.isDecided ? am : {
-         names: Qm.length <= 2 ? Qm : [],
-         isSure: 1 === Qm.length,
-         isDecided: !1
-       };
-     return `"${mm}" isn't a block or item name, so comparing a block with it is never true.${fx(Xm)}`
-   }))
- }
- madeUpStopValues(mm) {
-   const xm = new Set;
-   for (const {
-       name: Qm,
-       body: am
-     }
- ... (8 more removed lines; see GitHub link above)
+         isSure: aU
+       } = UU;
+       return 0 === pU.length ? "" : 1 !== pU.length || aU ? ` Did you mean ${pU.map((UU=>`"${UU}"`)).join(" or ")}?` : ` The closest name is "${pU[0]}", which may be something else.`
+     }
+ 
+     function op(UU) {
+       return UU.split("\n").slice(1).map((UU => UU.replace(/\s*\[[A-Z]+(?:,[A-Z]+)*\]\s*$/, "").trim())).filter((UU => "" !== UU && !UU.startsWith("#")))
+     }
+ 
+     function gp(UU) {
+       var pU, aU;
+       const EU = null !== (pU = null === (aU = UU.split("## Mob Variations")[1]) || void 0 === aU ? void 0 : aU.split("```")[1]) && void 0 !== pU ? pU : "",
+         cU = [];
+       for (const XU of EU.split("\n")) {
+         const UU = /^([A-Z][\w ]*?):\s*"/.exec(XU.trim());
+         UU && cU.push(UU[1])
+ ... (32 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3243-L3746` → after: `L3365-L3397`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3365-L3397)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3365-L3397) · [Before (L3243-L3746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3243-L3746)

```diff
-       }))
-     }(mm)) {
-     const mm = this.byName.get(Qm);
-     if ("callback" === (null === mm || void 0 === mm ? void 0 : mm.kind))
-       for (const Xm of am.matchAll(/\breturn\s+["']((?:[Pp]revent|[Cc]ancel|[Ss]top|[Bb]lock|[Dd]eny)\w*)["']/g)) {
-         const am = Xm[1];
-         if (mm.text.includes(`"${am}"`)) continue;
-         const Om = [...new Set([...mm.text.matchAll(/Return "(prevent[A-Za-z]*)"/g)].map((mm => mm[1])))],
-           nm = Om.length > 0 ? `Did you mean ${Om.map((mm=>`"${mm}"`)).join(" or ")}?` : /Return false/i.test(mm.text) ? `To stop it, return false instead of "${am}".` : "Check the Docs for what it can return.";
-         xm.add(`${Qm} can't use "${am}" to stop anything. ${nm}`)
-       }
-   }
-   return [...xm]
- }
- codeWarnings(mm) {
-   let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
- ... (488 more removed lines; see GitHub link above)
+         this.itemAndBlockNames = [...new Set([...op(UU.itemNames), ...op(UU.blockNames)])], this.blockNames = new Set(op(UU.blockNames)), this.namesByLowerCase = new Map(this.itemAndBlockNames.map((UU => [UU.toLowerCase(), UU]))), this.mobTypes = gp(UU.mobSettings)
+       }
+       index(UU) {
+         return this.sections.filter((pU => pU.kind === UU)).map((UU => UU.line)).join("\n")
+       }
+       callbackNames() {
+         return this.sections.filter((UU => "callback" === UU.kind)).map((UU => UU.name))
+       }
+       get(UU) {
+         return this.byName.get(UU)
+       }
+       unprefixedApiCalls(UU) {
+         const pU = xp(UU),
+           aU = pU.join("\n"),
+           EU = new Set([...aU.matchAll(/\b(?:function\s+|(?:const|let|var)\s+)([\w$]+)|^([\w$]+)\s*=/gm)].map((UU => {
+             var pU;
+ ... (17 more added lines; see GitHub link above)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3748-L3756` → after: `L3399-L3431`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3399-L3431)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3399-L3431) · [Before (L3748-L3756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3748-L3756)

```diff
-           const Qm = (null === (xm = Lx.p.activeKey()) || void 0 === xm ? void 0 : xm.id) === mm.id,
-             am = Ym(mm.id);
-           Km({
-             name: (0, Lx.i)(mm, !0),
-             label: (0, zx.m)(mm.provider, mm.baseUrl, !0),
-             keyPage: zx.A[mm.provider].keyPage,
-             wasInUse: Qm,
-             undo: am
-           })
+           return "api" !== (null === (pU = this.byName.get(UU)) || void 0 === pU ? void 0 : pU.kind)
+         })).map((UU => {
+           const pU = this.find(UU.replace(/([a-z])([A-Z])/g, "$1 $2"), "", 20).filter((UU => "api" === UU.kind)).slice(0, 2).map((UU => `api.${UU.name}`));
+           return `api.${UU} doesn't exist.${pU.length?` Did you mean ${pU.join(" or ")}?`:""}`
+         }))
+       }
+       unknownItemNames(UU) {
+         const pU = new Set([...this.itemAndBlockNames, "Air"]),
+           aU = new Set;
+         for (const EU of UU.matchAll(/\bapi\.([A-Za-z_$][\w$]*)\(/g)) {
+           const cU = this.byName.get(EU[1]);
+           if ("api" !== (null === cU || void 0 === cU ? void 0 : cU.kind)) continue;
+           const XU = Lp(cU.text).map((UU => {
+               let {
+                 type: pU
+               } = UU;
+ ... (17 more added lines; see GitHub link above)
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3758-L3810` → after: `L3433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3433) · [Before (L3758-L3810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3758-L3810)

```diff
-       })]
-     }), (0, nm.jsx)(QQ, {
-       allowEdits: xm,
-       onAllowEditsChange: Qm && (mm => {
-         Km(null), Qm(mm)
-       })
-     })]
-   })
- }
- var OQ = Qm(55416);
- const nQ = ["anthropic", "openai", "gemini", "openrouter"];
- 
- function gQ(mm) {
-   let {
-     provider: xm,
-     children: Qm
- ... (37 more removed lines; see GitHub link above)
+         return [...aU].map((UU => `"${UU}" isn't an item or block name.${kp(this.suggestNames(UU))}`))
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3812-L3921` → after: `L3435-L3524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3435-L3524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3435-L3524) · [Before (L3812-L3921)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3812-L3921)

```diff
-     }), [Xm]), "custom" === Qm) return (0, nm.jsx)("div", {
-     className: "WorldCodeAiKeyExplainer",
-     children: (0, nm.jsx)("p", {
-       className: "WorldCodeAiAiSettingsNote",
-       children: "Paste the key for that server, or leave it empty if it doesn't need one. It goes only to that server, never to Bloxd."
-     })
-   });
-   const Ym = Qm ? zx.A[Qm] : null;
-   return (0, nm.jsxs)("div", {
-     className: "WorldCodeAiKeyExplainer",
-     children: [(0, nm.jsxs)("ul", {
-       ref: gm,
-       id: "WorldCodeAiKeyExplainerLines",
-       className: "WorldCodeAiKeyExplainerLines",
-       children: [(0, nm.jsx)("li", {
-         children: Ym ? `An API key works like a password for ${Ym.shortName}'s AI (it isn't your ${Ym.shortName} login password). Keep it secret.` : "An API key works like a password for an AI company's AI (it isn't your login password). Keep it secret."
- ... (94 more removed lines; see GitHub link above)
+       aliasedItemNames(UU) {
+         const pU = new Set(this.itemAndBlockNames),
+           aU = new Map,
+           EU = /(?:[[,:]|(?:^|[^=!<>])=)\s*(["'])([A-Z][a-z]+(?: [A-Z][a-z]+)+)\1(?=\s*(?:[,\]});]|\/\/|$))/gm;
+         for (const cU of UU.matchAll(EU)) {
+           const UU = cU[2],
+             EU = pU.has(UU) ? void 0 : this.suggestNames(UU);
+           null !== EU && void 0 !== EU && EU.isDecided && EU.isSure && aU.set(UU, EU.names[0])
+         }
+         return [...aU].map((UU => {
+           let [pU, aU] = UU;
+           return `"${pU}" isn't an item or block name, so giving or selling it fails. Did you mean "${aU}"?`
+         }))
+       }
+       reorderedComparedNames(UU) {
+         const pU = new Set([...this.itemAndBlockNames, "Air", "Unloaded"]),
+ ... (74 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3923-L3963` → after: `L3526-L3534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3526-L3534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3526-L3534) · [Before (L3923-L3963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3923-L3963)

```diff
-         if (!em || !hm) return;
-         const xm = Lx.p.addKey({
-           provider: em,
-           key: Sm(em),
-           baseUrl: "custom" === em && null !== (mm = (0, zx.s)(Am)) && void 0 !== mm ? mm : void 0,
-           models: hm
-         }, Nm, null === Ym || void 0 === Ym ? void 0 : Ym.id);
-         ("" !== dm.trim() || Ym) && Lx.p.renameKey(xm, dm), cm()
-       })() : (async () => {
-         const xm = (0, zx.d)(Dm);
-         um(xm), Mm(null);
-         const Qm = null !== em && void 0 !== em ? em : (0, zx.e)(xm),
-           am = Sm(Qm, xm);
-         if ("" === am && "custom" !== Qm) return void pm("Paste your key first.");
-         if (!Qm) return void pm("Pick the company your key is from.");
-         const Xm = "custom" === Qm ? (0, zx.s)(Am) : null;
- ... (25 more removed lines; see GitHub link above)
+         const aU = UU.trim().toLowerCase().replace(/\s+/g, " "),
+           EU = Object.hasOwn(qp.b, aU) ? qp.b[aU] : void 0;
+         if (EU) {
+           const UU = EU.filter((UU => this.namesByLowerCase.has(UU.toLowerCase())));
+           return {
+             names: UU,
+             isSure: 1 === UU.length,
+             isDecided: !0
+           }
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L3965-L4081` → after: `L3536-L3549`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3536) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3536-L3549)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3536-L3549) · [Before (L3965-L4081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L3965-L4081)

```diff
-       })()
-     },
-     children: [(0, nm.jsxs)("label", {
-       className: "WorldCodeAiAddKeyField",
-       children: [(0, nm.jsx)("span", {
-         children: "Company"
-       }), (0, nm.jsxs)("select", {
-         className: "WorldCodeAiAddKeyInput WorldCodeAiAddKeyCompany",
-         value: null !== em && void 0 !== em ? em : "",
-         onChange: mm => {
-           Fm(mm.target.value), Vm(!0), fm(!1), zm()
-         },
-         onKeyDown: KQ,
-         children: [null === em && (0, nm.jsx)("option", {
-           value: "",
-           disabled: !0,
- ... (101 more removed lines; see GitHub link above)
+         const cU = UU.trim().replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase().split(/\s+/).map((UU => Object.hasOwn(qp.c, UU) ? qp.c[UU] : UU)).filter(Boolean).join(" "),
+           XU = null !== (pU = this.namesByLowerCase.get(aU)) && void 0 !== pU ? pU : this.namesByLowerCase.get(cU);
+         if (XU) return {
+           names: [XU],
+           isSure: !0,
+           isDecided: !0
+         };
+         const dU = this.closestItemAndBlockNames(cU),
+           HU = UU => Fp(UU).filter((UU => !Rp.has(UU) && !yp.has(UU))).map(Pp),
+           sU = 1 === dU.length ? HU(dU[0]) : [];
+         return {
+           names: dU,
+           isSure: 1 === dU.length && HU(cU).every((UU => sU.includes(UU))),
+           isDecided: !1
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4083-L4115` → after: `L3551-L3575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3551) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3551-L3575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3551-L3575) · [Before (L4083-L4115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4083-L4115)

```diff
-       }, mm.id))), (0, nm.jsx)("button", {
-         type: "button",
-         className: "WorldCodeAiKeyLearnMore",
-         onClick: () => {
-           fm(!0), zm()
-         },
-         children: "Type a model name yourself"
-       })]
-     }), hm && (0, nm.jsxs)("label", {
-       className: "WorldCodeAiAddKeyField",
-       children: [(0, nm.jsx)("span", {
-         children: "Name it (optional)"
-       }), (0, nm.jsx)("input", {
-         className: "WorldCodeAiAddKeyInput WorldCodeAiAddKeyName",
-         value: dm,
-         maxLength: Lx.h,
- ... (17 more removed lines; see GitHub link above)
+       }
+       closestItemAndBlockNames(UU) {
+         const pU = new Set(Fp(UU).filter((UU => !Rp.has(UU))).map(Pp)),
+           aU = this.itemAndBlockNames.map((UU => {
+             const aU = Fp(UU).filter((UU => !Rp.has(UU))).map(Pp),
+               EU = aU.filter((UU => pU.has(UU))).length;
+             return {
+               candidate: UU,
+               score: 2 * EU - (aU.length - EU)
+             }
+           })).filter((UU => UU.score > 0)),
+           EU = Math.max(...aU.map((UU => UU.score)));
+         return aU.filter((UU => UU.score === EU)).slice(0, 2).map((UU => UU.candidate))
+       }
+       find(UU, pU, aU) {
+         const EU = new Map,
+ ... (9 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4117-L4118` → after: `L3577-L3629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3577) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3577-L3629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3577-L3629) · [Before (L4117-L4118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4117-L4118)

```diff
-           null === (mm = qm.current) || void 0 === mm || null === (xm = mm.querySelector(".WorldCodeAiAddKeySave")) || void 0 === xm || xm.scrollIntoView({
-             block: "nearest"
+           cU(this.byName.get(null !== (HU = null !== (sU = vU[1]) && void 0 !== sU ? sU : vU[2]) && void 0 !== HU ? HU : vU[3]), vU[1] || vU[2] ? 4 : 2)
+         }
+         for (const vU of (0, Wp.e)(pU, /([A-Za-z_$][\w$]*)\s*\(/g, Wp.n)) {
+           const UU = this.byName.get(vU[1]);
+           "helper" === (null === UU || void 0 === UU ? void 0 : UU.kind) && cU(UU, 3)
+         }
+         const hU = new Set(dU.map(Pp));
+         for (const vU of this.sections) {
+           let UU = 0;
+           for (const pU of hU) {
+             var DU;
+             const aU = 1 / Math.log2(2 + (null !== (DU = this.wordCounts.get(pU)) && void 0 !== DU ? DU : 0));
+             vU.nameWords.has(pU) ? UU += 3 * aU : vU.textWords.has(pU) && (UU += aU)
+           }
+           cU(vU, UU)
+         }
+ ... (37 more added lines; see GitHub link above)
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4121-L4266` → after: `L3632-L3643`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3632-L3643)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3632-L3643) · [Before (L4121-L4266)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4121-L4266)

```diff
-       }), (0, nm.jsx)("button", {
-         type: "submit",
-         className: "WorldCodeAiPrimaryButton WorldCodeAiAddKeySave",
-         disabled: Im,
-         children: Im ? im ? "Testing the connection\u2026" : "Testing your key\u2026" : Lm ? `Save and use ${Lm.name}` : im ? "Test connection" : "Test key"
-       })]
-     })]
-   })
- }
- var eQ = Qm(39515),
-   FQ = Qm(39508);
- 
- function bQ(mm) {
-   let {
-     step: xm,
-     placement: Qm = "left",
- ... (130 more removed lines; see GitHub link above)
+         return EU.sort(((UU, pU) => pU.length - UU.length)).slice(0, pU).map((UU => UU.name))
+       }
+     }
+     var wp = aU(55912),
+       Op = aU(43590),
+       Ua = aU(55983),
+       pa = aU(55879);
+ 
+     function aa() {
+       return (0, dU.jsxs)("svg", {
+         className: "WorldCodeAiKeyIcon",
+         viewBox: "0 0 16 16",
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4268-L4540` → after: `L3645-L3650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3645) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3645-L3650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3645-L3650) · [Before (L4268-L4540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4268-L4540)

```diff
-         children: "\u25be"
-       })]
-     }), null !== Qm && (0, nm.jsx)(bQ, {
-       step: "aiEdits",
-       placement: "top",
-       children: (0, nm.jsx)("span", {
-         className: Om()("WorldCodeAiEditsTag", !Qm && "WorldCodeAiEditsTag-off"),
-         title: `Allow AI to make edits to my code is ${Qm?"on":"off"}, in AI settings`,
-         children: Qm ? "Edits on" : "Edits off"
-       })
-     }), (0, nm.jsx)("span", {
-       className: "WorldCodeAiModelChipStatus",
-       children: Ym
-     }), Fm && (0, nm.jsxs)("div", {
-       ref: um,
-       className: "WorldCodeAiModelMenu",
- ... (257 more removed lines; see GitHub link above)
+         children: [(0, dU.jsx)("circle", {
+           cx: "4.5",
+           cy: "8",
+           r: "3"
+         }), (0, dU.jsx)("path", {
+           d: "M7.5 8h7.5M12.5 8v3M15 8v2.5"
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4633-L4671` → after: `L3653-L3663`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3653-L3663)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3653-L3663) · [Before (L4633-L4671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4633-L4671)

```diff
-     }), (0, nm.jsx)("p", {
-       className: "WorldCodeAiAboutNote",
-       children: "The AI reads these notes with every request, so it remembers what your game is."
-     }), 0 === xm.length && (0, nm.jsx)("p", {
-       className: "WorldCodeAiHint",
-       children: 'No notes yet. Add one, like "Two teams, red and blue, race to the flag".'
-     }), (0, nm.jsx)("ul", {
-       className: "WorldCodeAiAboutList",
-       children: xm.map((mm => (0, nm.jsxs)("li", {
-         children: [(0, nm.jsx)("span", {
-           children: mm
-         }), (0, nm.jsx)("button", {
-           className: "WorldCodeAiLinkButton",
-           "aria-label": `Delete note: ${mm}`,
-           onClick: () => {
-             Om(mm)
- ... (23 more removed lines; see GitHub link above)
+     }
+ 
+     function Ea(UU) {
+       let {
+         detail: pU,
+         onOpen: aU
+       } = UU;
+       return (0, dU.jsxs)("details", {
+         className: "WorldCodeAiKeyDetails",
+         onToggle: UU => {
+           UU.currentTarget.open && (null === aU || void 0 === aU || aU())
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4673-L4694` → after: `L3665-L3667`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3665) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3665-L3667)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3665-L3667) · [Before (L4673-L4694)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4673-L4694)

```diff
-         onKeyDown: mm => {
-           mm.stopPropagation()
-         }
-       }), (0, nm.jsx)("button", {
-         className: "WorldCodeAiSecondaryButton",
-         type: "submit",
-         disabled: "" === gm.trim() || ym,
-         children: ym ? "Adding\u2026" : "Add"
-       })]
-     }), Fm && (0, nm.jsxs)("p", {
-       className: "WorldCodeAiHint",
-       children: ["That's ", NQ.o, " notes, the most it keeps: delete one to add another."]
-     }), cm && (0, nm.jsx)("p", {
-       className: "WorldCodeAiAboutError",
-       children: cm
-     }), (0, nm.jsx)("p", {
- ... (6 more removed lines; see GitHub link above)
+         children: [(0, dU.jsx)("summary", {
+           children: "Details"
+         }), (0, dU.jsx)("p", {
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4697-L4718` → after: `L3670-L3671`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3670) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3670-L3671)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3670-L3671) · [Before (L4697-L4718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4697-L4718)

```diff
-       }, mm))), Qm.commands.length > 0 && (0, nm.jsxs)("li", {
-         children: ["Chat commands: ", Qm.commands.join(", ")]
-       }), Qm.functions.length > 0 && (0, nm.jsxs)("li", {
-         children: ["Your own functions: ", (0, nm.jsx)("code", {
-           children: Qm.functions.join(", ")
-         })]
-       })]
-     }) : (0, nm.jsx)("p", {
-       className: "WorldCodeAiHint",
-       children: "Nothing yet. Ask the AI to make something."
-     })]
-   })
- }
- const IQ = {
-   asked: "Remember this about your game?",
-   pending: "A note to remember, once the change is in",
- ... (6 more removed lines; see GitHub link above)
+       })
+     }
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4720-L4788` → after: `L3673-L3771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3673) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3673-L3771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3673-L3771) · [Before (L4720-L4788)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4720-L4788)

```diff
- function EQ(mm) {
-   let {
-     note: xm,
-     status: Qm,
-     onAnswer: am,
-     isPartLeftOut: Xm = !1,
-     defaultOpen: Om
-   } = mm;
-   const Ym = "asked" === Qm || "unchecked" === Qm,
-     cm = Xm && (Ym || "pending" === Qm);
-   return (0, nm.jsxs)("div", {
-     className: "WorldCodeAiToolCard",
-     children: [(0, nm.jsxs)(gm, {
-       title: IQ[Qm],
-       isCalm: "refused" !== Qm,
-       defaultOpen: Om,
- ... (53 more removed lines; see GitHub link above)
+     function ca(UU) {
+       let {
+         answeredBy: pU
+       } = UU;
+       return "free" === pU ? (0, dU.jsx)("div", {
+         className: "WorldCodeAiAnsweredBy",
+         children: "Bot.xd (free)"
+       }) : "pastedFromChatGpt" === pU ? (0, dU.jsx)("div", {
+         className: "WorldCodeAiAnsweredBy",
+         children: "From ChatGPT \xb7 pasted by you"
+       }) : (0, dU.jsxs)("div", {
+         className: pU.isSuperBot ? "WorldCodeAiAnsweredBy" : "WorldCodeAiAnsweredBy WorldCodeAiAnsweredBy-key",
+         children: [!pU.isSuperBot && (0, dU.jsx)(aa, {}), pU.model]
+       })
+     }
+ 
+ ... (83 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4790-L4858` → after: `L3773-L3786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3773-L3786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3773-L3786) · [Before (L4790-L4858)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4790-L4858)

```diff
-       }, `${xm}:${mm}`)))
-     }), Qm < xm.length && am < Qm && (0, nm.jsxs)("span", {
-       className: "WorldCodeAiHint",
-       children: ["Apply ", Qm - am > 1 ? `steps ${am+1} to ${Qm}` : `step ${Qm}`, " to your code and try it, then build step ", Qm + 1, "."]
-     }), Qm < xm.length && Xm && (0, nm.jsx)("button", {
-       ...Ex.e,
-       className: am < Qm ? "WorldCodeAiLinkButton" : "WorldCodeAiPrimaryButton",
-       onClick: () => {
-         Xm(Qm)
-       },
-       children: am < Qm ? `Build step ${Qm+1} anyway` : `Build step ${Qm+1}`
-     }), Qm < xm.length && Qm > 0 && am >= Qm && (0, nm.jsx)("span", {
-       className: "WorldCodeAiHint",
-       children: "Try each step in your world before the next."
-     }), Qm === xm.length && (0, nm.jsx)("span", {
-       className: "WorldCodeAiHint",
- ... (53 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function ha(UU) {
+       let {
+         hasCode: pU,
+         canFinish: aU,
+         onFinish: EU
+       } = UU;
+       return (0, dU.jsxs)("div", {
+         className: "WorldCodeAiCutShort",
+         children: [(0, dU.jsx)("p", {
+           children: pU ? "The answer was cut short because it was too long." : "The answer was cut short before its code because it was too long."
+         }), aU && (0, dU.jsx)("button", {
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4860-L4862` → after: `L3788-L3789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3788) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3788-L3789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3788-L3789) · [Before (L4860-L4862)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4860-L4862)

```diff
-           type: "submit",
-           disabled: "" === Om.trim(),
-           children: "Send"
+           onClick: EU,
+           children: "Finish the answer"
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4864-L4980` → after: `L3791-L3803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3791) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3791-L3803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3791-L3803) · [Before (L4864-L4980)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4864-L4980)

```diff
-       }), (0, nm.jsx)("button", {
-         ...Ex.e,
-         className: "WorldCodeAiSecondaryButton WorldCodeAiQuestionAiPicks",
-         onClick: () => {
-           Qm(null, !1)
-         },
-         children: "Let the AI pick"
-       })]
-     })]
-   })
- }
- const iQ = /^(?:const|let|var)\s+CONFIG\s*=\s*\{/gm;
- 
- function WQ(mm, xm) {
-   let Qm = 0;
-   for (; Qm < xm;) {
- ... (101 more removed lines; see GitHub link above)
+       })
+     }
+     var Da = aU(56077),
+       va = aU(56086),
+       Aa = aU(56068);
+ 
+     function na(UU, pU, aU) {
+       return {
+         request: aU,
+         written: pU.written,
+         cutCall: pU.cutCall,
+         keyId: UU.id,
+         modelId: UU.model.id
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4982-L4990` → after: `L3805-L3813`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3805) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3805-L3813)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3805-L3813) · [Before (L4982-L4990)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L4982-L4990)

```diff
-       const gm = /^-?(?:\d[\d_]*(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?\b/i.exec(mm.slice(Xm, Xm + 40));
-       if (gm && ("-" !== xm || ":" === (null === (Om = Qm[Qm.length - 1]) || void 0 === Om ? void 0 : Om.text))) {
-         Xm += gm[0].length, Qm.push({
-           type: "number",
-           text: gm[0],
-           start: nm,
-           end: Xm
-         });
-         continue
+     }
+ 
+     function Ma(UU, pU) {
+       return "refused" === UU.problem ? null : {
+         notice: UU.problem,
+         model: pU.model.name,
+         company: (0, va.j)(pU.provider, pU.baseUrl, !0),
+         isServer: "custom" === pU.provider,
+         detail: UU.detail && (0, Da.z)(UU.detail, pU.key)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L5023-L5245` → after: `L3816-L3817`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3816) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3816-L3817)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3816-L3817) · [Before (L5023-L5245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L5023-L5245)

```diff
-     const em = xm,
-       Fm = "word" === em.type ? em.text : "string" === em.type ? jQ(em.text) : null;
-     if (null === Fm || ":" !== (null === (nm = Qm[Om + 1]) || void 0 === nm ? void 0 : nm.text)) return [];
-     let bm = Om + 2,
-       Vm = 0;
-     const Dm = [];
-     for (; bm < Qm.length - 1;) {
-       const mm = Qm[bm];
-       if (0 === Vm && "," === mm.text) break;
-       "punct" === mm.type && "{[(".includes(mm.text) ? Vm++ : "punct" === mm.type && "}])".includes(mm.text) && Vm--, "comment" !== mm.type && Dm.push(mm), bm++
-     }
-     const um = Dm.at(-1),
-       Pm = "," === (null === (gm = Qm[bm]) || void 0 === gm ? void 0 : gm.text) ? Qm[bm + 1] : Qm.slice(Om + 2, bm).find((mm => "comment" === mm.type && void 0 !== um && mm.start >= um.end)),
-       tm = "comment" !== (null === Pm || void 0 === Pm ? void 0 : Pm.type) || void 0 === um || mm.slice(um.end, Pm.start).includes("\n") ? void 0 : Pm.text,
-       Jm = 1 === Dm.length ? Dm[0] : void 0,
-       Am = null !== tm && void 0 !== tm ? tm : Xm;
- ... (207 more removed lines; see GitHub link above)
+ 
+     function Ka(UU) {
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L5559-L5563` → after: `L3820-L3823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3820) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3820-L3823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3820-L3823) · [Before (L5559-L5563)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L5559-L5563)

```diff
-         named: Qm,
-         codeNames: am,
-         isPlain: Xm,
-         about: Om,
-         ...Ym
+         entries: aU,
+         busy: EU,
+         send: cU,
+         onCheckKey: XU
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L5565-L5568` → after: `L3825-L3827`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3825-L3827)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3825-L3827) · [Before (L5565-L5568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L5565-L5568)

```diff
-       const cm = void 0 !== Ym.why && 1 === nm.filter((mm => mm.why === Ym.why)).length && Ym.why ? Ym.why.charAt(0).toUpperCase() + Ym.why.slice(1) : void 0,
-         Km = !Xm && cm ? cm : Qm,
-         ym = gm[xm],
-         em = ym ? Km.replace(/ \u2014 (added|changed|taken out)$/, "") : Km;
+       const {
+         active: dU
+       } = (0, Aa.m)(), HU = null === (pU = aU.findLast((UU => "assistant" === UU.role && !UU.isNotice))) || void 0 === pU ? void 0 : pU.id;
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L5570-L5681` → after: `L3829-L3852`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3829) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3829-L3852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3829-L3852) · [Before (L5570-L5681)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L5570-L5681)

```diff
-         ...Ym,
-         label: em,
-         codeNames: am,
-         ...Xm && cm ? {
-           detail: cm
-         } : {},
-         ...ym ? {
-           also: ym
-         } : {}
-       }
-     })),
-     cm = mm => {
-       var xm, Qm;
-       return `${null!==(xm=mm.also)&&void 0!==xm?xm:""}|${mm.label}|${null!==(Qm=mm.detail)&&void 0!==Qm?Qm:""}`
-     };
-   return Ym.map((mm => {
- ... (96 more removed lines; see GitHub link above)
+         activeKey: dU,
+         cutShortActions: (UU, pU) => ({
+           canFinish: !EU && UU === HU && (null === dU || void 0 === dU ? void 0 : dU.id) === pU.keyId && dU.model.id === pU.modelId,
+           onFinish: () => {
+             cU(pU.request, {
+               retryOf: UU,
+               continueFrom: pU.written
+             })
+           }
+         }),
+         noticeActions: (UU, pU, aU) => ({
+           notice: aU.notice,
+           onRetry: () => {
+             cU(pU, {
+               retryOf: UU
+             })
+ ... (8 more added lines; see GitHub link above)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L5687-L5820` → after: `L3856-L3881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3856-L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3856-L3881) · [Before (L5687-L5820)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L5687-L5820)

```diff
-   }, um = () => {
-     if (null !== gm)
-       if ("number" === Qm.kind) {
-         const mm = Number(gm.trim());
-         if ("" === gm.trim() || !Number.isFinite(mm)) return Km("That needs to be a number."), void Ym(null);
-         Dm(mm)
-       } else Dm(gm)
-   }, Pm = `WorldCodeAiSetting-${xm}-${Qm.key}`;
-   return (0, nm.jsxs)("li", {
-     ref: Vm,
-     className: "WorldCodeAiSetting",
-     children: [(0, nm.jsxs)("label", {
-       className: "WorldCodeAiSettingLabel",
-       htmlFor: Pm,
-       children: [ym, Qm.comment && (0, nm.jsx)("code", {
-         children: Qm.key
- ... (118 more removed lines; see GitHub link above)
+     var Va = aU(56111),
+       ba = aU(1609),
+       Ca = aU(43578),
+       ra = aU(43556);
+ 
+     function Ta(UU) {
+       let {
+         checked: pU,
+         onChange: aU,
+         title: EU,
+         onNote: cU,
+         offNote: XU
+       } = UU;
+       return (0, dU.jsxs)("label", {
+         className: "WorldCodeAiSettingSwitch",
+         children: [(0, dU.jsx)(nU.b, {
+ ... (10 more added lines; see GitHub link above)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L5822-L5852` → after: `L3883-L3885`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3883) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3883-L3885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3883-L3885) · [Before (L5822-L5852)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L5822-L5852)

```diff
-         }, xm)
-       }))]
-     })]
-   })
- }
- const Ia = "worldCodeAiAllowEdits";
- 
- function Ea() {
-   try {
-     return "false" !== localStorage.getItem(Ia)
-   } catch {
-     return !0
-   }
- }
- 
- function Ba(mm) {
- ... (15 more removed lines; see GitHub link above)
+         })]
+       })
+     }
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L5854-L6023` → after: `L3887-L3891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3887-L3891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3887-L3891) · [Before (L5854-L6023)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L5854-L6023)

```diff
- function Ma(mm) {
-   return mm.includes("selfharm")
- }
- 
- function ia(mm, xm) {
-   return xm.map((xm => {
-     const Qm = (0, Jm.b)(la, xm);
-     return void 0 === Qm ? xm.replaceAll("_", " ") : mm(Qm)
-   })).join(", ")
- }
- 
- function Wa(mm, xm) {
-   let {
-     safety: Qm,
-     categories: am
-   } = xm;
- ... (154 more removed lines; see GitHub link above)
+     function fa(UU) {
+       let {
+         allowEdits: pU,
+         onAllowEditsChange: aU
+       } = UU;
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6025-L6155` → after: `L3893-L3913`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3893) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3893-L3913)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3893-L3913) · [Before (L6025-L6155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6025-L6155)

```diff
-         WorldCodeAiChatGptNotice: mm
-       } = await Qm.e(194).then((() => Qm(10979)));
-       return (0, nm.jsx)(mm, {})
-     }
-   }),
-   DX = {
-     sent: {
-       hint: "Copy ChatGPT's whole answer and paste it here. Didn't open?",
-       link: "Open ChatGPT"
-     },
-     copied: {
-       hint: "Your question is copied: open ChatGPT, paste it in, then paste its whole answer here.",
-       link: "Open ChatGPT"
-     },
-     notCopied: {
-       hint: "Your question couldn't be copied: open ChatGPT and ask it yourself, then paste its answer here.",
- ... (115 more removed lines; see GitHub link above)
+         t: EU
+       } = (0, ba.J)(), {
+         answer: cU,
+         hasPlayer: XU
+       } = (0, GU.c)(SU), {
+         answer: HU,
+         hasPlayer: sU
+       } = (0, GU.c)(ra.i), [hU] = (0, bU.v)(bU.g);
+       return aU || XU || sU || bU.g.canChange ? (0, dU.jsxs)("div", {
+         className: "WorldCodeAiAiSettingsSection",
+         children: [(0, dU.jsx)("h3", {
+           className: "WorldCodeAiAiSettingsTitle",
+           children: "AI permissions"
+         }), aU && (0, dU.jsx)(Ta, {
+           checked: pU,
+           onChange: aU,
+ ... (5 more added lines; see GitHub link above)
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6157-L6170` → after: `L3915`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3915) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3915)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3915) · [Before (L6157-L6170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6157-L6170)

```diff
-             const xm = mm.target.value;
-             Qm((mm => ({
-               ...mm,
-               reply: xm
-             })))
-           },
-           onKeyDown: mm => {
-             mm.stopPropagation()
-           }
-         }), (0, nm.jsx)(em.l, {
-           className: "WorldCodeAiSend",
-           ariaLabel: "Use ChatGPT's answer",
-           analyticsClick: {
-             id: "ai_helper.use_chatgpt_answer"
+             SU.set(UU ? "yes" : "no")
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6172-L6178` → after: `L3917-L3931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3917) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3917-L3931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3917-L3931) · [Before (L6172-L6178)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6172-L6178)

```diff
-           disabled: "" === gm.trim(),
-           onClick: () => {
-             Xm(gm, Om)
-           },
-           children: (0, nm.jsx)(Vm.d, {
-             name: "arrow-up"
-           })
+           title: "Help make the AI Helper better",
+           onNote: "On: Bloxd keeps your questions, code and the AI's answers for 30 days to improve the AI Helper.",
+           offNote: "Off: your questions and the AI's answers aren't kept."
+         }), sU && (0, dU.jsx)(Ta, {
+           checked: !0 === HU,
+           onChange: Ca.f,
+           title: EU("aiHelperSafetyCheck:toggle"),
+           onNote: "On: Mistral AI checks your questions, code and the AI's answers are safe.",
+           offNote: "Off: Bot.xd and Super Bot.xd can't answer, nor your own API key while its check is on."
+         }), bU.g.canChange && (0, dU.jsx)(Ta, {
+           checked: hU,
+           onChange: Ca.d,
+           title: EU("codeEditorAiKeySafetyCheck:toggle"),
+           onNote: "On: your questions, code and your own API key's answers are checked too.",
+           offNote: "Off: what you ask your own API key and its answers aren't checked."
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6180-L6319` → after: `L3933`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3933)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3933) · [Before (L6180-L6319)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6180-L6319)

```diff
-       })]
-     })]
-   })
- }
- var tX = Qm(55448),
-   JX = Qm(43028);
- 
- function AX(mm, xm) {
-   const Qm = mm.split("\n"),
-     am = xm.split("\n"),
-     Xm = am.findIndex(((mm, xm) => mm !== Qm[xm]));
-   return (-1 === Xm ? Math.min(Qm.length, am.length) - 1 : Xm) + 1
- }
- 
- function ZX(mm, xm) {
-   return mm.filter((mm => mm.path !== xm)).map((mm => ({
- ... (124 more removed lines; see GitHub link above)
+       }) : null
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6321-L6366` → after: `L3935-L3937`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3935) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3935-L3937)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3935-L3937) · [Before (L6321-L6366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6321-L6366)

```diff
-   }(AQ.e),
-   wX = new class {
-     constructor(mm, xm) {
-       this.store = mm, this.signal = xm, this.RK = new Map
-     }
-     watch(mm, xm) {
-       var Qm, am;
-       return null !== (Qm = null === (am = this.signal) || void 0 === am ? void 0 : am.listen((Qm => {
-         if (Qm !== mm) return;
-         const am = this.load(mm).then((async xm => dQ(xm, await this.read(mm))));
-         this.RK.set(mm, am), am.then(xm)
-       }))) && void 0 !== Qm ? Qm : () => {}
-     }
-     list(mm) {
-       return this.load(mm)
-     }
- ... (30 more removed lines; see GitHub link above)
+     aU(56114);
+ 
+     function Wa() {
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6368-L6373` → after: `L3939-L3948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3939-L3948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3939-L3948) · [Before (L6368-L6373)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6368-L6373)

```diff
-         snapshots: gm,
-         isSaved: Ym
-       } = await nm;
-       var cm;
-       Ym && (null === (cm = this.signal) || void 0 === cm || cm.post(mm));
-       return gm
+         remember: UU,
+         setRemember: pU
+       } = (0, Aa.m)();
+       return (0, dU.jsx)(Ta, {
+         checked: UU,
+         onChange: pU,
+         title: "Remember my keys in this browser",
+         onNote: "On: saved only in this browser, not synced, for all your keys. Not for shared computers.",
+         offNote: "Off: you'll paste your keys again next time. Best on shared computers."
+       })
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6421-L6430` → after: `L3951-L3962`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3951) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3951-L3962)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3951-L3962) · [Before (L6421-L6430)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6421-L6430)

```diff
- function BX(mm) {
-   return void 0 === mm || "free" === mm ? "botXd" : "object" === typeof mm && !0 === mm.isSuperBot ? "superBotXd" : null
- }
- let pX = null;
- 
- function lX() {
-   if (!pX) {
-     var mm, xm, Qm, am;
-     const Xm = mm => Dm.e.find((xm => xm.id === mm)),
-       Om = mm => {
+     function qa(UU) {
+       let {
+         allowEdits: pU,
+         onAllowEditsChange: aU,
+         onAddKey: cU,
+         onEditKey: XU
+       } = UU;
+       const {
+         keys: HU,
+         removeKey: sU
+       } = (0, Aa.m)(), [hU, DU] = (0, EU.useState)(null), [vU, AU] = (0, EU.useState)(!1), [nU, MU] = (0, EU.useState)(!1), KU = (0, EU.useRef)(null);
+       (0, EU.useEffect)((() => {
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6432-L6655` → after: `L3964-L4021`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R3964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L3964-L4021)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L3964-L4021) · [Before (L6432-L6655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6432-L6655)

```diff
-         return null !== (xm = null === (Qm = Xm(mm)) || void 0 === Qm ? void 0 : Qm.content) && void 0 !== xm ? xm : ""
-       };
-     pX = new Ux({
-       apiReference: Om("apiReference"),
-       callbacks: Om("callbacks"),
-       clientOptions: Om("clientOptions"),
-       snippets: Om("snippets"),
-       howTo: Om("howTo"),
-       itemNames: null !== (mm = null === (xm = Xm("itemNames")) || void 0 === xm ? void 0 : xm.raw) && void 0 !== mm ? mm : "",
-       blockNames: null !== (Qm = null === (am = Xm("blockNames")) || void 0 === am ? void 0 : am.raw) && void 0 !== Qm ? Qm : "",
-       mobSettings: Om("mobSettings")
-     })
-   }
-   return pX
- }
- const MX = ["Welcome players when they join", "Give everyone a sword when they join", "Make a /spawn command", "Show a timer on the screen"],
- ... (208 more removed lines; see GitHub link above)
+         (hU || nU) && (null === (UU = KU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }), null === (pU = KU.current) || void 0 === pU || pU.focus({
+           preventScroll: !0
+         }))
+       }), [hU, nU]);
+       const VU = (0, EU.useRef)(null),
+         bU = () => {
+           AU(!1), setTimeout((() => {
+             var UU;
+             null === (UU = VU.current) || void 0 === UU || UU.focus()
+           }))
+         },
+         [CU, rU] = (0, EU.useState)(new Set),
+         [TU, fU] = (0, EU.useState)(null),
+         WU = async UU => {
+ ... (42 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6657-L6664` → after: `L4023-L4049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4023) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4023-L4049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4023-L4049) · [Before (L6657-L6664)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6657-L6664)

```diff
-                 className: "WorldCodeAiChangePath",
-                 children: mm.path
-               }), am > 0 && (0, nm.jsx)("span", {
-                 className: "WorldCodeAiAdded",
-                 children: 1 === am ? "1 line added" : `${am} lines added`
-               }), Xm > 0 && (0, nm.jsxs)("span", {
-                 className: "WorldCodeAiRemoved",
-                 children: [Xm, " removed"]
+                 "aria-hidden": "true",
+                 children: "+ "
+               }), "Add API key"]
+             })]
+           }), 0 === HU.length && (0, dU.jsx)("p", {
+             className: "WorldCodeAiAiSettingsNote",
+             children: "Use a stronger AI with your own key."
+           }), (0, dU.jsx)(Wa, {}), HU.length > 0 && (0, dU.jsx)("p", {
+             className: "WorldCodeAiAiSettingsNote WorldCodeAiForgetAll",
+             children: vU ? (0, dU.jsxs)("span", {
+               className: "WorldCodeAiKeyConfirm",
+               role: "group",
+               "aria-label": "Forget all keys?",
+               onKeyDown: UU => {
+                 "Escape" === UU.key && (UU.stopPropagation(), UU.preventDefault(), bU())
+               },
+ ... (11 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6666-L6708` → after: `L4051-L4053`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4051-L4053)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4051-L4053) · [Before (L6666-L6708)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6666-L6708)

```diff
-             }), Rm && (0, nm.jsx)("ul", {
-               className: "WorldCodeAiHunks",
-               children: Om.map((xm => {
-                 const Qm = `${mm.path}:${xm.index}`,
-                   am = [xm.added.length > 0 ? `+${xm.added.length}` : "", xm.removed.length > 0 ? `\u2212${xm.removed.length}` : ""].filter(Boolean).join(" "),
-                   Xm = [xm.added.length > 0 ? `${xm.added.length} ${1===xm.added.length?"line":"lines"} added` : "", xm.removed.length > 0 ? `${xm.removed.length} taken out` : ""].filter(Boolean).join(", ");
-                 return (0, nm.jsx)("li", {
-                   children: (0, nm.jsxs)("label", {
-                     children: [(0, nm.jsx)(Fm.c, {
-                       checked: !Wm.has(Qm),
-                       onChange: mm => {
-                         const xm = new Set(Wm);
-                         mm.target.checked ? xm.delete(Qm) : xm.add(Qm), jm(xm)
-                       }
-                     }), (0, nm.jsxs)("span", {
-                       children: [xm.also && (0, nm.jsx)("span", {
- ... (27 more removed lines; see GitHub link above)
+             }) : (0, dU.jsx)("button", {
+               ref: VU,
+               className: "WorldCodeAiKeyLearnMore",
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6710` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4055) · [Before (L6710)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6710)

```diff
-                 mx(!Hm)
+                 AU(!0)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6712-L6743` → after: `L4057-L4080`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4057) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4057-L4080)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4057-L4080) · [Before (L6712-L6743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6712-L6743)

```diff
-               children: Hm ? `Hide the ${Om.length} parts` : `Show the ${Om.length} parts that went in`
-             }), xx && Hm && (0, nm.jsx)("ul", {
-               className: "WorldCodeAiHunks WorldCodeAiHunks-done",
-               children: Om.map((xm => (0, nm.jsx)("li", {
-                 children: (0, nm.jsxs)("span", {
-                   children: [xm.label, xm.codeNames.length > 0 && (0, nm.jsx)("code", {
-                     className: "WorldCodeAiHunkCode",
-                     children: xm.codeNames.join(", ")
-                   }), xm.detail && (0, nm.jsx)("span", {
-                     className: "WorldCodeAiHunkDetail",
-                     children: xm.detail
-                   })]
-                 })
-               }, `${mm.path}:${xm.index}`)))
-             }), mm.why && !Rm && !(xx && Hm) && (0, nm.jsx)("ul", {
-               className: "WorldCodeAiChangeWhy",
- ... (16 more removed lines; see GitHub link above)
+               children: "Forget all keys"
+             })
+           }), 0 === HU.length && nU && (0, dU.jsx)("p", {
+             ref: KU,
+             className: "WorldCodeAiAiSettingsNote WorldCodeAiKeyRemoved",
+             tabIndex: -1,
+             children: "All keys forgotten in this browser. Bot.xd answers now. To stop a key working everywhere, delete it on its company's website."
+           }), hU && (0, dU.jsxs)("p", {
+             ref: KU,
+             className: "WorldCodeAiAiSettingsNote WorldCodeAiKeyRemoved",
+             tabIndex: -1,
+             children: [hU.name, " removed.", hU.wasInUse && " Bot.xd answers now.", hU.keyPage && (0, dU.jsxs)(dU.Fragment, {
+               children: [" ", "To stop it working everywhere, delete it on", " ", (0, dU.jsxs)("a", {
+                 href: hU.keyPage,
+                 target: "_blank",
+                 rel: "noreferrer noopener",
+ ... (8 more added lines; see GitHub link above)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6745-L6756` → after: `L4082-L4111`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4082-L4111)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4082-L4111) · [Before (L6745-L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6745-L6756)

```diff
-           }, mm.path)
-         }))
-       })
-     }), gx && (0, nm.jsxs)("div", {
-       className: Om()("WorldCodeAiChangeActions", tm && "WorldCodeAiChangeActions-sticky"),
-       children: [Xx.length > 0 && (0, nm.jsxs)("div", {
-         className: "WorldCodeAiWarning",
-         children: [(0, nm.jsx)("p", {
-           className: "WorldCodeAiWarningTitle",
-           children: "Leaving that part out breaks this:"
-         }), (0, nm.jsx)("p", {
-           children: Xx[0]
+           }), (0, dU.jsx)(Va.WorldCodeAiModelList, {
+             labelledBy: "WorldCodeAiModelTitle",
+             onPicked: () => {
+               DU(null), fU(null)
+             },
+             canRename: !0,
+             onEdit: XU,
+             refreshingIds: CU,
+             keyNote: TU,
+             onRefresh: UU => {
+               WU(UU)
+             },
+             zI: UU => {
+               var pU;
+               const aU = (null === (pU = Aa.p.activeKey()) || void 0 === pU ? void 0 : pU.id) === UU.id,
+                 EU = sU(UU.id);
+ ... (14 more added lines; see GitHub link above)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6758-L6774` → after: `L4113-L4138`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4113-L4138)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4113-L4138) · [Before (L6758-L6774)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6758-L6774)

```diff
-       }), wm && (0, nm.jsxs)("div", {
-         className: "WorldCodeAiWarning",
-         children: [(0, nm.jsx)("p", {
-           className: "WorldCodeAiWarningTitle",
-           children: Bm ? 1 === lm ? `${Mm?`Line ${Mm.line}`:"This line"} ${Im?"will":"would"} never work:` : `${lm} lines ${Im?"will":"would"} never work:` : 1 === lm ? `${Mm?`Line ${Mm.line}`:"This line"} ${Im?"will":"would"} break:` : `${lm} lines ${Im?"will":"would"} break:`
-         }), (hm ? Nm : Nm.slice(0, 1)).map(((mm, xm, Qm) => {
-           var Xm;
-           const Om = pm.get(mm),
-             gm = xm > 0 && void 0 !== Om && (null === (Xm = pm.get(Qm[xm - 1])) || void 0 === Xm ? void 0 : Xm.line) === Om.line;
-           return (0, nm.jsxs)(am.Fragment, {
-             children: [Om && !(0, sX.J)(mm) && !gm && (0, nm.jsxs)("p", {
-               className: "WorldCodeAiWarningWhere",
-               children: [lm > 1 && `Line ${Om.line}: `, (0, nm.jsx)("code", {
-                 children: Om.text
-               })]
-             }), (0, nm.jsx)("p", {
- ... (1 more removed lines; see GitHub link above)
+       })
+     }
+     var la = aU(56088);
+     const Ra = ["anthropic", "openai", "gemini", "openrouter"];
+ 
+     function Fa(UU) {
+       let {
+         provider: pU,
+         children: aU
+       } = UU;
+       return (0, dU.jsx)("a", {
+         href: va.w[pU].keyPage,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: aU
+       })
+ ... (10 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6777-L6778` → after: `L4141-L4213`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4141) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4141-L4213)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4141-L4213) · [Before (L6777-L6778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6777-L6778)

```diff
-         })), !hm && Nm.length > 1 && (0, nm.jsxs)("button", {
-           className: "WorldCodeAiLinkButton",
+         })), "'s website"]
+       })
+     }
+ 
+     function Ia(UU) {
+       var pU;
+       let {
+         provider: aU
+       } = UU;
+       const [cU, XU] = (0, EU.useState)(!1), HU = (0, EU.useRef)(null);
+       if ((0, EU.useEffect)((() => {
+           if (cU) {
+             var UU, pU, aU;
+             const EU = null === (UU = HU.current) || void 0 === UU || null === (pU = UU.closest("form")) || void 0 === pU ? void 0 : pU.querySelector(".WorldCodeAiAddKeyActions");
+             null === (aU = null !== EU && void 0 !== EU ? EU : HU.current) || void 0 === aU || aU.scrollIntoView({
+               block: "nearest",
+ ... (57 more added lines; see GitHub link above)
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6780` → after: `L4215`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4215) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4215)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4215) · [Before (L6780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6780)

```diff
-             Um(!0)
+             pU(!UU)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6782-L6819` → after: `L4217-L4220`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4217) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4217-L4220)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4217-L4220) · [Before (L6782-L6819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6782-L6819)

```diff
-           children: ["Show ", Nm.length - 1, " more"]
-         })]
-       }), wm && (0, nm.jsx)("button", {
-         ...im ? {} : Ex.e,
-         className: "WorldCodeAiPrimaryButton",
-         disabled: km,
-         onClick: Am,
-         children: 1 === (null === (ym = em.warnings) || void 0 === ym ? void 0 : ym.length) ? "Fix this line" : "Fix these lines"
-       }), "offered" === sm && Vm && !Ox && (0, nm.jsx)("button", {
-         className: wm ? "WorldCodeAiLinkButton" : "WorldCodeAiPrimaryButton",
-         disabled: Rm && 0 === Qx || !!rm && km,
-         title: rm && km ? "You can apply it once the AI is done." : void 0,
-         onClick: () => {
-           Dm(ax)
-         },
-         children: rm ? rm.codeBlock ? "Apply in that code block" : "Apply in World Code" : Rm && Qx < Cm ? `Apply ${Qx} of ${Cm} changes` : wm ? "Apply anyway" : "Apply to my code"
- ... (22 more removed lines; see GitHub link above)
+           children: UU ? "Hide tips" : "Server tips"
+         }), UU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiServerTips",
+           children: "Use https://, or http:// for one on this computer, like http://localhost:1234/v1. It must allow web pages to use it: in LM Studio turn on CORS; for Ollama see its help."
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6877-L6968` → after: `L4223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4223) · [Before (L6877-L6968)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6877-L6968)

```diff
-     }), (0, nm.jsxs)("div", {
-       className: "WorldCodeAiChangeActions",
-       children: [(0, nm.jsx)("span", {
-         className: "WorldCodeAiHint",
-         children: "A code block only runs when clicked, so this part goes in World Code."
-       }), Qm && (0, nm.jsx)("button", {
-         className: "WorldCodeAiPrimaryButton",
-         onClick: Qm,
-         children: "Switch to World Code"
-       }), (0, nm.jsx)("button", {
-         className: "WorldCodeAiLinkButton",
-         onClick: () => {
-           (0, JQ.i)(xm).then((() => {
-             cm(!0)
-           })).catch((() => {}))
-         },
- ... (76 more removed lines; see GitHub link above)
+     }
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L6970-L7078` → after: `L4225-L4252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4225-L4252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4225-L4252) · [Before (L6970-L7078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L6970-L7078)

```diff
- function bO(mm) {
-   return mm.keyNotice ? function(mm) {
-     let {
-       notice: xm,
-       model: Qm,
-       company: am
-     } = mm;
-     switch (xm) {
-       case "badKey":
-         return `Not answered: ${am} didn't accept your key.`;
-       case "noModel":
-         return `Not answered: ${am} couldn't find ${Qm}.`;
-       case "noCredit":
-         return `Not answered: ${am} stopped your key for now.`;
-       case "busy":
-         return `Not answered: too many requests to ${Qm}.`;
- ... (93 more removed lines; see GitHub link above)
+     function xa(UU) {
+       UU.stopPropagation()
+     }
+ 
+     function za(UU) {
+       var pU, aU, cU, XU, HU;
+       let {
+         editing: sU,
+         onAdded: hU,
+         onOpenSettings: DU
+       } = UU;
+       const {
+         remember: vU
+       } = (0, Aa.m)(), [AU, nU] = (0, EU.useState)(null !== (pU = null === sU || void 0 === sU ? void 0 : sU.provider) && void 0 !== pU ? pU : null), [MU, KU] = (0, EU.useState)(!!sU), [VU, bU] = (0, EU.useState)(""), CU = null !== (aU = null === sU || void 0 === sU ? void 0 : sU … [truncated]
+         var pU, aU;
+         return UU === (null === sU || void 0 === sU ? void 0 : sU.provider) && ("custom" !== UU || (null !== (pU = (0, va.q)(fU)) && void 0 !== pU ? pU : "") === (null !== (aU = sU.baseUrl) && void 0 !== aU ? aU : ""))
+ ... (12 more added lines; see GitHub link above)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7080-L7146` → after: `L4254-L4255`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4254-L4255)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4254-L4255) · [Before (L7080-L7146)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7080-L7146)

```diff
-         const xm = JSON.parse(null !== (mm = localStorage.getItem(gX)) && void 0 !== mm ? mm : "{}");
-         return "object" !== typeof xm || null === xm ? {} : Object.fromEntries(Object.entries(xm).filter((mm => {
-           let [, xm] = mm;
-           return Array.isArray(xm) && xm.every((mm => "number" === typeof mm))
-         })))
-       } catch {
-         return {}
-       }
-     }()), [uQ, JQ] = (0, am.useState)(Ea), AQ = (0, am.useRef)(uQ);
-     AQ.current = uQ;
-     const ZQ = uQ && pm,
-       kQ = (0, am.useRef)(!1),
-       [SQ, TQ] = (0, am.useState)(null),
-       [rQ, dQ] = (0, am.useState)(""),
-       [sQ, fQ] = (0, am.useState)([]),
-       [hQ, IQ] = (0, am.useState)(null),
- ... (51 more removed lines; see GitHub link above)
+         null === (UU = tU.current) || void 0 === UU || UU.abort()
+       }), []), (0, EU.useEffect)((() => {
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7148-L7180` → after: `L4257-L4261`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4257) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4257-L4261)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4257-L4261) · [Before (L7148-L7180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7148-L7180)

```diff
-         const Qm = mm.getBoundingClientRect().top,
-           am = xm => mm.scrollTop + xm.getBoundingClientRect().top - Qm;
-         let Xm = am(Om);
-         const gm = Om.querySelector(".WorldCodeAiDiff-added, .WorldCodeAiDiff-removed"),
-           Ym = Om.querySelector(".WorldCodeAiChangeHeader"),
-           cm = Om.querySelector(".WorldCodeAiChangeActions-sticky");
-         if (null !== (nm = xm.warnings) && void 0 !== nm && nm.length && gm && Ym && cm) {
-           const xm = Om.querySelector(".WorldCodeAiDiff-marked"),
-             Qm = gm.getBoundingClientRect().height,
-             nm = xm ? am(xm) + 2 * Qm + cm.offsetHeight - mm.clientHeight : am(gm) + 3 * Qm + cm.offsetHeight - mm.clientHeight;
-           Xm = Math.max(Xm, Math.min(nm, xm ? am(xm) - Qm : am(Ym)))
-         } else if (Ym && cm) {
-           const xm = Om.querySelectorAll(".WorldCodeAiChangeWhy li"),
-             Qm = xm[xm.length - 1];
-           if (Qm) {
-             const xm = am(Qm) + Qm.getBoundingClientRect().height + cm.offsetHeight - mm.clientHeight;
- ... (17 more removed lines; see GitHub link above)
+         SU && (null === (UU = yU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [SU]);
+       const kU = () => {
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7182-L7239` → after: `L4263-L4297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4263) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4263-L4297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4263-L4297) · [Before (L7182-L7239)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7182-L7239)

```diff
-           null === (mm = Nm) || void 0 === mm || mm.tearDownNotification()
-         }(), mQ.h.close(), VX.close()
-     }), []), (0, am.useEffect)((() => {
-       var mm;
-       Vx && (Vx.send ? bx && (null === Dx || void 0 === Dx || Dx(), yX.current(Vx.text, Vx.text, {
-         check: !1,
-         useFree: !1
-       })) : (dQ(Vx.text), null === (mm = ua.current) || void 0 === mm || mm.focus(), null === Dx || void 0 === Dx || Dx()))
-     }), [Vx, Dx, bx]), (0, am.useEffect)((() => (0, sX.v)(Jx)), [Jx]), (0, am.useEffect)((() => {
-       let mm = !0;
-       wX.list(mx).then((xm => {
-         mm && Gx(xm)
-       })).catch((mm => {
-         console.error("World Code AI: couldn't read the version history", mm)
-       }));
-       const xm = wX.watch(mx, Gx);
- ... (42 more removed lines; see GitHub link above)
+           null === (UU = tU.current) || void 0 === UU || UU.abort(), GU(!1), uU(null), iU(null), eU(null)
+         },
+         oU = async () => {
+           const UU = (0, va.e)(VU);
+           bU(UU), eU(null);
+           const pU = null !== AU && void 0 !== AU ? AU : (0, va.h)(UU),
+             aU = RU(pU, UU);
+           if ("" === aU && "custom" !== pU) return void iU("Paste your key first.");
+           if (!pU) return void iU("Pick the company your key is from.");
+           const EU = "custom" === pU ? (0, va.q)(fU) : null;
+           if ("custom" === pU && null === EU) return void iU("That address doesn't look right. It should start with https://");
+           if (xU && "" === FU.trim()) return void iU("Type the name of the model to use.");
+           nU(pU), GU(!0), iU(null);
+           const cU = new AbortController;
+           tU.current = cU;
+           try {
+ ... (19 more added lines; see GitHub link above)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7241-L7267` → after: `L4299-L4479`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4299) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4299-L4479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4299-L4479) · [Before (L7241-L7267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7241-L7267)

```diff
-         }
-         return null !== (Qm = am) && void 0 !== Qm ? Qm : (0, wx.e)(mm)
-       }(ra, Em) : {
-         text: ""
-       }), [ra, Em]),
-       sa = function(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rm;
-         const Qm = Pa();
-         return hx(!1), Hx(!1), Tx((am => [...am, {
-           ...mm,
-           id: Qm,
-           target: xm
-         }])), Qm
-       },
-       Ga = mm => mm.target.key === Rm.key,
-       Na = (mm, xm) => {
- ... (11 more removed lines; see GitHub link above)
+         }, gU = () => {
+           var UU;
+           if (!AU || !BU) return;
+           const pU = Aa.p.addKey({
+             provider: AU,
+             key: RU(AU),
+             baseUrl: "custom" === AU && null !== (UU = (0, va.q)(fU)) && void 0 !== UU ? UU : void 0,
+             models: BU
+           }, YU, null === sU || void 0 === sU ? void 0 : sU.id);
+           ("" !== IU.trim() || sU) && Aa.p.renameKey(pU, IU), hU()
+         }, mU = null === BU || void 0 === BU ? void 0 : BU.find((UU => UU.id === YU));
+       return (0, dU.jsxs)("form", {
+         className: "WorldCodeAiAddKey",
+         onSubmit: UU => {
+           UU.preventDefault(), BU ? gU() : oU()
+         },
+ ... (165 more added lines; see GitHub link above)
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7269-L7275` → after: `L4481-L4498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4481) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4481-L4498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4481-L4498) · [Before (L7269-L7275)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7269-L7275)

```diff
-     function qa(mm, xm) {
-       return !!(0, Qx.x)(Qx.$.getState()) && ((0, Kx.f)({
-         ask: mm,
-         askChatGpt: xm
-       }).then((xm => {
-         xm || mm()
-       })), !0)
+     function Ya(UU) {
+       let {
+         step: pU,
+         placement: aU = "left",
+         onPrevious: EU,
+         children: cU
+       } = UU;
+       const {
+         t: XU
+       } = (0, ba.J)();
+       return (0, dU.jsx)(ua.g, {
+         tutorial: "aiHelperOverview",
+         step: pU,
+         text: XU(`codeEditorAiTutorial:${pU}`),
+         placement: aU,
+         onPrevious: EU,
+ ... (2 more added lines; see GitHub link above)
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7277-L7289` → after: `L4500-L4502`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4500-L4502)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4500-L4502) · [Before (L7277-L7289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7277-L7289)

```diff
-     const za = mm => {
-         !nQ && qa((() => {
-           mm(!1)
-         }), (0, tX.d)({
-           hasKey: null !== nn
-         }) ? () => {
-           mm(!0)
-         } : void 0) || mm(!1)
-       },
-       La = mm => ({
-         request: mm,
-         files: Ja.current,
-         activePath: Bm,
+ 
+     function Na(UU) {
+       let {
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7291-L7328` → after: `L4504-L4528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4504) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4504-L4528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4504-L4528) · [Before (L7291-L7328)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7291-L7328)

```diff
-         canChangeWorldCode: ZO(Ba(AQ.current))
-       }),
-       Ra = async function(mm, xm) {
-         var am;
-         let Xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const {
-           check: Om = void 0 === xm,
-           about: nm = (null !== xm && void 0 !== xm ? xm : mm.trim()),
-           planStep: gm,
-           wordsOnly: cm = !1,
-           asked: Km,
-           failedEdits: ym,
-           isAutoFix: em = !1,
-           autoFixRound: Fm = 0,
-           useFree: bm,
-           retryOf: Vm,
- ... (22 more removed lines; see GitHub link above)
+         hasSettings: aU,
+         canEdit: cU
+       } = UU;
+       return (0, EU.useEffect)((() => {
+         (0, Ba.G)("aiNotes", !pU)
+       }), [pU]), (0, EU.useEffect)((() => {
+         (0, Ba.G)("aiGameSettings", aU)
+       }), [aU]), (0, EU.useEffect)((() => {
+         (0, Ba.G)("aiEdits", cU)
+       }), [cU]), (0, ua.j)("aiHelperOverview")
+     }
+     var La = aU(1685);
+ 
+     function Ga(UU, pU) {
+       const aU = UU.getBoundingClientRect(),
+         EU = Math.max(aU.top, ...Array.from(UU.querySelectorAll(".WorldCodeAiModelGroupHeader"), (UU => {
+ ... (9 more added lines; see GitHub link above)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7330-L7417` → after: `L4530-L4540`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4530-L4540)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4530-L4540) · [Before (L7330-L7417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7330-L7417)

```diff
-         const Hm = !Rm;
-         Hm || null !== Um.get() || wm || (wm = !0, (async () => {
-           try {
-             if (null !== await Um.refresh() || null === Um.getPlayer()) return;
-             const {
-               NotificationProvider: mm
-             } = await Promise.resolve().then((() => Qm(1805)));
-             Nm = mm.showPromptPopup({
-               title: "aiHelperDataSharing:title",
-               subtitle: "aiHelperDataSharing:subtitle",
-               confirmText: "aiHelperDataSharing:yes",
-               cancelText: "aiHelperDataSharing:no",
-               middleScreenPopupContainerClassName: fm.b
-             });
-             const xm = await Nm.getResult();
-             "notificationTornDown" !== xm && Um.set(xm ? "yes" : "no")
- ... (72 more removed lines; see GitHub link above)
+       if (!dU || dU === pU) return;
+       const HU = UU.scrollTop;
+       UU.scrollTop -= EU + XU - dU.getBoundingClientRect().top, pU.getBoundingClientRect().bottom > aU.bottom && (UU.scrollTop = HU, UU.scrollTop += Math.max(0, dU.getBoundingClientRect().bottom - EU))
+     }
+ 
+     function Sa(UU, pU) {
+       if (UU.scrollHeight <= UU.clientHeight + 1) ia(UU);
+       else {
+         if (!(0, Va.scrollKeyNameToTop)(UU, pU)) {
+           const aU = pU.getBoundingClientRect().bottom - UU.getBoundingClientRect().bottom;
+           aU > 0 && (UU.scrollTop += aU), Ga(UU, pU)
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7419-L7442` → after: `L4542-L4599`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4542) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4542-L4599)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4542-L4599) · [Before (L7419-L7442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7419-L7442)

```diff
-         const fx = {
-             lookups: tm,
-             lookupRound: Jm,
-             worldCodeFiles: Zm,
-             viewedPaths: km
-           },
-           hx = {
-             retry: Im,
-             retryShown: xm,
-             chatGpt: null === Sx || void 0 === Sx ? void 0 : Sx.chatGpt,
-             retryOptions: {
-               check: ex,
-               about: nm,
-               planStep: gm,
-               wordsOnly: cm,
-               useFree: Em,
- ... (8 more removed lines; see GitHub link above)
+         ia(UU)
+       }
+     }
+ 
+     function ia(UU) {
+       const pU = UU.getBoundingClientRect().top;
+       for (const aU of Array.from(UU.querySelectorAll(".WorldCodeAiModelGroup"))) {
+         const UU = aU.querySelector(".WorldCodeAiModelGroupHeader");
+         if (!UU) continue;
+         const EU = pU + UU.offsetHeight,
+           cU = Array.from(aU.querySelectorAll(".WorldCodeAiModelRow")).some((UU => UU.getBoundingClientRect().bottom > EU + 2));
+         UU.classList.toggle("Unpinned", !cU)
+       }
+     }
+ 
+     function ja(UU) {
+ ... (42 more added lines; see GitHub link above)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7445-L7448` → after: `L4602`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4602)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4602) · [Before (L7445-L7448)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7445-L7448)

```diff
-             var xm;
-             return null !== (xm = hx.chatGpt) && void 0 !== xm ? xm : mm ? {
-               reply: ""
-             } : void 0
+             "Escape" !== UU.key || (0, La.f)(UU) || (UU.stopPropagation(), UU.preventDefault(), (0, Va.dismissSuperBotXdNotice)() || (0, Tp.e)() || CU())
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7450` → after: `L4604-L4613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4604-L4613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4604-L4613) · [Before (L7450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7450)

```diff
-         if (hm) {
+         return document.addEventListener("pointerdown", dU), document.addEventListener("keydown", HU, !0), () => {
+           null === EU || void 0 === EU || EU.removeEventListener("scroll", XU), document.removeEventListener("pointerdown", dU), document.removeEventListener("keydown", HU, !0)
+         }
+       }), [nU]);
+       const rU = cU && null !== hU,
+         TU = rU ? "Bot.xd (free) \xb7 once" : hU ? ja(hU) : AU ? Dp.F : "Bot.xd (free)";
+       return (0, dU.jsxs)("div", {
+         ref: KU,
+         className: "WorldCodeAiModelChipRow",
+         onBlur: UU => {
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7452-L7476` → after: `L4615-L4659`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4615) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4615-L4659)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4615-L4659) · [Before (L7452-L7476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7452-L7476)

```diff
-           Na(Gx, {
-             isNotice: !0
-           });
-           const mm = sa({
-             role: "assistant",
-             text: "You're asking ChatGPT this one, as you have no Super Bot.xd usage left.",
-             changes: [],
-             status: "offered",
-             isNotice: !0,
-             isCalm: !0,
-             ...hx,
-             chatGpt: null !== (Ex = hx.chatGpt) && void 0 !== Ex ? Ex : {
-               reply: ""
-             }
-           });
-           return void uX((() => La(Im)), (xm => {
- ... (9 more removed lines; see GitHub link above)
+           !nU || !UU.relatedTarget || null !== (pU = KU.current) && void 0 !== pU && pU.contains(UU.relatedTarget) || MU(!1)
+         },
+         children: [(0, dU.jsxs)("button", {
+           ref: VU,
+           className: XU()("WorldCodeAiModelChip", nU && "Open"),
+           "aria-expanded": nU,
+           "aria-label": `AI model: ${TU}`,
+           title: "Change AI model",
+           onClick: () => {
+             MU(!nU)
+           },
+           children: [hU && !rU && "" !== hU.key && (0, dU.jsx)(aa, {}), (0, dU.jsx)("span", {
+             className: "WorldCodeAiModelChipName",
+             children: TU
+           }), (0, dU.jsx)("span", {
+             className: "WorldCodeAiModelChipCaret",
+ ... (29 more added lines; see GitHub link above)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7478-L7479` → after: `L4661-L4722`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4661-L4722)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4661-L4722) · [Before (L7478-L7479)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7478-L7479)

```diff
-             }))
-           }))
+             })
+           }), (0, dU.jsxs)("div", {
+             className: "WorldCodeAiModelMenuActions",
+             children: [(0, dU.jsxs)("button", {
+               className: "WorldCodeAiSecondaryButton WorldCodeAiAddKeyButton",
+               onClick: () => {
+                 MU(!1), pU()
+               },
+               children: [(0, dU.jsx)("span", {
+                 "aria-hidden": "true",
+                 children: "+ "
+               }), "Add API key"]
+             }), hU && (0, dU.jsxs)("span", {
+               className: "WorldCodeAiModelMenuBotxd",
+               children: [HU && (rU ? (0, dU.jsxs)("button", {
+                 className: "WorldCodeAiKeyLearnMore",
+ ... (46 more added lines; see GitHub link above)
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7481-L7517` → after: `L4724-L4951`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4724) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4724-L4951)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4724-L4951) · [Before (L7481-L7517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7481-L7517)

```diff
-         if (Hm) return Na(Gx, {
-           isNotice: !0
-         }), void sa({
-           role: "assistant",
-           text: `${im?PQ(im):Vx?Qx.G:"Bot.xd"} can't be used without the safety check.`,
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           ...hx,
-           needsSafetyCheck: !0,
-           chatGpt: wx(mx)
-         });
-         const Bx = new AbortController;
-         Xa.current = Bx;
-         const px = Zx.turns;
-         px.requestStarted(Gx, void 0 !== om);
- ... (21 more removed lines; see GitHub link above)
+       }), [UU, pU]), {
+         disclosureRef: aU,
+         gearLabelRef: cU,
+         hasGearLabel: dU
+       }
+     }
+     var ta = aU(5157),
+       Ja = aU(43);
+     const ya = "kv";
+ 
+     function ka(UU) {
+       return new Promise(((pU, aU) => {
+         UU.oncomplete = () => {
+           pU()
+         }, UU.onerror = () => {
+           var pU;
+ ... (212 more added lines; see GitHub link above)
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7519-L7538` → after: `L4953-L5015`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4953) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4953-L5015)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L4953-L5015) · [Before (L7519-L7538)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7519-L7538)

```diff
-             Km = (mm, xm) => {
-               px.refused(Gx, xm, mm.safety), Na(Gx, {
-                 isNotice: !0
-               }), Om();
-               const {
-                 text: Qm,
-                 showsHelpline: am
-               } = function(mm, xm) {
-                 return {
-                   text: Wa(mm, xm),
-                   showsHelpline: "unsafeContext" !== xm.safety && Ma(xm.categories)
-                 }
-               }(tx, mm);
-               sa({
-                 role: "assistant",
-                 text: Qm,
- ... (4 more removed lines; see GitHub link above)
+             children: hU ? "Hide" : "Compare"
+           }), qU.length > 0 && sU && (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton",
+             onClick: sU,
+             children: "Go back to this code"
+           }), 0 === qU.length && (0, dU.jsx)("span", {
+             className: "WorldCodeAiSnapshotNow",
+             children: "Same as your code now"
+           })]
+         }), hU && (0, dU.jsxs)("div", {
+           className: "WorldCodeAiChanges",
+           children: [(0, dU.jsx)("p", {
+             className: "WorldCodeAiSnapshotCompareNote",
+             children: "What changed since then:"
+           }), (0, dU.jsx)("div", {
+             ref: rU,
+ ... (47 more added lines; see GitHub link above)
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7541-L7562` → after: `L5079-L5241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5079) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5079-L5241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5079-L5241) · [Before (L7541-L7562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7541-L7562)

```diff
-             Fm = null !== (Mx = null === rm || void 0 === rm ? void 0 : rm.files) && void 0 !== Mx ? Mx : Ja.current,
-             bm = Zm ? {
-               ...Fm,
-               ...Zm
-             } : Fm,
-             um = {
-               request: Im,
-               files: bm,
-               activePath: Xx,
-               errors: lm.slice(-5),
-               history: ux,
-               codeBlock: Jx,
-               failedEdits: ym,
-               canAsk: Px,
-               lookups: tm,
-               canLookUp: Jm < 3 && !cm,
- ... (6 more removed lines; see GitHub link above)
+             onKeyDown: UU => {
+               UU.stopPropagation()
+             }
+           }), (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton",
+             type: "submit",
+             disabled: "" === HU.trim() || vU,
+             children: vU ? "Adding\u2026" : "Add"
+           })]
+         }), nU && (0, dU.jsxs)("p", {
+           className: "WorldCodeAiHint",
+           children: ["That's ", hE.m, " notes, the most it keeps: delete one to add another."]
+         }), hU && (0, dU.jsx)("p", {
+           className: "WorldCodeAiAboutError",
+           children: hU
+         }), (0, dU.jsx)("p", {
+ ... (147 more added lines; see GitHub link above)
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7564-L7591` → after: `L5243-L5262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5243-L5262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5243-L5262) · [Before (L7564-L7591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7564-L7591)

```diff
-             };
-           let sm = null;
-           if (im && !zm && !qm) {
-             const mm = Date.now();
-             aa(mm), dx({
-               phase: "checking",
-               startedAt: mm,
-               playingThrough: Qm,
-               keyModel: am
-             });
-             const xm = await OX({
-               ...ex ? {
-                 request: Im
-               } : {},
-               code: (0, Am.e)(um, (0, Gm.t)(im.model.callFormat)),
-               schematicId: xx
- ... (12 more removed lines; see GitHub link above)
+             }, UU)))
+           }), pU.allowOther && cU && (0, dU.jsx)("span", {
+             className: "WorldCodeAiHint",
+             children: "Or type your own answer in the box below."
+           }), pU.allowOther && !cU && (0, dU.jsxs)("form", {
+             className: "WorldCodeAiQuestionOther",
+             onSubmit: UU => {
+               UU.preventDefault(), "" !== XU.trim() && aU(XU.trim(), !0)
+             },
+             children: [(0, dU.jsx)("input", {
+               className: "WorldCodeAiInput",
+               value: XU,
+               maxLength: 200,
+               placeholder: "Or type your own answer",
+               "aria-label": "Your own answer",
+               onChange: UU => {
+ ... (4 more added lines; see GitHub link above)
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7593-L7607` → after: `L5264-L5274`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5264) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5264-L5274)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5264-L5274) · [Before (L7593-L7607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7593-L7607)

```diff
-             });
-             if ("ok" !== xm.safety) return void Km(xm, {
-               input: um,
-               responder: "key",
-               promptVersion: "",
-               safetyScores: xm.scores
-             });
-             sm = xm.scores
-           }
-           const fm = new Map,
-             hm = mm => {
-               var xm;
-               const Qm = `${mm.format} ${mm.nativeTools}`,
-                 am = null !== (xm = fm.get(Qm)) && void 0 !== xm ? xm : (0, Am.b)(lX(), um, mm);
-               return fm.set(Qm, am), am
+             }), (0, dU.jsx)("button", {
+               className: "WorldCodeAiSecondaryButton",
+               type: "submit",
+               disabled: "" === XU.trim(),
+               children: "Send"
+             })]
+           }), (0, dU.jsx)("button", {
+             ...pa.f,
+             className: "WorldCodeAiSecondaryButton WorldCodeAiQuestionAiPicks",
+             onClick: () => {
+               aU(null, !1)
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L7609-L8078` → after: `L5276-L5330`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5276) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5276-L5330)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5276-L5330) · [Before (L7609-L8078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L7609-L8078)

```diff
-             Um = (0, Am.g)(um),
-             Nm = (0, Qx.F)(null === (ix = Qx.$.getState().status) || void 0 === ix ? void 0 : ix.provider),
-             wm = (mm, xm) => {
-               Oa.current = null, null !== xm && px.refused(Gx, xm, "unsafe" === mm.safety ? "answerUnsafe" : "answerUnchecked"), Na(Gx, {
-                 isNotice: !0
-               }), sa({
-                 role: "assistant",
-                 text: "unsafe" === mm.safety ? ja(tx, mm.categories) : "Bloxd's safety check couldn't look at that answer, so it isn't shown. Try again in a minute.",
-                 changes: [],
-                 status: "offered",
-                 isNotice: !0,
-                 ...hx
-               })
-             },
-             Bm = async mm => {
-               var xm;
- ... (454 more removed lines; see GitHub link above)
+             children: "Let the AI pick"
+           })]
+         })]
+       })
+     }
+     const bE = /^(?:const|let|var)\s+CONFIG\s*=\s*\{/gm;
+ 
+     function CE(UU, pU) {
+       let aU = 0;
+       for (; aU < pU;) {
+         const EU = UU[aU],
+           cU = UU[aU + 1];
+         let XU = aU + 1;
+         if ("/" === EU && "/" === cU) {
+           const pU = UU.indexOf("\n", aU);
+           XU = -1 === pU ? UU.length : pU
+ ... (39 more added lines; see GitHub link above)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8080-L8104` → after: `L5332-L5341`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5332) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5332-L5341)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5332-L5341) · [Before (L8080-L8104)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8080-L8104)

```diff
-           KQ && (Na(MQ, {
-             warningsSentBack: !0
-           }), fQ((mm => [{
-             id: Pa(),
-             text: (0, oQ.A)(cQ),
-             shown: "Fix this line",
-             check: !1,
-             isAutoFix: !0,
-             autoFixRound: nx + 1
-           }, ...mm]))), WQ && ZX(YQ.changes, Xx).forEach(((mm, xm) => {
-             const Qm = () => {
-               sa({
-                 role: "assistant",
-                 text: kX(mm.path),
-                 changes: [],
-                 status: "offered",
- ... (9 more removed lines; see GitHub link above)
+           continue
+         }
+         if ("/" === pU && "*" === UU[cU + 1]) {
+           const pU = UU.indexOf("*/", cU + 2);
+           if (-1 === pU) return null;
+           cU = pU + 2, aU.push({
+             type: "comment",
+             text: UU.slice(dU + 2, pU).trim(),
+             start: dU,
+             end: cU
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8106-L8125` → after: `L5343-L5349`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5343-L5349)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5343-L5349) · [Before (L8106-L8125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8106-L8125)

```diff
-           const qQ = 0 === ZQ.length ? YQ.actions.find((mm => "switchToWorldCode" === mm.kind)) : void 0,
-             zQ = YQ.changes.length > 0 && !WQ && pm,
-             LQ = WQ ? YQ.changes.map((mm => ({
-               path: mm.path,
-               text: mm.before
-             }))) : void 0,
-             CQ = nQ.length > 0 && yQ && !!Fx,
-             RQ = CQ && !zQ;
-           if (nQ.length > 0) {
-             const mm = sa({
-               role: "assistant",
-               text: "This is the part of the change that goes in World Code.",
-               changes: nQ,
-               status: "offered",
-               warnings: QQ(nQ, !1),
-               answeredBy: Zx,
- ... (4 more removed lines; see GitHub link above)
+           continue
+         }
+         if ('"' === pU || "'" === pU || "`" === pU) {
+           for (cU++; cU < UU.length && UU[cU] !== pU;) {
+             if ("\\" === UU[cU]) cU++;
+             else if ("\n" === UU[cU] && "`" !== pU) return null;
+             cU++
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8127-L8166` → after: `L5351-L5356`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5351) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5351-L5356)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5351-L5356) · [Before (L8127-L8166)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8127-L8166)

```diff
-           if ("stopped" === (TQ ? await oO(ZQ, kQ, {
-               replaced: LQ,
-               signal: Bx.signal
-             }) : "none")) return void sa({
-             role: "assistant",
-             text: "Stopped.",
-             changes: [],
-             status: "offered",
-             isNotice: !0,
-             isCalm: !0
-           });
-           bQ.length > 0 && fQ((mm => [...bQ.map((mm => ({
-             id: Pa(),
-             text: HX(Im, mm.path, mm.code),
-             shown: "Put the code in",
-             followUp: {
- ... (24 more removed lines; see GitHub link above)
+           if (cU >= UU.length) return null;
+           cU++, aU.push({
+             type: "`" === pU ? "template" : "string",
+             text: UU.slice(dU, cU),
+             start: dU,
+             end: cU
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8168-L8229` → after: `L5358-L5366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5358) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5358-L5366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5358-L5366) · [Before (L8168-L8229)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8168-L8229)

```diff
-           else if (HQ) {
-             const mm = YQ.worldCode.join("\n\n"),
-               xm = "switchToWorldCode" === (null === qQ || void 0 === qQ ? void 0 : qQ.kind) ? qQ.request : null,
-               Qm = tQ ? function(mm, xm) {
-                 return `In a code block, they asked: "${mm}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never de … [truncated]
-               }(Im, mm) : null;
-             kO(null !== Qm && void 0 !== Qm ? Qm : xm ? function(mm) {
-               return `In a code block, they asked for this in World Code, which is open now: ${mm}`
-             }(xm) : null, {
-               check: Lm,
-               about: nm,
-               useFree: Em,
-               lookupOf: Gx
-             }, tQ ? mm : void 0)
-           }
-           const ma = !!ax && 0 === nQ.length && !HQ && ("switchToWorldCode" === (null === qQ || void 0 === qQ ? void 0 : qQ.kind) || yQ && YQ.worldCode.length > 0);
- ... (46 more removed lines; see GitHub link above)
+           continue
+         }
+         const HU = /^-?(?:\d[\d_]*(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?\b/i.exec(UU.slice(cU, cU + 40));
+         if (HU && ("-" !== pU || ":" === (null === (XU = aU[aU.length - 1]) || void 0 === XU ? void 0 : XU.text))) {
+           cU += HU[0].length, aU.push({
+             type: "number",
+             text: HU[0],
+             start: dU,
+             end: cU
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8231-L8251` → after: `L5368`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5368) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5368)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5368) · [Before (L8231-L8251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8231-L8251)

```diff
-           else {
-             const mm = xQ instanceof Gm.e ? xQ.reason : "failed",
-               xm = xQ instanceof Gm.e ? xQ.why : void 0,
-               Qm = "unavailable" === mm && null === Mm && void 0 === xm ? (0, Qx.J)(Qx.$.getState()) : null,
-               am = tX.f[mm] && mx,
-               Xm = null !== xm && void 0 !== xm ? xm : !am || "busy" !== mm && "unavailable" !== mm ? (0, Gm.A)(mm) : "Bot.xd doesn't seem to be working right now.";
-             sa({
-               role: "assistant",
-               text: null === Qm ? Xm : `${Xm} ${Qm}`,
-               changes: [],
-               status: "offered",
-               isNotice: !0,
-               ...hx,
-               isFreeUnavailable: "unavailable" === mm || void 0,
-               isCheckUnavailable: "checkUnavailable" === mm || void 0,
-               chatGpt: wx(am),
- ... (5 more removed lines; see GitHub link above)
+           continue
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8253-L8273` → after: `L5370-L5375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5370) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5370-L5375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5370-L5375) · [Before (L8253-L8273)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8253-L8273)

```diff
-         var Rx, Hx
-       }, Ha = (mm, xm, Qm, am) => {
-         const Xm = function(mm, xm) {
-           return "refused" === mm.problem ? null : {
-             notice: mm.problem,
-             model: xm.model.name,
-             company: (0, zx.m)(xm.provider, xm.baseUrl, !0),
-             isServer: "custom" === xm.provider,
-             detail: mm.detail && (0, qx.x)(mm.detail, xm.key)
-           }
-         }(mm, xm);
-         if (!Xm) return (mm => {
-           Na(mm, {
-             leftOut: !0
-           })
-         })(Qm), void sa({
- ... (5 more removed lines; see GitHub link above)
+         const sU = /^[A-Za-z_$][\w$]*/.exec(UU.slice(cU, cU + 80));
+         if (sU) cU += sU[0].length, aU.push({
+           type: "word",
+           text: sU[0],
+           start: dU,
+           end: cU
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8275-L8280` → after: `L5377-L5473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5377-L5473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5377-L5473) · [Before (L8275-L8280)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8275-L8280)

```diff
-         sa({
-           role: "assistant",
-           text: "",
-           changes: [],
-           status: "offered",
-           isNotice: !0,
+         else if (cU++, aU.push({
+             type: "punct",
+             text: pU,
+             start: dU,
+             end: cU
+           }), "{[(".includes(pU)) EU++;
+         else if ("}])".includes(pU) && (EU--, 0 === EU)) return aU
+       }
+       return null
+     }
+ 
+     function fE(UU) {
+       const pU = UU.slice(1, -1);
+       let aU = "";
+       for (let EU = 0; EU < pU.length; EU++) {
+         if ("\\" !== pU[EU]) {
+ ... (81 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8282-L8293` → after: `L5475-L5476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5475-L5476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5475-L5476) · [Before (L8282-L8293)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8282-L8293)

```diff
-           keyNotice: Xm
-         })
-       }, mX = function() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const xm = rQ.trim();
-         if ("" === xm || rx && sQ.length >= 3) return;
-         const Qm = nQ && null !== nn;
-         if (!(!Qm && null !== nn && !um.g.get()) && null === mQ.l.get()) return void(0, mQ.d)().then((mm => {
-           null !== mm && xX.current()
-         }));
-         const am = (0, tX.d)({
-           hasKey: null !== nn
+           kind: "boolean",
+           value: "true" === TU.text
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8295-L8346` → after: `L5478-L5481`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5478-L5481)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5478-L5481) · [Before (L8295-L8346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8295-L8346)

```diff
-         if (rx || Qm || mm || !qa((() => {
-             xX.current()
-           }), am ? () => {
-             xX.current(!0)
-           } : void 0)) {
-           if (gQ(!1), hQ) {
-             const am = TX(hQ, xm),
-               Xm = rX(hQ, xm),
-               Om = {
-                 check: !0,
-                 useFree: Qm,
-                 isSelfContained: !0
-               };
-             return mm && !rx ? Ra(am, Xm, {
-               ...Om,
-               viaChatGpt: mm
- ... (36 more removed lines; see GitHub link above)
+         XU = MU, rU && "," === (null === (vU = aU[XU]) || void 0 === vU ? void 0 : vU.text) && (XU += 2)
+       }
+       return EU.slice(0, 30)
+     }
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8349-L8350` → after: `L5484-L5512`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5484-L5512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5484-L5512) · [Before (L8349-L8350)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8349-L8350)

```diff
-       if (rx) {
-         if (sQ.length < 3) {
+       const EU = WE(UU).find((UU => UU.key === pU.key));
+       if (!EU || EU.kind !== pU.kind || EU.raw !== pU.raw) return null;
+       let cU;
+       if ("number" === pU.kind) {
+         if ("number" !== typeof aU || !Number.isFinite(aU)) return null;
+         cU = String(Number(aU.toPrecision(12)))
+       } else if ("boolean" === pU.kind) {
+         if ("boolean" !== typeof aU) return null;
+         cU = aU ? "true" : "false"
+       } else {
+         if ("string" !== typeof aU) return null;
+         const UU = pU.raw.startsWith("'") ? "'" : '"',
+           EU = "'" === UU ? '"' : "'";
+         XU = aU, cU = `${dU=aU.includes(UU)&&!aU.includes(EU)?EU:UU}${XU.slice(0,200).replace(/\\/g,"\\\\").replace('"'===dU?/"/g:/'/g,`\\${dU}`).replace(/\n/g,"\\n").replace(/\r/g,"\\r").replace(/\t/g,"\\t").replace(/\u2028/g,"\\u2028").replace(/\u2029/g,"\\u2029").replace(/[\u0 … [truncated]
+       }
+       var XU, dU;
+ ... (13 more added lines; see GitHub link above)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8352-L8359` → after: `L5514-L5515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5514) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5514-L5515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5514-L5515) · [Before (L8352-L8359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8352-L8359)

```diff
-           const Xm = null !== (am = Qm.useFree) && void 0 !== am ? am : nQ && null !== nn;
-           Xm && gQ(!1), fQ([...sQ, {
-             id: Pa(),
-             text: mm,
-             shown: xm,
-             ...Qm,
-             useFree: Xm
-           }])
+           const pU = WE(hU).find((pU => pU.key === UU));
+           pU && pU.value !== aU && sU.get(UU) === pU.value && (hU = null !== (DU = qE(hU, pU, aU)) && void 0 !== DU ? DU : hU)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8361-L8375` → after: `L5517-L5525`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5517-L5525)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5517-L5525) · [Before (L8361-L8375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8361-L8375)

```diff
-       } else Ra(mm, xm, Qm)
-     }(0, am.useEffect)((() => {
-       var mm, xm, Qm;
-       const [am, ...Xm] = sQ;
-       if (rx || !am || ga > 0) return;
-       const Om = null === (mm = am.followUp) || void 0 === mm ? void 0 : mm.lookupOf;
-       if (void 0 !== Om && !kx.some((mm => mm.id === Om))) return void fQ(Xm);
-       if (null === (xm = am.replaced) || void 0 === xm ? void 0 : xm.some((mm => {
-           var xm;
-           let {
-             path: Qm,
-             text: am
-           } = mm;
-           return (null !== (xm = Em[Qm]) && void 0 !== xm ? xm : "") === am
-         }))) {
+         return hU === dU ? [] : [{
+           path: cU,
+           text: hU
+         }]
+       }))
+     }
+ 
+     function RE(UU) {
+       if (!Number.isInteger(UU)) {
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8377-L8384` → after: `L5527-L5528`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5527) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5527-L5528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5527-L5528) · [Before (L8377-L8384)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8377-L8384)

```diff
-         const mm = (null !== (nm = am.until) && void 0 !== nm ? nm : 0) - Date.now();
-         if (mm <= 0) return void fQ(Xm);
-         const xm = setTimeout((() => {
-           fQ((mm => [...mm]))
-         }), mm);
-         return () => {
-           clearTimeout(xm)
-         }
+         const aU = Math.min(3, (null !== (pU = String(UU).split(".")[1]) && void 0 !== pU ? pU : "").length);
+         return 10 ** -Math.max(1, aU)
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8386-L8407` → after: `L5530-L5572`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5530) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5530-L5572)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5530-L5572) · [Before (L8386-L8407)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8386-L8407)

```diff
-       if (void 0 !== am.opensPath && am.opensPath !== Bm) {
-         var gm;
-         (null === (gm = XX.current) || void 0 === gm ? void 0 : gm.id) !== am.id && (XX.current = {
-           id: am.id,
-           until: Date.now() + 3e3
-         }, aX.current({
-           role: "assistant",
-           text: kX(am.opensPath),
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !0
-         }), Cm(am.opensPath, 1));
-         const mm = XX.current.until - Date.now();
-         if (mm > 0) {
-           const xm = setTimeout((() => {
- ... (6 more removed lines; see GitHub link above)
+       const aU = Math.abs(UU);
+       return aU >= 100 ? 10 ** (Math.floor(Math.log10(aU)) - 1) : 1
+     }
+ 
+     function FE(UU) {
+       return UU.comment ? UU.comment.charAt(0).toUpperCase() + UU.comment.slice(1) : xE(UU.key)
+     }
+ 
+     function PE(UU) {
+       return "boolean" === typeof UU ? UU ? "on" : "off" : "number" === typeof UU ? String(UU) : UU.length > 20 ? `\u201c${UU.slice(0,19)}\u2026\u201d` : `\u201c${UU}\u201d`
+     }
+ 
+     function IE(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "changing";
+       if (0 === UU.length) return `Before ${pU} settings`;
+       const aU = 3 === UU.length ? 3 : 2,
+ ... (27 more added lines; see GitHub link above)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8409-L8441` → after: `L5574-L5620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5574-L5620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5574-L5620) · [Before (L8409-L8441)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8409-L8441)

```diff
-       const Ym = null !== (Qm = am.followUp) && void 0 !== Qm ? Qm : {
-         ...void 0 === am.shown ? {} : {
-           check: am.check,
-           wordsOnly: am.wordsOnly,
-           isSelfContained: am.isSelfContained,
-           isAutoFix: am.isAutoFix,
-           autoFixRound: am.autoFixRound
-         },
-         useFree: am.useFree
-       };
-       if (RX(Ym) && (0, Qx.x)(Qx.$.getState())) {
-         if (YX !== am.id) {
-           vX(am.id);
-           const mm = (0, tX.d)({
-             hasKey: null !== Lx.p.activeKey(),
-             shown: am.shown,
- ... (17 more removed lines; see GitHub link above)
+       return pU
+     }
+ 
+     function uE(UU, pU) {
+       const aU = BE(pU);
+       return [...BE(UU)].filter((UU => !aU.has(UU)))
+     }
+     const YE = new Map([
+         ["tick", ["second", "minute", "timer", "time", "every", "countdown", "wave", "always", "clock"]],
+         ["playerCommand", ["command", "/"]],
+         ["onPlayerJoin", ["join", "start", "welcome", "spawn", "enter", "arrive"]],
+         ["onPlayerLeave", ["leave", "left", "goodbye", "bye", "quit"]],
+         ["onPlayerChat", ["chat", "message", "say", "type"]],
+         ["onPlayerJump", ["jump"]],
+         ["onPlayerClick", ["click", "tap"]],
+         ["onPlayerAttack", ["attack", "hit", "swing"]],
+ ... (31 more added lines; see GitHub link above)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8443-L8491` → after: `L5622-L5631`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5622) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5622-L5631)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5622-L5631) · [Before (L8443-L8491)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8443-L8491)

```diff
-         if (null === Px || void 0 === Px || Px(), "change" === ux.action) return IQ(ux), void(null === (mm = ua.current) || void 0 === mm || mm.focus());
-         IQ(null), yX.current(TX(ux), rX(ux), {
-           check: !1,
-           wordsOnly: "explain" === ux.action,
-           isSelfContained: !0
-         })
-       }
-     }), [ux, Px]);
-     const eX = (mm, xm, Qm) => {
-         wX.add(mx, mm, xm, Date.now(), Qm).then(Gx).catch((mm => {
-           console.error("World Code AI: couldn't keep a version of the code", mm)
-         }))
-       },
-       FX = (0, am.useRef)(new Set),
-       bX = async function(mm, xm) {
-         let {
- ... (33 more removed lines; see GitHub link above)
+         const XU = null !== (cU = YE.get(pU)) && void 0 !== cU ? cU : [];
+         return !!(EU.includes(pU.toLowerCase()) || XU.includes("/") && EU.includes("/")) || SE(aU, [...XU.flatMap(LE), ...LE(UU.plainWords.join(" ")), ...UU.configKeys.flatMap(LE)])
+       }))
+     }
+ 
+     function jE(UU, pU) {
+       const aU = pU ? LE(pU) : [];
+       if (!pU || 0 === aU.length) return UU.map((() => {}));
+       const EU = UU.map((UU => iE(UU, pU, aU) || void 0 !== UU.why && SE(aU, LE(UU.why)))),
+         cU = new Set(UU.flatMap(((UU, pU) => {
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8493-L8510` → after: `L5633-L5635`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5633-L5635)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5633-L5635) · [Before (L8493-L8510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8493-L8510)

```diff
-           const am = null === (Qm = xm.findLast((xm => "user" === xm.role && xm.id < mm.id))) || void 0 === Qm ? void 0 : Qm.planStep;
-           return am ? xm.map((mm => {
-             var xm;
-             return mm.id === am.planId ? {
-               ...mm,
-               planDone: Math.max(null !== (xm = mm.planDone) && void 0 !== xm ? xm : 0, am.index + 1)
-             } : mm
-           })) : xm
-         })), ta.current = Date.now(), !0
-       }, DX = !rx && 0 === ga && (0 === sQ.length || sQ[0].id === YX), SX = (0, am.useRef)((() => Promise.resolve(!0)));
-     SX.current = async () => {
-       var mm;
-       const xm = Zx.pendingApply;
-       if (!xm || xm.targetKey !== Rm.key) return !0;
-       const Qm = kx.find((mm => mm.id === xm.entryId));
-       if (!Qm || "offered" !== Qm.status) return Zx.pendingApply = void 0, !0;
- ... (2 more removed lines; see GitHub link above)
+           return EU[pU] && null !== (aU = UU.uses) && void 0 !== aU ? aU : []
+         }))),
+         XU = UU.map(((UU, pU) => {
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8512` → after: `L5637`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5637) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5637)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5637) · [Before (L8512)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8512)

```diff
-           return (null !== (xm = Ja.current[mm.path]) && void 0 !== xm ? xm : "") === mm.before
+           return EU[pU] || (null !== (aU = UU.uses) && void 0 !== aU ? aU : []).some((UU => cU.has(UU)))
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8514-L8565` → after: `L5639-L5648`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5639) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5639-L5648)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5639-L5648) · [Before (L8514-L8565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8514-L8565)

```diff
-       if (Date.now() > xm.until) return Zx.pendingApply = void 0, Xm && sa({
-         role: "assistant",
-         text: "That change couldn't go in. Press Apply to try again.",
-         changes: [],
-         status: "offered",
-         isNotice: !0
-       }), !0;
-       if (!Xm || FX.current.has(Qm.id)) return !1;
-       const Om = await bX({
-         id: Qm.id,
-         changes: am,
-         isPartial: void 0 !== xm.picked
-       }, zO(Qm.id), {
-         tryAgainLater: !0
-       });
-       Om && Zx.pendingApply === xm && (Zx.pendingApply = void 0), Om && xm.byItself && Na(Qm.id, {
- ... (36 more removed lines; see GitHub link above)
+       if (!EU.includes(!0)) return UU.map((() => {}));
+       const dU = new Set(UU.flatMap((UU => UU.names)));
+       return UU.map(((UU, EU) => {
+         if (0 === UU.names.length) {
+           var HU, sU;
+           const EU = (null !== (HU = UU.takesOut) && void 0 !== HU ? HU : []).filter((UU => ("CONFIG" === UU || YE.has(UU)) && !dU.has(UU)));
+           return 0 === EU.length || iE({
+             ...UU,
+             names: EU
+           }, pU, aU) || void 0 !== UU.why && SE(aU, LE(UU.why)) || (null !== (sU = UU.removedUses) && void 0 !== sU ? sU : []).some((UU => cU.has(UU))) ? void 0 : "takesOut"
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8567-L8568` → after: `L5650-L5699`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5650-L5699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5650-L5699) · [Before (L8567-L8568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8567-L8568)

```diff
-       }, ...xm])), !0)
-     }, (0, am.useEffect)((() => {
+         if (!XU[EU]) return UU.onlyAdds ? "adds" : "changes"
+       }))
+     }
+     const eE = new Map([
+       ["tick", "Runs all the time"],
+       ["playerCommand", "Chat commands like /help"],
+       ["onPlayerJoin", "When a player joins"],
+       ["onPlayerLeave", "When a player leaves"],
+       ["onPlayerChat", "Chat messages"],
+       ["onPlayerJump", "When a player jumps"],
+       ["onPlayerClick", "When a player clicks"],
+       ["onPlayerAttack", "When a player attacks"],
+       ["onPlayerKilledOtherPlayer", "When someone gets a kill"],
+       ["onPlayerDamagingOtherPlayer", "When players hit each other"],
+       ["onPlayerKilledMob", "When a player kills a mob"],
+       ["onPlayerDamagingMob", "When a player hits a mob"],
+ ... (34 more added lines; see GitHub link above)
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8570-L8587` → after: `L5701-L5767`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5701-L5767)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5701-L5767) · [Before (L8570-L8587)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8570-L8587)

```diff
-       if ((null === (mm = Zx.pendingInsert) || void 0 === mm ? void 0 : mm.targetKey) !== Rm.key) return;
-       const xm = setInterval((() => {
-         NX.current() && clearInterval(xm)
-       }), 250);
-       return () => {
-         clearInterval(xm)
-       }
-     }), [Zx, Rm.key, bx, Em]);
-     const pX = mm => {
-         ba((() => {
-           (0, cm.d)()
-         }), Math.max(0, ta.current + 600 - Date.now())), sa({
-           role: "assistant",
-           text: mm ? "Saving your game with //export, without this change. Apply it and ask me to save again to keep it too." : "Saving your game with //export. The chat says when it's saved.",
-           changes: [],
-           status: "offered",
- ... (2 more removed lines; see GitHub link above)
+       return null !== (pU = eE.get(UU)) && void 0 !== pU ? pU : "CONFIG" === UU ? "Settings" : void 0
+     }
+     eE.keys();
+     const tE = /^(?:export\s+)?(?:async\s+)?function\b|^(?:(?:const|let|var)\s+)?\w+\s*=\s*(?:async\s+)?(?:function\b|\([^)]*\)\s*=>|\w+\s*=>)/;
+ 
+     function JE(UU) {
+       const pU = UU.trim();
+       return "" === pU || /^(?:\/\/|\/\*|\*)/.test(pU)
+     }
+ 
+     function yE(UU) {
+       const pU = UU.map((UU => UU.replace(/(["'`])(?:\\.|(?!\1).)*\1/g, "").replace(/\/\/.*$/, ""))).join("\n");
+       return ["{}", "()", "[]"].every((UU => {
+         let [aU, EU] = UU;
+         return pU.split(aU).length === pU.split(EU).length
+       }))
+ ... (51 more added lines; see GitHub link above)
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8589-L8632` → after: `L5769-L5792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5769-L5792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5769-L5792) · [Before (L8589-L8632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8589-L8632)

```diff
-       },
-       FO = (mm, xm) => {
-         let {
-           leavesChangeBehind: Qm,
-           hasWorldCodePart: am
-         } = xm;
-         Qm ? sa({
-           role: "assistant",
-           text: XO(am),
-           changes: [],
-           status: "offered",
-           isNotice: !0
-         }) : (sa({
-           role: "assistant",
-           text: "Taking you to World Code\u2026",
-           changes: [],
- ... (28 more removed lines; see GitHub link above)
+       }
+       const HU = [];
+       for (const sU of EU) {
+         const UU = HU[HU.length - 1],
+           pU = [...sU.removed, ...sU.added].every(JE);
+         UU && (pU || [...UU.removed, ...UU.added].every(JE)) ? HU[HU.length - 1] = {
+           removed: [...UU.removed, ...sU.removed],
+           added: [...UU.added, ...sU.added]
+         } : HU.push(sU)
+       }
+       return HU.every((UU => yE(UU.removed) && yE(UU.added))) ? HU : [UU]
+     }
+ 
+     function gE(UU, pU) {
+       const aU = [];
+       for (const XU of (0, wp.d)(UU, pU)) {
+ ... (8 more added lines; see GitHub link above)
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8634-L8661` → after: `L5794-L5805`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5794) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5794-L5805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5794-L5805) · [Before (L8634-L8661)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8634-L8661)

```diff
-       },
-       ZO = mm => Jx && "direct" === mm && pm && !!Fx,
-       kO = (mm, xm, Qm) => {
-         Fx && (sa({
-           role: "assistant",
-           text: "Moving to World Code\u2026",
-           changes: [],
-           status: "offered",
-           isNotice: !0,
-           isCalm: !0
-         }), ba((() => {
-           null !== mm && (Zx.pendingInsert = {
-             targetKey: JX.d.key,
-             request: mm,
-             options: xm,
-             code: Qm,
- ... (12 more removed lines; see GitHub link above)
+       }
+       const EU = [];
+       let cU = 0;
+       for (let XU = 0; XU < aU.length; XU++) {
+         const UU = aU[XU];
+         if ("same" === UU.kind) {
+           EU.push(UU);
+           continue
+         }
+         let pU = oE(UU);
+         if (1 === pU.length) {
+           let EU = XU + 1;
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8663-L8674` → after: `L5807-L5810`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5807-L5810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5807-L5810) · [Before (L8663-L8674)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8663-L8674)

```diff
-           let am = null;
-           for (const Om of mm) {
-             var Xm;
-             const mm = await sm(Om, xm);
-             Qm.push(Om.call ? {
-               ...mm.result,
-               call: Om.call
-             } : mm.result), am = null !== (Xm = mm.worldCodeFiles) && void 0 !== Xm ? Xm : am
-           }
-           return {
-             results: Qm,
-             worldCodeFiles: am
+           for (; EU < aU.length; EU++) {
+             const UU = aU[EU];
+             if ("same" !== UU.kind || !/^[\s})\];,]+$/.test(UU.text)) break;
+             cU.push(UU.text)
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8676-L8751` → after: `L5812-L5816`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5812) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5812-L5816)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5812-L5816) · [Before (L8676-L8751)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8676-L8751)

```diff
-         }(mm, {
-           files: Ja.current,
-           docs: lX(),
-           errors: lm,
-           viewChunk: null !== nx && void 0 !== nx ? nx : mO,
-           viewGameState: null !== ex && void 0 !== ex ? ex : xO,
-           readWorldCode: Xx,
-           fetchDocsPage: mm => (0, tm.d)(mm, window.location.origin, nm)
-         });
-         if (null !== nm && void 0 !== nm && nm.aborted) return "stopped";
-         const Ym = gm.results,
-           cm = mm.flatMap((mm => "view_file" === mm.name && void 0 !== mm.args.path && mm.args.path in Ja.current ? [mm.args.path] : [])),
-           Km = {
-             ...xm.options,
-             lookups: [...(null !== (Qm = xm.options.lookups) && void 0 !== Qm ? Qm : []).map(fX), ...Ym],
-             worldCodeFiles: null !== (am = gm.worldCodeFiles) && void 0 !== am ? am : xm.options.worldCodeFiles,
- ... (60 more removed lines; see GitHub link above)
+           const dU = cU.length > 0 ? oE({
+             removed: [...UU.removed, ...cU],
+             added: [...UU.added, ...cU]
+           }) : pU;
+           dU.length > 1 && (pU = dU, XU = EU - 1)
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8753-L8755` → after: `L5818-L5822`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5818-L5822)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5818-L5822) · [Before (L8753-L8755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8753-L8755)

```diff
-       } catch (am) {
-         console.error("World Code AI: couldn't forget a note", am), Na(mm.id, {
-           forgetStatus: void 0
+         for (const aU of pU) EU.push({
+           kind: "hunk",
+           index: cU++,
+           removed: aU.removed,
+           added: aU.added
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8758-L8772` → after: `L5825-L5917`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5825-L5917)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5825-L5917) · [Before (L8758-L8772)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8758-L8772)

```diff
-     }, sO = (0, am.useCallback)((mm => mm.flatMap((mm => (0, sX.A)(lX(), mm, Jx)))), [Jx]), GO = (0, am.useRef)({}), fO = (0, am.useRef)({}), hO = (0, am.useRef)(Promise.resolve()), UO = (0, am.useRef)([]), NO = (0, am.useRef)(new Map), wO = (0, am.useRef)(new Map), IO = (0, am.u … [truncated]
-       kQ.current = !1, UO.current = [], NO.current = new Map, wO.current = new Map, IO.current = null, GO.current = {}, fO.current = {}, TQ(null)
-     }, BO = async () => {
-       if (!SQ) return;
-       const mm = Ja.current,
-         xm = function(mm, xm, Qm) {
-           return Object.entries(xm).flatMap((xm => {
-             var am;
-             let [Xm, Om] = xm;
-             const nm = Qm[Xm];
-             if (void 0 === nm) return [];
-             const gm = new Map(qQ(null !== (am = mm[Xm]) && void 0 !== am ? am : "").map((mm => [mm.key, mm.value]))),
-               Ym = new Map(qQ(Om).map((mm => [mm.key, mm.value])));
-             let cm = nm;
-             for (const [mm, Qm] of gm) {
+       return EU
+     }
+ 
+     function mE(UU) {
+       var pU, aU;
+       const EU = /^\s*(?:export\s+)?(?:async\s+)?function\s*\*?\s*(\w+)|^\s*(?:export\s+)?(?:const|let|var|class)\s+(\w+)|^(\w+)\s*=(?!=)/.exec(UU);
+       return EU ? null !== (pU = null !== (aU = EU[1]) && void 0 !== aU ? aU : EU[2]) && void 0 !== pU ? pU : EU[3] : void 0
+     }
+ 
+     function wE(UU) {
+       const pU = mE(UU);
+       if (!pU || /^\s/.test(UU)) return;
+       return /^(?:export\s+)?(?:async\s+)?function\b/.test(UU) || /=\s*(?:async\s+)?(?:function\b|\(|\w+\s*=>)/.test(UU) || "CONFIG" === pU ? QE(pU) : void 0
+     }
+ 
+     function OE(UU) {
+ ... (77 more added lines; see GitHub link above)
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8774-L8792` → after: `L5919-L5931`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5919) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5919-L5931)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5919-L5931) · [Before (L8774-L8792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8774-L8792)

```diff
-               const xm = qQ(cm).find((xm => xm.key === mm));
-               xm && xm.value !== Qm && Ym.get(mm) === xm.value && (cm = null !== (Km = zQ(cm, xm, Qm)) && void 0 !== Km ? Km : cm)
-             }
-             return cm === nm ? [] : [{
-               path: Xm,
-               text: cm
-             }]
-           }))
-         }(SQ, GO.current, mm);
-       if (xm.length > 0) {
-         if (!await im(xm)) return;
-         eX(function(mm) {
-           const xm = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).filter((xm => mm.includes(xm.name))).map((mm => ({
-             name: mm.name,
-             from: mm.to,
-             to: mm.from
- ... (3 more removed lines; see GitHub link above)
+               return null !== (pU = sU.get(UU)) && void 0 !== pU ? pU : UU
+             })) : UU.map(AU))
+           },
+           pU = [XU.length > 0 ? `${UU(XU)} \u2014 changed` : "", dU.length > 0 ? `${UU(dU)} \u2014 added` : "", HU.length > 0 ? `${UU(HU)} \u2014 taken out` : ""].filter(Boolean),
+           aU = [...nU.filter((UU => sU.has(UU))), ...nU.filter((UU => !sU.has(UU)))],
+           EU = hU.every((UU => dU.includes(UU)));
+         return {
+           named: Ec(pU.join("; ")),
+           codeNames: aU,
+           takesOut: HU,
+           isPlain: !0,
+           about: DU(hU, EU)
+         }
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8794-L8841` → after: `L5933-L5960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5933-L5960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5933-L5960) · [Before (L8794-L8841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8794-L8841)

```diff
-       EO()
-     }, pO = !Jx && Object.values(Em).some((mm => qQ(mm).length > 0)), lO = function(mm) {
-       let {
-         codeBlock: xm,
-         hasSettings: Qm,
-         canEdit: Xm
-       } = mm;
-       return (0, am.useEffect)((() => {
-         (0, eQ.E)("aiNotes", !xm)
-       }), [xm]), (0, am.useEffect)((() => {
-         (0, eQ.E)("aiGameSettings", Qm)
-       }), [Qm]), (0, am.useEffect)((() => {
-         (0, eQ.E)("aiEdits", Xm)
-       }), [Xm]), (0, FQ.m)("aiHelperOverview")
-     }({
-       codeBlock: Jx,
- ... (32 more removed lines; see GitHub link above)
+       const MU = [XU.length > 0 ? `changes ${pc(XU.map(AU))}` : "", dU.length > 0 ? `adds ${pc(dU.map(AU))}` : "", HU.length > 0 ? `takes out ${pc(HU.map(AU))}` : ""].filter(Boolean);
+       if (MU.length > 0) return {
+         named: Ec(MU.join(", ")),
+         codeNames: nU,
+         takesOut: HU,
+         isPlain: !1,
+         about: DU([], !1)
+       };
+       const KU = pU.flatMap((UU => "same" === UU.kind ? [UU.text] : UU.added));
+       for (let VU = KU.length - 1; VU >= 0; VU--) {
+         const UU = KU[VU],
+           pU = /^\s/.test(UU) ? void 0 : mE(UU);
+         if (!pU && "" !== UU.trim() && !/^\s/.test(UU) && !/^(?:\/\/|\/\*|\*)/.test(UU.trim())) break;
+         if (pU) {
+           const aU = wE(UU);
+           if (aU) return sU.set(pU, aU), {
+ ... (12 more added lines; see GitHub link above)
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8844-L8881` → after: `L5963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5963) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5963) · [Before (L8844-L8881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8844-L8881)

```diff
-       else iO(mm.id, "declined")
-     }, jO = mm => {
-       var xm;
-       const Qm = null === (xm = kx.find((xm => xm.id === mm))) || void 0 === xm ? void 0 : xm.target.key;
-       return kx.findLast((xm => "user" === xm.role && xm.id < mm && xm.target.key === Qm))
-     }, qO = mm => {
-       var xm;
-       return null === (xm = jO(mm)) || void 0 === xm ? void 0 : xm.asked
-     }, zO = mm => {
-       var xm, Qm;
-       const am = jO(mm);
-       return null !== (xm = null !== (Qm = null === am || void 0 === am ? void 0 : am.about) && void 0 !== Qm ? Qm : null === am || void 0 === am ? void 0 : am.text) && void 0 !== xm ? xm : "a change"
-     }, LO = kx.filter(Ga), CO = null === (Dm = LO[LO.length - 1]) || void 0 === Dm ? void 0 : Dm.id, RO = null !== (Jm = null === (Zm = LO.findLast((mm => "user" === mm.role))) || void 0 === Zm ? void 0 : Zm.id) && void 0 !== Jm ? Jm : 0, HO = LO.length < kx.length, mn = LO[LO.le … [truncated]
-       var Qm;
-       Ra(null !== (Qm = mm.retry) && void 0 !== Qm ? Qm : "", mm.retryShown, {
-         ...mm.retryOptions,
- ... (22 more removed lines; see GitHub link above)
+       }
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8883-L8889` → after: `L5965-L5991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5965) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5965-L5991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5965-L5991) · [Before (L8883-L8889)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8883-L8889)

```diff
-         activeKey: nm,
-         cutShortActions: (mm, xm) => ({
-           canFinish: !am && mm === gm && (null === nm || void 0 === nm ? void 0 : nm.id) === xm.keyId && nm.model.id === xm.modelId,
-           onFinish: () => {
-             Xm(xm.request, {
-               retryOf: mm,
-               continueFrom: xm.written
+         named: 0 === UU.added.length ? `Takes out lines from line ${aU}` : `Changes line ${aU}`,
+         codeNames: [],
+         takesOut: [],
+         isPlain: !1,
+         about: DU([], !1)
+       }
+     }
+ 
+     function Hc(UU, pU) {
+       var aU;
+       const EU = (null !== (aU = UU.parts) && void 0 !== aU ? aU : []).map((UU => {
+           return {
+             why: UU.why,
+             lines: (pU = UU.code, new Set(pU.split("\n").map((UU => UU.trim())).filter((UU => UU.length > 1))))
+           };
+           var pU
+ ... (11 more added lines; see GitHub link above)
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8892-L8912` → after: `L5994-L6041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R5994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L5994-L6041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L5994-L6041) · [Before (L8892-L8912)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8892-L8912)

```diff
-         }),
-         noticeActions: (mm, xm, Qm) => ({
-           notice: Qm.notice,
-           onRetry: () => {
-             Xm(xm, {
-               retryOf: mm
-             })
-           },
-           onUseFree: () => {
-             Xm(xm, {
-               useFree: !0,
-               retryOf: mm
-             })
-           },
-           onCheckKey: Om
-         })
- ... (5 more removed lines; see GitHub link above)
+           const dU = dc(UU, cU.slice(0, pU), XU),
+             HU = XU;
+           return XU += UU.added.length, [{
+             index: UU.index,
+             removed: UU.removed,
+             added: UU.added,
+             line: HU,
+             ...dU,
+             ...aU ? {
+               why: aU.why
+             } : {}
+           }]
+         })),
+         HU = jE(dU.map((UU => ({
+           ...UU.about,
+           ...UU.why ? {
+ ... (32 more added lines; see GitHub link above)
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8914-L8916` → after: `L6043-L6044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6043-L6044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6043-L6044) · [Before (L8914-L8916)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8914-L8916)

```diff
-           useFree: Qm,
-           retryOf: am,
-           continueFrom: Xm
+           line: pU,
+           ...aU
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8918-L8924` → after: `L6046-L6070`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6046-L6070)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6046-L6070) · [Before (L8918-L8924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8918-L8924)

```diff
-         const Om = kx.find((mm => mm.id === am));
-         return Ra(mm, null === Om || void 0 === Om ? void 0 : Om.retryShown, {
-           ...null === Om || void 0 === Om ? void 0 : Om.retryOptions,
-           useFree: Qm,
-           retryOf: am,
-           continueFrom: Xm
-         })
+         return sU.filter((UU => hU(UU) === hU(aU))).length > 1 ? {
+           ...aU,
+           label: `${aU.label} (line ${pU})`
+         } : aU
+       }))
+     }
+ 
+     function sc(UU, pU) {
+       const aU = gE(UU.before, UU.after),
+         EU = aU.flatMap((UU => "same" === UU.kind ? [UU.text] : pU.has(UU.index) ? UU.added : UU.removed));
+       if (0 === EU.length) return "";
+       const cU = (aU.every((UU => "same" === UU.kind || pU.has(UU.index))) ? UU.after : UU.before).endsWith("\n") ? "\n" : "";
+       return `${EU.join("\n")}${cU}`
+     }
+     const hc = {
+         added: "adds",
+ ... (9 more added lines; see GitHub link above)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8926-L8963` → after: `L6072-L6109`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6072) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6072-L6109)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6072-L6109) · [Before (L8926-L8963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8926-L8963)

```diff
-       onCheckKey: Xn
-     }), vn = (0, Qx.v)(la) ? la.status : null, cn = (0, Ox.u)(), Kn = function(mm, xm) {
-       return mm ? {
-         status: mm,
-         store: Qx.$,
-         resetsAt: mm.isSuper ? mm.resetsAt : null
-       } : "ok" === (null === xm || void 0 === xm ? void 0 : xm.availability) || "noUsageLeft" === (null === xm || void 0 === xm ? void 0 : xm.availability) ? {
-         status: xm,
-         store: Ox.m,
-         resetsAt: xm.resetsAt
-       } : null
-     }(vn, nn ? null : cn), yn = null !== (om = null === Kn || void 0 === Kn ? void 0 : Kn.resetsAt) && void 0 !== om ? om : null, en = null !== (Tm = null === Kn || void 0 === Kn ? void 0 : Kn.store) && void 0 !== Tm ? Tm : null, Fn = (0, am.useRef)({
-       store: null,
-       resetsAt: 0,
-       count: 0,
-       nextAt: 0
- ... (22 more removed lines; see GitHub link above)
+       Dc = Object.keys(hc).join("|"),
+       vc = new Set(["is", "its", "this", "was", "as", "us", "always", "less", "plus", "across", "yours", "theirs"]),
+       Ac = /(?:^|[,;:(]|\b(?:and|so|but|or|then|right|because|until|since|just|even))\s*$/i;
+     const nc = /```[\s\S]*?(?:```|$)|`[^`\n]*`|"[^"\n]*"|\u201c[^\u201d\n]*\u201d|['\u2018][^'\u2019\n]*['\u2019](?![\w])/g;
+ 
+     function Mc(UU) {
+       return !/^['\u2018]/.test(UU[0]) || !(0, Wp.c)(UU, "\\w\u2019'")
+     }
+ 
+     function Kc(UU) {
+       return (0, Wp.e)(UU, nc, Mc).map((UU => [UU.index, UU.index + UU[0].length]))
+     }
+     const Vc = /\b(?:last time|before|earlier|previous(?:ly)?|already|in my last|a mistake|an error|wrong)\b/i;
+ 
+     function bc(UU) {
+       const pU = Kc(UU),
+ ... (22 more added lines; see GitHub link above)
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L8966-L9000` → after: `L6112-L6122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6112) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6112-L6122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6112-L6122) · [Before (L8966-L9000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L8966-L9000)

```diff
-       const mm = setTimeout((() => {
-         aa(Date.now())
-       }), Math.max(0, (yn - Qa - 1) % 6e4 + 1 - (Date.now() - Qa)));
-       return () => {
-         clearTimeout(mm)
-       }
-     }), [yn, en, Qa]);
-     const bn = nn ? `${nn.id}/${nn.model.id}` : null;
-     (0, am.useEffect)((() => {
-       gQ(!1)
-     }), [bn]);
-     const Vn = Object.values(Em).some((mm => "" !== mm.trim())),
-       Dn = fx || ix || xQ || null !== aQ,
-       un = "aiAnswer" === lO || ("aiNotes" === lO || "aiGameSettings" === lO || "aiGear" === lO) && Dn ? lO : "aiPanel",
-       Pn = (0, am.useRef)(null),
-       tn = (0, am.useRef)(null),
- ... (19 more removed lines; see GitHub link above)
+       for (const XU of UU.matchAll(/\bnow ([a-z]{2,}s)\b/g)) {
+         const pU = Math.max(UU.lastIndexOf(".", XU.index), UU.lastIndexOf("\n", XU.index)) + 1,
+           dU = /[.!?](?=\s|$)|\n/.exec(UU.slice(XU.index)),
+           HU = UU.slice(pU, dU ? XU.index + dU.index : UU.length),
+           sU = EU.some((UU => XU.index < UU.at + UU.length && UU.at < XU.index + XU[0].length)),
+           hU = Ac.test(UU.slice(pU, XU.index));
+         vc.has(XU[1]) || hU || aU(XU.index) || Vc.test(HU) || sU || EU.push({
+           at: XU.index,
+           length: XU[0].length,
+           words: `will ${cU=XU[1],"has"===cU?"have":cU.endsWith("ies")?`${cU.slice(0,-3)}y`:/(?:ch|sh|x|zz|o|ss)es$/.test(cU)?cU.slice(0,-2):cU.slice(0,-1)}`
+         })
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9041-L9072` → after: `L6125-L6168`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6125-L6168)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6125-L6168) · [Before (L9041-L9072)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9041-L9072)

```diff
-       fQ([]), null === (mm = Xa.current) || void 0 === mm || mm.abort(), Va()
-     }, Tn = (0, nm.jsxs)("div", {
-       className: Om()("WorldCodeAiPanel", aQ && "WorldCodeAiPanel-aiView"),
-       children: [(0, nm.jsxs)("div", {
-         className: "WorldCodeAiHeader",
-         "data-panel-drag": !0,
-         children: [(0, nm.jsx)("span", {
-           className: "WorldCodeAiTitle",
-           children: "AI Helper"
-         }), (0, nm.jsx)("span", {
-           ref: An,
-           className: "WorldCodeAiDisclosure",
-           title: "AI can be wrong. Check its changes.",
-           children: "AI can be wrong."
-         }), Dn && (0, nm.jsx)("button", {
-           ref: Pn,
- ... (16 more removed lines; see GitHub link above)
+       return EU.sort(((UU, pU) => pU.at - UU.at)).reduce(((UU, pU) => UU.slice(0, pU.at) + pU.words + UU.slice(pU.at + pU.length)), UU)
+     }
+ 
+     function Cc(UU) {
+       return UU.replace(/^(?:xml|html|text|plaintext)[ \t]*\n+(?=```|<tool_call\b)/gm, "")
+     }
+     var rc = aU(56043);
+ 
+     function Tc(UU) {
+       let {
+         path: pU,
+         field: aU,
+         onWrite: cU,
+         isChanged: XU
+       } = UU;
+       const [HU, sU] = (0, EU.useState)(null), [hU, DU] = (0, EU.useState)(null), vU = FE(aU), [AU, MU] = (0, EU.useState)(!1), KU = (0, EU.useRef)(null), VU = async UU => {
+ ... (28 more added lines; see GitHub link above)
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9074-L9083` → after: `L6170-L6187`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6170) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6170-L6187)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6170-L6187) · [Before (L9074-L9083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9074-L9083)

```diff
-         }), Dn && rx && (0, nm.jsx)("button", {
-           className: "WorldCodeAiStop WorldCodeAiHeaderStop",
-           onClick: Sn,
-           children: "Stop answer"
-         }), !Dn && !Jx && (0, nm.jsx)(bQ, {
-           step: "aiNotes",
-           placement: "bottom",
-           children: (0, nm.jsx)("button", {
-             className: Om()("WorldCodeAiLinkButton", ix && "WorldCodeAiLinkButton-active"),
-             "aria-pressed": ix,
+         }), "boolean" === aU.kind ? (0, dU.jsxs)("label", {
+           className: "WorldCodeAiSwitch",
+           children: [(0, dU.jsx)(nU.b, {
+             id: CU,
+             checked: !0 === aU.value,
+             disabled: !cU,
+             onChange: UU => {
+               VU(UU.target.checked)
+             }
+           }), (0, dU.jsx)("span", {
+             children: aU.value ? "On" : "Off"
+           })]
+         }) : (0, dU.jsxs)("div", {
+           className: "WorldCodeAiSettingControl",
+           children: ["number" === aU.kind && (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton WorldCodeAiStepper",
+ ... (2 more added lines; see GitHub link above)
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9085` → after: `L6189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6189) · [Before (L9085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9085)

```diff
-               hx(!1), QQ(!1), Hx(!ix)
+               VU(aU.value - RE(aU.value))
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9087-L9096` → after: `L6191-L6201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6191) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6191-L6201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6191-L6201) · [Before (L9087-L9096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9087-L9096)

```diff
-             children: "AI notes"
-           })
-         }), !Dn && pO && (0, nm.jsx)(bQ, {
-           step: "aiGameSettings",
-           placement: "bottom",
-           children: (0, nm.jsx)("button", {
-             className: Om()("WorldCodeAiLinkButton", xQ && "WorldCodeAiLinkButton-active"),
-             "aria-pressed": xQ,
-             onClick: () => {
-               EO(), hx(!1), Hx(!1), QQ(!xQ)
+             children: "\u2212"
+           }), (0, dU.jsx)("input", {
+             id: CU,
+             className: "WorldCodeAiInput WorldCodeAiSettingInput",
+             type: "number" === aU.kind ? "number" : "text",
+             inputMode: "number" === aU.kind ? "decimal" : void 0,
+             maxLength: "string" === aU.kind ? 200 : void 0,
+             value: null !== HU && void 0 !== HU ? HU : String(aU.value),
+             disabled: !cU,
+             onChange: UU => {
+               sU(UU.target.value)
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9098-L9121` → after: `L6203-L6210`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6203-L6210)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6203-L6210) · [Before (L9098-L9121)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9098-L9121)

```diff
-             children: "Game settings"
-           })
-         }), !Dn && sx.length > 0 && (0, nm.jsx)("button", {
-           className: Om()("WorldCodeAiLinkButton", fx && "WorldCodeAiLinkButton-active"),
-           "aria-pressed": fx,
-           onClick: () => {
-             aa(Date.now()), Hx(!1), QQ(!1), hx(!fx)
-           },
-           children: "History"
-         }), !Dn && kx.length > 0 && (0, nm.jsx)("button", {
-           className: "WorldCodeAiLinkButton",
-           disabled: !!rx,
-           onClick: () => {
-             rO(), fQ([]), Tx([]), Zx.turns = new zm
-           },
-           children: "New chat"
- ... (8 more removed lines; see GitHub link above)
+             onBlur: bU,
+             onKeyDown: UU => {
+               UU.stopPropagation(), (0, La.f)(UU.nativeEvent) || ("Enter" === UU.key ? bU() : "Escape" === UU.key && sU(null))
+             }
+           }), "number" === aU.kind && (0, dU.jsx)("button", {
+             className: "WorldCodeAiSecondaryButton WorldCodeAiStepper",
+             "aria-label": `More ${vU}`,
+             disabled: !cU,
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9123` → after: `L6212`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6212) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6212) · [Before (L9123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9123)

```diff
-               an.current = !1, OQ("settings")
+               VU(aU.value + RE(aU.value))
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9125-L9132` → after: `L6214-L6221`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6214) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6214-L6221)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6214-L6221) · [Before (L9125-L9132)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9125-L9132)

```diff
-             children: [(0, nm.jsx)(Vm.d, {
-               name: "gear"
-             }), kn && (0, nm.jsx)("span", {
-               ref: Zn,
-               className: "WorldCodeAiGearLabel",
-               children: "Settings"
-             })]
-           })
+             children: "+"
+           })]
+         }), hU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiAboutError",
+           children: hU
+         }), XU && !hU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiSettingDone",
+           children: "\u2713 Changed in your code"
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9134-L9738` → after: `L6223-L6252`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6223-L6252)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6223-L6252) · [Before (L9134-L9738)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9134-L9738)

```diff
-       }), (0, nm.jsxs)("div", {
-         className: "WorldCodeAiMessages",
-         ref: Da,
-         role: Dn ? void 0 : "log",
-         "aria-live": Dn ? void 0 : "polite",
-         children: [fx && (0, nm.jsx)(UQ, {
-           snapshots: sx,
-           files: Em,
-           now: Qa,
-           onRestore: pm && !rx ? mm => {
-             (async mm => {
-               const xm = Ja.current,
-                 Qm = GQ(mm, xm);
-               if (0 === Qm.length) return;
-               if (!await im(Qm)) return;
-               eX("Before going back", xm), hx(!1), null !== va && rO();
- ... (589 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function fc(UU) {
+       let {
+         files: pU,
+         onWrite: aU,
+         onTryIt: EU,
+         onUndo: cU,
+         before: XU
+       } = UU;
+       const HU = Object.entries(pU).flatMap((UU => {
+         let [pU, aU] = UU;
+         const EU = WE(aU);
+         return EU.length > 0 ? [{
+           path: pU,
+ ... (14 more added lines; see GitHub link above)
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9740-L9742` → after: `L6254-L6257`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6254-L6257)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6254-L6257) · [Before (L9740-L9742)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9740-L9742)

```diff
-             children: Jx ? "What should happen when someone clicks this block? Ask in your own words." : "What do you want your world to do? Ask in your own words."
-           }), (0, nm.jsxs)("div", {
-             className: "WorldCodeAiChips",
+             className: "WorldCodeAiAboutNote",
+             children: "Changes go into your code straight away. Try them in your world."
+           }), (EU || cU) && (0, dU.jsxs)("div", {
+             className: "WorldCodeAiSettingActions",
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9744-L9771` → after: `L6259-L6263`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6259) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6259-L6263)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6259-L6263) · [Before (L9744-L9771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9744-L9771)

```diff
-               ...Ex.e,
-               className: "WorldCodeAiChip",
-               onClick: () => {
-                 Ra("Explain what my code does")
-               },
-               children: "Explain my code"
-             }), Vn && !Jx && !pO && pm && (0, nm.jsx)("button", {
-               ...Ex.e,
-               className: "WorldCodeAiChip",
-               onClick: () => {
-                 Ra("Put the numbers and messages in my code that I might want to change (times, amounts, messages) in CONFIG settings at the top, and use them from there. Change nothing else.", "Make settings I can change")
-               },
-               children: "Make settings I can change"
-             }), (pm ? Jx ? iX : MX : []).map((mm => (0, am.createElement)("button", {
-               ...Ex.e,
-               key: mm,
- ... (12 more removed lines; see GitHub link above)
+               className: "WorldCodeAiPrimaryButton",
+               onClick: EU,
+               children: "Try it in my world"
+             }), cU && (0, dU.jsx)("button", {
+               className: "WorldCodeAiLinkButton",
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9773` → after: `L6265`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6265) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6265)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6265) · [Before (L9773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9773)

```diff
-               children: "Add your own API key"
+               children: "Undo these changes"
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9775-L9837` → after: `L6267-L6286`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6267) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6267-L6286)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6267-L6286) · [Before (L9775-L9837)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9775-L9837)

```diff
-           })]
-         }), !Dn && rx && (0, nm.jsx)("div", {
-           className: "WorldCodeAiEntry WorldCodeAiEntry-assistant WorldCodeAiBusyEntry",
-           children: (0, nm.jsxs)("div", {
-             className: "WorldCodeAiBusy",
-             role: "status",
-             children: [(0, nm.jsx)("span", {
-               className: "WorldCodeAiSpinner"
-             }), (0, nm.jsx)("span", {
-               className: "WorldCodeAiBusyText",
-               children: (0, nm.jsxs)(gm, {
-                 title: null !== (Im = PO(rx)) && void 0 !== Im ? Im : "Thinking\u2026",
-                 isCalm: !0,
-                 children: [(0, nm.jsx)(JO, {
-                   busy: rx
-                 }), "checking" !== rx.phase && "screening" !== rx.phase && (0, nm.jsx)("span", {
- ... (47 more removed lines; see GitHub link above)
+           }), HU.map((UU => {
+             let {
+               path: pU,
+               fields: EU
+             } = UU;
+             return (0, dU.jsxs)("div", {
+               children: [HU.length > 1 && (0, dU.jsx)("p", {
+                 className: "WorldCodeAiAboutHeading",
+                 children: pU
+               }), (0, dU.jsx)("ul", {
+                 className: "WorldCodeAiSettingList",
+                 children: EU.map((UU => {
+                   const EU = void 0 === (null === XU || void 0 === XU ? void 0 : XU[pU]) ? void 0 : WE(XU[pU]).find((pU => pU.key === UU.key));
+                   return (0, dU.jsx)(Tc, {
+                     isChanged: !!XU && (null === EU || void 0 === EU ? void 0 : EU.value) !== UU.value,
+                     path: pU,
+ ... (4 more added lines; see GitHub link above)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9839-L9910` → after: `L6288-L6289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6288) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6288-L6289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6288-L6289) · [Before (L9839-L9910)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9839-L9910)

```diff
-             })]
-           }, mm.id)
-         }))]
-       }), ra && !rx && (0, nm.jsxs)("div", {
-         className: "WorldCodeAiErrorBanner",
-         children: [(0, nm.jsxs)("div", {
-           className: "WorldCodeAiErrorPlain",
-           children: [void 0 !== da.line && (0, nm.jsxs)(nm.Fragment, {
-             children: [(0, nm.jsxs)("button", {
-               className: "WorldCodeAiLinkButton",
-               title: "Show this line in your code",
-               onClick: () => {
-                 var mm, xm;
-                 Cm(null !== (mm = da.path) && void 0 !== mm ? mm : Bm, null !== (xm = da.line) && void 0 !== xm ? xm : 1), (0, bm.f)() && Lm()
-               },
-               children: [da.path && da.path !== Bm ? `${da.path} line` : "Line", " ", da.line]
- ... (56 more removed lines; see GitHub link above)
+             }, pU)
+           }))]
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L9912-L10061` → after: `L6291-L6323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6291) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6291-L6323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6291-L6323) · [Before (L9912-L10061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L9912-L10061)

```diff
-       }), (0, nm.jsx)(bQ, {
-         step: "aiAskBox",
-         children: (0, nm.jsx)("form", {
-           className: "WorldCodeAiInputRow",
-           onSubmit: mm => {
-             mm.preventDefault(), mX()
-           },
-           children: (0, nm.jsxs)(ym.e, {
-             level: 3,
-             surface: "panel",
-             className: "WorldCodeAiAsk",
-             children: [(0, nm.jsx)("textarea", {
-               ref: ua,
-               className: "WorldCodeAiAskInput",
-               value: rQ,
-               maxLength: 1e3,
- ... (134 more removed lines; see GitHub link above)
+       })
+     }
+     const Wc = "worldCodeAiAllowEdits";
+ 
+     function qc() {
+       try {
+         return "false" !== localStorage.getItem(Wc)
+       } catch {
+         return !0
+       }
+     }
+ 
+     function lc(UU) {
+       try {
+         localStorage.setItem(Wc, String(UU))
+       } catch {}
+ ... (17 more added lines; see GitHub link above)
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10064-L10093` → after: `L6326-L6337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6326) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6326-L6337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6326-L6337) · [Before (L10064-L10093)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10064-L10093)

```diff
-   function gm(mm) {
-     let {
-       hasKey: xm,
-       shown: Qm,
-       isSelfContained: Xm = !1,
-       lookupOf: Om
-     } = mm;
-     return !xm && (void 0 === Qm || Xm) && void 0 === Om && am.featureFlags.isOwnTopLevelSite
-   }
- }, 55427: (mm, xm, Qm) => {
-   Qm.d(xm, {
-     b: () => Am,
-     c: () => bm,
-     f: () => km,
-     i: () => Zm
-   });
- ... (14 more removed lines; see GitHub link above)
+     function Ic(UU) {
+       return UU.includes("selfharm")
+     }
+ 
+     function Zc(UU, pU) {
+       return pU.map((pU => {
+         const aU = (0, TU.c)(Pc, pU);
+         return void 0 === aU ? pU.replaceAll("_", " ") : UU(aU)
+       })).join(", ")
+     }
+ 
+     function xc(UU, pU) {
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10095` → after: `L6339-L6340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6339-L6340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6339-L6340) · [Before (L10095)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10095)

```diff
-         purchasesAllowed: xm
+         safety: aU,
+         categories: EU
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10097-L10281` → after: `L6342-L6346`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6342) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6342-L6346)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6342-L6346) · [Before (L10097-L10281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10097-L10281)

```diff
-       const Xm = xm();
-       am.$.setCanBuySuperRank(Xm), Xm || (Vm ??= Promise.resolve().then((() => Qm(5522))).then((mm => {
-         let {
-           getPremiumCurrencyWallet: xm,
-           premiumCurrencyWalletStore: Qm
-         } = mm;
-         const Xm = () => {
-           const mm = Qm.getState().data;
-           am.$.setHoldsSuperGems(null === mm ? null : mm.balance > 0)
-         };
-         Qm.subscribe(Xm), xm().then(Xm)
-       }), (mm => {
-         Vm = null, console.warn("AI Helper: couldn't find out whether the player holds SuperGems", mm)
-       })))
-     }), (mm => {
-       Fm = null, console.warn("AI Helper: couldn't find out whether Super rank is sold here", mm)
- ... (169 more removed lines; see GitHub link above)
+       if (Ic(EU)) return UU("unsafeContext" === aU ? "aiHelperRefusal:codeRefused" : "aiHelperRefusal:questionRefused");
+       const cU = {
+         categories: Zc(UU, EU)
+       };
+       return UU("unsafeContext" === aU ? "aiHelperRefusal:codeFlagged" : "personalInfo" === aU ? "aiHelperRefusal:questionFlaggedPersonalInfo" : "aiHelperRefusal:questionFlagged", cU)
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10285-L10287` → after: `L6349-L6354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6349) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6349-L6354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6349-L6354) · [Before (L10285-L10287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10285-L10287)

```diff
-   function Ym(mm) {
-     return mm.replace(/\\(["\\nt])/g, ((mm, xm) => "n" === xm ? "\n" : "t" === xm ? "\t" : xm))
-   }
+     function zc(UU, pU) {
+       return {
+         text: xc(UU, pU),
+         showsHelpline: "unsafeContext" !== pU.safety && Ic(pU.categories)
+       }
+     }
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10289-L10294` → after: `L6356-L6359`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6356) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6356-L6359)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6356-L6359) · [Before (L10289-L10294)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10289-L10294)

```diff
-   function cm(mm) {
-     let xm = null !== mm && void 0 !== mm ? mm : {};
-     if ("string" === typeof xm) try {
-       xm = JSON.parse("" === xm ? "{}" : xm)
-     } catch {
-       return null
+     function Bc(UU, pU) {
+       return pU.length > 0 && !Ic(pU) ? UU("aiHelperRefusal:answerFlagged", {
+         categories: Zc(UU, pU)
+       }) : UU("aiHelperRefusal:answerFailedCheck")
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10302-L10367` → after: `L6362-L6365`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6362-L6365)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6362-L6365) · [Before (L10302-L10367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10302-L10367)

```diff
-   function Km(mm, xm) {
-     let Qm = 0,
-       am = !1;
-     for (let Xm = xm; Xm < mm.length; Xm++) {
-       const xm = mm[Xm];
-       if (am) "\\" === xm ? Xm++ : '"' === xm && (am = !1);
-       else if ('"' === xm) am = !0;
-       else if ("{" === xm) Qm++;
-       else if ("}" === xm && (Qm--, 0 === Qm)) return Xm + 1
-     }
-     return null
-   }
- 
-   function ym(mm, xm) {
-     let Qm = mm;
-     for (const {
- ... (50 more removed lines; see GitHub link above)
+     function uc(UU, pU) {
+       return Ic(pU) ? UU("aiHelperRefusal:noteRefused") : UU("aiHelperRefusal:noteFlagged", {
+         categories: Zc(UU, pU)
+       })
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10369-L10382` → after: `L6367-L6371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6367) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6367-L6371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6367-L6371) · [Before (L10369-L10382)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10369-L10382)

```diff
-     return xm
-   }
- 
-   function cm(mm) {
-     var xm, Qm, am, Om;
-     let nm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-     if ("object" !== typeof mm || null === mm) return [];
-     const gm = mm;
-     if (Array.isArray(gm.tool_calls)) return gm.tool_calls.flatMap((mm => cm(mm, !0)));
-     if (void 0 !== gm.tool_call) return cm(gm.tool_call, !0);
-     if (void 0 !== gm.function) return cm(gm.function, !0);
-     const Ym = null !== (xm = null !== (Qm = null !== (am = null !== (Om = gm.arguments) && void 0 !== Om ? Om : gm.params) && void 0 !== am ? am : gm.param) && void 0 !== Qm ? Qm : gm.args) && void 0 !== xm ? xm : gm.input,
-       Km = (0, Xm.n)(gm.tool);
-     if (null !== Km) {
+     var Yc = aU(3995),
+       Nc = aU(2376),
+       Lc = aU(11128);
+ 
+     function Gc() {
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10384-L10547` → after: `L6373-L6379`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6373) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6373-L6379)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6373-L6379) · [Before (L10384-L10547)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10384-L10547)

```diff
-         tool: mm,
-         ...xm
-       } = gm, Qm = (0, Xm.h)(null !== Ym && void 0 !== Ym ? Ym : xm);
-       return null === Qm ? [] : [{
-         name: Km,
-         args: Qm
-       }]
-     }
-     if (!nm && void 0 === Ym) return [];
-     const ym = (0, Xm.n)(gm.name),
-       em = (0, Xm.h)(Ym);
-     return null === ym || null === em ? [] : [{
-       name: ym,
-       args: em
-     }]
-   }
- ... (148 more removed lines; see GitHub link above)
+         t: UU
+       } = (0, ba.J)(), [pU, aU] = (0, Nc.d)(UU, "aiHelperRefusal:helpline", "site");
+       return (0, dU.jsxs)("p", {
+         children: [pU, (0, dU.jsx)(Lc.e, {
+           href: `https://${Yc.h}`,
+           children: Yc.h
+         }), aU]
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10550-L10585` → after: `L6382-L6385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6382) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6382-L6385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6382-L6385) · [Before (L10550-L10585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10550-L10585)

```diff
-     const em = ym.filter((mm => "" !== mm.boxes));
-     0 === em.length && Km.push("It is all air.");
-     let Fm = Km.join("\n").length;
-     for (const am of em) {
-       const mm = `y${nm(am.from,am.to)}: ${am.boxes}`;
-       if (Fm += mm.length + 1, Fm > Om) {
-         Km.push(`Cut short: the layers from y${am.from} up aren't shown, as there are too many blocks.`);
-         break
-       }
-       Km.push(mm)
-     }
-     return Km.join("\n")
-   }
- }, 55247: (mm, xm, Qm) => {
-   Qm.d(xm, {
-     d: () => em,
- ... (20 more removed lines; see GitHub link above)
+ 
+     function Sc(UU) {
+       const pU = [];
+       return Qc(UU, 0, !1, pU), pU.map((UU => UU.trim())).filter((UU => "" !== UU))
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10587-L10662` → after: `L6387-L6395`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6387) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6387-L6395)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6387-L6395) · [Before (L10587-L10662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10587-L10662)

```diff
-     if ("https:" !== Qm.protocol && "http:" !== Qm.protocol || Qm.host !== gm && Qm.host !== `www.${gm}`) return null;
-     const Om = Qm.pathname.toLowerCase();
-     return cm(Om) || null !== (0, Xm.D)(Om) ? Om : (0, Xm.A)(Om)
-   }
- 
-   function cm(mm) {
-     return mm === Xm.j || mm === Xm.t
-   }
- 
-   function Km(mm) {
-     const xm = Ym(mm);
-     return null === xm ? mm : `${am.c}${xm}`
-   }
- 
-   function ym(mm) {
-     const xm = (0, Xm.D)(mm);
- ... (60 more removed lines; see GitHub link above)
+     const ic = new Set(["return", "typeof", "case", "do", "else", "in", "of", "new", "delete", "void", "throw", "instanceof", "yield", "await"]);
+ 
+     function jc(UU, pU) {
+       let aU = pU - 1;
+       for (; aU >= 0 && /\s/.test(UU[aU]);) aU--;
+       if (aU < 0 || /[(,=:[!&|?{};+\-*%<>~^]/.test(UU[aU])) return !0;
+       let EU = aU;
+       for (; EU > 0 && /[\w$]/.test(UU[EU - 1]);) EU--;
+       return ic.has(UU.slice(EU, aU + 1))
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10664-L10675` → after: `L6397-L6410`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6397) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6397-L6410)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6397-L6410) · [Before (L10664-L10675)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10664-L10675)

```diff
-     const nm = cm(mm),
-       Km = new Set(cm(Qm)),
-       ym = [];
-     let em = mm;
-     for (const cm of nm) {
-       var Fm;
-       if (am.has(cm) || Km.has(cm) || !/^(on|player)[A-Z]/.test(cm)) continue;
-       const mm = null !== (Fm = Xm.get(Ym(cm))) && void 0 !== Fm ? Fm : [];
-       1 !== mm.length || nm.includes(mm[0]) || (em = (0, gm.v)(em, new RegExp(`${cm}(?![\\w$])`, "g"), gm.n, (() => mm[0])), ym.push({
-         from: cm,
-         to: mm[0]
-       }))
+ 
+     function ec(UU, pU) {
+       let aU = !1;
+       for (let EU = pU + 1; EU < UU.length; EU++) {
+         const pU = UU[EU];
+         if ("\\" === pU) EU++;
+         else {
+           if ("\n" === pU) break;
+           if (aU) aU = "]" !== pU;
+           else if ("[" === pU) aU = !0;
+           else if ("/" === pU) return EU + 1
+         }
+       }
+       return pU + 1
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10677-L10834` → after: `L6412-L6438`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6412) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6412-L6438)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6412-L6438) · [Before (L10677-L10834)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10677-L10834)

```diff
-     return {
-       code: em,
-       renames: ym
-     }
-   }
-   const ym = String.raw`(?:clear(?:s|ing)?|(?:remov|delet|eras|wip)(?:e|es|ing)|empt(?:y|ies|ying))`,
-     em = String.raw`(?:world\s+code(?:\s+file)?|code(?:\s+file)?|file|script|everything)`,
-     Fm = String.raw`all\s+(?:of\s+)?`,
-     bm = String.raw`(?:(?:the|your|this)\s+)?`,
-     Vm = String.raw`(?:${Fm})?${bm}(?:(?:whole|entire|current|existing|old)\s+)?${em}`,
-     Dm = String.raw`${Fm}${bm}(?:pasted|custom)\s+${em}`,
-     um = String.raw`^\s*${ym}(?:\s+out)?\s+`,
-     Pm = String.raw`(?:\s+so\s+you\s+can\s+start\s+(?:fresh|over|again))?\s*\.?\s*$`,
-     tm = new RegExp(`${um}(?:${Vm}|${Dm})${Pm}`, "i"),
-     Jm = String.raw`(?:${Fm}(?:(?:the|your)\s+)?(?:(?:current|existing)\s+)?(?:world\s+)?code|(?:(?:the|your)\s+)?(?:whole|entire)\s+(?:world\s+)?code|everything)`,
-     Am = new RegExp(String.raw`${um}${Jm}\s+(?:from|in)\s+(?:(?:the|this)\s+file|${"`"}?(?<file>[^${"`"}\s]+?)${"`"}?)${Pm}`,"i");const Zm=/\b(?:clear(?:s|ed|ing)?|(?:delet|remov|eras|wip)(?:e|es|ed|ing))\s+(?:out\s+)?(?:all\s+(?:of\s+)?(?:the\s+|your\s+)?(?:current\s+|existing\s … [truncated]
- ... (142 more removed lines; see GitHub link above)
+ 
+     function Qc(UU, pU, aU, EU) {
+       let cU = pU,
+         XU = 0;
+       for (; cU < UU.length;) {
+         const pU = UU[cU],
+           dU = UU[cU + 1];
+         if ("/" === pU && "/" === dU) {
+           const pU = UU.indexOf("\n", cU);
+           EU.push(UU.slice(cU + 2, -1 === pU ? UU.length : pU)), cU = -1 === pU ? UU.length : pU
+         } else if ("/" === pU && "*" === dU) {
+           const pU = UU.indexOf("*/", cU + 2);
+           EU.push(UU.slice(cU + 2, -1 === pU ? UU.length : pU)), cU = -1 === pU ? UU.length : pU + 2
+         } else if ("/" === pU && jc(UU, cU)) cU = ec(UU, cU);
+         else if ('"' === pU || "'" === pU || "`" === pU) {
+           const aU = EU.length;
+ ... (11 more added lines; see GitHub link above)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10836-L10856` → after: `L6440-L6453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6440-L6453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6440-L6453) · [Before (L10836-L10856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10836-L10856)

```diff
-         kx().forEachChild(Qm, Ym)
-       };
-     return Ym(am), (0, ox.d)(mm, gm)
-   }
- 
-   function OQ(mm, xm, Qm) {
-     const am = mm => ("string" === typeof mm ? mm.split("\n") : mm).map((mm => mm.trim())),
-       Xm = (mm, xm) => xm > 0 ? `${mm[xm-1]}\n${mm[xm]}` : mm[xm],
-       Om = am(xm),
-       nm = new Map,
-       gm = new Set;
-     am(Qm).forEach(((mm, xm) => {
-       mm === Om[xm] ? gm.add(mm) : (nm.set(Om[xm], mm), nm.set(Xm(Om, xm), mm))
-     }));
-     const Ym = am(mm);
-     return mm.split("\n").map(((mm, xm) => {
- ... (5 more removed lines; see GitHub link above)
+       }
+       return cU
+     }
+ 
+     function tc(UU, pU) {
+       const aU = new Map;
+       for (const cU of Sc(UU)) {
+         var EU;
+         aU.set(cU, (null !== (EU = aU.get(cU)) && void 0 !== EU ? EU : 0) + 1)
+       }
+       return Sc(pU).filter((UU => {
+         var pU;
+         const EU = null !== (pU = aU.get(UU)) && void 0 !== pU ? pU : 0;
+         return aU.set(UU, EU - 1), EU <= 0
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10858-L10895` → after: `L6455-L6482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6455-L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6455-L6482) · [Before (L10858-L10895)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10858-L10895)

```diff
-     })).join("\n")
-   }
- 
-   function nQ(mm) {
-     const xm = gQ(mm);
-     let Qm = 0;
-     for (const am of [...xm, {
-         from: mm.length,
-         to: mm.length,
-         isOpen: !1
-       }]) {
-       if (am.isOpen || /\S/.test(mm.slice(Qm, am.from))) return null;
-       Qm = am.to
-     }
-     return xm
-   }
- ... (22 more removed lines; see GitHub link above)
+     }
+ 
+     function Jc(UU) {
+       return [UU.text, ...UU.question ? [UU.question.question, ...UU.question.choices] : [], ...UU.plan, ...UU.notes, ...UU.actions.flatMap((UU => "switchToWorldCode" === UU.kind && UU.request ? [UU.request] : [])), ...UU.lookups.flatMap((UU => Object.values(UU.args).filter((UU = … [truncated]
+         var pU, aU;
+         return [...null !== (pU = UU.why) && void 0 !== pU ? pU : [], ...(null !== (aU = UU.parts) && void 0 !== aU ? aU : []).map((UU => UU.why)), ...tc(UU.before, UU.after)]
+       })), ...UU.worldCode.flatMap((UU => Sc(UU)))].map((UU => UU.trim())).filter((UU => "" !== UU)).join("\n")
+     }
+     async function yc(UU, pU, aU, EU) {
+       try {
+         return await (0, Ap.postToGameServer)(UU, pU, EU)
+       } catch (cU) {
+         if (null !== EU && void 0 !== EU && EU.aborted) throw cU;
+         return console.warn("AI Helper: the safety check couldn't be reached", cU), aU
+       }
+     }
+ ... (12 more added lines; see GitHub link above)
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10897-L10899` → after: `L6484-L6490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6484) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6484-L6490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6484-L6490) · [Before (L10897-L10899)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10897-L10899)

```diff
-     return am(xm), Qm
-   }
-   const YQ = /[sSdDwWb]/;
+       return yc("/ai-helper/check/answer", {
+         text: aU
+       }, {
+         safety: "unchecked"
+       }, pU)
+     }
+     const gc = "worldCodeAiAnswerTimes";
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10901-L10904` → after: `L6492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6492) · [Before (L10901-L10904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10901-L10904)

```diff
-   function vQ(mm) {
-     let xm = "",
-       Qm = !1;
-     for (let Xm = 0; Xm < mm.length; Xm++) {
+     function mc(UU, pU, aU) {
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10906-L10909` → after: `L6494-L6496`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6494-L6496)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6494-L6496) · [Before (L10906-L10909)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10906-L10909)

```diff
-       const Om = mm[Xm];
-       if ("\\" !== Om) {
-         "[" === Om ? Qm = !0 : "]" === Om && (Qm = !1), xm += Om;
-         continue
+       return !Number.isFinite(aU) || aU <= 0 ? UU : {
+         ...UU,
+         [pU]: [...null !== (EU = UU[pU]) && void 0 !== EU ? EU : [], aU].slice(-10)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10932-L10944` → after: `L6500-L6503`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6500-L6503)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6500-L6503) · [Before (L10932-L10944)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10932-L10944)

```diff
-   function KQ(mm, xm, Qm) {
-     if (!mm.includes("\\\\")) return mm;
-     let am = mm;
-     for (const Xm of function(mm, xm) {
-         const Qm = [],
-           am = mm => {
-             mm.kind === kx().SyntaxKind.RegularExpressionLiteral && Qm.push(mm), kx().forEachChild(mm, am)
-           };
-         return am((0, Sx.F)(mm, xm)), Qm
-       }(mm, Qm).reverse()) {
-       const mm = Xm.getText(),
-         Qm = vQ(mm);
-       Qm !== mm && !xm.includes(mm) && cQ(Qm) && (am = `${am.slice(0,Xm.getStart())}${Qm}${am.slice(Xm.getEnd())}`)
+     function wc(UU) {
+       const pU = [...UU].sort(((UU, pU) => UU - pU)),
+         aU = Math.floor(pU.length / 2);
+       return pU.length % 2 === 1 ? pU[aU] : (pU[aU - 1] + pU[aU]) / 2
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10950-L10978` → after: `L6506-L6514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6506-L6514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6506-L6514) · [Before (L10950-L10978)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10950-L10978)

```diff
-   function eQ(mm) {
-     const xm = [],
-       Qm = mm => {
-         xm.push(mm), kx().forEachChild(mm, Qm)
-       };
-     return Qm(mm), xm
-   }
- 
-   function FQ(mm, xm) {
-     const Qm = xm.text.slice(0, mm.getStart(xm)).trimEnd(),
-       am = xm.text.slice(mm.getEnd()).trimStart(),
-       Xm = am.indexOf("\n");
-     return `${Qm.slice(Qm.lastIndexOf("\n")+1).trim()}\n${(Xm<0?am:am.slice(0,Xm)).trim()}`
-   }
- 
-   function bQ(mm) {
- ... (13 more removed lines; see GitHub link above)
+     function Oc(UU) {
+       const pU = Math.max(5, 5 * Math.round(UU / 5e3));
+       if (pU < 60) return `about ${pU} seconds`;
+       const aU = 10 * Math.round(UU / 1e4),
+         EU = Math.floor(aU / 60),
+         cU = aU % 60,
+         XU = `${EU} ${1===EU?"minute":"minutes"}`;
+       return 0 === cU ? `about ${XU}` : `about ${XU} ${cU} seconds`
+     }
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L10980-L11179` → after: `L6516`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6516) · [Before (L10980-L11179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L10980-L11179)

```diff
-   function VQ(mm) {
-     return eQ(mm).flatMap((mm => {
-       var xm, Qm;
-       return null !== (xm = null === (Qm = (0, Xm.h)(mm)) || void 0 === Qm ? void 0 : Qm.text) && void 0 !== xm ? xm : []
-     }))
-   }
- 
-   function DQ(mm, xm) {
-     return kx().findAncestor(mm, (mm => (0, yQ.f)(mm, xm)))
-   }
- 
-   function uQ(mm, xm) {
-     return eQ(mm).some((mm => kx().isPropertyAccessExpression(mm) && (0, Sx.B)(mm.expression) && mm.name.text === xm))
-   }
- 
-   function PQ(mm, xm) {
- ... (184 more removed lines; see GitHub link above)
+     function UX(UU, pU) {
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11181-L11284` → after: `L6518-L6521`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6518) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6518-L6521)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6518-L6521) · [Before (L11181-L11284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11181-L11284)

```diff
-       const [, am, Om] = mm.arguments;
-       if (!am || !kx().isStringLiteralLike(am) || !Om || !kx().isObjectLiteralExpression(Om)) return [];
-       const nm = Om.properties.filter((mm => "style" !== (0, ox.m)(mm))),
-         [gm] = nm;
-       if (1 !== nm.length || !kx().isPropertyAssignment(gm) || !["text", "str"].includes(null !== (Qm = (0, ox.m)(gm)) && void 0 !== Qm ? Qm : "")) return [];
-       const Ym = [(0, Xm.H)(gm.name, "str", xm)];
-       return [{
-         object: Om,
-         item: Om,
-         text: gm.initializer,
-         isNamed: !0,
-         properties: Om.properties,
-         renames: Ym
-       }]
-     }(mm, nm))), ...(0, Xm.Y)(nm).flatMap((mm => {
-       let {
- ... (88 more removed lines; see GitHub link above)
+       const EU = pU && null !== (aU = UU[pU]) && void 0 !== aU ? aU : [],
+         cU = EU.length >= 2 ? EU : Object.values(UU).flat();
+       return cU.length < 2 ? "Usually under a minute." : `Usually ${Oc(wc(cU))}.`
+     }
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11286-L11528` → after: `L6523-L6524`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6523) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6523-L6524)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6523-L6524) · [Before (L11286-L11528)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11286-L11528)

```diff
-   function BQ(mm, xm) {
-     return !EQ.has(mm.text) && !xm.has(mm.text) && !kx().isPartOfTypeNode(mm) && ! function(mm) {
-       return void 0 !== kx().findAncestor(DQ(mm, mm.text), kx().isFunctionLike)
-     }(mm)
-   }
- 
-   function pQ(mm) {
-     return mm.replace(/[_$]|players?/gi, "").replace(/^(?:last|current)(?![a-z])|(?:Last|Current)(?![a-z])/g, "").replace(/s$/i, "").toLowerCase()
-   }
- 
-   function lQ(mm, xm) {
-     const Qm = [pQ(mm), pQ(xm)],
-       am = Qm.includes("") ? [mm.toLowerCase(), xm.toLowerCase()] : Qm,
-       [Xm, Om] = am.sort(((mm, xm) => mm.length - xm.length));
-     if (Xm.length < 2) return Xm === Om;
-     const nm = Math.min(4, Xm.length);
- ... (227 more removed lines; see GitHub link above)
+     function pX() {
+       try {
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11530-L11553` → after: `L6526-L6532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6526) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6526-L6532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6526-L6532) · [Before (L11530-L11553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11530-L11553)

```diff
-         return kx().isPropertyAccessExpression(mm) && kx().isIdentifier(mm.expression) && "CONFIG" === mm.expression.text && null !== (xm = Qm.get(mm.name.text)) && void 0 !== xm ? xm : mm.getText()
-       },
-       nm = mm => mm && (kx().isStringLiteral(mm) || kx().isNoSubstitutionTemplateLiteral(mm)) ? mm.text : mm && kx().isObjectLiteralExpression(mm) ? mm.properties.flatMap((mm => kx().isPropertyAssignment(mm) && (kx().isIdentifier(mm.name) || kx().isStringLiteral(mm.name)) ? [`${m … [truncated]
-     for (const gm of xm.statements) {
-       const mm = kx().isExpressionStatement(gm) ? gm.expression : null;
-       if (!mm || !kx().isCallExpression(mm) || !kx().isIdentifier(mm.expression) || !/^use_?prefab$/i.test(mm.expression.text)) continue;
-       const [xm, Qm] = mm.arguments;
-       if (xm && (kx().isStringLiteral(xm) || kx().isNoSubstitutionTemplateLiteral(xm))) am.push({
-         name: xm.text,
-         settings: nm(Qm)
-       });
-       else {
-         if (!xm || !kx().isObjectLiteralExpression(xm)) continue;
-         {
-           const mm = mm => {
-               var Qm;
- ... (8 more removed lines; see GitHub link above)
+         const pU = JSON.parse(null !== (UU = localStorage.getItem(gc)) && void 0 !== UU ? UU : "{}");
+         return "object" !== typeof pU || null === pU ? {} : Object.fromEntries(Object.entries(pU).filter((UU => {
+           let [, pU] = UU;
+           return Array.isArray(pU) && pU.every((UU => "number" === typeof UU))
+         })))
+       } catch {
+         return {}
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11560-L11562` → after: `L6535-L6539`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6535-L6539)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6535-L6539) · [Before (L11560-L11562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11560-L11562)

```diff
-     return {
-       code: (0, ox.d)(mm, Xm),
-       calls: am
+ 
+     function aX(UU) {
+       try {
+         localStorage.setItem(gc, JSON.stringify(UU))
+       } catch {}
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11564` → after: `L6541-L6545`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6541) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6541-L6545)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6541-L6545) · [Before (L11564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11564)

```diff
-   }
+     var EX = aU(2038),
+       cX = aU(8691),
+       XX = aU(56005),
+       dX = aU(55928),
+       HX = aU(56029);
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11566-L11579` → after: `L6547-L6613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6547) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6547-L6613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6547-L6613) · [Before (L11566-L11579)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11566-L11579)

```diff
-   function Ka(mm) {
-     if (!/=\s*(?:on[A-Z]\w*|tick|playerCommand)\b/.test(mm)) return mm;
-     const xm = Ya(mm),
-       Qm = new Set(xm.statements.flatMap((mm => kx().isFunctionDeclaration(mm) && mm.name ? [mm.name.text] : []))),
-       am = [];
-     for (const Xm of xm.statements)
-       if (kx().isExpressionStatement(Xm) && kx().isBinaryExpression(Xm.expression) && Xm.expression.operatorToken.kind === kx().SyntaxKind.EqualsToken && kx().isIdentifier(Xm.expression.left) && Qm.add(Xm.expression.left.text), kx().isVariableStatement(Xm))
-         for (const mm of Xm.declarationList.declarations) {
-           const xm = mm.initializer;
-           xm && kx().isIdentifier(xm) && (0, ox.h)(xm.text) && !Qm.has(xm.text) && am.push({
-             from: xm.getStart(),
-             to: xm.getEnd(),
-             text: "function () {}"
-           }), xm && kx().isIdentifier(mm.name) && Qm.add(mm.name.text)
+     function sX(UU) {
+       var pU;
+       const aU = !0 === UU.codeBlock,
+         EU = aU ? Object.fromEntries(Object.entries(UU.files).filter((UU => {
+           let [pU] = UU;
+           return !(0, CU.g)(pU)
+         }))) : UU.files,
+         cU = Object.keys(EU),
+         XU = cU.length > 1 && cU.some((UU => "" !== EU[UU].trim())),
+         dU = (0, fU.u)(cU),
+         HU = XU && cU.includes(dU) && (0, fU.A)(EU, UU.activePath, !1) !== dU,
+         sU = {
+           ...UU,
+           files: EU,
+           errors: [],
+           history: [],
+ ... (51 more added lines; see GitHub link above)
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11600-L11699` → after: `L6616-L6730`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6616-L6730)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6616-L6730) · [Before (L11600-L11699)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11600-L11699)

```diff
-     return Xm(Qm), (0, ox.d)(mm, am)
-   }
-   var ea = Qm(55352);
-   const Fa = 4,
-     ba = 4,
-     Va = /\byour\s+(?:real\s+|full\s+|first\s+|last\s+)?(?:name|age|school|address|email|phone|birthday)\b|\bhow old\b|\bwhere (?:do )?you live\b|\be-?mail\b|\bphone number\b|\bpassword\b/i;
- 
-   function Da(mm) {
-     var xm, Qm, am, Xm, Om, nm;
-     const gm = function(mm) {
-         var xm, Qm;
-         const am = null === (xm = mm.questions) || void 0 === xm ? void 0 : xm.trim();
-         if (null !== (Qm = mm.question) && void 0 !== Qm && Qm.trim() || !am) return mm;
-         const Xm = {
-           ...mm,
-           question: am
- ... (84 more removed lines; see GitHub link above)
+ 
+     function nX(UU, pU) {
+       const aU = () => {
+         const aU = UU(),
+           EU = sX(aU),
+           {
+             url: cU,
+             sendsPrompt: XU
+           } = (0, cX.i)(EU),
+           dU = UU => {
+             pU({
+               how: UU,
+               link: cU,
+               files: aU.files,
+               openPath: aU.activePath
+             })
+ ... (99 more added lines; see GitHub link above)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11703-L11705` → after: `L6733-L6735`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6733) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6733-L6735)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6733-L6735) · [Before (L11703-L11705)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11703-L11705)

```diff
-   function fa(mm) {
-     return mm.trim().replace(/^\.?\//, "")
-   }
+     function rX(UU) {
+       return `Moving to ${UU} code\u2026`
+     }
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11707-L11709` → after: `L6737-L6739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6737) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6737-L6739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6737-L6739) · [Before (L11707-L11709)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11707-L11709)

```diff
-   function ha(mm) {
-     return mm.replace(Ta, "function $1$2")
-   }
+     function TX(UU) {
+       return UU.fromLine === UU.toLine ? `line ${UU.fromLine}` : `lines ${UU.fromLine}-${UU.toLine}`
+     }
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11711-L11713` → after: `L6741-L6744`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6741) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6741-L6744)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6741-L6744) · [Before (L11711-L11713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11711-L11713)

```diff
-   function Ua(mm) {
-     return mm.replace(/\bif\s*\(\s*(\/\*(?:(?!\*\/)[^])*\*\/)\s*\)/g, "if (false $1)")
-   }
+     function fX(UU) {
+       const pU = UU.text.length > 4e3 ? `${UU.text.slice(0,4e3)}\n...` : UU.text;
+       return `The part I picked (${UU.path}, ${TX(UU)}):\n\`\`\`\n${pU}\n\`\`\``
+     }
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11715-L11717` → after: `L6746-L6756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6746-L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6746-L6756) · [Before (L11715-L11717)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11715-L11717)

```diff
-   function Na(mm) {
-     return mm.replace(/^module\.exports\s*=\s*(?:\{[\s\w$,:]*\}|[\w$]+)\s*;?[ \t]*(?:\n|$)/gm, "")
-   }
+     function WX(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       switch (UU.action) {
+         case "explain":
+           return `Explain what this part of my code does, in 2 or 3 short sentences. Don't change any code.\n\n${fX(UU)}`;
+         case "fix":
+           return `Fix what is wrong in this part of my code. Change only what it needs.\n\n${fX(UU)}`;
+         case "change":
+           return `${pU.trim()}\n\nChange only this part of my code, unless more is needed for it to work.\n\n${fX(UU)}`
+       }
+     }
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11719-L11737` → after: `L6758-L6775`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6758) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6758-L6775)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6758-L6775) · [Before (L11719-L11737)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11719-L11737)

```diff
-   function wa(mm, xm, Qm, gm) {
-     let Ym = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : [],
-       cm = arguments.length > 5 ? arguments[5] : void 0,
-       ym = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "offer",
-       em = arguments.length > 7 ? arguments[7] : void 0,
-       Fm = arguments.length > 8 ? arguments[8] : void 0;
-     const bm = {
-         ...Qm
-       },
-       Vm = new Set,
-       Dm = [];
-     let um;
-     const Pm = (mm, xm, Qm, am) => {
-       Dm.push({
-         tool: mm,
-         path: xm,
- ... (3 more removed lines; see GitHub link above)
+     function qX(UU) {
+       let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const aU = TX(UU);
+       switch (UU.action) {
+         case "explain":
+           return `Explain ${aU}`;
+         case "fix":
+           return `Fix ${aU}`;
+         case "change":
+           return `${pU.trim()} (${aU})`
+       }
+     }
+     var lX = aU(56026),
+       RX = aU(55967);
+     const FX = "Looking up";
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11739-L11762` → after: `L6777-L6848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6777-L6848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6777-L6848) · [Before (L11739-L11762)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11739-L11762)

```diff
-         ...um ? {
-           call: um
-         } : {}
-       })
-     };
-     let Jm = mm;
-     const km = Object.keys(Qm).some(ga.g),
-       om = mm => null !== mm && km && (0, ga.g)(mm),
-       Sm = mm => om(mm) ? `${ga.o}${(0,ga.k)(mm)}` : null !== cm && void 0 !== cm ? cm : fa(mm),
-       Tm = mm => void 0 === cm || om(mm),
-       rm = mm => void 0 !== em && !em.has(mm),
-       dm = new Set,
-       sm = mm => JSON.stringify({
-         name: mm.name,
-         args: mm.args
-       }),
- ... (8 more removed lines; see GitHub link above)
+         call: void 0
+       }
+     }
+     const IX = 15e3,
+       ZX = new Map;
+ 
+     function xX(UU, pU) {
+       var aU;
+       let EU;
+       for (const [cU, XU] of Object.entries(pU)) {
+         const {
+           text: pU,
+           line: aU
+         } = (0, Op.b)(UU, XU);
+         if (void 0 !== aU) {
+           if (EU) return (0, Op.b)(UU);
+ ... (56 more added lines; see GitHub link above)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11765-L11885` → after: `L6862-L6868`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6862) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6862-L6868)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6862-L6868) · [Before (L11765-L11885)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11765-L11885)

```diff
-           Qm = um ? {
-             ...xm,
-             call: um
-           } : xm;
-         dm.add(sm(Qm)), hm(Qm)
-       },
-       fm = [],
-       hm = mm => {
-         const xm = sm(mm);
-         fm.length < Fa && !fm.some((mm => sm(mm) === xm)) && fm.push(mm)
-       },
-       Um = [],
-       Nm = [],
-       wm = [],
-       Im = new Map,
-       Em = new Map,
- ... (105 more removed lines; see GitHub link above)
+           setItem: async (pU, aU) => {
+             if (!await dU()) return UU.setItem(pU, aU);
+             try {
+               const UU = await XU("readwrite");
+               return UU.objectStore(ya).put(aU, pU), await ka(UU), !0
+             } catch {
+               return !1
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11887-L11934` → after: `L6870-L6880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6870) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6870-L6880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6870-L6880) · [Before (L11887-L11934)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11887-L11934)

```diff
-           return em + mm.slice(Fm)
-         }(Km, Om, nm, xm) : null) && void 0 !== Xm ? Xm : Km.slice(0, xm.from) + ym + Km.slice(xm.to), Vm.add(mm), Bm(mm, gm, ym), !0
-       };
-     let mx;
-     const xx = (0, NQ.m)(mm, xm),
-       Qx = xx.reduce(((mm, xm) => mm.replace(xm.source, "")), mm),
-       ax = 1 === xx.filter((mm => !(0, Ex.g)(mm.name))).length,
-       Ox = (mm, xm) => {
-         var am;
-         if (function(mm) {
-             return Zm.test(mm) || Xx.test(Ax(mm))
-           }(Qx) || function(mm) {
-             return void 0 !== mm && tm.test(mm)
-           }(xm)) return !0;
-         if (void 0 === mm || !ax) return !1;
-         const Xm = Sm(mm),
- ... (32 more removed lines; see GitHub link above)
+           },
+           update: async (pU, aU) => {
+             if (!await dU()) throw new Error("No IndexedDB: read and write localforage instead");
+             const EU = await UU.getItem(pU).catch((() => null)),
+               cU = await XU("readwrite"),
+               HU = cU.objectStore(ya);
+             let sU;
+             const hU = HU.get(pU);
+             return hU.onsuccess = () => {
+               sU = aU(void 0 === hU.result ? EU : hU.result), HU.put(sU, pU)
+             }, await ka(cU), sU
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11936-L11952` → after: `L6882-L6924`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6882) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6882-L6924)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6882-L6924) · [Before (L11936-L11952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11936-L11952)

```diff
-         } : Xm,
-         {
-           path: Ym,
-           content: Km,
-           code: ym
-         } = xm.args,
-         em = (0, Ex.d)(xm.name),
-         Dm = `${xm.name}\n${JSON.stringify({...xm.args,why:void 0})}`,
-         tm = pm.has(Dm);
-       if (em.annotations.idempotentHint && tm) Jm = Jm.replace(xm.source, "");
-       else {
-         if (pm.add(Dm), (0, Ex.g)(xm.name)) {
-           const mm = Object.fromEntries(Object.entries(xm.args).flatMap((mm => {
-             let [xm, Qm] = mm;
-             return void 0 === Qm || "" === Qm.trim() ? [] : [
-               [xm, Qm.trim()]
- ... (1 more removed lines; see GitHub link above)
+         }
+       }(Ja.f),
+       uX = new class {
+         constructor(UU, pU) {
+           this.store = UU, this.signal = pU, this.pA = new Map
+         }
+         watch(UU, pU) {
+           var aU, EU;
+           return null !== (aU = null === (EU = this.signal) || void 0 === EU ? void 0 : EU.listen((aU => {
+             if (aU !== UU) return;
+             const EU = this.load(UU).then((async pU => pE(pU, await this.read(UU))));
+             this.pA.set(UU, EU), EU.then(pU)
+           }))) && void 0 !== aU ? aU : () => {}
+         }
+         list(UU) {
+           return this.load(UU)
+ ... (27 more added lines; see GitHub link above)
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11954-L11975` → after: `L6926-L6929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6926-L6929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6926-L6929) · [Before (L11954-L11975)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11954-L11975)

```diff
-           hm({
-             name: xm.name,
-             args: Ga(xm.name, mm),
-             call: um
-           })
-         } else if ("add_world_code" === xm.name) {
-           if (void 0 === cm) continue;
-           void 0 !== ym ? Rm(ym) : Pm(xm.name, null, "missingArgs")
-         } else if ("use_prefab" === xm.name) {
-           const mm = void 0 !== Ym && "" !== Ym.trim() ? Sm(Ym) : void 0 === cm ? null !== gm && void 0 !== gm ? gm : "index.js" : null;
-           if (void 0 === xm.args.name || "" === xm.args.name.trim()) Pm(xm.name, mm, "missingArgs");
-           else if (null !== mm && Tm(mm)) {
-             var ex;
-             Lm(mm, xm.args.name, null !== (ex = xm.args.settings) && void 0 !== ex ? ex : "", xm.args.why)
-           } else Pm(xm.name, mm, "prefab", {
-             detail: "A prefab goes in World Code, not in a code block."
- ... (6 more removed lines; see GitHub link above)
+           const {
+             snapshots: HU,
+             isSaved: sU
+           } = await dU;
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11977-L11981` → after: `L6931-L6948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6931) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6931-L6948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6931-L6948) · [Before (L11977-L11981)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11977-L11981)

```diff
-           const mm = (0, Om.f)(null !== (bx = xm.args.note) && void 0 !== bx ? bx : "");
-           null !== mm && 0 === jm.length && jm.push(mm)
-         } else if ("export_game" === xm.name || "switch_to_world_code" === xm.name) {
-           if ("switch_to_world_code" === xm.name && void 0 === cm) continue;
-           const mm = "export_game" === xm.name ? "exportGame" : "switchToWorldCode";
+           sU && (null === (hU = this.signal) || void 0 === hU || hU.post(UU));
+           return HU
+         }
+         async relabel(UU, pU, aU) {
+           const EU = this.load(UU).then((async EU => this.save(UU, (UU => pE(EU, UU).map((UU => UU.id === pU ? {
+             ...UU,
+             label: aU
+           } : UU))))));
+           this.pA.set(UU, EU.then((UU => {
+             let {
+               snapshots: pU
+             } = UU;
+             return pU
+           })));
+           const {
+             snapshots: cU,
+ ... (2 more added lines; see GitHub link above)
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L11983-L12004` → after: `L6950-L6957`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6950-L6957)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6950-L6957) · [Before (L11983-L12004)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L11983-L12004)

```diff
-           if (!Nm.some((xm => xm.kind === mm))) Nm.push("export_game" === xm.name ? {
-             kind: "exportGame"
-           } : {
-             kind: "switchToWorldCode",
-             request: (null === (Vx = xm.args.request) || void 0 === Vx ? void 0 : Vx.trim()) || null
-           })
-         } else if ("write_file" === xm.name) {
-           var Dx, ux;
-           if ((0, NQ.h)(xm)) {
-             if (void 0 !== Km && ("" === Km.trim() && !Ox(Ym, xm.args.why) || Ja(da(Km), void 0 === Ym ? "" : null !== (Dx = bm[Sm(Ym)]) && void 0 !== Dx ? Dx : ""))) Pm(xm.name, void 0 === Ym ? null : Sm(Ym), "placeholder");
-             else if (void 0 !== Ym && void 0 !== Km && zm(Ym, Km)) Rm(Km);
-             else if (void 0 !== Ym && rm(Sm(Ym)) && "" !== (null !== (ux = Qm[Sm(Ym)]) && void 0 !== ux ? ux : "").trim()) Pm(xm.name, Sm(Ym), "unread", void 0 === Km ? void 0 : {
-               code: sa(Km)
-             }), Gm(Sm(Ym));
-             else if (void 0 !== Ym && void 0 !== Km) {
-               const mm = Sm(Ym),
- ... (6 more removed lines; see GitHub link above)
+           XU && (null === (dU = this.signal) || void 0 === dU || dU.post(UU));
+           return cU
+         }
+         async save(UU, pU) {
+           if (this.store.update) try {
+             return {
+               snapshots: await this.store.update(this.storeKey(UU), (UU => pU(Oa(UU) ? UU : null))),
+               isSaved: !0
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12006-L12058` → after: `L6959-L6963`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6959) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6959-L6963)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6959-L6963) · [Before (L12006-L12058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12006-L12058)

```diff
-           } else Pm(xm.name, void 0 === Ym ? null : Sm(Ym), "missingArgs")
-         } else if ("replace_function" === xm.name || "insert_code" === xm.name) {
-           var Px, Zx, Tx;
-           const mm = void 0 === Ym ? null : Sm(Ym),
-             Qm = "replace_function" === xm.name ? xm.args.name : xm.args.after,
-             am = void 0 === Qm ? void 0 : (0, Sx.e)(Qm),
-             Xm = null === mm ? "" : null !== (Px = bm[mm]) && void 0 !== Px ? Px : "",
-             Om = void 0 === ym ? "" : da(ym),
-             nm = null === mm ? void 0 : Mm.get(mm),
-             gm = "replace_function" === xm.name && void 0 !== nm && void 0 !== am && Sa.test(am) && (0, ox.t)(nm.prefab.code).has(am),
-             cm = null === mm || void 0 === ym || void 0 === Qm ? null : gm ? null !== (Zx = null === (Tx = (0, ox.i)(Xm, Om, {
-               owner: "extra",
-               runsLast: !0
-             })) || void 0 === Tx ? void 0 : Tx.text) && void 0 !== Zx ? Zx : null : "replace_function" === xm.name ? (0, Sx.K)(Xm, Qm, Om) : (0, Sx.x)(Xm, Qm, Om);
-           null === mm || null === cm ? Pm(xm.name, mm, (0, NQ.h)(xm) ? "brokenCode" : "missingArgs") : Ja(Om, Xm) ? Pm(xm.name, mm, "placeholder") : "replace_function" === xm.name && rm(mm) && (0, Sx.L)(Xm, null !== Qm && void 0 !== Qm ? Qm : "", Om) ? (Pm(xm.name, mm, "unread",  … [truncated]
-             code: sa(Om)
- ... (37 more removed lines; see GitHub link above)
+           } catch {}
+           const aU = pU(await this.read(UU));
+           return {
+             snapshots: aU,
+             isSaved: await this.store.setItem(this.storeKey(UU), aU).catch((() => !1))
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12061-L12081` → after: `L6966-L6967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6966) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6966-L6967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6966-L6967) · [Before (L12061-L12081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12061-L12081)

```diff
-         Jm = Jm.replace(xm.source, "")
-       }
-     }
-     if (mx && 1 === Dm.length && !Vm.has(mx.filePath)) {
-       var hx;
-       const {
-         filePath: mm,
-         search: xm,
-         replace: am,
-         why: Xm
-       } = mx, Om = function(mm, xm, Qm) {
-         const am = xm.replace(Lx, ""),
-           Xm = Qm.replace(Lx, ""),
-           Om = am.split("\n"),
-           nm = xm.split("\n").some(((mm, xm) => "" !== mm.trim() && mm === Om[xm]));
-         if (am === xm || !nm || /^n/m.test(Xm)) return null;
- ... (5 more removed lines; see GitHub link above)
+         read(UU) {
+           return this.store.getItem(this.storeKey(UU)).then((UU => Oa(UU) ? UU : null)).catch((() => null))
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12083-L12117` → after: `L6969-L6971`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6969-L6971)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6969-L6971) · [Before (L12083-L12117)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12083-L12117)

```diff
-       }(null !== (hx = Qm[mm]) && void 0 !== hx ? hx : "", xm, am);
-       Om && Hm(mm, Om.range, {
-         searched: Om.search,
-         written: Om.replace,
-         why: Xm
-       }) && Dm.pop()
-     }
-     if (um = void 0, Jm = Wx((0, NQ.q)(Jm), xx.length > 0), 0 === xx.length) {
-       var Ux, Nx;
-       const xm = [...mm.matchAll(Za)],
-         Qm = 1 === xm.length ? xm[0][1] : null,
-         am = null !== (Ux = null !== cm && void 0 !== cm ? cm : gm) && void 0 !== Ux ? Ux : "index.js",
-         Xm = null !== (Nx = bm[am]) && void 0 !== Nx ? Nx : "";
-       if (null !== Qm && zm(null, Qm)) Rm(Qm), Jm = Jm.replace(xm[0][0], "");
-       else if (null !== Qm && ra.test(Qm) && !Ja(Qm, Xm) && ! function(mm, xm) {
-           const Qm = Aa(xm);
- ... (19 more removed lines; see GitHub link above)
+         load(UU) {
+           let pU = this.pA.get(UU);
+           return pU || (pU = this.store.getItem(this.storeKey(UU)).then((UU => Oa(UU) ? UU : [])).catch((() => [])), this.pA.set(UU, pU)), pU
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12119-L12136` → after: `L6973-L6974`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6973) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6973-L6974)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6973-L6974) · [Before (L12119-L12136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12119-L12136)

```diff
-         const Qm = Object.values(bm).some((mm => /\brequire\s*\(/.test(mm)));
-         bm[Om] = ya(Ka(Qm ? bm[Om] : Na(bm[Om])), xm);
-         const am = new Set(mm.flatMap((mm => [...(0, ox.t)(mm)]))),
-           Xm = (0, ea.d)(bm[Om], am);
-         bm[Om] = Xm.text, im.push(...Xm.added)
-       }
-       const gm = Km(Ua(ha(bm[Om])), Tm(Om) ? Ym : [], xm);
-       if (bm[Om] = gm.code, Tm(Om)) {
-         bm[Om] = SQ(bm[Om], xm, nm);
-         const Qm = bm[Om],
-           am = Ix(XQ(Qm, xm, nm), xm, nm),
-           gm = mm => (0, Xm.$)(KQ(mm, xm, nm), xm, nm),
-           Ym = gm(am),
-           cm = Dm.length > 0 ? Ym.split("\n") : Hx(dx(UQ(AQ(Ym, xm, nm, mm), xm, nm, mm), xm, nm), xm, nm),
-           Km = cm.join("\n");
-         for (const mm of null !== (px = Em.get(Om)) && void 0 !== px ? px : []) {
- ... (2 more removed lines; see GitHub link above)
+         storeKey(UU) {
+           return `worldCodeAiHistory:${UU}`
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12138-L12144` → after: `L6976-L6986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6976-L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6976-L6986) · [Before (L12138-L12144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12138-L12144)

```diff
-         const ym = [...Object.entries(bm).flatMap((mm => {
-           let [xm, Qm] = mm;
-           return xm === Om ? [] : [Qm]
-         })), ...Um];
-         bm[Om] = Dm.length > 0 ? Km : Oa(Km, xm, nm, ym)
-       }
-       wm.push(...gm.renames)
+       }(BX, wa("bloxd-worldCodeAiHistory")),
+       YX = new hE.b(BX, wa("bloxd-worldCodeAiNotes"));
+ 
+     function NX(UU) {
+       const pU = [...new Set(UU.flatMap((UU => {
+         var pU;
+         return null !== (pU = UU.why) && void 0 !== pU ? pU : []
+       })))];
+       if (0 === pU.length) return;
+       const aU = pU.map(((UU, pU) => 0 === pU ? UU.charAt(0).toUpperCase() + UU.slice(1) : UU.charAt(0).toLowerCase() + UU.slice(1))).join(", ");
+       return aU.length > 400 ? `${aU.slice(0,400).trimEnd()}\u2026` : aU
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12146-L12149` → after: `L6988-L6991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6988-L6991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6988-L6991) · [Before (L12146-L12149)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12146-L12149)

```diff
-     for (const am of lm) {
-       const mm = am.problems.length > 0 ? ` Kept as it was: ${am.problems.join("; ")}.` : "",
-         xm = am.fixed.length > 0 ? ` Names changed to real ones: ${am.fixed.join(", ")}.` : "";
-       Jm += `\n\nThis uses the ready-made ${am.title}.${xm}${mm}${am.setup?` ${am.setup}`:""}`
+ 
+     function LX(UU) {
+       const pU = UU.replace(/\s+/g, " ").trim();
+       return `Before "${pU.length>200?`${pU.slice(0,200).trimEnd()}\u2026`:pU}"`
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12151-L12171` → after: `L6993-L7028`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R6993) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L6993-L7028)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L6993-L7028) · [Before (L12151-L12171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12151-L12171)

```diff
-     for (const {
-         from: am,
-         to: Xm
-       }
-       of wm) Jm += `\n\nI renamed \`${am}\` to \`${Xm}\`, the name World Code calls.`;
-     const lx = [];
-     for (const am of Vm) {
-       var Mx;
-       const mm = null !== (Mx = Qm[am]) && void 0 !== Mx ? Mx : "";
-       if (bm[am] !== mm) {
-         const xm = Im.get(am);
-         lx.push(xm ? {
-           path: am,
-           before: mm,
-           after: bm[am],
-           why: xm,
- ... (5 more removed lines; see GitHub link above)
+     const GX = ["Next in line", "2nd in line", "3rd in line"];
+ 
+     function SX(UU) {
+       return void 0 === UU || "free" === UU ? "botXd" : "object" === typeof UU && !0 === UU.isSuperBot ? "superBotXd" : null
+     }
+ 
+     function iX(UU, pU) {
+       return UU ? {
+         status: UU,
+         store: Dp.V,
+         resetsAt: UU.isSuper ? UU.resetsAt : null
+       } : "ok" === (null === pU || void 0 === pU ? void 0 : pU.availability) || "noUsageLeft" === (null === pU || void 0 === pU ? void 0 : pU.availability) ? {
+         status: pU,
+         store: np.m,
+         resetsAt: pU.resetsAt
+       } : null
+ ... (20 more added lines; see GitHub link above)
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12175-L12287` → after: `L7033-L7039`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7033) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7033-L7039)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7033-L7039) · [Before (L12175-L12287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12175-L12287)

```diff
-     const ix = "direct" === ym && lx.length > 0,
-       qx = lx.length > 0 || Um.length > 0;
-     return {
-       text: Jm.replace(/\n{3,}/g, "\n\n").trim(),
-       changes: lx,
-       failedEdits: Dm,
-       leavesCodeSame: xx.length > 0 && Vm.size > 0 && 0 === lx.length,
-       renamedCallbacks: wm,
-       worldCode: Um,
-       inPlace: ix,
-       actions: Nm,
-       question: qx ? null : Wm,
-       notes: jm,
-       plan: qx ? [] : qm,
-       lookups: qx ? fm.filter((mm => dm.has(sm(mm)))) : null !== Wm || qm.length > 0 ? [] : fm,
-       prefabs: lm,
- ... (97 more removed lines; see GitHub link above)
+     const QX = ["Welcome players when they join", "Give everyone a sword when they join", "Make a /spawn command", "Show a timer on the screen"],
+       tX = ["Give me a diamond sword", "Teleport me onto this block", "Make me jump really high", "Tell everyone I clicked it"],
+       JX = ["Explain these changes", "Make it simpler"],
+       yX = "Nothing was changed.",
+       kX = ["Make the change"],
+       oX = ["Explain how it works", "Add a sound or effect", "Make it harder to play"],
+       gX = ["It didn't work: nothing happened in my world.", "It didn't work: an error showed up.", "It didn't work: it did something different from what I asked."];
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12289-L12291` → after: `L7041-L7044`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7041-L7044)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7041-L7044) · [Before (L12289-L12291)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12289-L12291)

```diff
-   function ym(mm, xm) {
-     return xm ? Xm().createSourceFile("worldCode.ts", mm, Xm().ScriptTarget.Latest, !0, Xm().ScriptKind.TS) : Xm().createSourceFile("worldCode.js", mm, Xm().ScriptTarget.Latest, !0, Xm().ScriptKind.JS)
-   }
+     function mX(UU) {
+       const pU = UU.replace(/^It didn't work: /, "").replace(/\.$/, "");
+       return pU.charAt(0).toUpperCase() + pU.slice(1)
+     }
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12293-L12363` → after: `L7046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7046) · [Before (L12293-L12363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12293-L12363)

```diff
-   function em(mm) {
-     const {
-       parseDiagnostics: xm = []
-     } = mm;
-     let Qm = null;
-     for (const am of xm) Qm = null === Qm ? am.start : Math.min(Qm, am.start);
-     return Qm
-   }
- 
-   function Fm(mm) {
-     return null !== em(mm)
-   }
- 
-   function bm(mm) {
-     const xm = Xm().createSourceFile("worldCode.js", mm, Xm().ScriptTarget.Latest, !1, Xm().ScriptKind.JS),
-       Qm = [],
- ... (55 more removed lines; see GitHub link above)
+     function wX(UU) {
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12365-L12366` → after: `L7048-L7049`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7048) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7048-L7049)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7048-L7049) · [Before (L12365-L12366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12365-L12366)

```diff
-         functions: Ym,
-         hasErrors: cm
+         requests: pU,
+         onPick: aU
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12368-L12489` → after: `L7051`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7051) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7051)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7051) · [Before (L12368-L12489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12368-L12489)

```diff
-       const Km = null === (nm = Jm(Om)) || void 0 === nm ? void 0 : nm.statement;
-       if (cm || !Km || !Xm().isFunctionDeclaration(Km) || (null === (gm = Km.name) || void 0 === gm ? void 0 : gm.text) !== Qm.name || Qm.name !== Dm(am)) return [];
-       const ym = new Set(Am(Om)),
-         em = Ym.filter((mm => mm.topLevel && !mm.isProperty && mm.name === Qm.name)),
-         Fm = em.filter((mm => mm.isDeclaration));
-       if (Fm.length < 2 || Fm.length !== em.length || Fm.at(-1) !== Qm) return [];
-       const bm = [];
-       for (const Xm of Fm.slice(0, -1)) {
-         const xm = Am(mm.slice(Xm.from, Xm.to));
-         if (!xm) return [];
-         xm.every((mm => ym.has(mm))) && bm.push(Xm)
-       }
-       return bm
-     }(mm, am, nm, xm, Qm).reduceRight(((mm, xm) => function(mm, xm) {
-       var Qm, am;
-       const Xm = mm.slice(xm.commentFrom, xm.from),
- ... (106 more removed lines; see GitHub link above)
+       const cU = (0, EU.useRef)(null);
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12491-L12513` → after: `L7053-L7061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7053) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7053-L7061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7053-L7061) · [Before (L12491-L12513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12491-L12513)

```diff
-       const Xm = xm,
-         Om = function(mm, xm) {
-           let Qm = "`" === xm ? "`" : null,
-             am = "/*" === xm,
-             Xm = !1;
-           for (let Om = 0; Om < mm.length; Om++) {
-             const xm = mm[Om];
-             if (am) "*" === xm && "/" === mm[Om + 1] && (am = !1, Om++);
-             else if (null !== Qm) "\\" === xm ? Om++ : xm === Qm && (Qm = null);
-             else if ('"' === xm || "'" === xm || "`" === xm) Qm = xm;
-             else {
-               if ("/" === xm && "/" === mm[Om + 1]) return {
-                 commentAt: Om,
-                 hasSlashBeforeComment: Xm,
-                 open: null
-               };
- ... (7 more removed lines; see GitHub link above)
+       return XU = cU, (0, EU.useLayoutEffect)((() => {
+         const UU = XU.current,
+           pU = null === UU || void 0 === UU ? void 0 : UU.closest(".WorldCodeAiMessages");
+         if (!UU || !pU) return;
+         const aU = () => {
+           const aU = pU.getBoundingClientRect().bottom;
+           for (const pU of Array.from(UU.children)) {
+             const UU = pU.getBoundingClientRect();
+             pU.style.visibility = UU.top < aU && UU.bottom > aU + 1 ? "hidden" : ""
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12560-L12564` → after: `L7064-L7069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7064) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7064-L7069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7064-L7069) · [Before (L12560-L12564)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12560-L12564)

```diff
-         const Qm = mm[Xm + xm.length - 1];
-         am = {
-           from: mm[Xm].from,
-           to: Qm.from + Qm.text.length,
-           start: Xm
+         aU(), pU.addEventListener("scroll", aU, {
+           passive: !0
+         });
+         const EU = "function" === typeof ResizeObserver ? new ResizeObserver(aU) : null;
+         return null === EU || void 0 === EU || EU.observe(pU), null === EU || void 0 === EU || EU.observe(UU), () => {
+           pU.removeEventListener("scroll", aU), null === EU || void 0 === EU || EU.disconnect()
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12566` → after: `L7071-L7082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7071-L7082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7071-L7082) · [Before (L12566)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12566)

```diff
-       }
+       }), [XU]), (0, dU.jsx)("div", {
+         ref: cU,
+         className: "WorldCodeAiChips WorldCodeAiFollowUps",
+         children: pU.map((UU => (0, EU.createElement)("button", {
+           ...pa.f,
+           key: UU,
+           className: "WorldCodeAiChip",
+           onClick: () => {
+             aU(UU)
+           }
+         }, mX(UU))))
+       })
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12568-L12596` → after: `L7084-L7092`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7084) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7084-L7092)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7084-L7092) · [Before (L12568-L12596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12568-L12596)

```diff
-     return am ? {
-       ...am,
-       isOnly: !0
-     } : null
-   }
- 
-   function ym(mm, xm) {
-     var Qm;
-     if ("" === xm.trim()) return null;
-     const am = nm(mm),
-       ym = function(mm) {
-         return mm.split("\n").map((mm => mm.trim())).filter(((mm, xm, Qm) => "" !== mm || xm > 0 && xm < Qm.length - 1))
-       }(xm),
-       em = Km(am, ym, (mm => mm.trim()));
-     if (null !== em) return {
-       from: em.from,
- ... (13 more removed lines; see GitHub link above)
+ 
+     function OX(UU) {
+       let {
+         useFree: pU,
+         retryOf: aU,
+         isAutoFix: EU,
+         lookupOf: cU
+       } = UU;
+       return !0 !== pU && (void 0 !== aU || !0 !== EU && void 0 === cU)
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12598-L12606` → after: `L7094-L7096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7094-L7096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7094-L7096) · [Before (L12598-L12606)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12598-L12606)

```diff
-     const Vm = mm.indexOf(xm);
-     if (-1 !== Vm) {
-       var Dm, um, Pm;
-       const Qm = /\w/.test(xm[0]) && /\w/.test(null !== (Dm = mm[Vm - 1]) && void 0 !== Dm ? Dm : "") || /\w/.test(null !== (um = xm.at(-1)) && void 0 !== um ? um : "") && /\w/.test(null !== (Pm = mm[Vm + xm.length]) && void 0 !== Pm ? Pm : "");
-       return {
-         from: Vm,
-         to: Vm + xm.length,
-         isLoose: Qm || -1 !== mm.indexOf(xm, Vm + 1)
-       }
+ 
+     function Ud(UU, pU, aU) {
+       return `They asked: "${UU}"\nYour last answer wrote this for ${pU}, but you hadn't seen that file, so it didn't go in. ${pU} is open now, its code above. Put your code into it, keeping everything it already has and changing only what the request needs:\n\`\`\`js\n${aU.repla … [truncated]
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12608-L12697` → after: `L7098-L7118`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7098) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7098-L7118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7098-L7118) · [Before (L12608-L12697)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12608-L12697)

```diff
-     const tm = am.filter((mm => "" !== gm(mm.text))),
-       Jm = xm.split("\n"),
-       Am = mm => Km(tm, Jm.map(mm).filter(Boolean), gm),
-       Zm = null !== (Qm = Am(gm)) && void 0 !== Qm ? Qm : (() => {
-         const mm = Jm.flatMap((mm => Array.from(gm(mm).matchAll(Ym), (mm => `"${mm[2]}":`))));
-         return mm.length > 0 && tm.every((xm => {
-           const Qm = gm(xm.text).replace(/\\+"/g, '"');
-           return mm.every((mm => !Qm.includes(mm)))
-         }))
-       })() ? Am(cm) : null;
-     if (null !== Zm) return {
-       from: Zm.from,
-       to: Zm.to,
-       isLoose: !0
-     };
-     const km = Om(ym),
- ... (74 more removed lines; see GitHub link above)
+ 
+     function pd(UU, pU) {
+       return `In a code block, they asked: "${UU}"\nThe code block's answer needs this part in World Code, which is open now, its code above. Put it in, keeping everything World Code already has: a callback it already defines is changed, with what it does kept, never defined twic … [truncated]
+     }
+ 
+     function Ed(UU) {
+       return `In a code block, they asked for this in World Code, which is open now: ${UU}`
+     }
+ 
+     function cd() {
+       return "The world's blocks can't be seen from here."
+     }
+ 
+     function Xd() {
+       return "The world can't be seen from here."
+     }
+ ... (5 more added lines; see GitHub link above)
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12699-L12700` → after: `L7120-L7122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7120) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7120-L7122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7120-L7122) · [Before (L12699-L12700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12699-L12700)

```diff
-     let Xm = 0;
-     for (const nm of xm) {
+     const hd = 1500;
+ 
+     function Dd(UU, pU) {
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12702-L12732` → after: `L7124-L7128`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7124-L7128)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7124-L7128) · [Before (L12702-L12732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12702-L12732)

```diff
-       const mm = null !== (Om = Qm.get(nm)) && void 0 !== Om ? Om : 0;
-       mm > 0 && (Qm.set(nm, mm - 1), Xm++)
-     }
-     return Xm
-   }
- 
-   function um(mm) {
-     return {
-       text: mm,
-       pieces: Array.from({
-         length: mm.length - 1
-       }, ((xm, Qm) => mm.slice(Qm, Qm + 2)))
-     }
-   }
-   const Pm = .5;
- 
- ... (15 more removed lines; see GitHub link above)
+       return Object.entries(null !== (aU = UU.leftFiles) && void 0 !== aU ? aU : {}).every((UU => {
+         var aU;
+         let [EU, cU] = UU;
+         return (null !== (aU = pU[EU]) && void 0 !== aU ? aU : "") === cU
+       }))
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12787-L12789` → after: `L7131-L7140`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7131) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7131-L7140)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7131-L7140) · [Before (L12787-L12789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12787-L12789)

```diff
-   function Fm(mm) {
-     return (0, Om.d)(mm.name).inputSchema.required.every((xm => void 0 !== mm.args[xm]))
-   }
+     function vd(UU) {
+       let pU = 0,
+         aU = 0;
+       for (const EU of (0, wp.d)(UU.before, UU.after)) "added" === EU.kind ? pU++ : "removed" === EU.kind && aU++;
+       return {
+         added: pU,
+         removed: aU
+       }
+     }
+     const Ad = "Check your code: go through my request part by part and play it in your head as each player, from the start: what do they see and when, and what happens the first time, the last time, and with things that shouldn't count? Only something that stops my request worki … [truncated]
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12791-L12796` → after: `L7142-L7144`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7142) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7142-L7144)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7142-L7144) · [Before (L12791-L12796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12791-L12796)

```diff
-   function bm(mm, xm) {
-     const Qm = (0, am.n)(mm),
-       Xm = (0, am.h)(xm);
-     return null === Qm || null === Xm ? null : {
-       name: Qm,
-       args: Xm
+     function nd(UU) {
+       const pU = [...new Set(UU)];
+       return pU.length > 0 ? `${Ad} These names were checked against the game and are right, so keep them: ${pU.map((UU=>`"${UU}"`)).join(", ")}.` : Ad
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12800-L12803` → after: `L7147-L7150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7147) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7147-L7150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7147-L7150) · [Before (L12800-L12803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12800-L12803)

```diff
-   function Vm(mm) {
-     const xm = (0, am.n)(mm);
-     return null !== xm && em[xm] <= em.edit_code_in_place
-   }
+     function Md(UU) {
+       var pU;
+       return (0, Ua.r)(null !== (pU = UU.warnings) && void 0 !== pU ? pU : [], UU.changes.map((UU => UU.after)))
+     }
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12805-L12808` → after: `L7152-L7153`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7152) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7152-L7153)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7152-L7153) · [Before (L12805-L12808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12805-L12808)

```diff
-   function Dm(mm, xm) {
-     const Qm = [];
-     for (const Om of (0, Xm.e)(xm)) Qm.push(...Om((0, am.d)(mm, Qm)));
-     return Qm.map((mm => {
+     function Kd(UU) {
+       var pU, aU, cU, sU, hU, DU, vU;
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12810` → after: `L7155-L7170`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7155-L7170)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7155-L7170) · [Before (L12810)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12810)

```diff
-         call: xm
+         entry: AU,
+         isOutOfDate: MU = !1,
+         canEdit: KU,
+         onApply: VU,
+         onUndo: bU,
+         onTryIt: CU,
+         isLatest: rU,
+         canUndo: TU,
+         onFixWarnings: fU,
+         onCheck: WU,
+         busy: qU,
+         checkPicked: lU,
+         onPickedChange: RU,
+         request: FU,
+         elsewhere: PU,
+         defaultOpen: IU
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12812-L12826` → after: `L7172-L7426`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7172) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7172-L7426)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7172-L7426) · [Before (L12812-L12826)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12812-L12826)

```diff
-       return xm
-     }))
-   }
- 
-   function um(mm, xm) {
-     return Dm(mm, xm).sort(((mm, xm) => em[mm.name] - em[xm.name]))
-   }
- 
-   function Pm(mm, xm) {
-     let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-     const am = new Map;
-     for (const Ym of Dm(mm, xm)) {
-       const mm = Object.values(Ym.args).some((mm => void 0 !== mm && Qm.includes(mm.trim())));
-       var Xm, nm, gm;
-       if ("export_game" !== Ym.name && "switch_to_world_code" !== Ym.name && !(0, Om.g)(Ym.name) && !mm) am.set(`${Ym.name} ${null!==(Xm=Ym.args.path)&&void 0!==Xm?Xm:""} ${null!==(nm=Ym.args.search)&&void 0!==nm?nm:""} ${null!==(gm=Ym.args.name)&&void 0!==gm?gm:""}`, Ym.source)
+       const ZU = "offered" === AU.status && MU ? "stale" : AU.status,
+         [xU, zU] = (0, EU.useState)(IU),
+         [BU, uU] = (0, EU.useState)(!1),
+         YU = null !== (pU = AU.warnings) && void 0 !== pU ? pU : [],
+         NU = rU && ("offered" === ZU || "applied" === ZU) && KU && YU.length > 0 && !AU.warningsSentBack,
+         LU = "applied" === ZU,
+         GU = null !== (aU = null === (cU = AU.swappedTo) || void 0 === cU ? void 0 : cU[0]) && void 0 !== aU ? aU : NU ? null !== (sU = null === (hU = /"([^"]+)"/.exec(YU[0])) || void 0 === hU ? void 0 : hU[1]) && void 0 !== sU ? sU : null === (DU = /^api\.[\w$]+/.exec(YU[0])) || … [truncated]
+         SU = YU.every((UU => /never true|no block is ever called that/.test(UU))),
+         iU = (0, EU.useMemo)((() => {
+           var UU;
+           const [pU] = AU.changes;
+           return new Map((null !== (UU = AU.warnings) && void 0 !== UU ? UU : []).map((UU => [UU, 1 === AU.changes.length && pU ? (0, RX.D)(UU, pU) : void 0])))
+         }), [AU.warnings, AU.changes]),
+         jU = new Set(YU.map((UU => {
+           var pU, aU;
+           return null !== (pU = null === (aU = iU.get(UU)) || void 0 === aU ? void 0 : aU.line) && void 0 !== pU ? pU : UU
+ ... (239 more added lines; see GitHub link above)
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L12831-L13493` → after: `L7429-L7432`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7429-L7432)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7429-L7432) · [Before (L12831-L13493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L12831-L13493)

```diff
-   function tm(mm) {
-     return function(mm) {
-       const xm = [...mm.matchAll(Km)],
-         Qm = [];
-       let am = 0;
-       for (; am < xm.length;) {
-         const Xm = xm[am],
-           Om = xm.at(am + 1);
-         void 0 !== Om && "```" === Om[0] ? (ym.test(mm.slice(Xm.index + Xm[0].length, Om.index)) && Qm.push({
-           from: Xm.index,
-           to: Om.index + Om[0].length
-         }), am += 2) : (Qm.push({
-           from: Xm.index,
-           to: Xm.index + Xm[0].length
-         }), am++)
-       }
- ... (647 more removed lines; see GitHub link above)
+     function Vd(UU) {
+       let {
+         target: pU,
+         isOpen: aU
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13495-L13497` → after: `L7434-L7442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7434) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7434-L7442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7434-L7442) · [Before (L13495-L13497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13495-L13497)

```diff
-     return {
-       file: Qm,
-       hasErrors: (null !== (xm = null === am || void 0 === am ? void 0 : am.length) && void 0 !== xm ? xm : 0) > 0
+       return (0, dU.jsxs)("div", {
+         className: XU()("WorldCodeAiTargetLabel", aU && "WorldCodeAiTargetLabel-open"),
+         children: [(0, dU.jsx)("span", {
+           children: pU.label
+         }), aU && (0, dU.jsx)("span", {
+           className: "WorldCodeAiTargetLabelNote",
+           children: "Open now"
+         })]
+       })
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13505-L13516` → after: `L7445-L7490`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7445-L7490)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7445-L7490) · [Before (L13505-L13516)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13505-L13516)

```diff
-   function ym(mm) {
-     if (Xm().isFunctionDeclaration(mm) && mm.name) return {
-       fn: mm,
-       nameNode: mm.name
-     };
-     if (Xm().isVariableStatement(mm) && 1 === mm.declarationList.declarations.length) {
-       const xm = mm.declarationList.declarations[0],
-         Qm = xm.initializer && em(xm.initializer);
-       if (Xm().isIdentifier(xm.name) && Km(Qm)) return {
-         fn: Qm,
-         nameNode: xm.name
-       }
+     function bd(UU) {
+       let {
+         code: pU,
+         onSwitch: aU,
+         defaultOpen: cU,
+         isElsewhere: XU
+       } = UU;
+       const [sU, hU] = (0, EU.useState)(!1), DU = (0, EU.useMemo)((() => ({
+         path: "World Code",
+         before: "",
+         after: pU
+       })), [pU]);
+       return (0, dU.jsxs)("div", {
+         className: "WorldCodeAiToolCard WorldCodeAiWorldCodePart",
+         children: [(0, dU.jsx)(HU, {
+           className: "WorldCodeAiChangeLog",
+ ... (30 more added lines; see GitHub link above)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13518-L13686` → after: `L7492-L7493`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7492-L7493)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7492-L7493) · [Before (L13518-L13686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13518-L13686)

```diff
-     const xm = Fm(mm),
-       Qm = xm && em(xm.value);
-     return xm && Km(Qm) ? {
-       fn: Qm,
-       nameNode: xm.name
-     } : null
-   }
- 
-   function em(mm) {
-     return Xm().isParenthesizedExpression(mm) ? em(mm.expression) : mm
-   }
- 
-   function Fm(mm) {
-     return Xm().isExpressionStatement(mm) && Xm().isBinaryExpression(mm.expression) && mm.expression.operatorToken.kind === Xm().SyntaxKind.EqualsToken && Xm().isIdentifier(mm.expression.left) ? {
-       name: mm.expression.left,
-       value: mm.expression.right
- ... (153 more removed lines; see GitHub link above)
+ 
+     function Cd(UU) {
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13688-L13698` → after: `L7495-L7531`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7495) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7495-L7531)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7495-L7531) · [Before (L13688-L13698)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13688-L13698)

```diff
-       const mm = Vm[Xm];
-       if (void 0 !== mm && null !== (Zm = em.parameters[Xm]) && void 0 !== Zm && Zm.dotDotDotToken) {
-         Dm.push(null === mm ? "undefined" : `...${mm}`);
-         break
-       }
-       if (void 0 !== mm) {
-         Dm.push(null !== mm && void 0 !== mm ? mm : "undefined");
-         continue
-       }
-       const xm = Jm(gm, Xm);
-       Am.push(xm), Dm.push(xm)
+       let {
+         failed: aU,
+         nothingChanged: EU,
+         onRetry: cU,
+         defaultOpen: XU,
+         isElsewhere: sU
+       } = UU;
+       const hU = null === (pU = aU.find((UU => null !== UU.closest))) || void 0 === pU ? void 0 : pU.closest;
+       return (0, dU.jsxs)("div", {
+         className: "WorldCodeAiFailedEdits",
+         children: [(0, dU.jsxs)(HU, {
+           title: EU ? "That change didn't work, so your code is the same." : 1 === aU.length ? "One part didn't work, so it's left out." : `${aU.length} parts didn't work, so they're left out.`,
+           defaultOpen: XU,
+           isElsewhere: sU,
+           children: [hU && (0, dU.jsxs)(dU.Fragment, {
+             children: [(0, dU.jsx)("p", {
+ ... (21 more added lines; see GitHub link above)
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13700-L13718` → after: `L7533-L7556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7533) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7533-L7556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7533-L7556) · [Before (L13700-L13718)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13700-L13718)

```diff
-     if (Am.length > 0) {
-       const mm = em.getChildren(xm).find((mm => mm.kind === Xm().SyntaxKind.CloseParenToken)),
-         Qm = mm ? mm.getStart(xm) : -1;
-       if (-1 === Qm) {
-         const mm = em.parameters[0];
-         if (!mm) return [];
-         bm.push({
-           from: mm.getStart(xm),
-           to: mm.getEnd(),
-           text: `(${[mm.getText(xm),...Am].join(", ")})`
-         })
-       } else {
-         const mm = em.parameters.hasTrailingComma ? " " : em.parameters.length > 0 ? ", " : "";
-         bm.push({
-           from: Qm,
-           to: Qm,
- ... (3 more removed lines; see GitHub link above)
+ 
+     function rd(UU) {
+       let {
+         lookups: pU,
+         words: aU,
+         defaultOpen: EU,
+         isElsewhere: cU
+       } = UU;
+       return (0, dU.jsxs)(HU, {
+         title: FX,
+         isCalm: !0,
+         isElsewhere: cU,
+         defaultOpen: EU,
+         children: [aU && (0, dU.jsx)("p", {
+           children: aU
+         }), (0, dU.jsx)("p", {
+ ... (8 more added lines; see GitHub link above)
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13720-L13768` → after: `L7558-L7565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7558-L7565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7558-L7565) · [Before (L13720-L13768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13720-L13768)

```diff
-     const om = `${Om}(${Dm.join(", ")})`,
-       Tm = Jm(`${km(cm)}Result`, 2),
-       Gm = Ym[am],
-       fm = gm.has(am) ? [om] : Gm ? [`const ${Tm} = ${om}`, `if (${Gm.stopsWhen(Tm)}) return ${Tm}`] : [`const ${Tm} = ${om}`],
-       hm = !gm.has(am) && (null === (Km = null === Gm || void 0 === Gm ? void 0 : Gm.passedOn) || void 0 === Km || Km);
-     if (hm && Xm().isBlock(Fm)) {
-       const Qm = function(mm, xm) {
-           const Qm = new Set;
-           for (const am of mm.statements) {
-             const mm = Xm().isVariableStatement(am) ? am.declarationList.declarations[0] : void 0;
-             mm && Xm().isIdentifier(mm.name) && mm.initializer && rm(mm.initializer, xm) && Qm.add(mm.name.text)
-           }
-           return Qm
-         }(Fm, am),
-         Om = mm => {
-           if (!Xm().isFunctionLike(mm) && ! function(mm, xm, Qm) {
- ... (33 more removed lines; see GitHub link above)
+     const Td = {
+       busy: "Not answered: Super Bot.xd was busy.",
+       tooLong: "Not answered: not enough Super Bot.xd usage left.",
+       tooLarge: "Not answered: too large for Super Bot.xd."
+     };
+ 
+     function fd(UU) {
+       return UU.keyNotice ? da(UU.keyNotice) : UU.isCalm ? UU.text : UU.superBotXdPassed ? Td[UU.superBotXdPassed] : void 0 !== UU.retryAt ? "Not answered: Bot.xd was busy." : UU.isCheckUnavailable ? "Not answered: the safety check wasn't available." : UU.isFreeUnavailable ? "Not … [truncated]
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13770-L13798` → after: `L7567-L7570`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7567-L7570)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7567-L7570) · [Before (L13770-L13798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13770-L13798)

```diff
-     const Um = Xm().isBlock(Fm) ? [...Fm.statements] : [],
-       Nm = Um.findIndex((mm => ! function(mm, xm) {
-         return Xm().isExpressionStatement(mm) && rm(mm.expression, xm)
-       }(mm, am))),
-       wm = Um[(-1 === Nm ? Um.length : Nm) - 1];
-     if (ym && gm.has(am) && wm) bm.push({
-       from: wm.getEnd(),
-       to: wm.getEnd(),
-       text: `\n${tm(mm,wm.getStart(xm))}${om}`
-     });
-     else if (Xm().isBlock(Fm)) {
-       const Qm = Fm.statements[0],
-         am = Qm ? tm(mm, Qm.getStart(xm)) : `${mm.slice(Pm(mm,em.getStart(xm)),em.getStart(xm)).replace(/\S.*$/,"")}\t`,
-         Xm = Fm.getStart(xm) + 1,
-         Om = void 0 !== Qm && !mm.slice(Xm, Qm.getStart(xm)).includes("\n");
-       bm.push({
- ... (13 more removed lines; see GitHub link above)
+     const Wd = "Notes can't be saved right now. Try again in a moment.";
+ 
+     function qd(UU) {
+       return `Add this to my World Code:\n\`\`\`js\n${UU.join("\n").replace(/\s*$/,"\n")}\`\`\``
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13803-L13805` → after: `L7573-L7576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7573) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7573-L7576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7573-L7576) · [Before (L13803-L13805)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13803-L13805)

```diff
-   function rm(mm, xm) {
-     return Xm().isCallExpression(mm) && Xm().isIdentifier(mm.expression) && mm.expression.text.endsWith(Zm(xm)) && mm.expression.text !== Zm(xm)
-   }
+     function ld(UU) {
+       const pU = Math.ceil(UU / 1e3);
+       return `${Math.floor(pU/60)}:${String(pU%60).padStart(2,"0")}`
+     }
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13807-L13809` → after: `L7578-L7580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7578) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7578-L7580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7578-L7580) · [Before (L13807-L13809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13807-L13809)

```diff
-   function dm(mm, xm) {
-     return Xm().isIdentifier(mm) ? xm.has(mm.text) ? mm : null : Xm().isConditionalExpression(mm) ? dm(mm.whenFalse, xm) : null
-   }
+     function Rd(UU) {
+       return UU.playingThrough && "writing" !== UU.phase && "screening" !== UU.phase ? "Playing your code through as each player\u2026" : null
+     }
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13811-L13850` → after: `L7582-L7583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7582) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7582-L7583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7582-L7583) · [Before (L13811-L13850)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13811-L13850)

```diff
-   function sm(mm) {
-     const xm = [],
-       Qm = mm => {
-         Xm().isIdentifier(mm) && xm.push(mm.text), Xm().forEachChild(mm, Qm)
-       };
-     return Qm(mm), xm
-   }
- 
-   function Gm(mm, xm, Qm) {
-     var am, Xm;
-     return (0, Om.e)(null !== (am = null === (Xm = mm.body) || void 0 === Xm ? void 0 : Xm.getText(xm)) && void 0 !== am ? am : "", new RegExp(`${Qm}\\s*\\(`), Om.n).length > 0
-   }
- 
-   function fm(mm, xm, Qm) {
-     var am;
-     const {
- ... (24 more removed lines; see GitHub link above)
+     function Fd(UU, pU, aU) {
+       return UU.keyModel ? `${UU.keyModel} is answering with your key.` : UU.isSuperBot ? `${Dp.F} is answering from your usage.` : pU - UU.startedAt > 6e4 ? "Lots of people are asking Bot.xd, so this can take a few minutes." : UX(aU, UU.model)
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13852-L13891` → after: `L7585-L7713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7585-L7713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7585-L7713) · [Before (L13852-L13891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13852-L13891)

```diff
-     const Km = cm(mm),
-       em = cm(xm);
-     if (Km.hasErrors || em.hasErrors) return null;
-     const Fm = Dm(mm, Km.file),
-       bm = Dm(xm, em.file),
-       tm = new Set(Fm.flatMap((mm => mm.names))),
-       rm = new Set(tm),
-       dm = [],
-       sm = [],
-       fm = [],
-       hm = [];
-     let Um = [];
-     const Nm = bm.find((mm => "config" === mm.kind)),
-       wm = Fm.find((mm => "config" === mm.kind));
-     if (Nm) {
-       const Qm = Vm(Nm.node),
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Pd(UU) {
+       let {
+         busy: pU
+       } = UU;
+       const aU = "screening" === (EU = pU.phase) ? 2 : "writing" === EU ? 1 : 0;
+       var EU, cU;
+       return (0, dU.jsx)("ol", {
+         className: "WorldCodeAiSteps",
+         children: (cU = !pU.skipsSafetyCheck, cU ? Fc : Fc.filter((UU => "Safety check" !== UU))).map(((UU, pU) => (0, dU.jsx)("li", {
+           className: XU()(pU < aU && "WorldCodeAiStep-done", pU === aU && "WorldCodeAiStep-current"),
+           children: pU < aU ? `\u2713 ${UU}` : UU
+         }, UU)))
+       })
+     }
+     const Id = (0, EU.memo)((function(UU) {
+ ... (113 more added lines; see GitHub link above)
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13915-L13942` → after: `L7746-L7755`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7746-L7755)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7746-L7755) · [Before (L13915-L13942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13915-L13942)

```diff
-           const Vm = void 0 !== bm && !Qm.properties.hasTrailingComma,
-             Dm = Pm(mm, Fm),
-             tm = mm.slice(Dm, Fm);
-           if ("" === tm.trim()) return Vm && cm.push({
-             from: bm.getEnd(),
-             to: bm.getEnd(),
-             text: ","
-           }), cm.push({
-             from: Dm,
-             to: Dm,
-             text: `${ym.join("\n")}\n`
-           }), {
-             edits: cm,
-             settings: Km
-           };
-           const Am = Dm + tm.trimEnd().length,
- ... (12 more removed lines; see GitHub link above)
+         }), [OU]), (0, EU.useEffect)((() => {
+           let UU = !0;
+           YX.list(OU).then((pU => {
+             UU && Np(pU)
+           })).catch((UU => {
+             console.error("World Code AI: couldn't read the notes about the game", UU)
+           }));
+           const pU = YX.watch(OU, Np);
+           return () => {
+             UU = !1, pU()
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13944-L13996` → after: `L7757-L7812`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7757) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7757-L7812)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7757-L7812) · [Before (L13944-L13996)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13944-L13996)

```diff
-         }(mm, Km.file, am, xm, em.file, Qm, Ym);
-         dm.push(...Om.edits), Um = Om.settings
-       } else if (Qm) {
-         if (rm.has("CONFIG")) return null;
-         const am = function(mm, xm) {
-             const Qm = xm.statements[0];
-             return Qm ? Pm(mm, Qm.getStart(xm)) : mm.length
-           }(mm, Km.file),
-           Xm = am > 0 && "\n" !== mm[am - 1] ? "\n" : "";
-         dm.push({
-           from: am,
-           to: am,
-           text: `${Xm}${xm.slice(Nm.from,Nm.to)}\n\n`
-         }), Um = Qm.properties.flatMap((mm => {
-           const xm = um(mm);
-           return null === xm ? [] : [xm]
- ... (37 more removed lines; see GitHub link above)
+         }), [OU]);
+         const xE = null !== (cU = null === (nU = qp.findLast((UU => UU.target.key === gU.key))) || void 0 === nU ? void 0 : nU.retryAt) && void 0 !== cU ? cU : 0,
+           zE = null !== Pp || xE > Sa;
+         (0, EU.useEffect)((() => {
+           if (!zE) return;
+           const UU = setInterval((() => {
+             ia(Date.now())
+           }), 1e3);
+           return () => {
+             clearInterval(UU)
+           }
+         }), [zE]);
+         const BE = QU > xa && GU.length > 0 ? GU[GU.length - 1] : null,
+           uE = (0, EU.useMemo)((() => BE ? xX(BE, xU) : {
+             text: ""
+           }), [BE, xU]),
+ ... (40 more added lines; see GitHub link above)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L13998-L16073` → after: `L7814-L11005`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R7814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L7814-L11005)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L7814-L11005) · [Before (L13998-L16073)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L13998-L16073)

```diff
-         Gm(nm.fn, Km.file, Ym) || (dm.push(...Tm(mm, Km.file, nm, xm, Ym, Vm, Om, !0 === Qm.runsLast)), hm.push(xm));
-         continue
-       }
-       const nm = cm.names.filter((mm => !rm.has(mm)));
-       if ("other" === cm.kind || cm.names.length > 0 && nm.length === cm.names.length) {
-         Em(am, Xm), fm.push(...nm);
-         for (const mm of nm) rm.add(mm)
-       }
-     }
-     let Bm = Am(mm, dm);
-     if (sm.length > 0) {
-       const mm = Bm.replace(/\s*$/, "");
-       Bm = `${""===mm?"":`${mm}\n\n`}${nm?`${nm}\n`:""}${sm.join("")}\n`
-     }
-     return cm(Bm).hasErrors ? null : {
-       text: Bm,
- ... (2060 more removed lines; see GitHub link above)
+         const QE = UU => {
+             !Qp && eE((() => {
+               UU(!1)
+             }), (0, KX.c)({
+               hasKey: null !== Id
+             }) ? () => {
+               UU(!0)
+             } : void 0) || UU(!1)
+           },
+           tE = UU => ({
+             request: UU,
+             files: CE.current,
+             activePath: BU,
+             codeBlock: bp,
+             canChangeWorldCode: Mc(Rc(aa.current))
+           }),
+ ... (3176 more added lines; see GitHub link above)
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16075-L16078` → after: `L11007-L13201`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R11007) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L11007-L13201)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L11007-L13201) · [Before (L16075-L16078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16075-L16078)

```diff
-       key: "streakBonus",
-       kind: "number",
-       value: "10",
-       about: "extra coins for each day in a row a player comes back (0: none)"
+       method: "api.updateEntityNodeMeshAttachment",
+       typeAt: 2
+     }];
+ 
+     function da(UU) {
+       return Xa.flatMap((pU => {
+         let {
+           method: aU,
+           typeAt: EU
+         } = pU;
+         return (0, cU.g)(UU, aU).flatMap((UU => {
+           const [pU, aU] = UU.arguments.slice(EU);
+           if (!pU || !Pp().isStringLiteralLike(pU) || "BloxdBlock" !== pU.text || !aU || !Pp().isObjectLiteralExpression(aU)) return [];
+           const cU = aU.properties.map(Ip.j);
+           return !cU.includes("blockName") || cU.includes(null) || cU.includes("size") ? [] : [aU]
+         }))
+ ... (2179 more added lines; see GitHub link above)
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16080-L16083` → after: `L13203-L13218`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13203) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13203-L13218)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13203-L13218) · [Before (L16080-L16083)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16080-L16083)

```diff
-       key: "hoursBetween",
-       kind: "number",
-       value: "24",
-       about: "hours a player waits between daily rewards"
+       group: "countdown",
+       code: '// Ready-made countdown: startCountdown(seconds, onDone) shows the seconds left big in the middle of everyone\'s screen,\n// then "Go!", then runs onDone. cancelCountdown() stops it. Its timers are vars, so it can be called from the top of the\n// file, above this co … [truncated]
+       uses: ["runLater"],
+       helpers: [{
+         name: "startCountdown",
+         category: "rounds",
+         signature: "startCountdown(seconds, onDone)",
+         about: 'Shows the seconds left big in the middle of everyone\'s screen (3, 2, 1, "Go!"), then runs onDone.',
+         example: "startCountdown(10, () => startRound())"
+       }, {
+         name: "cancelCountdown",
+         category: "rounds",
+         signature: "cancelCountdown()",
+         about: "Stops the countdown before it ends, e.g. when a player leaves and too few are left.",
+         example: "cancelCountdown()"
+       }]
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16085-L16088` → after: `L13220-L13241`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13220) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13220-L13241)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13220-L13241) · [Before (L16085-L16088)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16085-L16088)

```diff
-       key: "giveOnJoin",
-       kind: "boolean",
-       value: "true",
-       about: "true: the reward is given by itself when a player joins, if it is ready"
+       group: "rounds",
+       code: 'const CONFIG = {\n\tminPlayers: 2, // players needed before a round starts\n\tcountdownSeconds: 10, // countdown before each round\n\troundSeconds: 180, // longest a round lasts, in seconds (0: no limit)\n\tbreakSeconds: 5, // pause after a round before the next coun … [truncated]
+       uses: ["startCountdown", "announce", "runLater"],
+       helpers: [{
+         name: "endRound",
+         category: "rounds",
+         signature: "endRound(message)",
+         about: "Ends the round now, announcing message to everyone. Rounds start by themselves: once CONFIG.minPlayers are in, a countdown runs, then your beginRound() is called; endRound (or CONFIG.roundSeconds running out) calls your finishRound(), and the next countdown follow … [truncated]
+         example: 'endRound(api.getEntityName(winner) + " wins!")'
+       }, {
+         name: "isRoundRunning",
+         category: "rounds",
+         signature: "isRoundRunning()",
+         about: "Whether a round is being played (not waiting, counting down or between rounds).",
+         example: "if (!isRoundRunning()) return"
+       }, {
+ ... (6 more added lines; see GitHub link above)
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16090-L16112` → after: `L13243-L13251`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13243) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13243-L13251)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13243-L13251) · [Before (L16090-L16112)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16090-L16112)

```diff
-       key: "saveCoins",
-       kind: "boolean",
-       value: "true",
-       about: "true: coins are kept after a player leaves"
-     }],
-     code: '// Daily reward: /daily gives coins once a day, and joining gives them too when they are ready. Coming back day after\n// day builds a streak worth more coins. The time of the last reward is saved, so leaving doesn\'t reset it.\nfunction onPlayerJoin(playerId) {\n\tif  … [truncated]
-     changeable: [{
-       name: "giveDailyReward",
-       about: "what the daily reward gives for a streak of days (coins, items, a kit...)"
-     }]
-   }, {
-     name: "luckyBlocks",
-     kind: "feature",
-     title: "Lucky blocks",
-     category: "world",
-     summary: "Breaking a lucky block gives a random surprise: items, coins, a mob or a short effect, told to the player",
- ... (7 more removed lines; see GitHub link above)
+       group: "announce",
+       code: '// Ready-made announce: announce(text, color) tells everyone in chat and big on their screen for a few seconds.\n// The screen text is queued, so it waits for text the world queued there itself instead of wiping it. Each player\'s\n// queued announcement is in a var  … [truncated]
+       helpers: [{
+         name: "announce",
+         category: "screen",
+         signature: "announce(text, color)",
+         about: 'Tells everyone, in chat and as text in the middle of their screen for 4 seconds (after any text your code queued there first). color is optional, e.g. "lime".',
+         example: 'announce("Round 2 starts now!", "orange")'
+       }]
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16114-L16118` → after: `L13253-L13267`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13253) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13253-L13267)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13253-L13267) · [Before (L16114-L16118)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16114-L16118)

```diff
-       key: "rewardItems",
-       kind: "list",
-       names: "item",
-       value: '[["Diamond", 3], ["Iron Sword", 1], ["Bread", 5], ["Gold Bar", 4]]',
-       about: "items it may give, each [item, how many] ([] for none)"
+       group: "sidebar",
+       code: '// Ready-made sidebar: setSidebar(playerId, label, value) shows "label: value" on the right of a player\'s screen,\n// one line per label, so coins, kills and time can all show at once. removeSidebar(playerId, label) takes a line away.\nconst sidebarLines = {}\n\nfun … [truncated]
+       helpers: [{
+         name: "setSidebar",
+         category: "screen",
+         signature: "setSidebar(playerId, label, value)",
+         about: 'Shows "label: value" on the right of a player\'s screen, one line per label, so several values show at once.',
+         example: 'setSidebar(playerId, "Kills", kills[playerId])'
+       }, {
+         name: "removeSidebar",
+         category: "screen",
+         signature: "removeSidebar(playerId, label)",
+         about: "Takes a setSidebar line away from a player's screen.",
+         example: 'removeSidebar(playerId, "Kills")'
+       }]
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16120-L16123` → after: `L13269-L13295`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13269) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13269-L13295)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13269-L13295) · [Before (L16120-L16123)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16120-L16123)

```diff
-       key: "rewardCoins",
-       kind: "number",
-       value: "25",
-       about: "coins it may give (0: never coins)"
+       group: "coins",
+       code: 'const CONFIG = {\n\tstartCoins: 0, // coins a new player starts with\n\tsaveCoins: false, // true: coins are kept after a player leaves\n}\n\n// Ready-made coins: getCoins(playerId), addCoins(playerId, amount) and spendCoins(playerId, amount), which takes the\n// coi … [truncated]
+       helpers: [{
+         name: "addCoins",
+         category: "economy",
+         signature: "addCoins(playerId, amount)",
+         about: "Gives a player coins, shown at the top of their screen. CONFIG.startCoins and CONFIG.saveCoins set how many they start with and whether coins are kept after leaving. Returns the coins given, setCoinMultiplier's times over.",
+         example: "addCoins(attackingPlayer, 5)"
+       }, {
+         name: "setCoinMultiplier",
+         category: "economy",
+         signature: "setCoinMultiplier(times)",
+         about: "Every coin addCoins gives counts this many times over, for everyone, until it is set back to 1: 2 is double coins.",
+         example: 'randomEvents(300, [["Double coins", () => setCoinMultiplier(2), () => setCoinMultiplier(1)]])'
+       }, {
+         name: "spendCoins",
+ ... (11 more added lines; see GitHub link above)
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16125-L16129` → after: `L13297-L13323`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13297-L13323)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13297-L13323) · [Before (L16125-L16129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16125-L16129)

```diff
-       key: "rewardMobs",
-       kind: "list",
-       names: "mob",
-       value: '["Cow", "Draugr Zombie"]',
-       about: "mobs that may jump out, one at a time ([] for none; mobs must be allowed)"
+       group: "scores",
+       code: 'const CONFIG = {\n\tscoreName: "Score", // what the score is called on the leaderboard\n}\n\n// Ready-made scores: addScore(playerId, amount), getScore(playerId), and resetScores() for a new round. Scores show in\n// a leaderboard column, and bestPlayer() is who has  … [truncated]
+       helpers: [{
+         name: "addScore",
+         category: "players",
+         signature: "addScore(playerId, amount)",
+         about: "Adds to a player's score, shown in a leaderboard column (CONFIG.scoreName). Returns the new score.",
+         example: "addScore(attackingPlayer, 1)"
+       }, {
+         name: "getScore",
+         category: "players",
+         signature: "getScore(playerId)",
+         about: "A player's score.",
+         example: 'if (getScore(playerId) >= 10) announce(api.getEntityName(playerId) + " wins!")'
+       }, {
+         name: "resetScores",
+ ... (11 more added lines; see GitHub link above)
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16131-L16134` → after: `L13325-L13357`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13325) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13325-L13357)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13325-L13357) · [Before (L16131-L16134)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16131-L16134)

```diff
-       key: "rewardEffects",
-       kind: "list",
-       value: '["Speed", "Jump Boost", "Slowness"]',
-       about: 'effects it may give, like "Speed", "Jump Boost", "Invisible", "Slowness" ([] for none)'
+       group: "teams",
+       code: 'const CONFIG = {\n\tteamNames: ["Red", "Blue"], // the teams, in order\n}\n\n// Ready-made teams: joinSmallestTeam(playerId) puts a player in the team with fewest players and returns its name;\n// getTeam(playerId), teamMembers(team) and sameTeam(playerA, playerB). s … [truncated]
+       helpers: [{
+         name: "joinSmallestTeam",
+         category: "teams",
+         signature: "joinSmallestTeam(playerId)",
+         about: "Puts a player in the team with the fewest players (CONFIG.teamNames) and returns the team's name.",
+         example: "const team = joinSmallestTeam(playerId)"
+       }, {
+         name: "setTeam",
+         category: "teams",
+         signature: "setTeam(playerId, team)",
+         about: "Puts a player in the team called team (any name; one in CONFIG.teamNames is matched whatever the capitals), without telling them. null takes them out of their team. Works with getTeam, teamMembers and sameTeam. Returns the team's name.",
+         example: 'setTeam(playerId, "Red")'
+       }, {
+         name: "getTeam",
+ ... (17 more added lines; see GitHub link above)
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16136-L16159` → after: `L13359-L13367`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13359) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13359-L13367)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13359-L13367) · [Before (L16136-L16159)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16136-L16159)

```diff
-       key: "effectSeconds",
-       kind: "number",
-       value: "15",
-       about: "how long an effect lasts, in seconds"
-     }],
-     code: '// Lucky blocks: breaking a lucky block gives a random reward (items, coins, a mob or an effect) and says what it was.\nfunction luckyRewards() {\n\tconst rewards = []\n\tfor (const entry of CONFIG.rewardItems) {\n\t\trewards.push({ kind: "item", name: entry[0], amount … [truncated]
-     changeable: [{
-       name: "giveLuckyReward",
-       about: "what each kind of reward does and what the player is told"
-     }],
-     setup: "Put lucky blocks in your world; for mob rewards, mobs must be allowed in the world settings."
-   }, {
-     name: "jumpPads",
-     kind: "feature",
-     title: "Jump pads and speed pads",
-     category: "parkour",
- ... (8 more removed lines; see GitHub link above)
+       group: "kit",
+       code: '// Ready-made kit: giveKit(playerId, items) empties the player\'s inventory and gives each [item, amount], e.g.\n// giveKit(playerId, [["Diamond Sword", 1], ["Bread", 5]]).\nfunction giveKit(playerId, items) {\n\tapi.clearInventory(playerId)\n\tfor (const entry of it … [truncated]
+       helpers: [{
+         name: "giveKit",
+         category: "players",
+         signature: "giveKit(playerId, items)",
+         about: "Empties a player's inventory, then gives each [item, amount] in items.",
+         example: 'giveKit(playerId, [["Iron Sword", 1], ["Bread", 5]])'
+       }]
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16161-L16164` → after: `L13369-L13389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13369-L13389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13369-L13389) · [Before (L16161-L16164)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16161-L16164)

```diff
-       key: "launchPower",
-       kind: "number",
-       value: "20",
-       about: "how hard a pad launches a player upwards (a normal jump is about 9)"
+       group: "random",
+       code: "// Ready-made random picks: randomInt(min, max) (both included), pickRandom(list) and shuffleList(list), which returns\n// a shuffled copy.\nfunction randomInt(min, max) {\n\treturn min + Math.floor(Math.random() * (max - min + 1))\n}\n\nfunction pickRandom(list) {\n … [truncated]
+       helpers: [{
+         name: "randomInt",
+         category: "world",
+         signature: "randomInt(min, max)",
+         about: "A random whole number from min to max, both included.",
+         example: "const reward = randomInt(1, 10)"
+       }, {
+         name: "pickRandom",
+         category: "world",
+         signature: "pickRandom(list)",
+         about: "One random entry of a list.",
+         example: 'api.giveItem(playerId, pickRandom(["Apple", "Bread", "Diamond"]), 1)'
+       }, {
+         name: "shuffleList",
+ ... (5 more added lines; see GitHub link above)
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16166-L16169` → after: `L13391-L13405`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13391) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13391-L13405)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13391-L13405) · [Before (L16166-L16169)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16166-L16169)

```diff
-       key: "forwardPower",
-       kind: "number",
-       value: "10",
-       about: "how hard a pad pushes a player forwards, the way they face (0: straight up)"
+       group: "teleport",
+       code: "// Ready-made teleports: teleportEveryone(position) sends every player to [x, y, z], and randomSpot(center, radius)\n// gives a random [x, y, z] up to radius blocks from center, to spread players out.\nfunction teleportEveryone(position) {\n\tfor (const playerId of a … [truncated]
+       helpers: [{
+         name: "teleportEveryone",
+         category: "players",
+         signature: "teleportEveryone(position)",
+         about: "Sends every player to [x, y, z].",
+         example: "teleportEveryone([0, 20, 0])"
+       }, {
+         name: "randomSpot",
+         category: "world",
+         signature: "randomSpot(center, radius)",
+         about: "A random [x, y, z] up to radius blocks from center (same y), to spread players or mobs out.",
+         example: "const spot = randomSpot([0, 10, 0], 15); api.setPosition(playerId, spot[0], spot[1], spot[2])"
+       }]
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16171-L16174` → after: `L13407-L13427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13407) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13407-L13427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13407-L13427) · [Before (L16171-L16174)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16171-L16174)

```diff
-       key: "speedBlock",
-       kind: "block",
-       value: '"Block of Lapis Lazuli"',
-       about: "standing on this block gives a speed boost"
+       group: "eliminations",
+       code: '// Ready-made eliminations: eliminate(playerId) makes a player a spectator who watches the rest, playersLeft() lists\n// those still in, and bringEveryoneBack() makes everyone a player again for a new round.\n// Each knocked-out player\'s game mode before, to give ba … [truncated]
+       helpers: [{
+         name: "eliminate",
+         category: "rounds",
+         signature: "eliminate(playerId)",
+         about: "Takes a player out of the round: they become a spectator who watches the rest.",
+         example: "eliminate(killedPlayer)"
+       }, {
+         name: "playersLeft",
+         category: "rounds",
+         signature: "playersLeft()",
+         about: "The ids of the players not eliminated.",
+         example: 'if (playersLeft().length === 1) announce(api.getEntityName(playersLeft()[0]) + " wins!")'
+       }, {
+         name: "bringEveryoneBack",
+ ... (5 more added lines; see GitHub link above)
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16176-L16179` → after: `L13429-L13449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13429) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13429-L13449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13429-L13449) · [Before (L16176-L16179)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16176-L16179)

```diff
-       key: "speedSeconds",
-       kind: "number",
-       value: "5",
-       about: "how long a speed boost lasts, in seconds"
+       group: "stopwatch",
+       code: '// Ready-made stopwatch: startStopwatch(playerId) starts timing a player, stopStopwatch(playerId) stops it and returns\n// the seconds it ran (null if it wasn\'t running), and formatTime(seconds) writes it like 1:05.3.\nconst stopwatchStarts = {}\n\nfunction startSto … [truncated]
+       helpers: [{
+         name: "startStopwatch",
+         category: "parkour",
+         signature: "startStopwatch(playerId)",
+         about: "Starts timing a player.",
+         example: "startStopwatch(playerId)"
+       }, {
+         name: "stopStopwatch",
+         category: "parkour",
+         signature: "stopStopwatch(playerId)",
+         about: "Stops timing a player and returns the seconds it ran, or null if it wasn't running.",
+         example: "const seconds = stopStopwatch(playerId)"
+       }, {
+         name: "formatTime",
+ ... (5 more added lines; see GitHub link above)
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16181-L16184` → after: `L13451-L13471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13451) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13451-L13471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13451-L13471) · [Before (L16181-L16184)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16181-L16184)

```diff
-       key: "speedLevel",
-       kind: "number",
-       value: "2",
-       about: "how strong a speed boost is (1 to 5)"
+       group: "mobs",
+       code: "// Ready-made mobs: spawnMobs(mobType, count, position, spread) spawns mobs around [x, y, z] and returns their ids,\n// mobsAlive() counts those still alive, and removeAllMobs() takes them all away. Mobs must be allowed in the world.\nconst spawnedMobs = []\n\nfuncti … [truncated]
+       helpers: [{
+         name: "spawnMobs",
+         category: "survival",
+         signature: "spawnMobs(mobType, count, position, spread)",
+         about: "Spawns count mobs around [x, y, z], up to spread blocks away, and returns their ids. Mobs must be allowed in the world.",
+         example: 'spawnMobs("Draugr Zombie", 5, [0, 10, 0], 8)'
+       }, {
+         name: "mobsAlive",
+         category: "survival",
+         signature: "mobsAlive()",
+         about: "How many mobs spawned with spawnMobs are still alive.",
+         example: "if (mobsAlive() === 0) startNextWave()"
+       }, {
+         name: "removeAllMobs",
+ ... (5 more added lines; see GitHub link above)
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16186-L16194` → after: `L13473-L13487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13473-L13487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13473-L13487) · [Before (L16186-L16194)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16186-L16194)

```diff
-       key: "cooldownSeconds",
-       kind: "number",
-       value: "1",
-       about: "seconds before the same kind of pad works again for a player"
-     }],
-     code: '// Jump pads: standing on a pad block launches you up, and forwards the way you face. Standing on a speed block\n// makes you run faster for a few seconds. Each pad waits a moment before it works again for the same player.\nconst padLastUsed = {}\n\nfunction onBlockSta … [truncated]
-     changeable: [{
-       name: "launchPlayer",
-       about: "what a jump pad does to a player: how high and which way they fly"
+       group: "boxes",
+       code: "// Ready-made boxes: isInBox(playerId, corner1, corner2) says whether a player is inside the box between two corners\n// [x, y, z], and playersInBox(corner1, corner2) lists who is.\nfunction isInBox(playerId, corner1, corner2) {\n\tconst position = api.getPosition(pl … [truncated]
+       helpers: [{
+         name: "isInBox",
+         category: "world",
+         signature: "isInBox(playerId, corner1, corner2)",
+         about: "Whether a player is inside the box between two corners [x, y, z], e.g. a finish area or a safe zone.",
+         example: 'if (isInBox(playerId, [10, 0, 10], [14, 5, 14])) announce("Someone reached the finish!")'
+       }, {
+         name: "playersInBox",
+         category: "world",
+         signature: "playersInBox(corner1, corner2)",
+         about: "The ids of the players inside the box between two corners.",
+         example: "const onHill = playersInBox([-3, 5, -3], [3, 9, 3])"
+       }]
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16196-L16212` → after: `L13489-L13504`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13489-L13504)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13489-L13504) · [Before (L16196-L16212)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16196-L16212)

```diff
-       name: "giveSpeedBoost",
-       about: "what a speed block gives a player: the effect, how long, the message"
-     }],
-     setup: "Put pad blocks and speed blocks where players should be launched or sped up."
-   }, {
-     name: "abilities",
-     kind: "feature",
-     title: "Player abilities",
-     category: "players",
-     summary: "Powers every player has from joining and after respawning: double jump, higher jumps, low gravity, speed, more health, no fall damage, always night and flying",
-     keywords: ["abilities", "ability", "powers", "power", "perks", "perk", "super powers", "superpowers", "double jump", "doublejump", "double jumps", "triple jump", "air jump", "moon jump", "moon gravity", "low gravity", "lowgravity", "less gravity", "jump higher", "high jump",  … [truncated]
-     howItPlays: "Every player gets the same abilities when they join, and again after each respawn. doubleJump is how many extra jumps they get in the air. jumpBoost makes jumps higher and speedBoost makes them run faster (1 is normal for both). lowGravity below 1 makes them fall … [truncated]
-     settings: [{
-       key: "doubleJump",
-       kind: "number",
-       value: "1",
- ... (1 more removed lines; see GitHub link above)
+       group: "building",
+       code: '// Ready-made building: fillBox(corner1, corner2, blockName) fills the box between two corners [x, y, z] (use "Air" to\n// clear it), and buildPlatform(center, radius, blockName) lays a square floor around [x, y, z]. Big boxes are filled in\n// parts of 7 x 7 x 7, as … [truncated]
+       uses: ["whenWorldLoaded"],
+       helpers: [{
+         name: "fillBox",
+         category: "building",
+         signature: "fillBox(corner1, corner2, blockName)",
+         about: 'Fills the box between two corners [x, y, z] with a block ("Air" clears it), however big.',
+         example: 'fillBox([0, 0, 0], [20, 0, 20], "Red Wool")'
+       }, {
+         name: "buildPlatform",
+         category: "building",
+         signature: "buildPlatform(center, radius, blockName)",
+         about: "Lays a square floor of a block around [x, y, z], radius blocks out each way.",
+         example: 'buildPlatform([0, 50, 0], 10, "Glass")'
+       }]
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16214-L16217` → after: `L13506-L13514`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13506) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13506-L13514)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13506-L13514) · [Before (L16214-L16217)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16214-L16217)

```diff
-       key: "jumpBoost",
-       kind: "number",
-       value: "1.5",
-       about: "how high players jump: 1 is normal, 1.5 higher, 2 super high"
+       group: "worldReady",
+       code: '// Ready-made world loading: whenWorldLoaded(position, fn) runs fn once the blocks at [x, y, z] have loaded, the first\n// time it can: blocks can\'t be read or built until then (at the start the world may not be loaded yet). The list is\n// a var made on first use,  … [truncated]
+       helpers: [{
+         name: "whenWorldLoaded",
+         category: "building",
+         signature: "whenWorldLoaded(position, fn)",
+         about: "Runs fn once the blocks at [x, y, z] have loaded. Build or read blocks at the start of a game inside it: before then nothing can be built.",
+         example: 'whenWorldLoaded([0, 50, 0], () => buildPlatform([0, 50, 0], 10, "Glass"))'
+       }]
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16219-L16222` → after: `L13516-L13536`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13516) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13516-L13536)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13516-L13536) · [Before (L16219-L16222)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16219-L16222)

```diff
-       key: "speedBoost",
-       kind: "number",
-       value: "1.3",
-       about: "how fast players run: 1 is normal, 2 twice as fast"
+       group: "saved",
+       code: "// Ready-made saved values: getSaved(playerId, key, fallback) reads a number or text kept after the player leaves\n// (fallback if never saved), setSaved(playerId, key, value) keeps one, and addSaved(playerId, key, amount) adds to a\n// saved number and returns the n … [truncated]
+       helpers: [{
+         name: "getSaved",
+         category: "economy",
+         signature: "getSaved(playerId, key, fallback)",
+         about: "A number or text saved for a player, kept after they leave; fallback if nothing was saved.",
+         example: 'const wins = getSaved(playerId, "wins", 0)'
+       }, {
+         name: "setSaved",
+         category: "economy",
+         signature: "setSaved(playerId, key, value)",
+         about: "Saves a number or text for a player, kept after they leave.",
+         example: 'setSaved(playerId, "level", 3)'
+       }, {
+         name: "addSaved",
+ ... (5 more added lines; see GitHub link above)
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16224-L16227` → after: `L13538-L13546`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13538) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13538-L13546)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13538-L13546) · [Before (L16224-L16227)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16224-L16227)

```diff
-       key: "lowGravity",
-       kind: "number",
-       value: "1",
-       about: "how hard gravity pulls: 1 is normal, 0.4 is like the moon (floaty jumps and slow falls)"
+       group: "health",
+       code: '// Ready-made health: healFully(playerId) gives a player full health.\nfunction healFully(playerId) {\n\tapi.setHealth(playerId, api.getClientOption(playerId, "maxHealth"))\n}',
+       helpers: [{
+         name: "healFully",
+         category: "players",
+         signature: "healFully(playerId)",
+         about: "Gives a player full health.",
+         example: "healFully(playerId)"
+       }]
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16229-L16232` → after: `L13548-L13556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13548) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13548-L13556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13548-L13556) · [Before (L16229-L16232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16229-L16232)

```diff
-       key: "maxHealth",
-       kind: "number",
-       value: "100",
-       about: "how much health each player has (100 is normal, 200 is double)"
+       group: "commands",
+       code: '// Ready-made commands: addCommand(name, fn) makes /name a chat command; fn(playerId, args) gets the words typed after\n// it as a list. Commands it doesn\'t know are left to your own playerCommand, then the game\'s own (/spawn), so it\n// returns nothing for them: a … [truncated]
+       helpers: [{
+         name: "addCommand",
+         category: "players",
+         signature: "addCommand(name, fn)",
+         about: "Makes /name a chat command: when a player types it, fn(playerId, args) runs, args being the words typed after it as a list. Several commands can be added, from anywhere, even the top of the file; ones it doesn't know go to your own playerCommand, then the game's o … [truncated]
+         example: 'addCommand("spawn", (playerId, args) => api.setPosition(playerId, 0, 10, 0))'
+       }]
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16234-L16237` → after: `L13558-L13573`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13558) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13558-L13573)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13558-L13573) · [Before (L16234-L16237)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16234-L16237)

```diff
-       key: "noFallDamage",
-       kind: "boolean",
-       value: "false",
-       about: "true: players never take damage from falling"
+       group: "areas",
+       code: '// Ready-made areas: protectArea(corner1, corner2) stops everyone breaking or placing blocks in the box between two\n// corners [x, y, z], and noPvpZone(corner1, corner2) stops players hurting each other in one.\nvar protectedAreas\nvar noPvpAreas\n\nfunction protect … [truncated]
+       uses: ["isInBox"],
+       helpers: [{
+         name: "protectArea",
+         category: "building",
+         signature: "protectArea(corner1, corner2)",
+         about: "Stops every player, those who join later too, breaking or placing blocks in the box between two corners [x, y, z]. Can be called at the top of the file. Returns nothing.",
+         example: "protectArea([-10, 0, -10], [10, 20, 10])"
+       }, {
+         name: "noPvpZone",
+         category: "pvp",
+         signature: "noPvpZone(corner1, corner2)",
+         about: "Makes the box between two corners [x, y, z] a safe zone: a player inside it can't hurt or be hurt by other players. Can be called at the top of the file. Returns nothing.",
+         example: "noPvpZone([-5, 0, -5], [5, 10, 5])"
+       }]
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16239-L16242` → after: `L13575-L13584`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13575-L13584)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13575-L13584) · [Before (L16239-L16242)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16239-L16242)

```diff
-       key: "alwaysNight",
-       kind: "boolean",
-       value: "false",
-       about: "true: the world is dark and blue like night for every player"
+       group: "decay",
+       code: '// Ready-made disappearing blocks: removeBlockLater(position, seconds, restoreAfterSeconds) turns the block at\n// [x, y, z] into air after some seconds, and puts it back restoreAfterSeconds later (0: never).\nvar blocksToRemove\n\nfunction removeBlockLater(position, … [truncated]
+       uses: ["runLater"],
+       helpers: [{
+         name: "removeBlockLater",
+         category: "building",
+         signature: "removeBlockLater(position, seconds, restoreAfterSeconds)",
+         about: "Turns the block at [x, y, z] into air after some seconds, and puts it back restoreAfterSeconds after that (0: never), e.g. floors that fall away under players. Does nothing if that block is already waiting to go, so calling it from onBlockStand every tick is fine. … [truncated]
+         example: "removeBlockLater([x, y, z], 0.5, 5)"
+       }]
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16244-L16247` → after: `L13586-L13600`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13586) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13586-L13600)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13586-L13600) · [Before (L16244-L16247)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16244-L16247)

```diff
-       key: "canFly",
-       kind: "boolean",
-       value: "false",
-       about: "true: every player can fly from the moment they join"
+       group: "abilities",
+       code: '// Ready-made abilities: setAbility(playerId, ability, value) changes how a player moves or how much health they have\n// (doubleJump, maxHealth, speed, jump, fallDamage), and applyBoost(playerId, effect, seconds, level) gives an effect\n// like "Speed" or "Jump Boos … [truncated]
+       helpers: [{
+         name: "setAbility",
+         category: "players",
+         signature: "setAbility(playerId, ability, value)",
+         about: 'Changes a player until they leave. ability is "doubleJump" (true, or how many jumps in the air), "maxHealth" (a number; their health is filled to it), "speed" (1 normal, 2 twice as fast), "jump" (1 normal, 1.5 higher), "fallDamage" (true or false), "gravity" (1 no … [truncated]
+         example: 'setAbility(playerId, "doubleJump", true)'
+       }, {
+         name: "applyBoost",
+         category: "players",
+         signature: "applyBoost(playerId, effect, seconds, level)",
+         about: 'Gives a player an effect for some seconds, shown as an icon: "Speed", "Jump Boost", "Damage", "Damage Reduction", "Health Regen", "Invisible", "Slowness", "Double Jump" and more. level is optional (1 is normal, higher is stronger). Returns nothing.',
+         example: 'applyBoost(playerId, "Speed", 10, 2)'
+       }]
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16249-L16272` → after: `L13602-L13617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13602) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13602-L13617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13602-L13617) · [Before (L16249-L16272)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16249-L16272)

```diff
-       key: "flyCommand",
-       kind: "boolean",
-       value: "false",
-       about: "true: a player can type /fly to switch their own flying on or off"
-     }],
-     code: '// Abilities: every player gets the powers in CONFIG when they join and again after they respawn. A setting left at\n// its normal value (jumpBoost 1, speedBoost 1, lowGravity 1, maxHealth 100) is not touched. /fly switches flying on or off.\nconst flying = {}\nlet fly … [truncated]
-     changeable: [{
-       name: "giveAbilities",
-       about: "which abilities a player gets and how strong: the setAbility and client option lines"
-     }],
-     setup: "Nothing to build."
-   }, {
-     name: "serverBasics",
-     kind: "feature",
-     title: "Server basics",
-     category: "players",
- ... (8 more removed lines; see GitHub link above)
+       group: "loot",
+       code: '// Ready-made loot chests: fillChest(position, lootTable) empties the chest at [x, y, z] and puts in each [item, min,\n// max] of the table, a random amount from min to max; refillChestsEvery(seconds, positions, lootTable) fills chests\n// now and again every few sec … [truncated]
+       uses: ["repeatEvery"],
+       helpers: [{
+         name: "fillChest",
+         category: "survival",
+         signature: "fillChest(position, lootTable)",
+         about: "Empties the chest at [x, y, z] (placing a Chest there if there is none), then puts in each [item, min, max] of lootTable, a random amount from min to max. Returns true, or false when that part of the world isn't loaded yet: it is then filled once it is.",
+         example: 'fillChest([10, 5, 10], [["Bread", 2, 5], ["Iron Sword", 0, 1], ["Arrow", 5, 15]])'
+       }, {
+         name: "refillChestsEvery",
+         category: "survival",
+         signature: "refillChestsEvery(seconds, positions, lootTable)",
+         about: "Fills every chest in positions (a list of [x, y, z]) with fillChest now, then again every few seconds. Can be called at the top of the file. Returns an id for cancelTimer.",
+         example: 'refillChestsEvery(60, [[10, 5, 10], [-10, 5, -10]], [["Bread", 2, 5], ["Iron Sword", 0, 1]])'
+       }]
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16274-L16277` → after: `L13619-L13628`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13619-L13628)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13619-L13628) · [Before (L16274-L16277)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16274-L16277)

```diff
-       key: "welcomeMessage",
-       kind: "string",
-       value: '"Welcome to the server! Have fun!"',
-       about: "the message a player gets when they join"
+       group: "votes",
+       code: '// Ready-made votes: startVote(options, seconds, onDone) asks everyone to vote with /vote and a number or name, then\n// tells everyone the winner and runs onDone(winner). A tie is picked at random from the tied options.\nvar currentVote\n\nfunction startVote(options … [truncated]
+       uses: ["runLater"],
+       helpers: [{
+         name: "startVote",
+         category: "rounds",
+         signature: "startVote(options, seconds, onDone)",
+         about: "Tells everyone the options and lets them vote for some seconds with /vote and a number or name (a new vote replaces one still running). Then it tells everyone the winner (a tie or no votes picks at random) and runs onDone(winner), winner being the option's text. R … [truncated]
+         example: 'startVote(["Desert", "Snow", "Jungle"], 20, (winner) => announce(winner + " map next!"))'
+       }]
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16279-L16282` → after: `L13630-L13650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13630) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13630-L13650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13630-L13650) · [Before (L16279-L16282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16279-L16282)

```diff
-       key: "rules",
-       kind: "list",
-       value: '["Be kind to everyone", "No griefing other people\'s builds", "No spamming the chat"]',
-       about: "the rules, one text each, shown when a player joins and with /rules ([] for none)"
+       group: "items",
+       code: '// Ready-made items: whenItemUsed(itemName, fn, cooldownSeconds) runs fn(playerId, x, y, z, targetId) when a player\n// clicks or taps holding that item; x, y, z is the block they aim at (undefined if none) and targetId the player or\n// mob they clicked (null if non … [truncated]
+       helpers: [{
+         name: "whenItemUsed",
+         category: "players",
+         signature: "whenItemUsed(itemName, fn, cooldownSeconds)",
+         about: "Runs fn(playerId, x, y, z, targetId) each time a player clicks or taps while holding that item: x, y, z is the block they aim at (undefined if none), targetId the player or mob they clicked (null if none). cooldownSeconds is optional (0.25 if left out): how long b … [truncated]
+         example: 'whenItemUsed("Gold Bar", (playerId) => api.applyEffect(playerId, "Speed", 5000, { inbuiltLevel: 1 }))'
+       }, {
+         name: "dropItem",
+         category: "world",
+         signature: "dropItem(position, itemName, amount)",
+         about: "Drops amount of an item at [x, y, z] (or at a player, given their id) for players to pick up. Returns the drop's id, or null when the world has too many drops.",
+         example: 'dropItem(api.getPosition(playerId), "Diamond", 3)'
+       }, {
+         name: "itemRain",
+ ... (5 more added lines; see GitHub link above)
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16284-L16287` → after: `L13652-L13672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13652-L13672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13652-L13672) · [Before (L16284-L16287)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16284-L16287)

```diff
-       key: "spawnPosition",
-       kind: "position",
-       value: "[0, 10, 0]",
-       about: "where /spawn sends players, and the middle of spawn protection"
+       group: "projectiles",
+       code: '// Ready-made projectiles: shootProjectile(playerId, options) shoots a real projectile from a player\'s eyes the way they\n// look; options (each optional) are item (any throwable: "Arrow", "Snowball", "Fireball"...), speed and gravity (1 is\n// normal), damage (what … [truncated]
+       helpers: [{
+         name: "shootProjectile",
+         category: "pvp",
+         signature: "shootProjectile(playerId, options)",
+         about: 'Shoots a real projectile from the player\'s eyes where they look. options (all optional): item (a throwable: "Arrow" (default), "Snowball", "Fireball", "Iceball"...), speed and gravity (1 normal, 2 twice as much, 0 gravity flies straight), damage (what a hit does  … [truncated]
+         example: 'shootProjectile(playerId, { item: "Fireball", speed: 2, damage: 20 })'
+       }, {
+         name: "pullTowards",
+         category: "players",
+         signature: "pullTowards(playerId, position, strength)",
+         about: "Flings a player towards [x, y, z] (or towards another player or mob, given their id), strength being the speed (20 if left out), with no fall damage when they land, e.g. for a grappling hook or a launch pad. Returns nothing.",
+         example: "pullTowards(playerId, [10, 20, 10], 25)"
+       }, {
+         name: "aimedBlock",
+ ... (5 more added lines; see GitHub link above)
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L16289-L16292` → after: `L13674-L13683`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R13674) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/b536049d6c6628f0d1bd49d609559c47868b3880...build/preprod.bloxd.io/emduab.0f45d2ca#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L13674-L13683)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/130.js#L13674-L13683) · [Before (L16289-L16292)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/b536049d6c6628f0d1bd49d609559c47868b3880/bundles/preprod.bloxd.io/chunks/js/130.js#L16289-L16292)

```diff
-       key: "allowTpa",
-       kind: "boolean",
-       value: "true",
-       about: "true: /tpa <name> asks to teleport to a player, who says yes with /tpaccept"
+       group: "fall",
+       code: "// Ready-made falling: whenFallBelow(y, onFall) calls onFall(playerId) when a player's height drops below y, once: again\n// only after they have been back above y. One timer checks everyone a few times a second, however many whenFallBelow\n// there are. The list is  … [truncated]
+       uses: ["repeatEvery"],
+       helpers: [{
+         name: "whenFallBelow",
+         category: "players",
+         signature: "whenFallBelow(y, onFall)",
+         about: "Runs onFall(playerId) when a player's height drops below y (they fell off the map or into the void): once, and again only after they were back above y, e.g. after you teleported them. Players who join below y count too. It checks a few times a second, so it is che … [truncated]
+         example: "whenFallBelow(0, (playerId) => api.setPosition(playerId, 0, 10, 0))"
+       }]
```
