# Changed — Bundle Modifications Report (Part 092 / 172)

- **Updated at**: `2027-01-01T22:02 JST`
- **Part**: `92 / 172` (**387** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 091](part-091.md) · [Part 093 →](part-093.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (emduab.0f45d2ca → uvb2m.710711b0 · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (1253 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8)

#### 117. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2470` → after: `L2470`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2470) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2470) · [Before (L2470)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2470)

```diff
-       return UU < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? YX.format(UU) : UU < 1e6 ? `${UU<1e5?Math.floor(UU/100)/10:Math.floor(UU/1e3)}k` : Math.floor(UU / 1e5) / 10 + "M"
+       return CC < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? uc.format(CC) : CC < 1e6 ? `${CC<1e5?Math.floor(CC/100)/10:Math.floor(CC/1e3)}k` : Math.floor(CC / 1e5) / 10 + "M"
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2474` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2474) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2474) · [Before (L2474)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2474)

```diff
-       return UU < 0 ? "\u2212" + -UU : String(UU)
+       return CC < 0 ? "\u2212" + -CC : String(CC)
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2494-L2495` → after: `L2494-L2495`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2494) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2494-L2495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2494-L2495) · [Before (L2494-L2495)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2494-L2495)

```diff
-     var iX = aU(66804),
-       jX = aU(1455);
+     var Bc = zC(66130),
+       Xc = zC(1449);
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2515` → after: `L2515`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2515) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2515) · [Before (L2515)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2515)

```diff
-           children: (0, jX.jsx)(Qc.d, {
+           children: (0, Xc.jsx)(Lw.b, {
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2555` → after: `L2555`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2555) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2555) · [Before (L2555)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2555)

```diff
-       } = (0, jc.J)(), {
+       } = (0, Xw.D)(), {
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2562` → after: `L2562`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2562) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2562) · [Before (L2562)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2562)

```diff
-       }), XU = aU(`buildAFactory2Game:${EU}`, cU);
+       }), cC = zC(`buildAFactory2Game:${IC}`, wC);
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2575) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2575) · [Before (L2575)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2575)

```diff
-       } = (0, jc.J)(), pU = (0, EU.useContext)(kX);
+       } = (0, Xw.D)(), FC = (0, IC.useContext)(jc);
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2594` → after: `L2594`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2594) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2594) · [Before (L2594)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2594)

```diff
-       } = (0, jc.J)(), [HU, sU] = (0, EU.useState)((() => XU && !(0, iX.e)())), [hU, DU] = (0, EU.useState)(0), vU = (0, EU.useCallback)((() => (DU((UU => UU + 1)), () => {
+       } = (0, Xw.D)(), [yC, kC] = (0, IC.useState)((() => cC && !(0, Bc.e)())), [GC, vC] = (0, IC.useState)(0), pC = (0, IC.useCallback)((() => (vC((CC => CC + 1)), () => {
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2655` → after: `L2655`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2655) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2655) · [Before (L2655)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2655)

```diff
-       return pU > XU ? pU : 1
+       return FC > cC ? FC : 1
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2660) · [Before (L2660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2660)

```diff
-       return null !== (pU = pd[UU]) && void 0 !== pU ? pU : Math.max(Dp(UU), Ud[UU] ? Dp(Ud[UU]) : 1, Ed(UU))
+       return null !== (FC = Fg[CC]) && void 0 !== FC ? FC : Math.max(vF(CC), Cg[CC] ? vF(Cg[CC]) : 1, zg(CC))
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2682` → after: `L2682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2682) · [Before (L2682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2682)

```diff
-       const EU = null !== (aU = Bp[UU]) && void 0 !== aU ? aU : [],
+       const IC = null !== (zC = QF[CC]) && void 0 !== zC ? zC : [],
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2687` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2687) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2687) · [Before (L2687)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2687)

```diff
-           const UU = null !== (XU = cU.get(dU.output)) && void 0 !== XU ? XU : [];
+           const CC = null !== (cC = wC.get(gC.output)) && void 0 !== cC ? cC : [];
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2726` → after: `L2726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2726) · [Before (L2726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2726)

```diff
-           translationKey: `${mX}${aU?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
+           translationKey: `${rc}${zC?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2729` → after: `L2729`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2729) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2729) · [Before (L2729)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2729)

```diff
-           translationKey: `${mX}recipeLockedAtomicTeaser`
+           translationKey: `${rc}recipeLockedAtomicTeaser`
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2745` → after: `L2745`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2745) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2745) · [Before (L2745)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2745)

```diff
-           translationKey: `${mX}${cU.key}`,
+           translationKey: `${rc}${wC.key}`,
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2749` → after: `L2749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2749) · [Before (L2749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2749)

```diff
-           translationKey: `${mX}${XU.key}`,
+           translationKey: `${rc}${cC.key}`,
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2778` → after: `L2778`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2778) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2778) · [Before (L2778)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2778)

```diff
-       } = (0, jc.J)();
+       } = (0, Xw.D)();
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2809` → after: `L2809`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2809) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2809) · [Before (L2809)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2809)

```diff
-       } = (0, jc.J)();
+       } = (0, Xw.D)();
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2853` → after: `L2853`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2853) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2853) · [Before (L2853)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2853)

```diff
-       } = (0, jc.J)(), cU = fp(pU);
+       } = (0, Xw.D)(), wC = PF(FC);
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2891` → after: `L2891`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2891) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2891) · [Before (L2891)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2891)

```diff
-       } = (0, jc.J)(), XU = TX(), dU = BX(pU, EU ? nd : void 0), HU = EU && BX(pU).length > dU.length, sU = IX(pU);
+       } = (0, Xw.D)(), cC = Sc(), gC = Qc(FC, IC ? ng : void 0), yC = IC && Qc(FC).length > gC.length, kC = bc(FC);
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2942` → after: `L2942`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2942) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2942) · [Before (L2942)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2942)

```diff
-       } = (0, jc.J)(), cU = Object.entries(lX).filter((UU => {
+       } = (0, Xw.D)(), wC = Object.entries(ac).filter((CC => {
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L2985` → after: `L2985`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R2985) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L2985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2985) · [Before (L2985)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L2985)

```diff
-       } = (0, jc.J)(), cU = TX(), XU = Dd(Object.entries(da).filter((UU => {
+       } = (0, Xw.D)(), wC = Sc(), cC = Gg(Object.entries(cz).filter((CC => {
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3000` → after: `L3000`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3000) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3000) · [Before (L3000)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3000)

```diff
-             HU = dU > pU ? dU : null,
+             yC = gC > FC ? gC : null,
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3041` → after: `L3041`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3041) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3041) · [Before (L3041)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3041)

```diff
-       } = (0, jc.J)();
+       } = (0, Xw.D)();
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3046` → after: `L3046`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3046) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3046) · [Before (L3046)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3046)

```diff
-           children: [(null !== (pU = aU.fuels) && void 0 !== pU ? pU : []).map((UU => (0, jX.jsx)(tX, {
+           children: [(null !== (FC = zC.fuels) && void 0 !== FC ? FC : []).map((CC => (0, Xc.jsx)(lc, {
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3071` → after: `L3071`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3071) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3071) · [Before (L3071)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3071)

```diff
-       } = (0, jc.J)();
+       } = (0, Xw.D)();
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3081` → after: `L3081`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3081) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3081) · [Before (L3081)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3081)

```diff
-               cryo: NX((0, Ap.H)(pU, pU.cryoMade), "")
+               cryo: qc((0, nF.G)(FC, FC.cryoMade), "")
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3094` → after: `L3094`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3094) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3094) · [Before (L3094)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3094)

```diff
-       } = (0, jc.J)();
+       } = (0, Xw.D)();
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3104-L3105` → after: `L3104-L3105`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3104) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3104-L3105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3104-L3105) · [Before (L3104-L3105)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3104-L3105)

```diff
-               power: NX((0, Ap.H)(pU, pU.powerPerOp), ""),
-               water: NX((0, Ap.H)(pU, pU.fluidMade), "")
+               power: qc((0, nF.G)(FC, FC.powerPerOp), ""),
+               water: qc((0, nF.G)(FC, FC.fluidMade), "")
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3181` → after: `L3181`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3181) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3181) · [Before (L3181)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3181)

```diff
-       } = (0, jc.J)(), dU = TX(), HU = Dd(qd(Hd(pU, EU).filter(va)), (UU => cd(UU.output))).filter((UU => hd(cd(UU.output), EU, dd(UU.output))));
+       } = (0, Xw.D)(), gC = Sc(), yC = Gg(Wg(gg(FC, IC).filter(vz)), (CC => Ig(CC.output))).filter((CC => kg(Ig(CC.output), IC, cg(CC.output))));
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3189` → after: `L3189`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3189) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3189) · [Before (L3189)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3189)

```diff
-             cU = UU.inputs.length > 3 ? [pU ? aU : UU.inputs[0]] : UU.inputs,
+             wC = CC.inputs.length > 3 ? [FC ? zC : CC.inputs[0]] : CC.inputs,
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3232` → after: `L3232`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3232) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3232) · [Before (L3232)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3232)

```diff
-           }, `${UU.output}|${UU.inputs[0]}`)
+           }, `${CC.output}|${CC.inputs[0]}`)
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3244` → after: `L3244`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3244) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3244) · [Before (L3244)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3244)

```diff
-       } = (0, jc.J)(), cU = TX(), XU = Dd(Object.values(op), (UU => UU.tier)).filter((UU => hd(UU.tier, aU)));
+       } = (0, Xw.D)(), wC = Sc(), cC = Gg(Object.values(jF), (CC => CC.tier)).filter((CC => kg(CC.tier, zC)));
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3280-L3281` → after: `L3280-L3281`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3280-L3281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3280-L3281) · [Before (L3280-L3281)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3280-L3281)

```diff
-       Yd = 1e3 * (null !== (Pd = Bd.powerMade) && void 0 !== Pd ? Pd : 0) / Bd.opMs,
-       Nd = Math.min(...(null !== (Id = Bd.fuels) && void 0 !== Id ? Id : []).map((UU => Xa[UU]))) / 1e3,
+       Dg = 1e3 * (null !== (Rg = Eg.powerMade) && void 0 !== Rg ? Rg : 0) / Eg.opMs,
+       ug = Math.min(...(null !== (Og = Eg.fuels) && void 0 !== Og ? Og : []).map((CC => wz[CC]))) / 1e3,
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3283-L3284` → after: `L3283-L3284`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3283) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3283-L3284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3283-L3284) · [Before (L3283-L3284)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3283-L3284)

```diff
-       Gd = 1e3 * (null !== (Zd = Ld.powerMade) && void 0 !== Zd ? Zd : 0) / Ld.opMs,
-       Sd = Xa[null !== (xd = null === (zd = Ld.fuels) || void 0 === zd ? void 0 : zd[0]) && void 0 !== xd ? xd : ""] / 1e3;
+       dg = 1e3 * (null !== (bg = qg.powerMade) && void 0 !== bg ? bg : 0) / qg.opMs,
+       hg = wz[null !== (xg = null === (Zg = qg.fuels) || void 0 === Zg ? void 0 : Zg[0]) && void 0 !== xg ? xg : ""] / 1e3;
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3300` → after: `L3300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3300) · [Before (L3300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3300)

```diff
-           children: (0, jX.jsx)(Qc.d, {
+           children: (0, Xc.jsx)(Lw.b, {
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3324` → after: `L3324`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3324) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3324) · [Before (L3324)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3324)

```diff
-       return 1e3 * (null !== (cU = dU.powerPerOp) && void 0 !== cU ? cU : 0) / dU.opMs
+       return 1e3 * (null !== (wC = gC.powerPerOp) && void 0 !== wC ? wC : 0) / gC.opMs
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3334) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3334) · [Before (L3334)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3334)

```diff
-       } = (0, jc.J)(), vU = (UU, pU) => DU("buildAFactory2Game:powerPerSecond", {
+       } = (0, Xw.D)(), pC = (CC, FC) => vC("buildAFactory2Game:powerPerSecond", {
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3336` → after: `L3336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3336) · [Before (L3336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3336)

```diff
-       }), [AU, nU] = hU.baf2PowerGenerators, MU = hU.baf2PowerGeneratorFuel, KU = hU.baf2PowerSunPanels, VU = null !== (pU = hU.baf2PowerSunShare) && void 0 !== pU ? pU : 1, bU = hU.baf2PowerVaults, CU = hU.baf2PowerUsers, [rU, TU] = null !== (aU = hU.baf2PowerEngines) && void 0  … [truncated]
+       }), [nC, MC] = GC.baf2PowerGenerators, NC = GC.baf2PowerGeneratorFuel, iC = GC.baf2PowerSunPanels, tC = null !== (FC = GC.baf2PowerSunShare) && void 0 !== FC ? FC : 1, JC = GC.baf2PowerVaults, fC = GC.baf2PowerUsers, [UC, SC] = null !== (zC = GC.baf2PowerEngines) && void 0  … [truncated]
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3365-L3366` → after: `L3365-L3366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3365) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3365-L3366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3365-L3366) · [Before (L3365-L3366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3365-L3366)

```diff
-               label: `${(0,fX.h)(DU,"Generator")} \xd7${AU}`,
-               note: `${DU("buildAFactory2Game:powerRunning",{amount:String(nU)})} \xb7 ${ZU}`,
+               label: `${(0,Pc.h)(vC,"Generator")} \xd7${nC}`,
+               note: `${vC("buildAFactory2Game:powerRunning",{amount:String(MC)})} \xb7 ${xC}`,
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3371-L3372` → after: `L3371-L3372`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3371-L3372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3371-L3372) · [Before (L3371-L3372)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3371-L3372)

```diff
-               label: `${(0,fX.h)(DU,"Volt Engine")} \xd7${rU}`,
-               note: `${DU("buildAFactory2Game:powerRunning",{amount:String(TU)})} \xb7 ${IU}`,
+               label: `${(0,Pc.h)(vC,"Volt Engine")} \xd7${UC}`,
+               note: `${vC("buildAFactory2Game:powerRunning",{amount:String(SC)})} \xb7 ${bC}`,
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3377` → after: `L3377`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3377) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3377) · [Before (L3377)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3377)

```diff
-               label: `${(0,fX.h)(DU,"Solar Panel")} \xd7${KU}`,
+               label: `${(0,Pc.h)(vC,"Solar Panel")} \xd7${iC}`,
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3385` → after: `L3385`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3385) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3385) · [Before (L3385)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3385)

```diff
-               label: `${DU("buildAFactory2Game:powerReactors")} \xd7${lU}`,
+               label: `${vC("buildAFactory2Game:powerReactors")} \xd7${aC}`,
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3389` → after: `L3389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3389) · [Before (L3389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3389)

```diff
-               value: vU(null !== (sU = hU.baf2PowerReactorPerS) && void 0 !== sU ? sU : 0, "+"),
+               value: pC(null !== (kC = GC.baf2PowerReactorPerS) && void 0 !== kC ? kC : 0, "+"),
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3401-L3402` → after: `L3401-L3402`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3401) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3401-L3402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3401-L3402) · [Before (L3401-L3402)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3401-L3402)

```diff
-               label: `${(0,fX.h)(DU,"Charge Vault")} \xd7${bU}`,
-               value: `+${vp(8e3*bU)}`
+               label: `${(0,Pc.h)(vC,"Charge Vault")} \xd7${JC}`,
+               value: `+${pF(8e3*JC)}`
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3405-L3406` → after: `L3405-L3406`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3405) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3405-L3406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3405-L3406) · [Before (L3405-L3406)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3405-L3406)

```diff
-               label: `${DU("buildAFactory2Game:powerBatteries")} \xd7${FU}`,
-               value: `+${vp(PU)}`
+               label: `${vC("buildAFactory2Game:powerBatteries")} \xd7${RC}`,
+               value: `+${pF(OC)}`
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3427` → after: `L3427`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3427) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3427) · [Before (L3427)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3427)

```diff
-                 label: `${HU} \xd7${EU}`,
+                 label: `${yC} \xd7${IC}`,
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3433` → after: `L3433`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3433) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3433) · [Before (L3433)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3433)

```diff
-               }, `${pU}|${aU}|${XU}|${dU}`)
+               }, `${FC}|${zC}|${cC}|${gC}`)
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3436` → after: `L3436`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3436) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3436) · [Before (L3436)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3436)

```diff
-               label: `${(0,fX.h)(DU,"Charging Pad")} \xd7${WU}`,
+               label: `${(0,Pc.h)(vC,"Charging Pad")} \xd7${WC}`,
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3456-L3459` → after: `L3456-L3459`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3456-L3459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3456-L3459) · [Before (L3456-L3459)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3456-L3459)

```diff
-     var td = aU(7812),
-       Jd = aU(2018),
-       yd = aU(3955);
-     class kd extends yd.b {}
+     var mg = zC(7836),
+       Lg = zC(1992),
+       lg = zC(3981);
+     class eg extends lg.e {}
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3466` → after: `L3466`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3466) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3466) · [Before (L3466)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3466)

```diff
-           return EU === pU[0] && cU === pU[1] && XU === pU[2] ? aU : null
+           return IC === FC[0] && wC === FC[1] && cC === FC[2] ? zC : null
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3471` → after: `L3471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3471) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3471) · [Before (L3471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3471)

```diff
-       })))), [UU, ...null !== pU && void 0 !== pU ? pU : []]), cU
+       })))), [CC, ...null !== FC && void 0 !== FC ? FC : []]), wC
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3519` → after: `L3519`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3519) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3519) · [Before (L3519)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3519)

```diff
-             width: `${Math.min(100,100*pU/Math.max(1,aU))}%`
+             width: `${Math.min(100,100*FC/Math.max(1,zC))}%`
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3532` → after: `L3532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3532) · [Before (L3532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3532)

```diff
-       } = (0, jc.J)(), cU = pU.madePerS - pU.usedPerS, {
+       } = (0, Xw.D)(), wC = FC.madePerS - FC.usedPerS, {
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3568` → after: `L3568`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3568) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3568) · [Before (L3568)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3568)

```diff
-       } = (0, jc.J)();
+       } = (0, Xw.D)();
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3607` → after: `L3607`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3607) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3607) · [Before (L3607)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3607)

```diff
-       } = (0, jc.J)(), cU = od(pU);
+       } = (0, Xw.D)(), wC = sg(FC);
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3626` → after: `L3626`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3626) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3626) · [Before (L3626)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3626)

```diff
-             }), (0, jX.jsx)(Jd.f, {
+             }), (0, Xc.jsx)(Lg.m, {
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3646` → after: `L3646`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3646) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3646) · [Before (L3646)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3646)

```diff
-         Md: XU,
+         Jg: cC,
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3653` → after: `L3653`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3653) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3653) · [Before (L3653)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3653)

```diff
-       } = (0, jc.J)(), DU = od(dU, XU), [vU, AU] = (0, EU.useState)(!1);
+       } = (0, Xw.D)(), vC = sg(gC, cC), [pC, nC] = (0, IC.useState)(!1);
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3660` → after: `L3660`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3660) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3660) · [Before (L3660)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3660)

```diff
-           tier: null !== (pU = null === DU || void 0 === DU ? void 0 : DU.baf2PowerTier) && void 0 !== pU ? pU : 1
+           tier: null !== (FC = null === vC || void 0 === vC ? void 0 : vC.baf2PowerTier) && void 0 !== FC ? FC : 1
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3701` → after: `L3701`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3701) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3701) · [Before (L3701)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3701)

```diff
-         } = this, EU = pU - aU.lastAtMs < gc.c;
+         } = this, IC = FC - zC.lastAtMs < Yw.d;
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3714` → after: `L3714`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3714) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3714) · [Before (L3714)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3714)

```diff
-       return null !== pU && void 0 !== pU ? pU : 1 === UU
+       return null !== FC && void 0 !== FC ? FC : 1 === CC
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3721) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3721) · [Before (L3721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3721)

```diff
-         return !dH(cU, null === (aU = pU.get(EU)) || void 0 === aU ? void 0 : aU.pA)
+         return !wy(wC, null === (zC = FC.get(IC)) || void 0 === zC ? void 0 : zC.Kp)
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3734` → after: `L3734`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3734) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3734) · [Before (L3734)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3734)

```diff
-         of UU.values()) aU = null === aU ? EU : Math.min(aU, EU);
+         of CC.values()) zC = null === zC ? IC : Math.min(zC, IC);
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3746` → after: `L3746`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3746) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3746) · [Before (L3746)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3746)

```diff
-         (!UU || XU.pA === (1 === UU[2]) || XU.atMs < aU) && EU.delete(cU)
+         (!CC || cC.Kp === (1 === CC[2]) || cC.atMs < zC) && IC.delete(wC)
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3754` → after: `L3754`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3754) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3754) · [Before (L3754)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3754)

```diff
-         Md: aU,
+         Jg: zC,
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3761` → after: `L3761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3761) · [Before (L3761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3761)

```diff
-       } = (0, jc.J)(), sU = XH(), [hU, DU] = (0, EU.useState)(new Map);
+       } = (0, Xw.D)(), kC = Iy(), [GC, vC] = (0, IC.useState)(new Map);
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3763` → after: `L3763`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3763) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3763) · [Before (L3763)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3763)

```diff
-         XU && DU((UU => DH(UU, XU, Date.now() - gc.c)))
+         cC && vC((CC => ky(CC, cC, Date.now() - Yw.d)))
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3765` → after: `L3765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3765) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3765) · [Before (L3765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3765)

```diff
-         const UU = hH(hU, gc.c);
+         const CC = yy(GC, Yw.d);
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3768` → after: `L3768`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3768) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3768) · [Before (L3768)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3768)

```diff
-           DU((UU => DH(UU, XU, Date.now() - gc.c)))
+           vC((CC => ky(CC, cC, Date.now() - Yw.d)))
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3781` → after: `L3781`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3781) · [Before (L3781)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3781)

```diff
-         count: null !== (pU = null === XU || void 0 === XU ? void 0 : XU.length) && void 0 !== pU ? pU : 0,
+         count: null !== (FC = null === cC || void 0 === cC ? void 0 : cC.length) && void 0 !== FC ? FC : 0,
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3797` → after: `L3797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3797) · [Before (L3797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3797)

```diff
-             vU = dH(XU, null === (pU = hU.get(EU)) || void 0 === pU ? void 0 : pU.pA);
+             pC = wy(cC, null === (FC = GC.get(IC)) || void 0 === FC ? void 0 : FC.Kp);
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3821` → after: `L3821`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3821) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3821) · [Before (L3821)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3821)

```diff
-                   pA: !vU,
+                   Kp: !pC,
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3835` → after: `L3835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3835) · [Before (L3835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3835)

```diff
-     const nH = String(null !== (AH = zp.Synthesizer.waterPerOp) && void 0 !== AH ? AH : 0);
+     const py = String(null !== (vy = EF.Synthesizer.waterPerOp) && void 0 !== vy ? vy : 0);
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3839` → after: `L3839`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3839) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3839) · [Before (L3839)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3839)

```diff
-         Md: pU,
+         Jg: FC,
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3844` → after: `L3844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3844) · [Before (L3844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3844)

```diff
-       } = (0, jc.J)(), XU = XH(), [dU, HU] = (0, EU.useState)(null);
+       } = (0, Xw.D)(), cC = Iy(), [gC, yC] = (0, IC.useState)(null);
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3848` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3848) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3848) · [Before (L3848)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3848)

```diff
-       const sU = null !== dU && void 0 !== dU ? dU : aU;
+       const kC = null !== gC && void 0 !== gC ? gC : zC;
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3881` → after: `L3881`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3881) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3881) · [Before (L3881)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3881)

```diff
-                 children: (0, jX.jsx)(Qc.d, {
+                 children: (0, Xc.jsx)(Lw.b, {
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3903` → after: `L3903`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3903) · [Before (L3903)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3903)

```diff
-       } = (0, jc.J)(), HU = Dp(Yp);
+       } = (0, Xw.D)(), yC = vF(DF);
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L3932` → after: `L3932`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R3932) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L3932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3932) · [Before (L3932)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L3932)

```diff
-             children: (0, jX.jsx)(Qc.d, {
+             children: (0, Xc.jsx)(Lw.b, {
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4006-L4007` → after: `L4006-L4007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4006) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4006-L4007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4006-L4007) · [Before (L4006-L4007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4006-L4007)

```diff
-     var TH = aU(10602);
-     const fH = (0, Ap.H)(zp.Condenser, zp.Condenser.fluidMade),
+     var fy = zC(10675);
+     const Uy = (0, nF.G)(EF.Condenser, EF.Condenser.fluidMade),
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4014` → after: `L4014`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4014) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4014) · [Before (L4014)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4014)

```diff
-     class lH extends yd.b {}
+     class Wy extends lg.e {}
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4055` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4055) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4055) · [Before (L4055)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4055)

```diff
-       } = (0, jc.J)(), HU = IH(dU, pU, aU, EU), sU = aU > 0 && pU < aU && Math.abs(EU) <= WH, hU = dU(XU ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), DU = null !== cU ? `${cU} \xb7 ${HU}` : sU ? hU : `${hU} \xb7 ${HU}`;
+       } = (0, Xw.D)(), yC = Ry(gC, FC, zC, IC), kC = zC > 0 && FC < zC && Math.abs(IC) <= Sy, GC = gC(cC ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), vC = null !== wC ? `${wC} \xb7 ${yC}` : kC ? GC : `${GC} \xb7 ${yC}`;
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4061` → after: `L4061`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4061) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4061) · [Before (L4061)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4061)

```diff
-               width: `${ZH(pU,aU)}%`
+               width: `${Oy(FC,zC)}%`
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4068-L4069` → after: `L4068-L4069`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4068) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4068-L4069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4068-L4069) · [Before (L4068-L4069)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4068-L4069)

```diff
-               stored: (0, Ap.Q)(pU),
-               cap: (0, Ap.Q)(aU)
+               stored: (0, nF.T)(FC),
+               cap: (0, nF.T)(zC)
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4089` → after: `L4089`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4089) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4089) · [Before (L4089)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4089)

```diff
-       } = (0, jc.J)(), XU = XH(), [dU, HU, sU] = pU;
+       } = (0, Xw.D)(), cC = Iy(), [gC, yC, kC] = FC;
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4096` → after: `L4096`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4096) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4096) · [Before (L4096)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4096)

```diff
-             children: cU(null === EU ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${EU}`)
+             children: wC(null === IC ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${IC}`)
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4101` → after: `L4101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4101) · [Before (L4101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4101)

```diff
-               XU.send(Ap.D, {
+               cC.send(nF.B, {
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4122` → after: `L4122`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4122) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4122) · [Before (L4122)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4122)

```diff
-         dU = null !== (aU = null === (EU = pU.baf2WaterMakers.find((UU => UU[0] === (XU ? Ap.b : "Condenser")))) || void 0 === EU ? void 0 : EU[1]) && void 0 !== aU ? aU : 0,
+         gC = null !== (zC = null === (IC = FC.baf2WaterMakers.find((CC => CC[0] === (cC ? nF.d : "Condenser")))) || void 0 === IC ? void 0 : IC[1]) && void 0 !== zC ? zC : 0,
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4125` → after: `L4125`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4125) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4125) · [Before (L4125)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4125)

```diff
-           pU > 0 && HU.push(UU(1 === pU ? aU : EU, {
+           FC > 0 && yC.push(CC(1 === FC ? zC : IC, {
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4129` → after: `L4129`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4129) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4129) · [Before (L4129)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4129)

```diff
-       return XU ? sU(dU, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : sU(dU, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), sU(null !== (cU = pU.baf2WaterPipes) && void 0 !== cU ? cU : 0, "buildAFactory2Game:waterPipe", "buildAFa … [truncated]
+       return cC ? kC(gC, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : kC(gC, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), kC(null !== (wC = FC.baf2WaterPipes) && void 0 !== wC ? wC : 0, "buildAFactory2Game:waterPipe", "buildAFa … [truncated]
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4133` → after: `L4133`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4133) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4133) · [Before (L4133)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4133)

```diff
-       const aU = zp[Ap.b];
+       const zC = EF[nF.d];
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4165` → after: `L4165`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4165) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4165) · [Before (L4165)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4165)

```diff
-           const [cU, XU] = null !== (EU = pU.baf2WaterThisRates) && void 0 !== EU ? EU : [(0, Ap.H)(aU, aU.cryoMade), (0, Ap.H)(aU, aU.powerPerOp)];
+           const [wC, cC] = null !== (IC = FC.baf2WaterThisRates) && void 0 !== IC ? IC : [(0, nF.G)(zC, zC.cryoMade), (0, nF.G)(zC, zC.powerPerOp)];
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4210-L4211` → after: `L4210-L4211`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4210) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4210-L4211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4210-L4211) · [Before (L4210-L4211)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4210-L4211)

```diff
-               tank: (0, Ap.Q)(Ap.u),
-               cap: (0, Ap.Q)(pU.baf2WaterCap)
+               tank: (0, nF.T)(nF.t),
+               cap: (0, nF.T)(FC.baf2WaterCap)
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4216` → after: `L4216`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4216) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4216) · [Before (L4216)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4216)

```diff
-           const [XU, dU] = null !== (cU = pU.baf2WaterThisRates) && void 0 !== cU ? cU : [fH, (0, Ap.H)(EU, EU.powerPerOp)];
+           const [cC, gC] = null !== (wC = FC.baf2WaterThisRates) && void 0 !== wC ? wC : [Uy, (0, nF.G)(IC, IC.powerPerOp)];
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4268` → after: `L4268`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4268) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4268) · [Before (L4268)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4268)

```diff
-           children: (0, jX.jsx)(Qc.d, {
+           children: (0, Xc.jsx)(Lw.b, {
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4289` → after: `L4289`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4289) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4289) · [Before (L4289)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4289)

```diff
-       return TH.i[UU] ? UU : "Reactor Port"
+       return fy.g[CC] ? CC : "Reactor Port"
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4298` → after: `L4298`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4298) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4298) · [Before (L4298)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4298)

```diff
-       } = (0, jc.J)(), EU = !0 === pU.baf2WaterCryo, cU = (UU, pU) => FH(aU, EU, NX(UU, pU));
+       } = (0, Xw.D)(), IC = !0 === FC.baf2WaterCryo, wC = (CC, FC) => ay(zC, IC, qc(CC, FC));
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4321` → after: `L4321`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4321) · [Before (L4321)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4321)

```diff
-                 label: `${(0,fX.h)(aU,pU)} \xd7${EU}`,
+                 label: `${(0,Pc.h)(zC,FC)} \xd7${IC}`,
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4340` → after: `L4340`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4340) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4340) · [Before (L4340)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4340)

```diff
-               const HU = TH.i[pU] ? (0, fX.h)(aU, pU) : pU;
+               const yC = fy.g[FC] ? (0, Pc.h)(zC, FC) : FC;
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4343` → after: `L4343`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4343) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4343) · [Before (L4343)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4343)

```diff
-                 label: EU > 1 ? `${HU} \xd7${EU}` : HU,
+                 label: IC > 1 ? `${yC} \xd7${IC}` : yC,
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4362` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4362) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4362) · [Before (L4362)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4362)

```diff
-       } = (0, jc.J)(), hU = (0, yd.d)(dU), DU = null !== (pU = null === hU || void 0 === hU ? void 0 : hU.baf2WaterStored) && void 0 !== pU ? pU : 0, vU = null !== (aU = null === hU || void 0 === hU ? void 0 : hU.baf2WaterCap) && void 0 !== aU ? aU : 0, AU = null !== (EU = null = … [truncated]
+       } = (0, Xw.D)(), GC = (0, lg.f)(gC), vC = null !== (FC = null === GC || void 0 === GC ? void 0 : GC.baf2WaterStored) && void 0 !== FC ? FC : 0, pC = null !== (zC = null === GC || void 0 === GC ? void 0 : GC.baf2WaterCap) && void 0 !== zC ? zC : 0, nC = null !== (IC = null = … [truncated]
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4380-L4381` → after: `L4380-L4381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4380) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4380-L4381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4380-L4381) · [Before (L4380-L4381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4380-L4381)

```diff
-                 children: (0, jX.jsx)(Qc.d, {
-                   itemName: bU ? Ka.h : Ap.m,
+                 children: (0, Xc.jsx)(Lw.b, {
+                   itemName: JC ? Nz.f : nF.m,
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4392` → after: `L4392`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4392) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4392) · [Before (L4392)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4392)

```diff
-             }), (0, jX.jsx)(Jd.f, {
+             }), (0, Xc.jsx)(Lg.m, {
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4488` → after: `L4488`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4488) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4488) · [Before (L4488)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4488)

```diff
-       return "noFuel" === pU && void 0 !== aU.fuels ? ca(aU) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal" : !aU.mobFarm || "noInput" !== pU && "badInput" !== pU ? "outputFull" !== pU || void 0 === aU.table && !aU.recycles ? "notT … [truncated]
+       return "noFuel" === FC && void 0 !== zC.fuels ? Iz(zC) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal" : !zC.mobFarm || "noInput" !== FC && "badInput" !== FC ? "outputFull" !== FC || void 0 === zC.table && !zC.recycles ? "notT … [truncated]
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4496-L4497` → after: `L4496-L4497`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4496) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4496-L4497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4496-L4497) · [Before (L4496-L4497)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4496-L4497)

```diff
-       const pU = (0, yU.Ed)(UU);
-       return `Baf2Pane Baf2Pane${pU.charAt(0).toUpperCase()}${pU.slice(1)}`
+       const FC = (0, sC.jd)(CC);
+       return `Baf2Pane Baf2Pane${FC.charAt(0).toUpperCase()}${FC.slice(1)}`
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4517` → after: `L4517`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4517) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4517) · [Before (L4517)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4517)

```diff
-       return dU === XU.opMs ? XU : {
+       return gC === cC.opMs ? cC : {
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4553` → after: `L4553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4553) · [Before (L4553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4553)

```diff
-       } = (0, jc.J)(), dU = Math.min(Math.max(null !== aU && void 0 !== aU ? aU : 0, 0), EU), HU = pU && dU > 0, sU = XU("buildAFactory2Game:machineBarFuel");
+       } = (0, Xw.D)(), gC = Math.min(Math.max(null !== zC && void 0 !== zC ? zC : 0, 0), IC), yC = FC && gC > 0, kC = cC("buildAFactory2Game:machineBarFuel");
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4567` → after: `L4567`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4567) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4567) · [Before (L4567)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4567)

```diff
-             transform: `scaleY(${dU/EU})`
+             transform: `scaleY(${gC/IC})`
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4576` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4576) · [Before (L4576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4576)

```diff
-       return Math.max(null !== (EU = null !== cU && void 0 !== cU ? cU : aU) && void 0 !== EU ? EU : 0, UU.opMs)
+       return Math.max(null !== (IC = null !== wC && void 0 !== wC ? wC : zC) && void 0 !== IC ? IC : 0, CC.opMs)
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4593` → after: `L4593`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4593) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4593) · [Before (L4593)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4593)

```diff
-     function as(UU) {
+     function Ck(CC) {
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4597` → after: `L4597`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4597) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4597) · [Before (L4597)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4597)

```diff
-         Md: fU,
+         Jg: PC,
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4604` → after: `L4604`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4604) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4604) · [Before (L4604)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4604)

```diff
-       } = (0, jc.J)(), FU = oH(WU, fU), PU = zp[TU], IU = null !== (pU = null === FU || void 0 === FU ? void 0 : FU.coupled) && void 0 !== pU && pU, ZU = null !== (aU = null === FU || void 0 === FU ? void 0 : FU.couplerLevel) && void 0 !== aU ? aU : 1, xU = gH(TU, IU, ZU, null != … [truncated]
+       } = (0, Xw.D)(), RC = sy(WC, PC), OC = EF[SC], bC = null !== (FC = null === RC || void 0 === RC ? void 0 : RC.coupled) && void 0 !== FC && FC, xC = null !== (zC = null === RC || void 0 === RC ? void 0 : RC.couplerLevel) && void 0 !== zC ? zC : 1, ZC = jy(SC, bC, xC, null != … [truncated]
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4616` → after: `L4616`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4616) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4616) · [Before (L4616)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4616)

```diff
-               children: (0, jX.jsx)(Qc.d, {
+               children: (0, Xc.jsx)(Lw.b, {
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4620` → after: `L4620`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4620) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4620) · [Before (L4620)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4620)

```diff
-             }), (0, jX.jsx)(tc.c, {
+             }), (0, Xc.jsx)(lw.d, {
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4632` → after: `L4632`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4632) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4632) · [Before (L4632)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4632)

```diff
-               children: (0, jX.jsx)(Qc.d, {
+               children: (0, Xc.jsx)(Lw.b, {
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4732` → after: `L4732`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4732) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4732) · [Before (L4732)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4732)

```diff
-             slot: eU === PU.fuelSlot ? jU : null !== eU ? lU(eU) : null
+             slot: mC === OC.fuelSlot ? XC : null !== mC ? aC(mC) : null
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4739` → after: `L4739`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4739) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4739) · [Before (L4739)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4739)

```diff
-             rates: null !== (KU = null === FU || void 0 === FU ? void 0 : FU.powerRates) && void 0 !== KU ? KU : null
+             rates: null !== (iC = null === RC || void 0 === RC ? void 0 : RC.powerRates) && void 0 !== iC ? iC : null
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4764-L4765` → after: `L4764-L4765`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4764) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4764-L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4764-L4765) · [Before (L4764-L4765)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4764-L4765)

```diff
-             Md: fU,
-             taught: null !== (VU = null === FU || void 0 === FU ? void 0 : FU.taught) && void 0 !== VU ? VU : null
+             Jg: PC,
+             taught: null !== (tC = null === RC || void 0 === RC ? void 0 : RC.taught) && void 0 !== tC ? tC : null
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4769` → after: `L4769`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4769) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4769) · [Before (L4769)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4769)

```diff
-             Md: fU,
+             Jg: PC,
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4771` → after: `L4771`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4771) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4771) · [Before (L4771)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4771)

```diff
-             stored: null !== BU && void 0 !== BU ? BU : 0,
+             stored: null !== QC && void 0 !== QC ? QC : 0,
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4774-L4776` → after: `L4774-L4776`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4774) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4774-L4776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4774-L4776) · [Before (L4774-L4776)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4774-L4776)

```diff
-             Md: fU,
-             input: null !== (bU = null === FU || void 0 === FU ? void 0 : FU.input) && void 0 !== bU ? bU : null,
-             drops: null !== (CU = null === FU || void 0 === FU ? void 0 : FU.farm) && void 0 !== CU ? CU : null,
+             Jg: PC,
+             input: null !== (JC = null === RC || void 0 === RC ? void 0 : RC.input) && void 0 !== JC ? JC : null,
+             drops: null !== (fC = null === RC || void 0 === RC ? void 0 : RC.farm) && void 0 !== fC ? fC : null,
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4781-L4782` → after: `L4781-L4782`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4781) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4781-L4782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4781-L4782) · [Before (L4781-L4782)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4781-L4782)

```diff
-             input: null !== (rU = null === FU || void 0 === FU ? void 0 : FU.input) && void 0 !== rU ? rU : null,
-             tier: null !== SU && void 0 !== SU ? SU : 1,
+             input: null !== (UC = null === RC || void 0 === RC ? void 0 : RC.input) && void 0 !== UC ? UC : null,
+             tier: null !== TC && void 0 !== TC ? TC : 1,
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4792` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4792) · [Before (L4792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4792)

```diff
-         dU = [XU.inputSlot, XU.fuelSlot, ...null !== (cU = XU.inputSlots) && void 0 !== cU ? cU : []].filter((UU => null !== UU));
+         gC = [cC.inputSlot, cC.fuelSlot, ...null !== (wC = cC.inputSlots) && void 0 !== wC ? wC : []].filter((CC => null !== CC));
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4796` → after: `L4796`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4796) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4796) · [Before (L4796)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4796)

```diff
-             Md: XU,
+             Jg: cC,
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4801` → after: `L4801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4801) · [Before (L4801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4801)

```diff
-             children: (0, jX.jsx)(as, {
+             children: (0, Xc.jsx)(Ck, {
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4803` → after: `L4803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4803) · [Before (L4803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4803)

```diff
-               Md: XU,
+               Jg: cC,
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4819` → after: `L4819`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4819) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4819) · [Before (L4819)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4819)

```diff
-         Md: DU,
+         Jg: vC,
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4825` → after: `L4825`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4825) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4825) · [Before (L4825)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4825)

```diff
-       } = (0, jc.J)(), MU = oH(vU, DU), KU = null !== (pU = null === MU || void 0 === MU ? void 0 : MU.tier) && void 0 !== pU ? pU : 1, VU = null !== (aU = null === MU || void 0 === MU ? void 0 : MU.taught) && void 0 !== aU ? aU : null, bU = mp(cs, {
+       } = (0, Xw.D)(), NC = sy(pC, vC), iC = null !== (FC = null === NC || void 0 === NC ? void 0 : NC.tier) && void 0 !== FC ? FC : 1, tC = null !== (zC = null === NC || void 0 === NC ? void 0 : NC.taught) && void 0 !== zC ? zC : null, JC = YF(zk, {
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4828` → after: `L4828`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4828) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4828) · [Before (L4828)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4828)

```diff
-       }), CU = null !== (EU = bU.bench) && void 0 !== EU ? EU : null, rU = null !== (cU = null === MU || void 0 === MU ? void 0 : MU.status) && void 0 !== cU ? cU : null, TU = null !== (XU = null === MU || void 0 === MU ? void 0 : MU.power) && void 0 !== XU ? XU : null, fU = null … [truncated]
+       }), fC = null !== (IC = JC.bench) && void 0 !== IC ? IC : null, UC = null !== (wC = null === NC || void 0 === NC ? void 0 : NC.status) && void 0 !== wC ? wC : null, SC = null !== (cC = null === NC || void 0 === NC ? void 0 : NC.power) && void 0 !== cC ? cC : null, PC = null … [truncated]
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4840` → after: `L4840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4840) · [Before (L4840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4840)

```diff
-               children: (0, jX.jsx)(Qc.d, {
+               children: (0, Xc.jsx)(Lw.b, {
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4844` → after: `L4844`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4844) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4844) · [Before (L4844)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4844)

```diff
-             }), (null === MU || void 0 === MU ? void 0 : MU.taughtName) && (0, jX.jsx)(tc.c, {
+             }), (null === NC || void 0 === NC ? void 0 : NC.taughtName) && (0, Xc.jsx)(lw.d, {
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4856` → after: `L4856`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4856) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4856) · [Before (L4856)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4856)

```diff
-               children: (null !== (HU = bU.inputSlots) && void 0 !== HU ? HU : []).map(((UU, pU) => {
+               children: (null !== (yC = JC.inputSlots) && void 0 !== yC ? yC : []).map(((CC, FC) => {
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4866` → after: `L4866`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4866) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4866) · [Before (L4866)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4866)

```diff
-                       children: (0, jX.jsx)(Qc.d, {
+                       children: (0, Xc.jsx)(Lw.b, {
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4873` → after: `L4873`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4873) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4873) · [Before (L4873)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4873)

```diff
-                     children: aU ? `\xd7${aU.amount}` : "\xa0"
+                     children: zC ? `\xd7${zC.amount}` : "\xa0"
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4880` → after: `L4880`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4880) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4880) · [Before (L4880)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4880)

```diff
-               opLeftMs: null !== (sU = null === MU || void 0 === MU ? void 0 : MU.opLeftMs) && void 0 !== sU ? sU : null,
+               opLeftMs: null !== (kC = null === NC || void 0 === NC ? void 0 : NC.opLeftMs) && void 0 !== kC ? kC : null,
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4897` → after: `L4897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4897) · [Before (L4897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4897)

```diff
-             rates: null !== (hU = null === MU || void 0 === MU ? void 0 : MU.powerRates) && void 0 !== hU ? hU : null
+             rates: null !== (GC = null === NC || void 0 === NC ? void 0 : NC.powerRates) && void 0 !== GC ? GC : null
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4922` → after: `L4922`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4922) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4922) · [Before (L4922)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4922)

```diff
-       const aU = null !== (pU = zp[cs].inputSlots) && void 0 !== pU ? pU : [];
+       const zC = null !== (FC = EF[zk].inputSlots) && void 0 !== FC ? FC : [];
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4926` → after: `L4926`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4926) · [Before (L4926)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4926)

```diff
-             Md: aU,
+             Jg: zC,
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4930` → after: `L4930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4930) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4930) · [Before (L4930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4930)

```diff
-             Md: aU,
+             Jg: zC,
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L4939-L4941` → after: `L4939-L4941`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R4939) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L4939-L4941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4939-L4941) · [Before (L4939-L4941)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L4939-L4941)

```diff
-     var Hs = aU(106),
-       ss = aU(1482),
-       hs = aU(4816);
+     var ck = zC(119),
+       gk = zC(1473),
+       yk = zC(4830);
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5036` → after: `L5036`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5036) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5036) · [Before (L5036)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5036)

```diff
-         KU = HU > 0 ? DU * Ks / HU : 0;
+         iC = yC > 0 ? vC * Mk / yC : 0;
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5077` → after: `L5077`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5077) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5077) · [Before (L5077)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5077)

```diff
-               XU[sU] = pU ? Bs : us
+               cC[kC] = FC ? Zk : Ek
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5106` → after: `L5106`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5106) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5106) · [Before (L5106)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5106)

```diff
-       return Math.max(0, Math.min(Ap.f, UU))
+       return Math.max(0, Math.min(nF.h, CC))
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5115` → after: `L5115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5115) · [Before (L5115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5115)

```diff
-       const aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Ts : 1;
+       const zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? fk : 1;
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5124` → after: `L5124`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5124) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5124) · [Before (L5124)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5124)

```diff
-       const cU = aU ? Ts : 1,
+       const wC = zC ? fk : 1,
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5136` → after: `L5136`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5136) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5136) · [Before (L5136)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5136)

```diff
-       return null !== (pU = UU.baf2RxMood) && void 0 !== pU ? pU : Ss(UU.baf2RxHeat)
+       return null !== (FC = CC.baf2RxMood) && void 0 !== FC ? FC : dk(CC.baf2RxHeat)
```

#### 264. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5143` → after: `L5143`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5143) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5143) · [Before (L5143)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5143)

```diff
-         label: `${gs}rxState_tooHot`,
+         label: `${lk}rxState_tooHot`,
```

#### 265. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5145` → after: `L5145`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5145) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5145) · [Before (L5145)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5145)

```diff
-         fix: `${gs}rxFix_tooHot`
+         fix: `${lk}rxFix_tooHot`
```

#### 266. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5150` → after: `L5150`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5150) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5150) · [Before (L5150)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5150)

```diff
-             label: `${gs}rxState_running`, tone: "good", fix: null
+             label: `${lk}rxState_running`, tone: "good", fix: null
```

#### 267. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5154) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5154) · [Before (L5154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5154)

```diff
-             label: `${gs}rxState_idle`, tone: "off", fix: `${gs}rxFix_idle`
+             label: `${lk}rxState_idle`, tone: "off", fix: `${lk}rxFix_idle`
```

#### 268. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5158` → after: `L5158`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5158) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5158) · [Before (L5158)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5158)

```diff
-             label: `${gs}rxState_scram`, tone: "off", fix: UU.baf2RxHeat < fs ? `${gs}rxFix_scramCool` : `${gs}rxFix_scram`
+             label: `${lk}rxState_scram`, tone: "off", fix: CC.baf2RxHeat < Uk ? `${lk}rxFix_scramCool` : `${lk}rxFix_scram`
```

#### 269. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5163` → after: `L5163`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5163) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5163) · [Before (L5163)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5163)

```diff
-             label: `${gs}rxState_${pU}`, tone: "off", fix: `${gs}rxFix_${pU}`
+             label: `${lk}rxState_${FC}`, tone: "off", fix: `${lk}rxFix_${FC}`
```

#### 270. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5167` → after: `L5167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5167) · [Before (L5167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5167)

```diff
-             label: `${gs}rxState_melted`, tone: "bad", fix: `${gs}rxFix_melted`
+             label: `${lk}rxState_melted`, tone: "bad", fix: `${lk}rxFix_melted`
```

#### 271. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5171` → after: `L5171`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5171) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5171) · [Before (L5171)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5171)

```diff
-             label: `${gs}rxState_${pU}`, tone: "warn", fix: `${gs}rxFix_${pU}`
+             label: `${lk}rxState_${FC}`, tone: "warn", fix: `${lk}rxFix_${FC}`
```

#### 272. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5180` → after: `L5180`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5180) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5180) · [Before (L5180)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5180)

```diff
-         key: `${gs}rxApartScram`,
+         key: `${lk}rxApartScram`,
```

#### 273. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5183` → after: `L5183`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5183) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5183) · [Before (L5183)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5183)

```diff
-         key: `${gs}rxApartCooling`,
+         key: `${lk}rxApartCooling`,
```

#### 274. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5199` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5199) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5199) · [Before (L5199)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5199)

```diff
-       return null === pU || "running" === pU && (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !(arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? 0 === UU.rods ? `${gs}rxLimitNoRods` : `${gs}rxLimit_${Ls(UU)}` : null
+       return null === FC || "running" === FC && (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !(arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? 0 === CC.rods ? `${lk}rxLimitNoRods` : `${lk}rxLimit_${uk(CC)}` : null
```

#### 275. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5223` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5223) · [Before (L5223)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5223)

```diff
-       }), sU = "cooling" === HU && !0 === UU.baf2RxCryoOpen && !UU.baf2RxCryo, hU = null !== (pU = UU.baf2RxCells) && void 0 !== pU ? pU : "", DU = ("fuel" === HU || "cooling" === HU && !0 === UU.baf2RxCryo) && hU.length > 0 && !hU.includes(String(0)), vU = sU ? "Cryo" : "scram"  … [truncated]
+       }), kC = "cooling" === yC && !0 === CC.baf2RxCryoOpen && !CC.baf2RxCryo, GC = null !== (FC = CC.baf2RxCells) && void 0 !== FC ? FC : "", vC = ("fuel" === yC || "cooling" === yC && !0 === CC.baf2RxCryo) && GC.length > 0 && !GC.includes(String(0)), pC = kC ? "Cryo" : "scram"  … [truncated]
```

#### 276. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5225` → after: `L5225`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5225) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5225) · [Before (L5225)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5225)

```diff
-         key: `${gs}rxGrow_${DU?"full":HU}${vU}`,
+         key: `${lk}rxGrow_${vC?"full":yC}${pC}`,
```

#### 277. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5246` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5246) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5246) · [Before (L5246)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5246)

```diff
-       const EU = UU.baf2RxFuel - UU.baf2RxPu > 0 ? aU : 0;
+       const IC = CC.baf2RxFuel - CC.baf2RxPu > 0 ? zC : 0;
```

#### 278. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5249` → after: `L5249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5249) · [Before (L5249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5249)

```diff
-         fullInS: EU > 0 ? Math.max(0, pU - UU.baf2RxWaste) / EU : null
+         fullInS: IC > 0 ? Math.max(0, FC - CC.baf2RxWaste) / IC : null
```

#### 279. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5316` → after: `L5316`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5316) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5316) · [Before (L5316)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5316)

```diff
-       return `rgb(${aU}, ${EU}, ${cU})`
+       return `rgb(${zC}, ${IC}, ${wC})`
```

#### 280. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5337` → after: `L5337`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5337) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5337) · [Before (L5337)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5337)

```diff
-       if (pU < 1e6) return `${pU<1e5?(Math.floor(pU/100)/10).toFixed(1):Math.floor(pU/1e3)}k`;
+       if (FC < 1e6) return `${FC<1e5?(Math.floor(FC/100)/10).toFixed(1):Math.floor(FC/1e3)}k`;
```

#### 281. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5339` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5339) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5339) · [Before (L5339)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5339)

```diff
-       return `${aU<10?(Math.floor(100*aU)/100).toFixed(2):aU<100?(Math.floor(10*aU)/10).toFixed(1):Math.floor(aU)}M`
+       return `${zC<10?(Math.floor(100*zC)/100).toFixed(2):zC<100?(Math.floor(10*zC)/10).toFixed(1):Math.floor(zC)}M`
```

#### 282. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5344` → after: `L5344`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5344) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5344) · [Before (L5344)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5344)

```diff
-       const XU = aU ? Ts : 1,
+       const cC = zC ? fk : 1,
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5354` → after: `L5354`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5354) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5354) · [Before (L5354)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5354)

```diff
-         waterSecs: EU.pct >= 100 && vU > 1e-6 ? Math.max(0, EU.stored) / vU : null
+         waterSecs: IC.pct >= 100 && pC > 1e-6 ? Math.max(0, IC.stored) / pC : null
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5371` → after: `L5371`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5371) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5371) · [Before (L5371)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5371)

```diff
-       Wh = [`${fh}colNorth`, `${fh}colEast`, `${fh}colSouth`, `${fh}colWest`];
+       fG = [`${JG}colNorth`, `${JG}colEast`, `${JG}colSouth`, `${JG}colWest`];
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5389` → after: `L5389`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5389) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5389) · [Before (L5389)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5389)

```diff
-         if (UU && UU.bs === DE.LASER_D && aU.lasers[UU.dir]) return {
+         if (CC && CC.Sk === GI.LASER_D && zC.lasers[CC.dir]) return {
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5399` → after: `L5399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5399) · [Before (L5399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5399)

```diff
-       return pU < 1e3 ? Math.round(UU).toLocaleString("en-US") : pU < 1e6 ? `${pU<1e5?(UU/1e3).toFixed(1).replace(/\.0$/,""):Math.round(UU/1e3)}k` : `${(UU/1e6).toFixed(pU<1e7?2:1).replace(/\.?0+$/,"")}M`
+       return FC < 1e3 ? Math.round(CC).toLocaleString("en-US") : FC < 1e6 ? `${FC<1e5?(CC/1e3).toFixed(1).replace(/\.0$/,""):Math.round(CC/1e3)}k` : `${(CC/1e6).toFixed(FC<1e7?2:1).replace(/\.?0+$/,"")}M`
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5411` → after: `L5411`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5411) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5411) · [Before (L5411)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5411)

```diff
-           key: `${fh}lookColNoLasers`
+           key: `${JG}lookColNoLasers`
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5414` → after: `L5414`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5414) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5414) · [Before (L5414)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5414)

```diff
-           key: `${fh}lookColOff_blocked`
+           key: `${JG}lookColOff_blocked`
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5417` → after: `L5417`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5417) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5417) · [Before (L5417)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5417)

```diff
-           key: `${fh}lookColOff_${pU.state}`
+           key: `${JG}lookColOff_${FC.state}`
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5420` → after: `L5420`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5420) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5420) · [Before (L5420)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5420)

```diff
-           key: `${fh}lookColLasersSome`,
+           key: `${JG}lookColLasersSome`,
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5428` → after: `L5428`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5428) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5428) · [Before (L5428)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5428)

```diff
-           key: `${fh}lookColLasersSpots`,
+           key: `${JG}lookColLasersSpots`,
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5435` → after: `L5435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5435) · [Before (L5435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5435)

```diff
-           key: `${fh}lookColLasers`,
+           key: `${JG}lookColLasers`,
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5446` → after: `L5446`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5446) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5446) · [Before (L5446)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5446)

```diff
-         key: `${fh}lookLaserNoCollider`
+         key: `${JG}lookLaserNoCollider`
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5453` → after: `L5453`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5453) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5453) · [Before (L5453)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5453)

```diff
-         key: XU.on ? `${fh}lookLaserFiring` : `${fh}lookLaserReady`
+         key: cC.on ? `${JG}lookLaserFiring` : `${JG}lookLaserReady`
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5455` → after: `L5455`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5455) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5455) · [Before (L5455)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5455)

```diff
-         key: `${fh}lookLaserBlocked`
+         key: `${JG}lookLaserBlocked`
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5457` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5457) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5457) · [Before (L5457)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5457)

```diff
-         key: `${fh}lookLaserClosed`
+         key: `${JG}lookLaserClosed`
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5467-L5471` → after: `L5467-L5471`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5467) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5467-L5471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5467-L5471) · [Before (L5467-L5471)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5467-L5471)

```diff
-       firing: `${fh}colSlotFiring`,
-       ready: `${fh}colSlotReady`,
-       blocked: `${fh}colSlotBlocked`,
-       empty: `${fh}colSlotEmpty`,
-       closed: `${fh}colSlotClosed`
+       firing: `${JG}colSlotFiring`,
+       ready: `${JG}colSlotReady`,
+       blocked: `${JG}colSlotBlocked`,
+       empty: `${JG}colSlotEmpty`,
+       closed: `${JG}colSlotClosed`
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5487` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5487) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5487) · [Before (L5487)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5487)

```diff
-           key: `${fh}colSlotClear`
+           key: `${JG}colSlotClear`
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5489` → after: `L5489`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5489) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5489) · [Before (L5489)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5489)

```diff
-           key: `${fh}colSlotAdd`,
+           key: `${JG}colSlotAdd`,
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5498` → after: `L5498`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5498) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5498) · [Before (L5498)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5498)

```diff
-             key: "blocked" !== UU || XU[pU] ? Zh[UU] : `${fh}colSlotGap`,
+             key: "blocked" !== CC || cC[FC] ? HG[CC] : `${JG}colSlotGap`,
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5532` → after: `L5532`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5532) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5532) · [Before (L5532)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5532)

```diff
-         baf2RxHeat: null !== (pU = UU.baf2ColRxHeat) && void 0 !== pU ? pU : 0
+         baf2RxHeat: null !== (FC = CC.baf2ColRxHeat) && void 0 !== FC ? FC : 0
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5544` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5544) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5544) · [Before (L5544)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5544)

```diff
-         key: `${fh}colSubSome`,
+         key: `${JG}colSubSome`,
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5550` → after: `L5550`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5550) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5550) · [Before (L5550)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5550)

```diff
-         key: `${fh}colSubSpots`,
+         key: `${JG}colSubSpots`,
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5556` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5556) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5556) · [Before (L5556)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5556)

```diff
-         key: `${fh}colSub`,
+         key: `${JG}colSub`,
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5571` → after: `L5571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5571) · [Before (L5571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5571)

```diff
-         key: `${fh}colState_noPowerIdle`
+         key: `${JG}colState_noPowerIdle`
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5574` → after: `L5574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5574) · [Before (L5574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5574)

```diff
-         key: `${fh}colState_noPowerReactor`,
+         key: `${JG}colState_noPowerReactor`,
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5580` → after: `L5580`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5580) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5580) · [Before (L5580)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5580)

```diff
-         key: `${fh}colState_${UU.baf2ColState}`
+         key: `${JG}colState_${CC.baf2ColState}`
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5585` → after: `L5585`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5585) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5585) · [Before (L5585)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5585)

```diff
-         key: `${fh}colState_noInput`,
+         key: `${JG}colState_noInput`,
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5591` → after: `L5591`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5591) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5591) · [Before (L5591)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5591)

```diff
-         key: `${fh}colState_noStarAlloy`,
+         key: `${JG}colState_noStarAlloy`,
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5596` → after: `L5596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5596) · [Before (L5596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5596)

```diff
-         key: `${fh}colState_noGlowDust`,
+         key: `${JG}colState_noGlowDust`,
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5601` → after: `L5601`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5601) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5601) · [Before (L5601)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5601)

```diff
-         key: `${fh}colState_running`
+         key: `${JG}colState_running`
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5609` → after: `L5609`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5609) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5609) · [Before (L5609)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5609)

```diff
-       const EU = null !== (pU = UU.baf2ColSentHeld) && void 0 !== pU ? pU : null;
+       const IC = null !== (FC = CC.baf2ColSentHeld) && void 0 !== FC ? FC : null;
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5611` → after: `L5611`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5611) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5611) · [Before (L5611)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5611)

```diff
-         key: null === EU ? `${fh}colNovaSentToMachine` : `${fh}colNovaSentTo`,
+         key: null === IC ? `${JG}colNovaSentToMachine` : `${JG}colNovaSentTo`,
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5619` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5619) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5619) · [Before (L5619)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5619)

```diff
-       return "idle" === UU.baf2ColRxState ? null : null !== (pU = null === (aU = Bh(UU)) || void 0 === aU ? void 0 : aU.fix) && void 0 !== pU ? pU : null
+       return "idle" === CC.baf2ColRxState ? null : null !== (FC = null === (zC = bG(CC)) || void 0 === zC ? void 0 : zC.fix) && void 0 !== FC ? FC : null
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5623` → after: `L5623`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5623) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5623) · [Before (L5623)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5623)

```diff
-       return UU.baf2ColP < 0 ? `${fh}colNext` : Yh(UU) ? `${fh}colStalled` : null === ih(UU) ? `${fh}colMaking` : `${fh}colNovaIn`
+       return CC.baf2ColP < 0 ? `${JG}colNext` : ZG(CC) ? `${JG}colStalled` : null === qG(CC) ? `${JG}colMaking` : `${JG}colNovaIn`
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5629` → after: `L5629`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5629) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5629) · [Before (L5629)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5629)

```diff
-       return pU > 0 ? Math.max(0, DE.NOVA_FOCUS - UU.baf2ColP) / pU : null
+       return FC > 0 ? Math.max(0, GI.NOVA_FOCUS - CC.baf2ColP) / FC : null
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5716` → after: `L5716`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5716) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5716) · [Before (L5716)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5716)

```diff
-       for (const [cU, XU] of Object.entries(null !== (EU = pU.keys) && void 0 !== EU ? EU : {})) {
+       for (const [wC, cC] of Object.entries(null !== (IC = FC.keys) && void 0 !== IC ? IC : {})) {
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5727` → after: `L5727`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5727) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5727) · [Before (L5727)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5727)

```diff
-       return UU(`${wh}colFocusTip`, {
+       return CC(`${jG}colFocusTip`, {
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5773` → after: `L5773`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5773) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5773) · [Before (L5773)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5773)

```diff
-             EU = UU + pU > 0 ? 100 * (UD + 1) / Oh : 100 * (UD - (HU - 1)) / Oh,
+             IC = CC + FC > 0 ? 100 * (YG + 1) / KG : 100 * (YG - (yC - 1)) / KG,
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5777-L5780` → after: `L5777-L5780`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5777) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5777-L5780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5777-L5780) · [Before (L5777-L5780)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5777-L5780)

```diff
-               left: `${EU}%`,
-               width: `${aU}%`,
-               top: `${cU}%`,
-               height: `${XU}%`
+               left: `${IC}%`,
+               width: `${zC}%`,
+               top: `${wC}%`,
+               height: `${cC}%`
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5782-L5785` → after: `L5782-L5785`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5782) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5782-L5785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5782-L5785) · [Before (L5782-L5785)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5782-L5785)

```diff
-               top: `${EU}%`,
-               height: `${aU}%`,
-               left: `${cU}%`,
-               width: `${XU}%`
+               top: `${IC}%`,
+               height: `${zC}%`,
+               left: `${wC}%`,
+               width: `${cC}%`
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5792` → after: `L5792`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5792) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5792) · [Before (L5792)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5792)

```diff
-           }, `beam${nU}`))
+           }, `beam${MC}`))
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5798` → after: `L5798`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5798) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5798) · [Before (L5798)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5798)

```diff
-         }, `spot${nU}`))
+         }, `spot${MC}`))
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5803` → after: `L5803`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5803) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5803) · [Before (L5803)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5803)

```diff
-         for (const EU of Ih(null !== (hU = pU.baf2ColGaps) && void 0 !== hU ? hU : 0, nU)) {
+         for (const IC of aG(null !== (GC = FC.baf2ColGaps) && void 0 !== GC ? GC : 0, MC)) {
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5808` → after: `L5808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5808) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5808) · [Before (L5808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5808)

```diff
-           }, `gap${nU},${EU}`))
+           }, `gap${MC},${IC}`))
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5811` → after: `L5811`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5811) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5811) · [Before (L5811)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5811)

```diff
-       for (const [nU, , MU] of null !== (DU = null === aU || void 0 === aU ? void 0 : aU.blockers) && void 0 !== DU ? DU : []) {
+       for (const [MC, , NC] of null !== (vC = null === zC || void 0 === zC ? void 0 : zC.blockers) && void 0 !== vC ? vC : []) {
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5813-L5814` → after: `L5813-L5814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5813) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5813-L5814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5813-L5814) · [Before (L5813-L5814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5813-L5814)

```diff
-         const UU = nU - (null !== (vU = null === aU || void 0 === aU ? void 0 : aU.focus[0]) && void 0 !== vU ? vU : 0),
-           pU = MU - (null !== (AU = null === aU || void 0 === aU ? void 0 : aU.focus[2]) && void 0 !== AU ? AU : 0);
+         const CC = MC - (null !== (pC = null === zC || void 0 === zC ? void 0 : zC.focus[0]) && void 0 !== pC ? pC : 0),
+           FC = NC - (null !== (nC = null === zC || void 0 === zC ? void 0 : zC.focus[2]) && void 0 !== nC ? nC : 0);
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5818` → after: `L5818`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5818) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5818) · [Before (L5818)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5818)

```diff
-         }, `block${UU},${pU}`))
+         }, `block${CC},${FC}`))
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5835` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5835) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5835) · [Before (L5835)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5835)

```diff
-       } = (0, jc.J)(), EU = Vp(pU.baf2ColLive).filter(Boolean).length;
+       } = (0, Xw.D)(), IC = tF(FC.baf2ColLive).filter(Boolean).length;
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5841` → after: `L5841`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5841) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5841) · [Before (L5841)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5841)

```diff
-           children: aU(`${wh}colLadder`)
+           children: zC(`${jG}colLadder`)
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5847` → after: `L5847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5847) · [Before (L5847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5847)

```diff
-             children: aU(`${wh}colLadderChip`, {
+             children: zC(`${jG}colLadderChip`, {
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5865` → after: `L5865`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5865) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5865) · [Before (L5865)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5865)

```diff
-       } = (0, jc.J)(), dU = Math.min(aU, EU);
+       } = (0, Xw.D)(), gC = Math.min(zC, IC);
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5874` → after: `L5874`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5874) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5874) · [Before (L5874)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5874)

```diff
-           children: XU(`${wh}colOutOf`, {
+           children: cC(`${jG}colOutOf`, {
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5887` → after: `L5887`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5887) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5887) · [Before (L5887)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5887)

```diff
-           children: XU(`${wh}colIntakeHeld`, {
+           children: cC(`${jG}colIntakeHeld`, {
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5901` → after: `L5901`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5901) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5901) · [Before (L5901)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5901)

```diff
-       } = (0, jc.J)();
+       } = (0, Xw.D)();
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5906` → after: `L5906`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5906) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5906) · [Before (L5906)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5906)

```diff
-           children: (0, jX.jsx)(Qc.d, {
+           children: (0, Xc.jsx)(Lw.b, {
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5936` → after: `L5936`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5936) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5936) · [Before (L5936)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5936)

```diff
-       } = (0, jc.J)(), sU = XH(), {
+       } = (0, Xw.D)(), kC = Iy(), {
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5947` → after: `L5947`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5947) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5947) · [Before (L5947)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5947)

```diff
-         KU = null !== (pU = null === hU || void 0 === hU ? void 0 : hU.baf2ColP) && void 0 !== pU ? pU : -1;
+         iC = null !== (FC = null === GC || void 0 === GC ? void 0 : GC.baf2ColP) && void 0 !== FC ? FC : -1;
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5952` → after: `L5952`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5952) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5952) · [Before (L5952)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5952)

```diff
-             key: `${fh}colBeltItIn`,
+             key: `${JG}colBeltItIn`,
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5961` → after: `L5961`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5961) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5961) · [Before (L5961)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5961)

```diff
-       VU.current = TU.draw > 0 ? TU : null;
+       tC.current = SC.draw > 0 ? SC : null;
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5964` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5964) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5964) · [Before (L5964)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5964)

```diff
-         qU = null !== vU && void 0 !== vU ? vU : hU.baf2ColHold,
+         VC = null !== pC && void 0 !== pC ? pC : GC.baf2ColHold,
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5967` → after: `L5967`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5967) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5967) · [Before (L5967)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5967)

```diff
-         FU = rU ? HU(`${wh}colFocusOf`, {
+         RC = UC ? yC(`${jG}colFocusOf`, {
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5986` → after: `L5986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5986) · [Before (L5986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5986)

```diff
-                 children: (0, jX.jsx)(Qc.d, {
+                 children: (0, Xc.jsx)(Lw.b, {
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L5998` → after: `L5998`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R5998) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L5998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5998) · [Before (L5998)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L5998)

```diff
-             }), (0, jX.jsx)(Jd.f, {
+             }), (0, Xc.jsx)(Lg.m, {
```

#### 345. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6025` → after: `L6025`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6025) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6025) · [Before (L6025)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6025)

```diff
-                     }), " ", HU(`${wh}colFocusPerS`)]
+                     }), " ", yC(`${jG}colFocusPerS`)]
```

#### 346. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6032` → after: `L6032`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6032) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6032) · [Before (L6032)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6032)

```diff
-                     }), fU ? HU(`${wh}colDrawOf`, {
+                     }), PC ? yC(`${jG}colDrawOf`, {
```

#### 347. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6035` → after: `L6035`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6035) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6035) · [Before (L6035)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6035)

```diff
-                     }) : HU(`${wh}colPowerPerS`, {
+                     }) : yC(`${jG}colPowerPerS`, {
```

#### 348. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6058` → after: `L6058`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6058) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6058) · [Before (L6058)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6058)

```diff
-                   amount: String(null !== (aU = RU.held) && void 0 !== aU ? aU : 0)
+                   amount: String(null !== (zC = HC.held) && void 0 !== zC ? zC : 0)
```

#### 349. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6078` → after: `L6078`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6078) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6078) · [Before (L6078)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6078)

```diff
-                     children: HU(`${wh}colNovaHeld`, {
+                     children: yC(`${jG}colNovaHeld`, {
```

#### 350. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6082` → after: `L6082`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6082) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6082) · [Before (L6082)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6082)

```diff
-                   }), CU && (0, jX.jsx)(Jd.j, {
+                   }), fC && (0, Xc.jsx)(Lg.q, {
```

#### 351. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6091` → after: `L6091`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6091) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6091) · [Before (L6091)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6091)

```diff
-                     children: HU(`${wh}colTake`)
+                     children: yC(`${jG}colTake`)
```

#### 352. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6113` → after: `L6113`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6113) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6113) · [Before (L6113)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6113)

```diff
-                     children: HU(`${wh}colHold`)
+                     children: yC(`${jG}colHold`)
```

#### 353. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6115` → after: `L6115`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6115) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6115) · [Before (L6115)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6115)

```diff
-                     children: HU(`${wh}colHoldNote`)
+                     children: yC(`${jG}colHoldNote`)
```

#### 354. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6126` → after: `L6126`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6126) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6126) · [Before (L6126)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6126)

```diff
-                 children: xh(hU.baf2ColLasers, hU.baf2ColSpots, hU.baf2ColLive, TU.beamsOn, null !== (cU = hU.baf2ColGaps) && void 0 !== cU ? cU : 0).map((UU => (0, jX.jsxs)("li", {
+                 children: RG(GC.baf2ColLasers, GC.baf2ColSpots, GC.baf2ColLive, SC.beamsOn, null !== (wC = GC.baf2ColGaps) && void 0 !== wC ? wC : 0).map((CC => (0, Xc.jsxs)("li", {
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6153-L6154` → after: `L6153-L6154`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6153) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6153-L6154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6153-L6154) · [Before (L6153-L6154)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6153-L6154)

```diff
-       if (aU < uX) return [`${AD}islandsPlayedJustNow`];
-       if (aU < nD) return [`${AD}islandsPlayedMinutes`, {
+       if (zC < Dc) return [`${kv}islandsPlayedJustNow`];
+       if (zC < Gv) return [`${kv}islandsPlayedMinutes`, {
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6157` → after: `L6157`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6157) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6157) · [Before (L6157)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6157)

```diff
-       if (aU < MD) return [`${AD}islandsPlayedHours`, {
+       if (zC < vv) return [`${kv}islandsPlayedHours`, {
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6161` → after: `L6161`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6161) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6161) · [Before (L6161)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6161)

```diff
-       return 1 === EU ? [`${AD}islandsPlayedDay`] : [`${AD}islandsPlayedDays`, {
+       return 1 === IC ? [`${kv}islandsPlayedDay`] : [`${kv}islandsPlayedDays`, {
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6167` → after: `L6167`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6167) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6167) · [Before (L6167)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6167)

```diff
-       return UU ? 1 === UU ? [`${AD}islandsWaitingOne`] : [`${AD}islandsWaiting`, {
+       return CC ? 1 === CC ? [`${kv}islandsWaitingOne`] : [`${kv}islandsWaiting`, {
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6193` → after: `L6193`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6193) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6193) · [Before (L6193)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6193)

```diff
-       return `${AD}islandsBlocked${UU[0].toUpperCase()}${UU.slice(1)}`
+       return `${kv}islandsBlocked${CC[0].toUpperCase()}${CC.slice(1)}`
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6227-L6228` → after: `L6227-L6228`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6227) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6227-L6228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6227-L6228) · [Before (L6227-L6228)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6227-L6228)

```diff
-         switch: aU.switch ? pU : 0,
-         change: aU.change ? pU : 0
+         switch: zC.switch ? FC : 0,
+         change: zC.change ? FC : 0
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6238` → after: `L6238`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6238) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6238) · [Before (L6238)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6238)

```diff
-     const zD = gc.c + 15e3;
+     const Ov = Yw.d + 15e3;
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6245` → after: `L6245`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6245) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6245) · [Before (L6245)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6245)

```diff
-       return void 0 !== UU && aU - UU.atMs < gc.c && pU.baf2IslandName === UU.from
+       return void 0 !== CC && zC - CC.atMs < Yw.d && FC.baf2IslandName === CC.from
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6254` → after: `L6254`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6254) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6254) · [Before (L6254)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6254)

```diff
-       return cU.size === UU.size ? UU : cU
+       return wC.size === CC.size ? CC : wC
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6262` → after: `L6262`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6262) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6262) · [Before (L6262)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6262)

```diff
-       return `\0${UU}\0`
+       return `\0${CC}\0`
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6280-L6283` → after: `L6280-L6283`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6280) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6280-L6283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6280-L6283) · [Before (L6280-L6283)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6280-L6283)

```diff
-       removed: `${AD}islandsCoopRemoved`,
-       deleted: `${AD}islandsCoopDeleted`,
-       notReady: `${AD}islandsCoopNotReady`,
-       gone: `${AD}islandsCoopGone`
+       removed: `${kv}islandsCoopRemoved`,
+       deleted: `${kv}islandsCoopDeleted`,
+       notReady: `${kv}islandsCoopNotReady`,
+       gone: `${kv}islandsCoopGone`
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6300` → after: `L6300`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6300) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6300) · [Before (L6300)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6300)

```diff
-         key: `${AD}islandsKeepOwnMember`,
+         key: `${kv}islandsKeepOwnMember`,
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6306` → after: `L6306`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6306) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6306) · [Before (L6306)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6306)

```diff
-         key: pU ? `${AD}islandsKeepOwn` : `${AD}islandsKeepOwnSolo`
+         key: FC ? `${kv}islandsKeepOwn` : `${kv}islandsKeepOwnSolo`
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6336` → after: `L6336`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6336) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6336) · [Before (L6336)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6336)

```diff
-           key: `${AD}islandsCoopKeepOwn`
+           key: `${kv}islandsCoopKeepOwn`
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6361` → after: `L6361`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6361) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6361) · [Before (L6361)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6361)

```diff
-           key: `${AD}islandsCoopOwnLost`
+           key: `${kv}islandsCoopOwnLost`
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6364` → after: `L6364`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6364) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6364) · [Before (L6364)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6364)

```diff
-           key: `${AD}islandsCoopDeleteMembers`
+           key: `${kv}islandsCoopDeleteMembers`
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6366` → after: `L6366`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6366) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6366) · [Before (L6366)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6366)

```diff
-           key: `${AD}islandsCoopKeepOwn`
+           key: `${kv}islandsCoopKeepOwn`
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6386` → after: `L6386`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6386) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6386) · [Before (L6386)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6386)

```diff
-         key: `${AD}islandsCoopDeleteMembers`
+         key: `${kv}islandsCoopDeleteMembers`
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6388` → after: `L6388`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6388) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6388) · [Before (L6388)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6388)

```diff
-         key: `${AD}islandsCoopKeepOwn`
+         key: `${kv}islandsCoopKeepOwn`
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6390` → after: `L6390`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6390) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6390) · [Before (L6390)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6390)

```diff
-         key: null !== (CU = sU.baf2CoopLeft) && void 0 !== CU && CU.length ? `${AD}islandsCoopManageThereClaim` : `${AD}islandsCoopManageThere`
+         key: null !== (fC = kC.baf2CoopLeft) && void 0 !== fC && fC.length ? `${kv}islandsCoopManageThereClaim` : `${kv}islandsCoopManageThere`
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6418` → after: `L6418`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6418) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6418) · [Before (L6418)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6418)

```diff
-       return 1 === UU ? [`${AD}islandsLeftItemsOne`] : [`${AD}islandsLeftItems`, {
+       return 1 === CC ? [`${kv}islandsLeftItemsOne`] : [`${kv}islandsLeftItems`, {
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6435` → after: `L6435`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6435) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6435) · [Before (L6435)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6435)

```diff
-         key: `${AD}islandsCoopFull`,
+         key: `${kv}islandsCoopFull`,
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6440` → after: `L6440`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6440) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6440) · [Before (L6440)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6440)

```diff
-         key: `${AD}islandsInviteNotLoaded`
+         key: `${kv}islandsInviteNotLoaded`
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6442` → after: `L6442`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6442) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6442) · [Before (L6442)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6442)

```diff
-         key: `${AD}islandsInviteGoThere`
+         key: `${kv}islandsInviteGoThere`
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6444` → after: `L6444`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6444) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6444) · [Before (L6444)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6444)

```diff
-         key: `${AD}islandsInviteBusy`
+         key: `${kv}islandsInviteBusy`
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6449` → after: `L6449`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6449) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6449) · [Before (L6449)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6449)

```diff
-       return (null !== UU && void 0 !== UU ? UU : []).filter((UU => pU + UU.baf2InviteLeftMs > aU && !EU.has(UU.baf2InviteId)))
+       return (null !== CC && void 0 !== CC ? CC : []).filter((CC => FC + CC.baf2InviteLeftMs > zC && !IC.has(CC.baf2InviteId)))
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6456` → after: `L6456`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6456) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6456) · [Before (L6456)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6456)

```diff
-           key: `${AD}islandsJoinTooMany`,
+           key: `${kv}islandsJoinTooMany`,
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6464` → after: `L6464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6464) · [Before (L6464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6464)

```diff
-           key: `${AD}islandsJoinFull`
+           key: `${kv}islandsJoinFull`
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6473` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6473) · [Before (L6473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6473)

```diff
-       return void 0 !== UU && pU < UU.answer && aU - UU.atMs < gc.c
+       return void 0 !== CC && FC < CC.answer && zC - CC.atMs < Yw.d
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6475-L6476` → after: `L6475-L6476`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6475-L6476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6475-L6476) · [Before (L6475-L6476)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6475-L6476)

```diff
-     var OD = aU(4855),
-       Uv = aU(1685);
+     var Kv = zC(4870),
+       Yv = zC(1670);
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6482` → after: `L6482`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6482) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6482) · [Before (L6482)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6482)

```diff
-           aU.stopPropagation(), (0, Uv.c)(aU.nativeEvent) || ("Enter" === aU.key ? (aU.preventDefault(), UU()) : "Escape" === aU.key && (aU.preventDefault(), pU()))
+           zC.stopPropagation(), (0, Yv.e)(zC.nativeEvent) || ("Enter" === zC.key ? (zC.preventDefault(), CC()) : "Escape" === zC.key && (zC.preventDefault(), FC()))
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6529` → after: `L6529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6529) · [Before (L6529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6529)

```diff
-           aU((UU => (null === UU || void 0 === UU ? void 0 : UU.marginTop) === (null === HU || void 0 === HU ? void 0 : HU.marginTop) && (null === UU || void 0 === UU ? void 0 : UU.maxHeight) === (null === HU || void 0 === HU ? void 0 : HU.maxHeight) ? UU : HU))
+           zC((CC => (null === CC || void 0 === CC ? void 0 : CC.marginTop) === (null === yC || void 0 === yC ? void 0 : yC.marginTop) && (null === CC || void 0 === CC ? void 0 : CC.maxHeight) === (null === yC || void 0 === yC ? void 0 : yC.maxHeight) ? CC : yC))
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6534` → after: `L6534`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6534) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6534) · [Before (L6534)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6534)

```diff
-         const dU = (0, OD.k)(cU);
+         const gC = (0, Kv.n)(wC);
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6574` → after: `L6574`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6574) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6574) · [Before (L6574)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6574)

```diff
-       } = bU(pU), XU = MU(pU, KU), dU = aU(`${pv}${XU.key}`, {
+       } = JC(FC), cC = NC(FC, iC), gC = zC(`${rv}${cC.key}`, {
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6576` → after: `L6576`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6576) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6576) · [Before (L6576)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6576)

```diff
-         name: aU(`${pv}${CU(pU).nameKey}`)
+         name: zC(`${rv}${fC(FC).nameKey}`)
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6613` → after: `L6613`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6613) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6613) · [Before (L6613)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6613)

```diff
-         } = (0, jc.J)(),
+         } = (0, Xw.D)(),
```

#### 391. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6650` → after: `L6650`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6650) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6650) · [Before (L6650)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6650)

```diff
-                 children: void 0 === VU ? LD(HU, `${nv}islandsTransferOwn`, {
+                 children: void 0 === tC ? Qv(yC, `${Gp}islandsTransferOwn`, {
```

#### 392. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6652` → after: `L6652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6652) · [Before (L6652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6652)

```diff
-                 }) : LD(HU, `${nv}islandsTransfer`, {
+                 }) : Qv(yC, `${Gp}islandsTransfer`, {
```

#### 393. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6657` → after: `L6657`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6657) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6657) · [Before (L6657)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6657)

```diff
-                 children: MU ? HU(`${nv}islandsTransferNow`) : HU(`${nv}islandsTransferIn`, {
+                 children: NC ? yC(`${Gp}islandsTransferNow`) : yC(`${Gp}islandsTransferIn`, {
```

#### 394. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6661-L6662` → after: `L6661-L6662`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6661) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6661-L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6661-L6662) · [Before (L6661-L6662)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6661-L6662)

```diff
-             }), (0, jX.jsx)(Jd.f, {
-               ariaLabel: HU(`${nv}islandsClose`),
+             }), (0, Xc.jsx)(Lg.m, {
+               ariaLabel: yC(`${Gp}islandsClose`),
```

#### 395. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6669` → after: `L6669`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6669) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6669) · [Before (L6669)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6669)

```diff
-               children: HU(`${nv}islandsTransferNote`)
+               children: yC(`${Gp}islandsTransferNote`)
```

#### 396. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6672` → after: `L6672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6672) · [Before (L6672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6672)

```diff
-               children: (0, jX.jsx)(Jd.c, {
+               children: (0, Xc.jsx)(Lg.h, {
```

#### 397. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6678` → after: `L6678`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6678) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6678) · [Before (L6678)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6678)

```diff
-                 children: HU(`${nv}islandsTransferStay`)
+                 children: yC(`${Gp}islandsTransferStay`)
```

#### 398. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6685-L6686` → after: `L6685-L6686`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6685-L6686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6685-L6686) · [Before (L6685-L6686)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6685-L6686)

```diff
-     var Kv = aU(2010),
-       Vv = aU(1493),
+     var pp = zC(1981),
+       np = zC(1483),
```

#### 399. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6700` → after: `L6700`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6700) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6700) · [Before (L6700)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6700)

```diff
-       return void 0 === pU ? aU : "string" === typeof pU ? pU : Array.isArray(pU) ? pU.map((pU => "string" === typeof pU ? pU : "translationKey" in pU ? UU(pU.translationKey) : "")).join("") : UU(pU.translationKey)
+       return void 0 === FC ? zC : "string" === typeof FC ? FC : Array.isArray(FC) ? FC.map((FC => "string" === typeof FC ? FC : "translationKey" in FC ? CC(FC.translationKey) : "")).join("") : CC(FC.translationKey)
```

#### 400. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6705-L6706` → after: `L6705-L6706`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6705) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6705-L6706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6705-L6706) · [Before (L6705-L6706)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6705-L6706)

```diff
-       return pU.length < 2 ? null !== (aU = pU[0]) && void 0 !== aU ? aU : "" : UU(`${Tv}listAnd`, {
-         rest: pU.slice(0, -1).join(UU(`${Tv}listComma`)),
+       return FC.length < 2 ? null !== (zC = FC[0]) && void 0 !== zC ? zC : "" : CC(`${tp}listAnd`, {
+         rest: FC.slice(0, -1).join(CC(`${tp}listComma`)),
```

#### 401. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6713` → after: `L6713`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6713) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6713) · [Before (L6713)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6713)

```diff
-       for (const [aU, EU] of Object.entries(null !== UU && void 0 !== UU ? UU : {})) pU[aU] = EU < 0 ? GX(EU) : EU.toLocaleString("en-US");
+       for (const [zC, IC] of Object.entries(null !== CC && void 0 !== CC ? CC : {})) FC[zC] = IC < 0 ? hc(IC) : IC.toLocaleString("en-US");
```

#### 402. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6720-L6721` → after: `L6720-L6721`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6720) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6720-L6721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6720-L6721) · [Before (L6720-L6721)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6720-L6721)

```diff
-         use: UU(`${Tv}lookUse_${aU}`),
-         Use: UU(`${Tv}lookUseStart_${aU}`)
+         use: CC(`${tp}lookUse_${zC}`),
+         Use: CC(`${tp}lookUseStart_${zC}`)
```

#### 403. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6731` → after: `L6731`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6731) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6731) · [Before (L6731)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6731)

```diff
-         children: (0, jX.jsx)(Qc.d, {
+         children: (0, Xc.jsx)(Lw.b, {
```

#### 404. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6749` → after: `L6749`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6749) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6749) · [Before (L6749)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6749)

```diff
-           "aria-label": `${pU}: ${EU}`,
+           "aria-label": `${FC}: ${IC}`,
```

#### 405. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6756` → after: `L6756`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6756) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6756) · [Before (L6756)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6756)

```diff
-               width: `${aU}%`
+               width: `${zC}%`
```

#### 406. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6783` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6783) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6783) · [Before (L6783)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6783)

```diff
-               children: cU ? `\u2713${EU}` : `${aU}/${EU}`
+               children: wC ? `\u2713${IC}` : `${zC}/${IC}`
```

#### 407. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6799` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6799) · [Before (L6799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6799)

```diff
-       return UU(`${Tv}${aU}`, {
+       return CC(`${tp}${zC}`, {
```

#### 408. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6801` → after: `L6801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6801) · [Before (L6801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6801)

```diff
-         name: UU(`${Tv}${CU(pU).nameKey}`)
+         name: CC(`${tp}${fC(FC).nameKey}`)
```

#### 409. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6814` → after: `L6814`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6814) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6814) · [Before (L6814)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6814)

```diff
-         "aria-label": aU(`${Tv}questCoreLabel`, {
+         "aria-label": zC(`${tp}questCoreLabel`, {
```

#### 410. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6823` → after: `L6823`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6823) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6823) · [Before (L6823)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6823)

```diff
-           children: aU(`${Tv}questCore`, {
+           children: zC(`${tp}questCore`, {
```

#### 411. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6831` → after: `L6831`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6831) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6831) · [Before (L6831)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6831)

```diff
-               width: `${XU}%`
+               width: `${cC}%`
```

#### 412. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6847` → after: `L6847`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6847) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6847) · [Before (L6847)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6847)

```diff
-         "aria-label": aU(`${Tv}questStepsProgress`, {
+         "aria-label": zC(`${tp}questStepsProgress`, {
```

#### 413. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6878` → after: `L6878`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6878) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6878) · [Before (L6878)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6878)

```diff
-       } = (0, xc.o)(["isTouchScreen"]), dU = pU.item ? rv(pU.key, pU.item, pU.total) : null, HU = dU ? EU(dU) : pU.item ? Wv(EU, aU.itemNames[pU.item], pU.item) : "", sU = pU.also.map((UU => Wv(EU, aU.itemNames[UU], UU))), hU = sU.join(", "), DU = qv(EU, [HU, ...sU]), vU = EU(`${ … [truncated]
+       } = (0, Zw.q)(["isTouchScreen"]), gC = FC.item ? ip(FC.key, FC.item, FC.total) : null, yC = gC ? IC(gC) : FC.item ? fp(IC, zC.itemNames[FC.item], FC.item) : "", kC = FC.also.map((CC => fp(IC, zC.itemNames[CC], CC))), GC = kC.join(", "), vC = Up(IC, [yC, ...kC]), pC = IC(`${ … [truncated]
```

#### 414. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6914` → after: `L6914`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6914) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6914) · [Before (L6914)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6914)

```diff
-             progress: `${pU.amount.toLocaleString("en-US")}/${pU.total.toLocaleString("en-US")}`
+             progress: `${FC.amount.toLocaleString("en-US")}/${FC.total.toLocaleString("en-US")}`
```

#### 415. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6928-L6930` → after: `L6928-L6930`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6928) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6928-L6930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6928-L6930) · [Before (L6928-L6930)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6928-L6930)

```diff
-         on: `${Nv}tutorialButtonOn`,
-         hud: `${Nv}tutorialButtonHud`,
-         off: `${Nv}tutorialButtonOff`
+         on: `${Ep}tutorialButtonOn`,
+         hud: `${Ep}tutorialButtonHud`,
+         off: `${Ep}tutorialButtonOff`
```

#### 416. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6933-L6935` → after: `L6933-L6935`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6933) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6933-L6935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6933-L6935) · [Before (L6933-L6935)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6933-L6935)

```diff
-         on: `${Nv}tutorialPickedOn`,
-         hud: `${Nv}tutorialPickedHud`,
-         off: `${Nv}tutorialPickedOff`
+         on: `${Ep}tutorialPickedOn`,
+         hud: `${Ep}tutorialPickedHud`,
+         off: `${Ep}tutorialPickedOff`
```

#### 417. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6948` → after: `L6948`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6948) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6948) · [Before (L6948)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6948)

```diff
-           baf2ToastText: [(0, yU.ld)({
+           baf2ToastText: [(0, sC.Xc)({
```

#### 418. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6950` → after: `L6950`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6950) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6950) · [Before (L6950)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6950)

```diff
-           }, yU.y.whiteUiText)],
+           }, sC.x.whiteUiText)],
```

#### 419. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6969` → after: `L6969`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6969) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6969) · [Before (L6969)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6969)

```diff
-         }, EU = (0, Ic.s)({
+         }, IC = (0, bw.p)({
```

#### 420. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6986` → after: `L6986`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6986) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6986) · [Before (L6986)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6986)

```diff
-       const XU = kc.n.subscribe(mc, cU);
+       const cC = jw.k.subscribe(rw, wC);
```

#### 421. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6988` → after: `L6988`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6988) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6988) · [Before (L6988)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6988)

```diff
-         kc.n.unsubscribe(XU), EU()
+         jw.k.unsubscribe(cC), IC()
```

#### 422. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L6994` → after: `L6994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R6994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L6994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6994) · [Before (L6994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L6994)

```diff
-       return UU(`${Tv}${aU}`, lv(EU))
+       return CC(`${tp}${zC}`, Sp(IC))
```

#### 423. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7009` → after: `L7009`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7009) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7009) · [Before (L7009)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7009)

```diff
-         children: aU(`${Tv}${pU}`)
+         children: zC(`${tp}${FC}`)
```

#### 424. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7024` → after: `L7024`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7024) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7024) · [Before (L7024)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7024)

```diff
-           children: aU(`${Tv}currentQuest`)
+           children: zC(`${tp}currentQuest`)
```

#### 425. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7043` → after: `L7043`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7043) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7043) · [Before (L7043)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7043)

```diff
-           children: [aU(`${Tv}questReward`), (0, jX.jsx)(Fv, {
+           children: [zC(`${tp}questReward`), (0, Xc.jsx)(Wp, {
```

#### 426. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7085` → after: `L7085`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7085) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7085) · [Before (L7085)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7085)

```diff
-         XU = EU(`${Tv}questBookChapterProgress`, {
+         cC = IC(`${tp}questBookChapterProgress`, {
```

#### 427. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7101` → after: `L7101`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7101) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7101) · [Before (L7101)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7101)

```diff
-               width: `${cU}%`
+               width: `${wC}%`
```

#### 428. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7119-L7120` → after: `L7119-L7120`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7119) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7119-L7120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7119-L7120) · [Before (L7119-L7120)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7119-L7120)

```diff
-         dU = (null !== EU && void 0 !== EU ? EU : []).filter((UU => !UU[4])),
-         HU = (null !== EU && void 0 !== EU ? EU : []).filter((UU => UU[4])),
+         gC = (null !== IC && void 0 !== IC ? IC : []).filter((CC => !CC[4])),
+         yC = (null !== IC && void 0 !== IC ? IC : []).filter((CC => CC[4])),
```

#### 429. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7155` → after: `L7155`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7155) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7155) · [Before (L7155)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7155)

```diff
-             children: cU(`${Tv}questSide`)
+             children: wC(`${tp}questSide`)
```

#### 430. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7173` → after: `L7173`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7173) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7173) · [Before (L7173)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7173)

```diff
-             children: cU(`${Tv}questBookSidesDone`)
+             children: wC(`${tp}questBookSidesDone`)
```

#### 431. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7195` → after: `L7195`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7195) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7195) · [Before (L7195)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7195)

```diff
-       } = (0, jc.J)(), vU = (0, Kv.e)(mc, dU.get()), AU = null !== (pU = vU.tier) && void 0 !== pU ? pU : 1, [nU, MU] = (0, EU.useState)(null), KU = (null === nU || void 0 === nU ? void 0 : nU.at) === AU ? nU.tier : AU, CU = (0, EU.useRef)(null), rU = null !== vU.chapters;
+       } = (0, Xw.D)(), pC = (0, pp.g)(rw, gC.get()), nC = null !== (FC = pC.tier) && void 0 !== FC ? FC : 1, [MC, NC] = (0, IC.useState)(null), iC = (null === MC || void 0 === MC ? void 0 : MC.at) === nC ? MC.tier : nC, fC = (0, IC.useRef)(null), UC = null !== pC.chapters;
```

#### 432. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7223-L7224` → after: `L7223-L7224`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7223) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7223-L7224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7223-L7224) · [Before (L7223-L7224)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7223-L7224)

```diff
-               children: hU(`${Tv}questBookTitle`)
-             }), (0, jX.jsx)(Jd.j, {
+               children: GC(`${tp}questBookTitle`)
+             }), (0, Xc.jsx)(Lg.q, {
```

#### 433. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7235` → after: `L7235`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7235) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7235) · [Before (L7235)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7235)

```diff
-             }), (0, jX.jsx)(Jd.f, {
+             }), (0, Xc.jsx)(Lg.m, {
```

#### 434. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7240` → after: `L7240`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7240) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7240) · [Before (L7240)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7240)

```diff
-             "aria-label": hU(`${Tv}questBookChapters`),
+             "aria-label": GC(`${tp}questBookChapters`),
```

#### 435. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7249` → after: `L7249`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7249) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7249) · [Before (L7249)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7249)

```diff
-                 dU = XU ? hU(`${Tv}coreAtomicHidden`) : Zv(hU, aU);
+                 gC = cC ? GC(`${tp}coreAtomicHidden`) : Hp(GC, zC);
```

#### 436. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7278` → after: `L7278`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7278) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7278) · [Before (L7278)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7278)

```diff
-               children: hU(`${Tv}questBookAllDone`)
+               children: GC(`${tp}questBookAllDone`)
```

#### 437. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7282) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7282) · [Before (L7282)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7282)

```diff
-               quests: null !== (XU = null === TU || void 0 === TU ? void 0 : TU[1]) && void 0 !== XU ? XU : null,
+               quests: null !== (cC = null === SC || void 0 === SC ? void 0 : SC[1]) && void 0 !== cC ? cC : null,
```

#### 438. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7297` → after: `L7297`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7297) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7297) · [Before (L7297)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7297)

```diff
-         mM: XU
+         Ii: cC
```

#### 439. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7301` → after: `L7301`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7301) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7301) · [Before (L7301)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7301)

```diff
-       } = (0, jc.J)(), HU = pU.map(((UU, pU) => {
+       } = (0, Xw.D)(), yC = FC.map(((CC, FC) => {
```

#### 440. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7321-L7322` → after: `L7321-L7322`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7321) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7321-L7322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7321-L7322) · [Before (L7321-L7322)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7321-L7322)

```diff
-             "aria-label": DU ? dU(`${mv}coreAtomicHidden`) : void 0,
-             title: DU ? void 0 : dU(`${mv}${UU.nameKey}`),
+             "aria-label": vC ? gC(`${jp}coreAtomicHidden`) : void 0,
+             title: vC ? void 0 : gC(`${jp}${CC.nameKey}`),
```

#### 441. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7363` → after: `L7363`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7363) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7363) · [Before (L7363)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7363)

```diff
-       } = (0, jc.J)(), aU = cU.findIndex((UU => void 0 !== UU.stage)), EU = cU.findIndex((UU => void 0 !== UU.reactorTier)), XU = aU < 0 ? cU : cU.slice(0, aU), dU = aU < 0 ? [] : cU.slice(aU, EU < 0 ? void 0 : EU), sU = EU < 0 || !HU() ? [] : cU.slice(EU);
+       } = (0, Xw.D)(), zC = wC.findIndex((CC => void 0 !== CC.stage)), IC = wC.findIndex((CC => void 0 !== CC.reactorTier)), cC = zC < 0 ? wC : wC.slice(0, zC), gC = zC < 0 ? [] : wC.slice(zC, IC < 0 ? void 0 : IC), kC = IC < 0 || !yC() ? [] : wC.slice(IC);
```

#### 442. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7369` → after: `L7369`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7369) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7369) · [Before (L7369)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7369)

```diff
-           label: pU(`${mv}coreTiersLabel`),
+           label: FC(`${jp}coreTiersLabel`),
```

#### 443. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7375` → after: `L7375`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7375) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7375) · [Before (L7375)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7375)

```diff
-           label: pU(`${mv}coreStagesLabel`),
+           label: FC(`${jp}coreStagesLabel`),
```

#### 444. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7381` → after: `L7381`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7381) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7381) · [Before (L7381)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7381)

```diff
-           label: pU(`${mv}coreAtomicLabel`),
+           label: FC(`${jp}coreAtomicLabel`),
```

#### 445. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7399` → after: `L7399`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7399) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7399) · [Before (L7399)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7399)

```diff
-           children: (0, jX.jsx)(Qc.d, {
+           children: (0, Xc.jsx)(Lw.b, {
```

#### 446. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7403` → after: `L7403`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7403) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7403) · [Before (L7403)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7403)

```diff
-         }), (0, jX.jsx)(tc.c, {
+         }), (0, Xc.jsx)(lw.d, {
```

#### 447. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7416` → after: `L7416`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7416) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7416) · [Before (L7416)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7416)

```diff
-         pU.set(EU, (null !== (aU = pU.get(EU)) && void 0 !== aU ? aU : 0) + 1)
+         FC.set(IC, (null !== (zC = FC.get(IC)) && void 0 !== zC ? zC : 0) + 1)
```

#### 448. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7445` → after: `L7445`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7445) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7445) · [Before (L7445)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7445)

```diff
-       } = (0, jc.J)(), [XU, dU] = (0, EU.useState)(null), HU = null !== XU && pU.includes(XU) ? XU : null;
+       } = (0, Xw.D)(), [cC, gC] = (0, IC.useState)(null), yC = null !== cC && FC.includes(cC) ? cC : null;
```

#### 449. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7450` → after: `L7450`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7450) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7450) · [Before (L7450)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7450)

```diff
-           children: cU(`${pA}coreRewardUnlocks`)
+           children: wC(`${Ap}coreRewardUnlocks`)
```

#### 450. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7464` → after: `L7464`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7464) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7464) · [Before (L7464)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7464)

```diff
-               children: (0, jX.jsx)(Qc.d, {
+               children: (0, Xc.jsx)(Lw.b, {
```

#### 451. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7473` → after: `L7473`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7473) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7473) · [Before (L7473)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7473)

```diff
-             children: [(0, jX.jsx)(tc.c, {
+             children: [(0, Xc.jsx)(lw.d, {
```

#### 452. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7475` → after: `L7475`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7475) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7475) · [Before (L7475)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7475)

```diff
-             }), " \xb7 ", (0, jX.jsx)(tc.c, {
+             }), " \xb7 ", (0, Xc.jsx)(lw.d, {
```

#### 453. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7478` → after: `L7478`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7478) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7478) · [Before (L7478)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7478)

```diff
-           }), null === HU && cU(`${pA}coreRecipeTap`)]
+           }), null === yC && wC(`${Ap}coreRecipeTap`)]
```

#### 454. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7492` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7492) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7492) · [Before (L7492)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7492)

```diff
-       } = (0, jc.J)(), HU = cU > 1 ? CU(cU - 1) : void 0, sU = Math.round(2 * EU.islandRadius), hU = HU ? Math.round(2 * HU.islandRadius) : sU, DU = cU >= 3 ? ZE(cU) : null;
+       } = (0, Xw.D)(), yC = wC > 1 ? fC(wC - 1) : void 0, kC = Math.round(2 * IC.islandRadius), GC = yC ? Math.round(2 * yC.islandRadius) : kC, vC = wC >= 3 ? bI(wC) : null;
```

#### 455. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7500-L7501` → after: `L7500-L7501`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7500) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7500-L7501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7500-L7501) · [Before (L7500-L7501)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7500-L7501)

```diff
-             value: `${sU}\xd7${sU}`,
-             label: dU(`${pA}coreStatIsland`),
+             value: `${kC}\xd7${kC}`,
+             label: gC(`${Ap}coreStatIsland`),
```

#### 456. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7505-L7506` → after: `L7505-L7506`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7505) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7505-L7506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7505-L7506) · [Before (L7505-L7506)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7505-L7506)

```diff
-             label: dU(`${pA}coreStatMachines`),
-             more: EU.machineAllowance - (null !== (pU = null === HU || void 0 === HU ? void 0 : HU.machineAllowance) && void 0 !== pU ? pU : EU.machineAllowance)
+             label: gC(`${Ap}coreStatMachines`),
+             more: IC.machineAllowance - (null !== (FC = null === yC || void 0 === yC ? void 0 : yC.machineAllowance) && void 0 !== FC ? FC : IC.machineAllowance)
```

#### 457. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7509-L7510` → after: `L7509-L7510`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7509) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7509-L7510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7509-L7510) · [Before (L7509-L7510)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7509-L7510)

```diff
-             label: dU(`${pA}coreStatBelts`),
-             more: EU.beltAllowance - (null !== (aU = null === HU || void 0 === HU ? void 0 : HU.beltAllowance) && void 0 !== aU ? aU : EU.beltAllowance)
+             label: gC(`${Ap}coreStatBelts`),
+             more: IC.beltAllowance - (null !== (zC = null === yC || void 0 === yC ? void 0 : yC.beltAllowance) && void 0 !== zC ? zC : IC.beltAllowance)
```

#### 458. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7513` → after: `L7513`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7513) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7513) · [Before (L7513)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7513)

```diff
-             label: dU(`${pA}coreStatStorage`),
+             label: gC(`${Ap}coreStatStorage`),
```

#### 459. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7520` → after: `L7520`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7520) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7520) · [Before (L7520)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7520)

```diff
-             children: dU(`${pA}coreRewardItem`)
+             children: gC(`${Ap}coreRewardItem`)
```

#### 460. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7529` → after: `L7529`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7529) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7529) · [Before (L7529)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7529)

```diff
-             children: dU(EU.newDeposits.length > 1 ? `${pA}coreRewardDeposits` : `${pA}coreRewardDeposit`)
+             children: gC(IC.newDeposits.length > 1 ? `${Ap}coreRewardDeposits` : `${Ap}coreRewardDeposit`)
```

#### 461. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7535` → after: `L7535`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7535) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7535) · [Before (L7535)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7535)

```diff
-               children: aU > 1 && ` \xd7${aU}`
+               children: zC > 1 && ` \xd7${zC}`
```

#### 462. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7553` → after: `L7553`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7553) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7553) · [Before (L7553)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7553)

```diff
-       } = (0, jc.J)(), EU = Fc[pU];
+       } = (0, Xw.D)(), IC = Rw[FC];
```

#### 463. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7560` → after: `L7560`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7560) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7560) · [Before (L7560)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7560)

```diff
-           children: (0, jX.jsx)(Qc.d, {
+           children: (0, Xc.jsx)(Lw.b, {
```

#### 464. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7564-L7565` → after: `L7564-L7565`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7564) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7564-L7565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7564-L7565) · [Before (L7564-L7565)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7564-L7565)

```diff
-         }), aU(`${pA}gearPerkLine`, {
-           perk: aU(`${pA}${EU}`)
+         }), zC(`${Ap}gearPerkLine`, {
+           perk: zC(`${Ap}${IC}`)
```

#### 465. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7571` → after: `L7571`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7571) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7571) · [Before (L7571)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7571)

```diff
-       return null === UU ? pU : UU.value
+       return null === CC ? FC : CC.value
```

#### 466. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7583` → after: `L7583`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7583) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7583) · [Before (L7583)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7583)

```diff
-       return null === UU || aU - UU.atMs >= EU ? null : Object.is(UU.value, pU) ? UU.armed ? null : UU : UU.armed ? UU : {
+       return null === CC || zC - CC.atMs >= IC ? null : Object.is(CC.value, FC) ? CC.armed ? null : CC : CC.armed ? CC : {
```

#### 467. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7596` → after: `L7596`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7596) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7596) · [Before (L7596)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7596)

```diff
-       return null !== (cU = XU) && void 0 !== cU ? cU : UU
+       return null !== (wC = cC) && void 0 !== wC ? wC : CC
```

#### 468. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7610` → after: `L7610`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7610) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7610) · [Before (L7610)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7610)

```diff
-         cU((pU => vA(pU, UU, Date.now(), gc.c)))
+         wC((FC => kn(FC, CC, Date.now(), Yw.d)))
```

#### 469. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7617` → after: `L7617`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7617) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7617) · [Before (L7617)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7617)

```diff
-           pU = setTimeout(XU, Math.max(0, UU + gc.c - Date.now()) + 1);
+           FC = setTimeout(cC, Math.max(0, CC + Yw.d - Date.now()) + 1);
```

#### 470. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7633` → after: `L7633`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7633) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7633) · [Before (L7633)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7633)

```diff
-       return [sA(null !== (pU = aU.get("")) && void 0 !== pU ? pU : null, UU), UU => {
+       return [cn(null !== (FC = zC.get("")) && void 0 !== FC ? FC : null, CC), CC => {
```

#### 471. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7652` → after: `L7652`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7652) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7652) · [Before (L7652)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7652)

```diff
-         } = (0, jc.J)(),
+         } = (0, Xw.D)(),
```

#### 472. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7672` → after: `L7672`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7672) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7672) · [Before (L7672)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7672)

```diff
-             children: XU(`${VA}coreBankedLater`)
+             children: cC(`${Mn}coreBankedLater`)
```

#### 473. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7682` → after: `L7682`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7682) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7682) · [Before (L7682)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7682)

```diff
-                 title: EU ? XU(`${VA}coreBankPausedTag`) : void 0,
+                 title: IC ? cC(`${Mn}coreBankPausedTag`) : void 0,
```

#### 474. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7685` → after: `L7685`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7685) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7685) · [Before (L7685)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7685)

```diff
-                   children: (0, jX.jsx)(Qc.d, {
+                   children: (0, Xc.jsx)(Lw.b, {
```

#### 475. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7711` → after: `L7711`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7711) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7711) · [Before (L7711)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7711)

```diff
-                     children: XU(`${VA}coreBankPausedTag`)
+                     children: cC(`${Mn}coreBankPausedTag`)
```

#### 476. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7726` → after: `L7726`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7726) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7726) · [Before (L7726)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7726)

```diff
-                     children: XU(`${VA}coreTake`)
+                     children: cC(`${Mn}coreTake`)
```

#### 477. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7736` → after: `L7736`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7736) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7736) · [Before (L7736)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7736)

```diff
-                     children: XU(dU ? `${VA}coreBankResume` : `${VA}coreBankStop`)
+                     children: cC(gC ? `${Mn}coreBankResume` : `${Mn}coreBankStop`)
```

#### 478. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7743` → after: `L7743`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7743) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7743) · [Before (L7743)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7743)

```diff
-             children: XU(`${VA}coreBankNote`)
+             children: cC(`${Mn}coreBankNote`)
```

#### 479. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7752` → after: `L7752`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7752) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7752) · [Before (L7752)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7752)

```diff
-       return `${Math.floor(pU/60)}:${String(pU%60).padStart(2,"0")}`
+       return `${Math.floor(FC/60)}:${String(FC%60).padStart(2,"0")}`
```

#### 480. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7761` → after: `L7761`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7761) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7761) · [Before (L7761)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7761)

```diff
-         children: (0, jX.jsx)(Qc.d, {
+         children: (0, Xc.jsx)(Lw.b, {
```

#### 481. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7786` → after: `L7786`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7786) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7786) · [Before (L7786)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7786)

```diff
-         } = (0, jc.J)(),
+         } = (0, Xw.D)(),
```

#### 482. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7789` → after: `L7789`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7789) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7789) · [Before (L7789)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7789)

```diff
-         KU = nU === AU ? vU : !nU,
+         iC = MC === nC ? pC : !MC,
```

#### 483. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7795` → after: `L7795`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7795) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7795) · [Before (L7795)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7795)

```diff
-       let CU = `${CA}coreChargeWaiting`,
+       let fC = `${tn}coreChargeWaiting`,
```

#### 484. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7797` → after: `L7797`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7797) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7797) · [Before (L7797)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7797)

```diff
-       return VU ? CU = `${CA}coreChargeDone` : nU ? CU = `${CA}coreChargeStopped` : KU && aU ? (CU = `${CA}${aU[0]}`, rU = {
+       return tC ? fC = `${tn}coreChargeDone` : MC ? fC = `${tn}coreChargeStopped` : iC && zC ? (fC = `${tn}${zC[0]}`, UC = {
```

#### 485. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7799` → after: `L7799`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7799) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7799) · [Before (L7799)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7799)

```diff
-       }) : KU && bU ? (CU = `${CA}coreChargeShort`, rU = {
+       }) : iC && JC ? (fC = `${tn}coreChargeShort`, UC = {
```

#### 486. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7801` → after: `L7801`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7801) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7801) · [Before (L7801)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7801)

```diff
-       }) : KU && HU > 0 && !sU ? CU = `${CA}coreChargePower` : KU && (CU = `${CA}coreChargeRunning`), (0, jX.jsxs)("div", {
+       }) : iC && yC > 0 && !kC ? fC = `${tn}coreChargePower` : iC && (fC = `${tn}coreChargeRunning`), (0, Xc.jsxs)("div", {
```

#### 487. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7807-L7808` → after: `L7807-L7808`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7807) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7807-L7808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7807-L7808) · [Before (L7807-L7808)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7807-L7808)

```diff
-           children: [XU(`${CA}coreChargeTitle`), (0, jX.jsx)("span", {
-             children: XU(`${CA}coreChargeProgress`, {
+           children: [cC(`${tn}coreChargeTitle`), (0, Xc.jsx)("span", {
+             children: cC(`${tn}coreChargeProgress`, {
```

#### 488. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7837-L7838` → after: `L7837-L7838`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7837) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7837-L7838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7837-L7838) · [Before (L7837-L7838)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7837-L7838)

```diff
-                   children: [(0, jX.jsx)(tc.c, {
-                     text: null !== (pU = EU[aU]) && void 0 !== pU ? pU : aU
+                   children: [(0, Xc.jsx)(lw.d, {
+                     text: null !== (FC = IC[zC]) && void 0 !== FC ? FC : zC
```

#### 489. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7840` → after: `L7840`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7840) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7840) · [Before (L7840)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7840)

```diff
-                     children: XU(`${CA}coreChargeItem`, {
+                     children: cC(`${tn}coreChargeItem`, {
```

#### 490. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7849` → after: `L7849`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7849) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7849) · [Before (L7849)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7849)

```diff
-                       width: `${Math.min(100,100*dU/cU)}%`
+                       width: `${Math.min(100,100*gC/wC)}%`
```

#### 491. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7864` → after: `L7864`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7864) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7864) · [Before (L7864)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7864)

```diff
-                   children: XU(`${CA}coreChargePowerRow`, {
+                   children: cC(`${tn}coreChargePowerRow`, {
```

#### 492. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7884` → after: `L7884`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7884) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7884) · [Before (L7884)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7884)

```diff
-           children: XU(nU ? `${CA}coreChargeRestart` : `${CA}coreChargeStop`)
+           children: cC(MC ? `${tn}coreChargeRestart` : `${tn}coreChargeStop`)
```

#### 493. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7897` → after: `L7897`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7897) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7897) · [Before (L7897)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7897)

```diff
-       } = (0, jc.J)();
+       } = (0, Xw.D)();
```

#### 494. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7903-L7904` → after: `L7903-L7904`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7903) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7903-L7904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7903-L7904) · [Before (L7903-L7904)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7903-L7904)

```diff
-           children: [cU(`${CA}coreChargeTitle`), (0, jX.jsx)("span", {
-             children: cU(`${CA}coreChargeSpecTime`, {
+           children: [wC(`${tn}coreChargeTitle`), (0, Xc.jsx)("span", {
+             children: wC(`${tn}coreChargeSpecTime`, {
```

#### 495. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7926-L7927` → after: `L7926-L7927`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7926) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7926-L7927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7926-L7927) · [Before (L7926-L7927)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7926-L7927)

```diff
-                   children: [(0, jX.jsx)(tc.c, {
-                     text: null !== (pU = EU[XU]) && void 0 !== pU ? pU : XU
+                   children: [(0, Xc.jsx)(lw.d, {
+                     text: null !== (FC = IC[cC]) && void 0 !== FC ? FC : cC
```

#### 496. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7929` → after: `L7929`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7929) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7929) · [Before (L7929)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7929)

```diff
-                     children: cU(`${CA}coreChargeSpecItem`, {
+                     children: wC(`${tn}coreChargeSpecItem`, {
```

#### 497. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7943` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7943) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7943) · [Before (L7943)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7943)

```diff
-                   children: cU(`${CA}coreChargePowerRow`, {
+                   children: wC(`${tn}coreChargePowerRow`, {
```

#### 498. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7960` → after: `L7960`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7960) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7960) · [Before (L7960)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7960)

```diff
-           pU = Math.min(cU, null !== (XU = null === UU || void 0 === UU ? void 0 : UU.amount) && void 0 !== XU ? XU : 0);
+           FC = Math.min(wC, null !== (cC = null === CC || void 0 === CC ? void 0 : CC.amount) && void 0 !== cC ? cC : 0);
```

#### 499. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7976` → after: `L7976`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7976) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7976) · [Before (L7976)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7976)

```diff
-       } = (0, jc.J)();
+       } = (0, Xw.D)();
```

#### 500. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7991` → after: `L7991`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7991) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7991) · [Before (L7991)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7991)

```diff
-                 children: HU > 0 ? XU(`${lA}coreBankedFor`, {
+                 children: yC > 0 ? cC(`${Wn}coreBankedFor`, {
```

#### 501. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L7994` → after: `L7994`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R7994) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L7994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7994) · [Before (L7994)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L7994)

```diff
-                 }) : `\xd7${dU}`
+                 }) : `\xd7${gC}`
```

#### 502. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8003` → after: `L8003`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8003) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8003) · [Before (L8003)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8003)

```diff
-       if (pU >= DU()) return UU(`${lA}coreMaxTier`);
+       if (FC >= vC()) return CC(`${Wn}coreMaxTier`);
```

#### 503. `bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js` (Changed code · before: `L8005-L8007` → after: `L8005-L8007`)

- **Links**: [Diff Hunk](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8R8005) · [File Diff](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/compare/fbbfa4050ffa5731189581d34312cab7690e505e...build/bloxd.io/uvb2m.710711b0#diff-d6e22286834d074f5b3018651e8e8dcbfa484048dc9135f951041aee3983e3f8) · [After (L8005-L8007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/build/bloxd.io/uvb2m.710711b0/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8005-L8007) · [Before (L8005-L8007)](https://github.com/lowpowermode03-dev/Bloxd-Build-Fetcher/blob/fbbfa4050ffa5731189581d34312cab7690e505e/bundles/bloxd.io/chunks/js/clientGame-buildAFactory2-buildAFactory2Client.js#L8005-L8007)

```diff
-       return aU && !aU.startsWith("upgradeCore") ? UU(`${lA}coreGateQuest`, {
-         quest: UU(`${lA}quest_${aU}`)
-       }) : UU(`${lA}coreGateClosed`)
+       return zC && !zC.startsWith("upgradeCore") ? CC(`${Wn}coreGateQuest`, {
+         quest: CC(`${Wn}quest_${zC}`)
+       }) : CC(`${Wn}coreGateClosed`)
```
